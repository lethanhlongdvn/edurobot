/**
 * ProgressService.js - Theo dõi tiến độ học tập theo tiết/tuần & đồng bộ Firestore
 */

const STORAGE_KEY = 'edurobot_student_progress';
const LEGACY_LAST_LESSON_KEY = 'edurobot_last_lesson';

let syncTimer = null;
let celebrationDismissTimer = null;

function clampScore(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
}

function emptyEntry() {
    return {
        studyDone: false,
        practiceScore: 0,
        quizBestScore: 0,
        percent: 0,
        completed: false,
        updatedAt: 0
    };
}

export function computePercent(entry) {
    if (!entry) return 0;
    let total = 0;
    if (entry.studyDone) total += 20;

    const practice = clampScore(entry.practiceScore);
    if (practice >= 50) total += 40;
    else if (practice > 0) total += 20;

    const quiz = clampScore(entry.quizBestScore);
    if (quiz >= 80) total += 40;
    else if (quiz > 0) total += Math.round((quiz / 80) * 30);

    return Math.min(100, total);
}

function escapeText(str) {
    if (typeof window !== 'undefined' && typeof window.escapeHTML === 'function') {
        return window.escapeHTML(str);
    }
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getAuthenticatedUid() {
    try {
        if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
            return firebase.auth().currentUser?.uid || null;
        }
    } catch {
        return null;
    }
    return null;
}

export const ProgressService = {
    STORAGE_KEY,

    getLessonKey(subject, period) {
        return `${String(subject || 'math')}_${String(period || '')}`;
    },

    getData() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { lastVisited: null, lessons: {} };
            const parsed = JSON.parse(raw);
            return {
                lastVisited: parsed && typeof parsed.lastVisited === 'object' ? parsed.lastVisited : null,
                lessons: parsed && parsed.lessons && typeof parsed.lessons === 'object' ? parsed.lessons : {}
            };
        } catch {
            return { lastVisited: null, lessons: {} };
        }
    },

    saveData(data) {
        try {
            const safe = {
                lastVisited: data?.lastVisited || null,
                lessons: data?.lessons || {}
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
        } catch (e) {
            console.warn('[ProgressService] Cannot save local progress:', e);
        }
    },

    getLessonProgress(subject, period) {
        if (!subject || period === undefined || period === null || period === '') {
            return emptyEntry();
        }
        const key = this.getLessonKey(subject, period);
        const data = this.getData();
        const existing = data.lessons[key];
        if (!existing) return emptyEntry();
        const percent = computePercent(existing);
        return {
            studyDone: !!existing.studyDone,
            practiceScore: clampScore(existing.practiceScore),
            quizBestScore: clampScore(existing.quizBestScore),
            percent,
            completed: percent >= 100,
            updatedAt: Number(existing.updatedAt) || 0
        };
    },

    getLessonsSummary(subject, lessonList = []) {
        const totalCount = Array.isArray(lessonList) ? lessonList.length : 0;
        if (totalCount === 0) {
            return { completedCount: 0, inProgressCount: 0, totalCount: 0, percent: 0 };
        }
        let completedCount = 0;
        let inProgressCount = 0;
        let sumPercent = 0;
        lessonList.forEach((l) => {
            const prog = this.getLessonProgress(subject, l.period || l.id);
            sumPercent += prog.percent;
            if (prog.completed) completedCount++;
            else if (prog.percent > 0) inProgressCount++;
        });
        return {
            completedCount,
            inProgressCount,
            totalCount,
            percent: Math.round(sumPercent / totalCount)
        };
    },

    getLastVisited() {
        const data = this.getData();
        if (data.lastVisited && data.lastVisited.period) {
            return data.lastVisited;
        }
        try {
            const legacyRaw = localStorage.getItem(LEGACY_LAST_LESSON_KEY);
            if (!legacyRaw) return null;
            const legacy = JSON.parse(legacyRaw);
            if (!legacy || !legacy.period) return null;
            return {
                subject: legacy.subject || legacy.subjectId || 'math',
                week: legacy.week,
                period: String(legacy.period),
                title: legacy.title || `Tiết ${legacy.period}`,
                updatedAt: legacy.updatedAt || 0
            };
        } catch {
            return null;
        }
    },

    setLastVisited(info) {
        if (!info || !info.subject || !info.period) return null;
        const data = this.getData();
        const lastVisited = {
            subject: String(info.subject),
            week: info.week ?? '',
            period: String(info.period),
            title: String(info.title || `Tiết ${info.period}`),
            updatedAt: Date.now()
        };
        data.lastVisited = lastVisited;
        this.saveData(data);

        try {
            localStorage.setItem(LEGACY_LAST_LESSON_KEY, JSON.stringify({
                subjectId: lastVisited.subject,
                period: lastVisited.period,
                title: lastVisited.title,
                week: lastVisited.week,
                updatedAt: lastVisited.updatedAt
            }));
        } catch {
            // ignore storage quota errors
        }

        const uid = getAuthenticatedUid();
        if (uid) this.scheduleSyncToFirestore(uid);
        return lastVisited;
    },

    _updateLesson(subject, period, mutator) {
        if (!subject || period === undefined || period === null || period === '') {
            return { entry: emptyEntry(), justCompleted: false };
        }
        const key = this.getLessonKey(subject, period);
        const data = this.getData();
        const prev = data.lessons[key] ? { ...emptyEntry(), ...data.lessons[key] } : emptyEntry();
        const wasCompleted = computePercent(prev) >= 100;

        const next = { ...prev };
        mutator(next);
        next.practiceScore = clampScore(next.practiceScore);
        next.quizBestScore = clampScore(next.quizBestScore);
        next.percent = computePercent(next);
        next.completed = next.percent >= 100;
        next.updatedAt = Date.now();

        data.lessons[key] = next;
        this.saveData(data);

        const uid = getAuthenticatedUid();
        if (uid) this.scheduleSyncToFirestore(uid);

        return {
            entry: next,
            justCompleted: !wasCompleted && next.completed
        };
    },

    markStudyDone(subject, period) {
        return this._updateLesson(subject, period, (entry) => {
            entry.studyDone = true;
        });
    },

    recordPractice(subject, period, score) {
        const clean = clampScore(score);
        return this._updateLesson(subject, period, (entry) => {
            entry.practiceScore = Math.max(clampScore(entry.practiceScore), clean);
        });
    },

    recordQuiz(subject, period, score) {
        const clean = clampScore(score);
        return this._updateLesson(subject, period, (entry) => {
            entry.quizBestScore = Math.max(clampScore(entry.quizBestScore), clean);
        });
    },

    async syncFromFirestore(uid) {
        if (!uid) return null;
        try {
            const db = (typeof window !== 'undefined' && window.db) || (typeof firebase !== 'undefined' && firebase.firestore ? firebase.firestore() : null);
            if (!db) return null;

            const doc = await db.collection('student_progress').doc(uid).get();
            const localData = this.getData();
            if (!doc.exists) {
                if (Object.keys(localData.lessons).length > 0 || localData.lastVisited) {
                    this.scheduleSyncToFirestore(uid);
                }
                return localData;
            }

            const remote = doc.data() || {};
            const remoteLessons = remote.lessons && typeof remote.lessons === 'object' ? remote.lessons : {};
            const mergedLessons = { ...remoteLessons };

            for (const [k, localEntry] of Object.entries(localData.lessons)) {
                const remoteEntry = mergedLessons[k];
                if (!remoteEntry) {
                    mergedLessons[k] = localEntry;
                    continue;
                }
                const combined = {
                    studyDone: !!(localEntry.studyDone || remoteEntry.studyDone),
                    practiceScore: Math.max(clampScore(localEntry.practiceScore), clampScore(remoteEntry.practiceScore)),
                    quizBestScore: Math.max(clampScore(localEntry.quizBestScore), clampScore(remoteEntry.quizBestScore)),
                    updatedAt: Math.max(Number(localEntry.updatedAt) || 0, Number(remoteEntry.updatedAt) || 0)
                };
                combined.percent = computePercent(combined);
                combined.completed = combined.percent >= 100;
                mergedLessons[k] = combined;
            }

            const localLast = localData.lastVisited;
            const remoteLast = remote.lastVisited;
            let mergedLast = remoteLast || localLast || null;
            if (localLast && remoteLast) {
                mergedLast = (Number(localLast.updatedAt) || 0) >= (Number(remoteLast.updatedAt) || 0)
                    ? localLast
                    : remoteLast;
            }

            const merged = { lastVisited: mergedLast, lessons: mergedLessons };
            this.saveData(merged);
            return merged;
        } catch (e) {
            console.warn('[ProgressService] Sync from Firestore skipped:', e);
            return null;
        }
    },

    scheduleSyncToFirestore(uid) {
        if (!uid) return;
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(async () => {
            try {
                const db = (typeof window !== 'undefined' && window.db) || (typeof firebase !== 'undefined' && firebase.firestore ? firebase.firestore() : null);
                if (!db) return;
                const data = this.getData();
                await db.collection('student_progress').doc(uid).set({
                    uid,
                    lastVisited: data.lastVisited,
                    lessons: data.lessons,
                    updatedAt: Date.now()
                }, { merge: true });
            } catch (e) {
                console.warn('[ProgressService] Sync to Firestore failed:', e);
            }
        }, 1500);
    },

    triggerCelebration(lessonTitle, nextLesson = null) {
        if (typeof document === 'undefined') return;

        // 1. Confetti burst
        if (typeof window !== 'undefined' && typeof window.confetti === 'function') {
            try {
                window.confetti({ particleCount: 140, spread: 75, origin: { y: 0.65 } });
            } catch {
                // fallback below not required
            }
        } else {
            this._runCanvasConfetti();
        }

        // 2. Non-blocking completion banner
        const existing = document.getElementById('edurobot-celebration-banner');
        if (existing) existing.remove();
        if (celebrationDismissTimer) clearTimeout(celebrationDismissTimer);

        const banner = document.createElement('div');
        banner.id = 'edurobot-celebration-banner';
        banner.className = 'fixed bottom-20 md:bottom-6 right-4 z-[9999] max-w-sm bg-white dark:bg-slate-900 border-2 border-emerald-400 rounded-2xl shadow-2xl p-4 flex flex-col gap-3 animate-fade-in';

        const safeTitle = escapeText(lessonTitle || 'Tiết học');
        const nextBtnHtml = nextLesson && nextLesson.period
            ? `<button type="button" id="btn-celebration-next" class="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all active:scale-95">Sang tiết tiếp theo →</button>`
            : '';

        banner.innerHTML = `
            <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-2.5">
                    <div class="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 flex items-center justify-center text-xl shrink-0">🎉</div>
                    <div>
                        <p class="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Hoàn thành 100%!</p>
                        <p class="text-sm font-black text-slate-800 dark:text-white leading-snug">${safeTitle}</p>
                    </div>
                </div>
                <button type="button" id="btn-celebration-close" class="text-slate-400 hover:text-slate-700 dark:hover:text-white font-black text-sm px-1.5 py-0.5" aria-label="Đóng">✕</button>
            </div>
            ${nextBtnHtml}
        `;

        document.body.appendChild(banner);

        banner.querySelector('#btn-celebration-close')?.addEventListener('click', () => {
            banner.remove();
        });

        if (nextLesson && nextLesson.period) {
            banner.querySelector('#btn-celebration-next')?.addEventListener('click', () => {
                banner.remove();
                const targetSub = nextLesson.subject || (window.router && window.router.currentSubject) || 'math';
                if (window.router && typeof window.router.renderLesson === 'function') {
                    window.router.renderLesson(targetSub, String(nextLesson.period));
                }
            });
        }

        celebrationDismissTimer = setTimeout(() => {
            if (banner.parentNode) banner.remove();
        }, 9000);
    },

    _runCanvasConfetti() {
        try {
            const canvas = document.createElement('canvas');
            canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9998;';
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            document.body.appendChild(canvas);

            const ctx = canvas.getContext('2d');
            if (!ctx) {
                canvas.remove();
                return;
            }
            const colors = ['#2563eb', '#10b981', '#f59e0b', '#38bdf8', '#22c55e'];
            const particles = Array.from({ length: 70 }, () => ({
                x: canvas.width * (0.25 + Math.random() * 0.5),
                y: canvas.height * 0.65,
                vx: (Math.random() - 0.5) * 10,
                vy: -Math.random() * 11 - 4,
                size: 5 + Math.random() * 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * Math.PI * 2,
                vr: (Math.random() - 0.5) * 0.2
            }));

            const start = performance.now();
            const tick = (now) => {
                const elapsed = now - start;
                if (elapsed > 2500) {
                    canvas.remove();
                    return;
                }
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const alpha = Math.max(0, 1 - elapsed / 2500);
                ctx.globalAlpha = alpha;
                for (const p of particles) {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.28;
                    p.rot += p.vr;
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rot);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                    ctx.restore();
                }
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        } catch {
            // ignore canvas errors
        }
    }
};

if (typeof window !== 'undefined') {
    window.ProgressService = ProgressService;
}
