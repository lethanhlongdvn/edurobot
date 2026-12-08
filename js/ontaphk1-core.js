/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 (6 Môn) Core Engine
 * Dùng chung cho Trang chủ (ontaphocky1.html) và 6 trang con (ontap-*.html).
 */
(function () {
    'use strict';

    const MULTI_SESSION_TYPE = 'ontaphk1_multi';
    const LEGACY_MATH_SESSION_TYPE = 'ontaptoanhk1';
    const COLLECTION_NAME = 'game_sessions';
    const CLASS_LIST = ['5/1', '5/2', '5/3', '5/4', '5/5', '5/6', '5/7', '5/8'];
    const STORAGE_PREFIX = 'edurobot_ontaphk1_v1';
    const LEGACY_MATH_STORAGE_PREFIX = 'edurobot_ontaptoanhk1_v1';

    const SUBJECTS = [
        {
            id: 'toan',
            name: 'Toán học',
            shortName: 'Toán',
            icon: '📐',
            href: 'ontap-toan.html',
            color: 'blue',
            totalCount: 50,
            pointsPerEx: 2,
            partsCount: 5,
            desc: 'Cộng, trừ, nhân, chia số thập phân & Toán có lời văn, Hình học (50 bài × 2đ).'
        },
        {
            id: 'tiengviet',
            name: 'Tiếng Việt',
            shortName: 'Tiếng Việt',
            icon: '📖',
            href: 'ontap-tiengviet.html',
            color: 'rose',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Từ loại, đại từ, đồng nghĩa, đa nghĩa, dấu gạch ngang, kết từ, điệp ngữ & Đọc hiểu (25 bài × 4đ).'
        },
        {
            id: 'khoahoc',
            name: 'Khoa học',
            shortName: 'Khoa học',
            icon: '🔬',
            href: 'ontap-khoahoc.html',
            color: 'emerald',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Đất và bảo vệ đất, Hỗn hợp – dung dịch, Biến đổi chất, Năng lượng & Điện (25 bài × 4đ).'
        },
        {
            id: 'lichsudiali',
            name: 'Lịch sử và Địa lý',
            shortName: 'LS & ĐL',
            icon: '🗺️',
            href: 'ontap-lichsu-diali.html',
            color: 'amber',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Lãnh thổ, Thiên nhiên, Dân cư Việt Nam, Văn Lang – Âu Lạc đến Triều Lý – Trần (25 bài × 4đ).'
        },
        {
            id: 'congnghe',
            name: 'Công nghệ',
            shortName: 'Công nghệ',
            icon: '⚙️',
            href: 'ontap-congnghe.html',
            color: 'teal',
            totalCount: 20,
            pointsPerEx: 5,
            partsCount: 4,
            desc: 'Vai trò công nghệ, Nhà sáng chế, Thiết kế sản phẩm, Điện thoại & Tủ lạnh (20 bài × 5đ).'
        },
        {
            id: 'tienganh',
            name: 'Tiếng Anh',
            shortName: 'Tiếng Anh',
            icon: '🔤',
            href: 'ontap-tienganh.html',
            color: 'sky',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Units 1–10 Global Success: Từ vựng, Ngữ pháp, Hội thoại & Thì quá khứ đơn (25 bài × 4đ).'
        }
    ];

    const SUBJECT_MAP = new Map(SUBJECTS.map(s => [s.id, s]));

    const COLOR_STYLES = {
        blue: {
            hero: 'from-blue-600 to-sky-600 shadow-blue-200/60',
            pill: 'bg-blue-50 text-blue-700 border-blue-200',
            btn: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200',
            tabActive: 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200',
            bar: 'bg-blue-600',
            badgeNum: 'bg-blue-600',
            cardAccent: 'hover:border-blue-400'
        },
        rose: {
            hero: 'from-rose-600 to-orange-500 shadow-rose-200/60',
            pill: 'bg-rose-50 text-rose-700 border-rose-200',
            btn: 'bg-rose-600 hover:bg-rose-700 shadow-rose-200',
            tabActive: 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-200',
            bar: 'bg-rose-600',
            badgeNum: 'bg-rose-600',
            cardAccent: 'hover:border-rose-400'
        },
        emerald: {
            hero: 'from-emerald-600 to-teal-600 shadow-emerald-200/60',
            pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            btn: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200',
            tabActive: 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200',
            bar: 'bg-emerald-600',
            badgeNum: 'bg-emerald-600',
            cardAccent: 'hover:border-emerald-400'
        },
        amber: {
            hero: 'from-amber-600 to-orange-600 shadow-amber-200/60',
            pill: 'bg-amber-50 text-amber-800 border-amber-200',
            btn: 'bg-amber-600 hover:bg-amber-700 shadow-amber-200',
            tabActive: 'bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-200',
            bar: 'bg-amber-600',
            badgeNum: 'bg-amber-600',
            cardAccent: 'hover:border-amber-400'
        },
        teal: {
            hero: 'from-teal-600 to-cyan-600 shadow-teal-200/60',
            pill: 'bg-teal-50 text-teal-800 border-teal-200',
            btn: 'bg-teal-600 hover:bg-teal-700 shadow-teal-200',
            tabActive: 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-200',
            bar: 'bg-teal-600',
            badgeNum: 'bg-teal-600',
            cardAccent: 'hover:border-teal-400'
        },
        sky: {
            hero: 'from-sky-600 to-blue-600 shadow-sky-200/60',
            pill: 'bg-sky-50 text-sky-700 border-sky-200',
            btn: 'bg-sky-600 hover:bg-sky-700 shadow-sky-200',
            tabActive: 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-200',
            bar: 'bg-sky-600',
            badgeNum: 'bg-sky-600',
            cardAccent: 'hover:border-sky-400'
        }
    };

    // =========================================================================
    // TRẠNG THÁI DÙNG CHUNG
    // =========================================================================
    const state = {
        mode: 'home', // 'home' | 'subject'
        subjectConfig: null, // { subjectId, parts: [...] }
        allExercises: [],
        exerciseMap: new Map(),
        activeTab: 1,
        answers: {},
        bestScore: 0,
        bestCorrectCount: 0,
        bestPartScores: {},
        bestElapsedSeconds: 0,
        elapsedSeconds: 0,
        user: null,
        profile: null,
        loginMode: 'student',
        leaderboardClassFilter: 'ALL',
        leaderboardSubjectFilter: 'ALL', // used on Home page: 'ALL' or subjectId
        leaderboardRows: [], // array of session docs from Firestore
        leaderboardUnsub: null,
        homeUnsub: null,
        syncState: 'guest',
        saveDebounceTimer: null,
        cloudSubjectSummaries: {} // { [subjectId]: docData }
    };

    let timerInterval = null;

    // =========================================================================
    // TIỆN ÍCH CƠ BẢN
    // =========================================================================
    function safeHtml(str) {
        if (typeof window.escapeHTML === 'function') {
            return window.escapeHTML(str);
        }
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function formatSeconds(sec) {
        const total = Math.max(0, Math.floor(Number(sec) || 0));
        const m = Math.floor(total / 60);
        const s = total % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function getRankClassification(score, maxScore = 100) {
        const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
        if (pct >= 90) return { label: 'Xuất sắc', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200', emoji: '🌟' };
        if (pct >= 80) return { label: 'Giỏi', badge: 'bg-blue-100 text-blue-800 border-blue-200', emoji: '🏅' };
        if (pct >= 65) return { label: 'Khá', badge: 'bg-sky-100 text-sky-800 border-sky-200', emoji: '👍' };
        if (pct >= 50) return { label: 'Hoàn thành', badge: 'bg-amber-100 text-amber-800 border-amber-200', emoji: '📘' };
        return { label: 'Cần cố gắng', badge: 'bg-slate-100 text-slate-700 border-slate-200', emoji: '💪' };
    }

    function showToast(message, type = 'info') {
        let area = document.getElementById('toast-area');
        if (!area) {
            area = document.createElement('div');
            area.id = 'toast-area';
            area.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
            document.body.appendChild(area);
        }
        const styles = {
            success: 'bg-emerald-600 text-white border-emerald-700',
            error: 'bg-rose-600 text-white border-rose-700',
            warning: 'bg-amber-500 text-white border-amber-600',
            info: 'bg-slate-800 text-white border-slate-900'
        };
        const el = document.createElement('div');
        el.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-bold max-w-sm animate-pop ${styles[type] || styles.info}`;
        el.textContent = message;
        area.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(6px)';
            el.style.transition = 'all 0.2s ease';
            setTimeout(() => el.remove(), 220);
        }, 3200);
    }

    function parseNumericAnswer(rawInput) {
        if (rawInput === null || rawInput === undefined) return { valid: false, value: NaN };
        let cleaned = String(rawInput).trim().replace(/\s+/g, '');
        if (!cleaned) return { valid: false, value: NaN };
        cleaned = cleaned.replace(/,/g, '.');
        if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
            return { valid: false, value: NaN };
        }
        const num = Number(cleaned);
        if (!Number.isFinite(num)) return { valid: false, value: NaN };
        return { valid: true, value: num };
    }

    function normalizeTextAnswer(rawInput) {
        return String(rawInput ?? '')
            .trim()
            .toLowerCase()
            .replace(/[’‘`]/g, "'")
            .replace(/[.!?]+$/g, '')
            .replace(/\s+/g, ' ');
    }

    // =========================================================================
    // LƯU TRỮ CỤC BỘ & KẾ THỪA MÔN TOÁN CŨ
    // =========================================================================
    function getStorageKey(subjectId, uidOverride) {
        const uid = uidOverride !== undefined ? uidOverride : (state.user?.uid || 'guest');
        return `${STORAGE_PREFIX}_${subjectId}_${uid}`;
    }

    function loadSubjectLocalData(subjectId, uidOverride) {
        const uid = uidOverride !== undefined ? uidOverride : (state.user?.uid || 'guest');
        try {
            const raw = localStorage.getItem(getStorageKey(subjectId, uid));
            if (raw) return JSON.parse(raw);

            // Fallback kế thừa từ ontaptoanhk1.html cũ
            if (subjectId === 'toan') {
                const legacyRaw = localStorage.getItem(`${LEGACY_MATH_STORAGE_PREFIX}_${uid}`);
                if (legacyRaw) return JSON.parse(legacyRaw);
            }
        } catch (e) {
            return null;
        }
        return null;
    }

    function saveCurrentSubjectLocal() {
        if (state.mode !== 'subject' || !state.subjectConfig) return;
        const subjectId = state.subjectConfig.subjectId;
        try {
            const payload = {
                answers: state.answers,
                bestScore: state.bestScore,
                bestCorrectCount: state.bestCorrectCount,
                bestPartScores: state.bestPartScores,
                bestElapsedSeconds: state.bestElapsedSeconds,
                elapsedSeconds: state.elapsedSeconds,
                updatedAtMs: Date.now()
            };
            localStorage.setItem(getStorageKey(subjectId), JSON.stringify(payload));
        } catch (e) {
            console.warn('LocalStorage save failed:', e);
        }
    }

    function applySavedData(data, mergeHigher = true) {
        if (!data || typeof data !== 'object') return;
        if (data.answers && typeof data.answers === 'object') {
            Object.keys(data.answers).forEach((k) => {
                const incoming = data.answers[k];
                const existing = state.answers[k];
                if (!existing || !mergeHigher) {
                    state.answers[k] = incoming;
                } else if (!existing.isCorrect && incoming && incoming.isCorrect) {
                    state.answers[k] = incoming;
                }
            });
        }
        if (typeof data.bestScore === 'number') {
            state.bestScore = mergeHigher ? Math.max(state.bestScore, data.bestScore) : data.bestScore;
        }
        if (typeof data.bestCorrectCount === 'number') {
            state.bestCorrectCount = mergeHigher ? Math.max(state.bestCorrectCount, data.bestCorrectCount) : data.bestCorrectCount;
        }
        if (data.bestPartScores && typeof data.bestPartScores === 'object') {
            Object.keys(data.bestPartScores).forEach((pid) => {
                const v = Number(data.bestPartScores[pid]) || 0;
                state.bestPartScores[pid] = mergeHigher ? Math.max(state.bestPartScores[pid] || 0, v) : v;
            });
        }
        if (typeof data.bestElapsedSeconds === 'number' && data.bestElapsedSeconds > 0) {
            if (!state.bestElapsedSeconds || !mergeHigher) {
                state.bestElapsedSeconds = data.bestElapsedSeconds;
            } else {
                state.bestElapsedSeconds = Math.min(state.bestElapsedSeconds, data.bestElapsedSeconds);
            }
        }
        if (typeof data.elapsedSeconds === 'number' && data.elapsedSeconds > state.elapsedSeconds) {
            state.elapsedSeconds = data.elapsedSeconds;
        }
    }

    function computeSubjectMetrics() {
        const cfg = state.subjectConfig;
        if (!cfg) return null;
        const meta = SUBJECT_MAP.get(cfg.subjectId);
        const ptsPerEx = meta ? meta.pointsPerEx : Math.round(100 / state.allExercises.length);
        const partScores = {};
        const partCorrect = {};
        const partAttempted = {};
        const partMaxScores = {};
        let totalCorrect = 0;
        let totalAttempted = 0;

        for (const part of cfg.parts) {
            partScores[part.id] = 0;
            partCorrect[part.id] = 0;
            partAttempted[part.id] = 0;
            partMaxScores[part.id] = part.exercises.length * ptsPerEx;

            for (const ex of part.exercises) {
                const rec = state.answers[ex.id];
                if (rec && rec.checked) {
                    totalAttempted++;
                    partAttempted[part.id]++;
                    if (rec.isCorrect) {
                        totalCorrect++;
                        partCorrect[part.id]++;
                        partScores[part.id] += ptsPerEx;
                    }
                }
            }
        }

        const totalScore = Math.min(100, totalCorrect * ptsPerEx);

        if (totalScore > state.bestScore) {
            state.bestScore = totalScore;
            state.bestCorrectCount = totalCorrect;
            state.bestElapsedSeconds = state.elapsedSeconds;
            state.bestPartScores = { ...partScores };
        } else if (totalScore === state.bestScore && totalScore > 0) {
            if (!state.bestElapsedSeconds || (state.elapsedSeconds > 0 && state.elapsedSeconds < state.bestElapsedSeconds)) {
                state.bestElapsedSeconds = state.elapsedSeconds;
            }
            Object.keys(partScores).forEach((pid) => {
                state.bestPartScores[pid] = Math.max(state.bestPartScores[pid] || 0, partScores[pid]);
            });
        }

        return {
            totalScore,
            totalCorrect,
            totalAttempted,
            totalCount: state.allExercises.length,
            ptsPerEx,
            partScores,
            partCorrect,
            partAttempted,
            partMaxScores
        };
    }

    // =========================================================================
    // ĐỒNG BỘ FIRESTORE & BẢNG XẾP HẠNG
    // =========================================================================
    function updateSyncBadge(status) {
        state.syncState = status;
        const el = document.getElementById('sync-status-pill');
        if (!el) return;
        if (status === 'synced') {
            el.className = 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200';
            el.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500"></span> Đã lưu Cloud';
        } else if (status === 'syncing') {
            el.className = 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200';
            el.innerHTML = '<span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Đang đồng bộ...';
        } else if (status === 'error') {
            el.className = 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200';
            el.innerHTML = '<span class="w-2 h-2 rounded-full bg-rose-500"></span> Lỗi đồng bộ';
        } else {
            el.className = 'hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200';
            el.innerHTML = '<span class="w-2 h-2 rounded-full bg-slate-400"></span> Chế độ khách';
        }
    }

    function scheduleCloudSync(immediate = false) {
        saveCurrentSubjectLocal();
        if (!state.user || !window.db || state.mode !== 'subject') return;
        if (state.saveDebounceTimer) clearTimeout(state.saveDebounceTimer);
        if (immediate) {
            syncToFirestoreNow();
        } else {
            state.saveDebounceTimer = setTimeout(syncToFirestoreNow, 450);
        }
    }

    async function syncToFirestoreNow() {
        if (!state.user || !window.db || state.mode !== 'subject' || !state.subjectConfig) return;
        updateSyncBadge('syncing');

        const subjectId = state.subjectConfig.subjectId;
        const metrics = computeSubjectMetrics();
        const docId = `ontaphk1_${subjectId}_${state.user.uid}`;
        const role = state.profile?.role || 'student';
        const studentName = state.profile?.name || localStorage.getItem('eduMathName') || state.user.email?.split('@')[0] || 'Học sinh';
        const studentClass = state.profile?.studentClass || localStorage.getItem('eduMathClass') || '';
        const studentSchool = state.profile?.school || localStorage.getItem('eduMathSchool') || 'Tiểu học Đỗ Văn Nại';

        const compactAnswers = {};
        Object.keys(state.answers).forEach((k) => {
            const a = state.answers[k];
            if (a && (a.raw || a.checked)) {
                compactAnswers[k] = {
                    raw: String(a.raw || ''),
                    isCorrect: Boolean(a.isCorrect),
                    checked: Boolean(a.checked),
                    attempts: Number(a.attempts) || 0
                };
            }
        });

        const payload = {
            sessionType: MULTI_SESSION_TYPE,
            subjectId: subjectId,
            ownerUid: state.user.uid,
            role: role,
            studentName: studentName,
            studentClass: studentClass,
            studentSchool: studentSchool,
            email: state.profile?.email || state.user.email || '',
            score: metrics.totalScore,
            correctCount: metrics.totalCorrect,
            totalCount: metrics.totalCount,
            partScores: metrics.partScores,
            bestScore: state.bestScore,
            bestCorrectCount: state.bestCorrectCount,
            bestPartScores: state.bestPartScores,
            elapsedSeconds: state.elapsedSeconds,
            bestElapsedSeconds: state.bestElapsedSeconds || state.elapsedSeconds,
            answers: compactAnswers,
            updatedAtMs: Date.now(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        try {
            await window.db.collection(COLLECTION_NAME).doc(docId).set(payload, { merge: true });
            updateSyncBadge('synced');
        } catch (err) {
            console.error('Firestore sync error:', err);
            updateSyncBadge('error');
        }
    }

    async function loadSubjectSessionFromFirestore(uid) {
        if (!uid || !window.db || !state.subjectConfig) return;
        const subjectId = state.subjectConfig.subjectId;
        const docId = `ontaphk1_${subjectId}_${uid}`;
        try {
            const doc = await window.db.collection(COLLECTION_NAME).doc(docId).get();
            const guestData = loadSubjectLocalData(subjectId, 'guest');
            const userLocalData = loadSubjectLocalData(subjectId, uid);

            if (userLocalData) applySavedData(userLocalData, true);
            if (doc.exists) applySavedData(doc.data(), true);

            // Kiểm tra tài liệu cũ môn Toán nếu chưa có doc mới
            if (!doc.exists && subjectId === 'toan') {
                const legacyDoc = await window.db.collection(COLLECTION_NAME).doc(`${LEGACY_MATH_SESSION_TYPE}_${uid}`).get().catch(() => null);
                if (legacyDoc && legacyDoc.exists) {
                    applySavedData(legacyDoc.data(), true);
                }
            }

            if (guestData && Object.keys(guestData.answers || {}).length > 0) {
                applySavedData(guestData, true);
                localStorage.removeItem(getStorageKey(subjectId, 'guest'));
            }

            computeSubjectMetrics();
            saveCurrentSubjectLocal();
            renderSubjectPage();

            if (!doc.exists || (guestData && Object.keys(guestData.answers || {}).length > 0)) {
                syncToFirestoreNow();
            } else {
                updateSyncBadge('synced');
            }
        } catch (err) {
            console.warn('Could not load subject session:', err);
        }
    }

    function subscribeLeaderboardData() {
        if (!window.db) return;
        if (state.leaderboardUnsub) {
            state.leaderboardUnsub();
            state.leaderboardUnsub = null;
        }

        try {
            state.leaderboardUnsub = window.db
                .collection(COLLECTION_NAME)
                .where('sessionType', '==', MULTI_SESSION_TYPE)
                .onSnapshot((snap) => {
                    const rows = [];
                    snap.forEach((doc) => {
                        const d = doc.data() || {};
                        if (d.role && d.role !== 'student') return;
                        rows.push({
                            id: doc.id,
                            subjectId: d.subjectId || '',
                            ownerUid: d.ownerUid || '',
                            studentName: d.studentName || 'Học sinh',
                            studentClass: d.studentClass || 'Chưa xếp lớp',
                            studentSchool: d.studentSchool || '',
                            bestScore: Number(d.bestScore ?? d.score ?? 0),
                            bestCorrectCount: Number(d.bestCorrectCount ?? d.correctCount ?? 0),
                            totalCount: Number(d.totalCount || SUBJECT_MAP.get(d.subjectId)?.totalCount || 25),
                            bestPartScores: d.bestPartScores || d.partScores || {},
                            bestElapsedSeconds: Number(d.bestElapsedSeconds ?? d.elapsedSeconds ?? 0),
                            updatedAtMs: Number(d.updatedAtMs || 0)
                        });
                    });
                    state.leaderboardRows = rows;

                    if (state.user) {
                        const mySummaries = {};
                        rows.filter(r => r.ownerUid === state.user.uid).forEach(r => {
                            mySummaries[r.subjectId] = r;
                        });
                        state.cloudSubjectSummaries = mySummaries;
                    }

                    if (state.mode === 'home') {
                        renderHomeView();
                    } else if (state.activeTab === 'summary') {
                        renderSubjectLeaderboard();
                    }
                }, (err) => {
                    console.warn('Leaderboard snapshot error:', err);
                });
        } catch (err) {
            console.warn('Failed to subscribe leaderboard:', err);
        }
    }

    // =========================================================================
    // AUTHENTICATION MODAL & ACCOUNT BADGE (EDUROBOT)
    // =========================================================================
    function renderSharedAuthModalsIfMissing() {
        if (document.getElementById('login-modal')) return;

        const modalHtml = `
            <!-- MODAL: ĐĂNG NHẬP EDUROBOT -->
            <div id="login-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                <div class="bg-white rounded-3xl w-full max-w-md p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[92vh] overflow-y-auto animate-pop">
                    <button type="button" onclick="window.ontapCloseLoginModal()" aria-label="Đóng"
                        class="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-black flex items-center justify-center transition-colors">
                        ✕
                    </button>

                    <div class="text-center mb-6">
                        <div class="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-200">E</div>
                        <h2 class="text-xl sm:text-2xl font-black text-slate-900">Đăng nhập EduRobot</h2>
                        <p class="text-xs sm:text-sm font-medium text-slate-500 mt-1">Sử dụng tài khoản EduRobot để lưu điểm 6 môn và xếp hạng theo lớp</p>
                    </div>

                    <div class="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl mb-5">
                        <button type="button" id="modal-mode-student" onclick="window.ontapSwitchLoginMode('student')"
                            class="py-2.5 rounded-xl text-xs sm:text-sm font-black bg-blue-600 text-white shadow transition-all">
                            🎒 Học sinh
                        </button>
                        <button type="button" id="modal-mode-teacher" onclick="window.ontapSwitchLoginMode('teacher')"
                            class="py-2.5 rounded-xl text-xs sm:text-sm font-black text-slate-600 hover:text-slate-900 transition-all">
                            👩‍🏫 Giáo viên
                        </button>
                    </div>

                    <form id="modal-login-form" onsubmit="window.ontapHandleLogin(event)" class="space-y-4">
                        <div id="modal-student-field">
                            <label for="modal-student-username" class="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                Tên đăng nhập (viết liền không dấu)
                            </label>
                            <input type="text" id="modal-student-username" placeholder="VD: nguyenvanan51"
                                autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username"
                                class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none font-bold text-slate-900 text-base">
                        </div>

                        <div id="modal-teacher-field" class="hidden">
                            <label for="modal-teacher-email" class="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                Email Giáo viên / Admin
                            </label>
                            <input type="email" id="modal-teacher-email" placeholder="email@example.com" autocomplete="email"
                                class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none font-bold text-slate-900 text-base">
                        </div>

                        <div>
                            <label for="modal-password" class="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                                Mật khẩu
                            </label>
                            <div class="relative">
                                <input type="password" id="modal-password" placeholder="Nhập mật khẩu..." required minlength="6" autocomplete="current-password"
                                    class="w-full px-4 py-3 pr-12 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none font-bold text-slate-900 text-base">
                                <button type="button" onclick="window.ontapTogglePassword()" title="Hiện/ẩn mật khẩu"
                                    class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1">
                                    👁️
                                </button>
                            </div>
                        </div>

                        <div id="modal-login-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold"></div>

                        <button type="submit" id="modal-login-submit"
                            class="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-blue-200 transition-all active:scale-95">
                            Đăng nhập ngay
                        </button>
                    </form>

                    <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>Chưa có tài khoản?</span>
                        <a href="pages/auth.html?mode=register" data-edurobot-register class="text-blue-600 hover:text-blue-800 underline">Đăng ký tài khoản EduRobot →</a>
                    </div>
                </div>
            </div>

            <!-- MODAL: CHỌN LỚP -->
            <div id="class-picker-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                <div class="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 relative animate-pop">
                    <button type="button" onclick="window.ontapCloseClassPicker()"
                        class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-black flex items-center justify-center">
                        ✕
                    </button>
                    <h3 class="text-lg font-black text-slate-900 mb-1">Chọn lớp của em</h3>
                    <p class="text-xs text-slate-500 font-medium mb-4">Để hệ thống xếp hạng chính xác theo lớp học của em.</p>
                    <div class="grid grid-cols-4 gap-2 mb-4" id="class-picker-grid"></div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    function toStudentVirtualEmail(username) {
        const clean = String(username || '').trim().toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/[^a-z0-9]/g, '');
        return clean ? `${clean}@edurobot.app` : '';
    }

    function mapAuthError(err) {
        const msg = ((err?.code || '') + ' ' + (err?.message || '')).toLowerCase();
        if (msg.includes('invalid_login_credentials') || msg.includes('user-not-found') || msg.includes('wrong-password')) {
            return 'Tên đăng nhập / Email hoặc mật khẩu không chính xác.';
        }
        if (msg.includes('invalid-email')) return 'Địa chỉ email hoặc tên đăng nhập không hợp lệ.';
        if (msg.includes('network-request-failed')) return 'Lỗi kết nối mạng. Vui lòng kiểm tra internet và thử lại.';
        return err?.message || 'Đăng nhập thất bại.';
    }

    window.ontapOpenLoginModal = function () {
        renderSharedAuthModalsIfMissing();
        const modal = document.getElementById('login-modal');
        if (!modal) return;
        const lastUsername = localStorage.getItem('edurobot_last_student_username');
        const usernameInput = document.getElementById('modal-student-username');
        if (usernameInput && !usernameInput.value && lastUsername) {
            usernameInput.value = lastUsername;
        }
        const errEl = document.getElementById('modal-login-error');
        if (errEl) errEl.classList.add('hidden');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    window.ontapCloseLoginModal = function () {
        const modal = document.getElementById('login-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    window.ontapSwitchLoginMode = function (mode) {
        state.loginMode = mode;
        const sBtn = document.getElementById('modal-mode-student');
        const tBtn = document.getElementById('modal-mode-teacher');
        const sField = document.getElementById('modal-student-field');
        const tField = document.getElementById('modal-teacher-field');

        if (mode === 'student') {
            sBtn.className = 'py-2.5 rounded-xl text-xs sm:text-sm font-black bg-blue-600 text-white shadow transition-all';
            tBtn.className = 'py-2.5 rounded-xl text-xs sm:text-sm font-black text-slate-600 hover:text-slate-900 transition-all';
            sField.classList.remove('hidden');
            tField.classList.add('hidden');
        } else {
            tBtn.className = 'py-2.5 rounded-xl text-xs sm:text-sm font-black bg-blue-600 text-white shadow transition-all';
            sBtn.className = 'py-2.5 rounded-xl text-xs sm:text-sm font-black text-slate-600 hover:text-slate-900 transition-all';
            tField.classList.remove('hidden');
            sField.classList.add('hidden');
        }
    };

    window.ontapTogglePassword = function () {
        const inp = document.getElementById('modal-password');
        if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
    };

    window.ontapHandleLogin = async function (event) {
        event.preventDefault();
        const errEl = document.getElementById('modal-login-error');
        const submitBtn = document.getElementById('modal-login-submit');
        errEl.classList.add('hidden');

        if (!window.firebase || typeof firebase.auth !== 'function') {
            errEl.textContent = 'Hệ thống xác thực Firebase chưa sẵn sàng. Vui lòng tải lại trang.';
            errEl.classList.remove('hidden');
            return;
        }

        const password = document.getElementById('modal-password').value;
        let email = '';

        if (state.loginMode === 'student') {
            const username = document.getElementById('modal-student-username').value.trim();
            email = toStudentVirtualEmail(username);
            if (!email) {
                errEl.textContent = 'Em hãy nhập tên đăng nhập viết liền không dấu (VD: nguyenvanan51).';
                errEl.classList.remove('hidden');
                return;
            }
        } else {
            email = document.getElementById('modal-teacher-email').value.trim();
            if (!email) {
                errEl.textContent = 'Vui lòng nhập email Giáo viên.';
                errEl.classList.remove('hidden');
                return;
            }
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang đăng nhập...';

        try {
            if (typeof window.ensureLocalAuthPersistence === 'function') {
                await window.ensureLocalAuthPersistence();
            }
            const cred = await firebase.auth().signInWithEmailAndPassword(email, password);
            const user = cred.user;
            const profile = typeof window.resolveEduUserProfile === 'function'
                ? await window.resolveEduUserProfile(user)
                : null;

            if (!profile || profile.offlineError) {
                throw new Error('Không thể tải hồ sơ tài khoản từ hệ thống.');
            }
            if (state.loginMode === 'teacher' && !['teacher', 'admin', 'teacher-admin'].includes(profile.role)) {
                await firebase.auth().signOut();
                throw new Error('Tài khoản này không có quyền Giáo viên / Admin.');
            }
            if (!profile.approved) {
                await firebase.auth().signOut();
                throw new Error(profile.role === 'student'
                    ? 'Tài khoản học sinh đang tạm khóa. Hãy liên hệ Thầy/Cô.'
                    : 'Tài khoản Giáo viên chưa được Admin duyệt kích hoạt.');
            }

            if (typeof window.syncAuthProfileToStorage === 'function') {
                window.syncAuthProfileToStorage(profile);
            }

            window.ontapCloseLoginModal();
            showToast(`Xin chào ${profile.name}! Đăng nhập thành công.`, 'success');
        } catch (e) {
            errEl.textContent = mapAuthError(e);
            errEl.classList.remove('hidden');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Đăng nhập ngay';
        }
    };

    window.ontapLogout = async function () {
        if (!confirm('Bạn muốn đăng xuất để đổi tài khoản khác?')) return;
        try {
            if (typeof window.clearAuthStorage === 'function') {
                window.clearAuthStorage({ clearLastUsername: true });
            }
            if (window.firebase && typeof firebase.auth === 'function') {
                await firebase.auth().signOut();
            }
        } catch (e) {
            console.warn('Logout error:', e);
        }
    };

    window.ontapOpenClassPicker = function () {
        renderSharedAuthModalsIfMissing();
        const modal = document.getElementById('class-picker-modal');
        const grid = document.getElementById('class-picker-grid');
        if (!modal || !grid) return;

        grid.innerHTML = CLASS_LIST.map((cls) => {
            const selected = state.profile?.studentClass === cls;
            return `
                <button type="button" onclick="window.ontapSelectClass('${cls}')"
                    class="py-3 rounded-xl font-black text-sm border-2 transition-all ${selected ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-blue-500 hover:bg-blue-50'}">
                    ${cls}
                </button>
            `;
        }).join('');

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    window.ontapCloseClassPicker = function () {
        const modal = document.getElementById('class-picker-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    window.ontapSelectClass = async function (cls) {
        if (!state.profile) return;
        state.profile.studentClass = cls;
        localStorage.setItem('eduMathClass', cls);
        state.leaderboardClassFilter = cls;
        window.ontapCloseClassPicker();
        updateAuthUi();
        if (state.user && window.db) {
            try {
                await window.db.collection('users').doc(state.user.uid).update({ studentClass: cls }).catch(() => {});
            } catch (_) {}
        }
        if (state.mode === 'subject') {
            syncToFirestoreNow();
        } else {
            renderHomeView();
        }
        showToast(`Đã cập nhật lớp ${cls}!`, 'success');
    };

    function updateAuthUi() {
        const loggedOutEl = document.getElementById('auth-logged-out');
        const loggedInEl = document.getElementById('auth-logged-in');
        const guestBanner = document.getElementById('guest-banner');
        const badgeBox = document.getElementById('user-badge-box');
        const badgeIcon = document.getElementById('user-badge-icon');
        const badgeName = document.getElementById('user-badge-name');
        const badgeMeta = document.getElementById('user-badge-meta');
        const changeClassBtn = document.getElementById('btn-change-class-inline');

        if (state.user && state.profile) {
            if (loggedOutEl) loggedOutEl.classList.add('hidden');
            if (loggedInEl) {
                loggedInEl.classList.remove('hidden');
                loggedInEl.classList.add('flex');
            }
            if (guestBanner) guestBanner.classList.add('hidden');

            const isStaff = ['teacher', 'admin', 'teacher-admin'].includes(state.profile.role);
            if (isStaff) {
                if (badgeIcon) badgeIcon.textContent = state.profile.role === 'admin' ? '👑' : '👩‍🏫';
                if (badgeBox) badgeBox.className = 'flex items-center gap-1.5 sm:gap-2 bg-blue-50 border border-blue-200 text-blue-900 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl';
                if (badgeName) badgeName.textContent = state.profile.name || 'Giáo viên';
                if (badgeMeta) badgeMeta.textContent = state.profile.role === 'admin' ? 'Quản trị viên' : 'Giáo viên';
                if (changeClassBtn) changeClassBtn.classList.add('hidden');
            } else {
                if (badgeIcon) badgeIcon.textContent = '🎒';
                if (badgeBox) badgeBox.className = 'flex items-center gap-1.5 sm:gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl';
                if (badgeName) badgeName.textContent = state.profile.name || 'Học sinh';
                if (badgeMeta) badgeMeta.textContent = state.profile.studentClass ? `Lớp ${state.profile.studentClass}` : 'Chưa chọn lớp';
                if (changeClassBtn) {
                    if (!state.profile.studentClass) changeClassBtn.classList.remove('hidden');
                    else changeClassBtn.classList.add('hidden');
                }
            }
        } else {
            if (loggedOutEl) loggedOutEl.classList.remove('hidden');
            if (loggedInEl) {
                loggedInEl.classList.add('hidden');
                loggedInEl.classList.remove('flex');
            }
            if (guestBanner) guestBanner.classList.remove('hidden');
            updateSyncBadge('guest');
        }
        syncStickyTabsOffset();
    }

    // =========================================================================
    // TRANG CHỦ ĐA MÔN (ontaphocky1.html)
    // =========================================================================
    function computeLocalSummaryForSubject(subjectId) {
        const uid = state.user?.uid || 'guest';
        const localData = loadSubjectLocalData(subjectId, uid);
        const cloudData = state.cloudSubjectSummaries[subjectId] || null;

        let bestScore = 0;
        let correctCount = 0;
        let attemptedCount = 0;
        let elapsedSeconds = 0;

        const sources = [localData, cloudData].filter(Boolean);
        sources.forEach((src) => {
            const s = Number(src.bestScore ?? src.score ?? 0);
            if (s > bestScore) bestScore = s;
            const c = Number(src.bestCorrectCount ?? src.correctCount ?? 0);
            if (c > correctCount) correctCount = c;
            const t = Number(src.bestElapsedSeconds ?? src.elapsedSeconds ?? 0);
            if (t > 0 && (!elapsedSeconds || t < elapsedSeconds)) elapsedSeconds = t;

            if (src.answers && typeof src.answers === 'object') {
                const att = Object.values(src.answers).filter(a => a && a.checked).length;
                if (att > attemptedCount) attemptedCount = att;
            }
        });

        return { bestScore, correctCount, attemptedCount, elapsedSeconds };
    }

    function renderHomeView() {
        const root = document.getElementById('ontap-home-root');
        if (!root) return;

        let total600 = 0;
        let completedSubjects = 0;
        const subjectCardsHtml = SUBJECTS.map((sub) => {
            const style = COLOR_STYLES[sub.color] || COLOR_STYLES.blue;
            const stats = computeLocalSummaryForSubject(sub.id);
            total600 += stats.bestScore;
            if (stats.bestScore > 0 || stats.attemptedCount > 0) completedSubjects++;
            const pct = Math.min(100, Math.round(stats.bestScore));

            return `
                <article class="bg-white rounded-3xl border-2 border-slate-200 ${style.cardAccent} p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                    <div>
                        <div class="flex items-start justify-between gap-3 mb-3">
                            <div class="flex items-center gap-3">
                                <div class="w-12 h-12 rounded-2xl border ${style.pill} flex items-center justify-center text-2xl shadow-sm shrink-0">
                                    ${sub.icon}
                                </div>
                                <div>
                                    <h3 class="text-lg sm:text-xl font-black text-slate-900">${safeHtml(sub.name)}</h3>
                                    <div class="text-xs font-bold text-slate-500">${sub.partsCount} phần • ${sub.totalCount} bài × ${sub.pointsPerEx}đ</div>
                                </div>
                            </div>
                            <span class="px-2.5 py-1 rounded-xl text-xs font-black border ${style.pill}">
                                ${stats.bestScore}/100 đ
                            </span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">${safeHtml(sub.desc)}</p>
                    </div>

                    <div class="space-y-3 pt-2 border-t border-slate-100">
                        <div>
                            <div class="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5">
                                <span>Kỷ lục cá nhân</span>
                                <span class="text-slate-800 font-black">${stats.correctCount}/${sub.totalCount} bài đúng (${pct}%)</span>
                            </div>
                            <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                                <div class="h-full ${style.bar} rounded-full transition-all duration-500" style="width: ${pct}%;"></div>
                            </div>
                        </div>

                        <a href="${sub.href}"
                            class="w-full py-3 rounded-2xl ${style.btn} text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all active:scale-95">
                            <span>${stats.attemptedCount > 0 ? 'Tiếp tục ôn tập' : 'Vào ôn tập'}</span>
                            <span>→</span>
                        </a>
                    </div>
                </article>
            `;
        }).join('');

        const avg100 = Math.round(total600 / SUBJECTS.length);
        const overallRank = getRankClassification(total600, 600);

        root.innerHTML = `
            <!-- HERO TỔNG QUAN 6 MÔN -->
            <section class="bg-gradient-to-r from-blue-600 to-sky-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-blue-200/70 mb-7">
                <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div class="max-w-2xl">
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-black uppercase tracking-wider mb-3">
                            <span>🎓</span>
                            <span>Lớp 5 • Kết nối tri thức &amp; Global Success</span>
                        </div>
                        <h2 class="text-2xl sm:text-4xl font-black leading-tight">Cổng Ôn tập Học kì 1 — 6 Môn học</h2>
                        <p class="text-sm sm:text-base text-blue-50 font-medium mt-2">
                            Chọn một môn bên dưới để làm bài luyện tập từng phần, chấm điểm tự động thang 100 điểm/môn, lưu tiến độ bằng tài khoản EduRobot và thi đua xếp hạng theo lớp.
                        </p>
                    </div>
                    <div class="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
                        <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-2.5 sm:p-3.5 text-center">
                            <div class="text-[10px] sm:text-[11px] font-bold uppercase text-blue-100">Tổng 6 môn</div>
                            <div class="text-xl sm:text-3xl font-black mt-0.5">${total600}<span class="text-xs sm:text-sm font-bold text-blue-100">/600</span></div>
                        </div>
                        <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-2.5 sm:p-3.5 text-center">
                            <div class="text-[10px] sm:text-[11px] font-bold uppercase text-blue-100">Đã làm</div>
                            <div class="text-xl sm:text-3xl font-black mt-0.5">${completedSubjects}<span class="text-xs sm:text-sm font-bold text-blue-100">/6 môn</span></div>
                        </div>
                        <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-2.5 sm:p-3.5 text-center">
                            <div class="text-[10px] sm:text-[11px] font-bold uppercase text-blue-100">Trung bình</div>
                            <div class="text-xl sm:text-3xl font-black mt-0.5">${avg100}<span class="text-xs sm:text-sm font-bold text-blue-100"> đ</span></div>
                            <div class="text-[10px] font-extrabold text-blue-100 truncate">${overallRank.emoji} ${overallRank.label}</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- LƯỚI 6 MÔN HỌC -->
            <section class="mb-8">
                <div class="flex items-center justify-between gap-3 mb-4">
                    <div>
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900">Chọn môn ôn tập Học kì 1</h3>
                        <p class="text-xs sm:text-sm text-slate-500 font-medium">Mỗi môn là một trang ôn tập chuyên biệt chấm theo thang 100 điểm</p>
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    ${subjectCardsHtml}
                </div>
            </section>

            <!-- BẢNG XẾP HẠNG TỔNG HỢP THEO LỚP -->
            <section id="home-leaderboard-section" class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm"></section>
        `;

        renderHomeLeaderboard();
    }

    function aggregateHomeLeaderboardRows() {
        const subFilter = state.leaderboardSubjectFilter;
        const clsFilter = state.leaderboardClassFilter;

        if (subFilter !== 'ALL') {
            return state.leaderboardRows
                .filter(r => r.subjectId === subFilter && (clsFilter === 'ALL' || r.studentClass === clsFilter))
                .map(r => ({
                    ownerUid: r.ownerUid,
                    studentName: r.studentName,
                    studentClass: r.studentClass,
                    studentSchool: r.studentSchool,
                    score: r.bestScore,
                    maxScore: 100,
                    correctCount: r.bestCorrectCount,
                    totalCount: r.totalCount,
                    elapsedSeconds: r.bestElapsedSeconds,
                    subjectScores: { [r.subjectId]: r.bestScore },
                    updatedAtMs: r.updatedAtMs
                }))
                .sort((a, b) => (b.score - a.score) || (b.correctCount - a.correctCount) || ((a.elapsedSeconds || 999999) - (b.elapsedSeconds || 999999)));
        }

        // Tổng hợp 6 môn theo học sinh
        const byStudent = new Map();
        state.leaderboardRows.forEach((r) => {
            if (!r.ownerUid) return;
            if (clsFilter !== 'ALL' && r.studentClass !== clsFilter) return;

            if (!byStudent.has(r.ownerUid)) {
                byStudent.set(r.ownerUid, {
                    ownerUid: r.ownerUid,
                    studentName: r.studentName,
                    studentClass: r.studentClass,
                    studentSchool: r.studentSchool,
                    score: 0,
                    maxScore: 600,
                    correctCount: 0,
                    totalCount: 170,
                    elapsedSeconds: 0,
                    subjectScores: {},
                    updatedAtMs: 0
                });
            }
            const agg = byStudent.get(r.ownerUid);
            const prevSubScore = agg.subjectScores[r.subjectId] || 0;
            if (r.bestScore >= prevSubScore) {
                agg.score = agg.score - prevSubScore + r.bestScore;
                agg.subjectScores[r.subjectId] = r.bestScore;
            }
            agg.correctCount += r.bestCorrectCount;
            agg.elapsedSeconds += (r.bestElapsedSeconds || 0);
            if (r.studentName && r.studentName !== 'Học sinh') agg.studentName = r.studentName;
            if (r.studentClass && r.studentClass !== 'Chưa xếp lớp') agg.studentClass = r.studentClass;
            if (r.updatedAtMs > agg.updatedAtMs) agg.updatedAtMs = r.updatedAtMs;
        });

        return Array.from(byStudent.values())
            .sort((a, b) => (b.score - a.score) || (b.correctCount - a.correctCount) || ((a.elapsedSeconds || 999999) - (b.elapsedSeconds || 999999)));
    }

    function renderHomeLeaderboard() {
        const sec = document.getElementById('home-leaderboard-section');
        if (!sec) return;

        const clsFilter = state.leaderboardClassFilter;
        const subFilter = state.leaderboardSubjectFilter;
        const isTeacher = ['teacher', 'admin', 'teacher-admin'].includes(state.profile?.role);

        const subjectTabsHtml = [
            { id: 'ALL', label: '🏆 Tổng 6 môn (/600)' },
            ...SUBJECTS.map(s => ({ id: s.id, label: `${s.icon} ${s.shortName}` }))
        ].map((item) => {
            const active = subFilter === item.id;
            return `
                <button type="button" onclick="window.ontapSetHomeSubjectFilter('${item.id}')"
                    class="px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${active ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'}">
                    ${safeHtml(item.label)}
                </button>
            `;
        }).join('');

        const classButtonsHtml = ['ALL', ...CLASS_LIST].map((cls) => {
            const active = clsFilter === cls;
            const label = cls === 'ALL' ? 'Toàn khối 5' : `Lớp ${cls}`;
            return `
                <button type="button" onclick="window.ontapSetClassFilter('${cls}')"
                    class="px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${active ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:text-blue-700'}">
                    ${label}
                </button>
            `;
        }).join('');

        const rows = aggregateHomeLeaderboardRows();
        const myIndex = state.user ? rows.findIndex(r => r.ownerUid === state.user.uid) : -1;

        const myRankBanner = state.user && state.profile?.role === 'student'
            ? (myIndex >= 0
                ? `<div class="mb-5 p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-blue-900">
                        <span>🎯 Thứ hạng của em: <strong class="text-lg text-blue-700">Hạng #${myIndex + 1}</strong> / ${rows.length} học sinh</span>
                        <span>Điểm xếp hạng: <strong class="text-emerald-700">${rows[myIndex].score}/${rows[myIndex].maxScore}</strong></span>
                   </div>`
                : `<div class="mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600">
                        Em chưa có điểm ở mục lọc này. Hãy vào làm một môn bất kì để ghi danh lên bảng xếp hạng nhé!
                   </div>`)
            : '';

        const tableRowsHtml = rows.length > 0
            ? rows.map((r, idx) => {
                const rank = idx + 1;
                const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}`;
                const isMe = state.user && r.ownerUid === state.user.uid;
                const clsInfo = getRankClassification(r.score, r.maxScore);

                const subCells = subFilter === 'ALL'
                    ? SUBJECTS.map(s => `<td class="px-2 py-3 text-center text-xs font-bold text-slate-600 hidden lg:table-cell">${Number(r.subjectScores[s.id] || 0)}</td>`).join('')
                    : '';

                return `
                    <tr class="border-b border-slate-100 ${isMe ? 'bg-blue-50/70' : 'hover:bg-slate-50'} transition-colors">
                        <td class="px-3 py-3 text-center font-black text-sm text-slate-700">${medal}</td>
                        <td class="px-3 py-3">
                            <div class="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                                <span>${safeHtml(r.studentName)}</span>
                                ${isMe ? '<span class="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-black">Bạn</span>' : ''}
                            </div>
                            <div class="text-[11px] font-semibold text-slate-500">${safeHtml(r.studentSchool || '')}</div>
                        </td>
                        <td class="px-3 py-3 text-center">
                            <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-black">${safeHtml(r.studentClass)}</span>
                        </td>
                        ${subCells}
                        <td class="px-3 py-3 text-center font-black text-base text-blue-700">${r.score}<span class="text-xs text-slate-400">/${r.maxScore}</span></td>
                        <td class="px-3 py-3 text-center text-xs font-bold text-emerald-700">${r.correctCount}/${r.totalCount}</td>
                        <td class="px-3 py-3 text-center text-xs font-bold text-slate-600 tabular-nums">${formatSeconds(r.elapsedSeconds)}</td>
                        <td class="px-3 py-3 text-center">
                            <span class="px-2 py-0.5 rounded-full text-[11px] font-black border ${clsInfo.badge}">${clsInfo.label}</span>
                        </td>
                    </tr>
                `;
            }).join('')
            : `<tr><td colspan="13" class="text-center py-10 text-slate-400 font-bold text-sm">Chưa có học sinh nào ghi điểm ở mục này.</td></tr>`;

        const subHeaders = subFilter === 'ALL'
            ? SUBJECTS.map(s => `<th class="px-2 py-3 text-center hidden lg:table-cell" title="${safeHtml(s.name)}">${s.icon} ${safeHtml(s.shortName)}</th>`).join('')
            : '';

        sec.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                    <h3 class="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                        <span>🏆</span>
                        <span>Bảng xếp hạng ôn tập theo lớp</span>
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Theo dõi thứ hạng tổng hợp cả 6 môn (/600) hoặc lọc riêng từng môn</p>
                </div>
                ${isTeacher ? `
                    <button type="button" onclick="window.ontapExportExcel()"
                        class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                        📊 Xuất Excel
                    </button>
                ` : ''}
            </div>

            <div class="flex flex-wrap gap-2 mb-3">${subjectTabsHtml}</div>
            <div class="flex flex-wrap gap-1.5 mb-5">${classButtonsHtml}</div>
            ${myRankBanner}

            <div class="overflow-x-auto rounded-2xl border border-slate-200">
                <table class="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                        <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                            <th class="px-3 py-3 text-center w-14">Hạng</th>
                            <th class="px-3 py-3">Học sinh</th>
                            <th class="px-3 py-3 text-center">Lớp</th>
                            ${subHeaders}
                            <th class="px-3 py-3 text-center">Điểm</th>
                            <th class="px-3 py-3 text-center">Số câu đúng</th>
                            <th class="px-3 py-3 text-center">Thời gian</th>
                            <th class="px-3 py-3 text-center">Xếp loại</th>
                        </tr>
                    </thead>
                    <tbody>${tableRowsHtml}</tbody>
                </table>
            </div>
        `;
    }

    // =========================================================================
    // TRANG CON MỖI MÔN (ontap-*.html)
    // =========================================================================
    function getLevelBadge(level) {
        if (level === 'Cơ bản') {
            return '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-50 text-sky-700 border border-sky-200">Cơ bản</span>';
        }
        if (level === 'Vận dụng') {
            return '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-blue-50 text-blue-700 border border-blue-200">Vận dụng</span>';
        }
        return '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-50 text-amber-800 border border-amber-200">Nâng cao</span>';
    }

    function renderExerciseCard(ex) {
        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const ptsPerEx = meta ? meta.pointsPerEx : 4;
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const rec = state.answers[ex.id] || { raw: '', isCorrect: false, checked: false };
        const qType = ex.type || 'number';

        let statusBadge = '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500">Chưa làm</span>';
        let cardBorder = 'border-slate-200';
        if (rec.checked && rec.isCorrect) {
            statusBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-200">✓ +${ptsPerEx} điểm</span>`;
            cardBorder = 'border-emerald-300';
        } else if (rec.checked && !rec.isCorrect) {
            statusBadge = '<span class="px-2.5 py-1 rounded-full text-xs font-black bg-rose-100 text-rose-700 border border-rose-200">✕ Thử lại</span>';
            cardBorder = 'border-rose-300';
        }

        let feedbackHtml = '';
        if (rec.checked && rec.isCorrect) {
            feedbackHtml = `
                <div class="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 animate-pop">
                    <div class="flex items-center gap-2 font-black text-sm text-emerald-800 mb-1.5">
                        <span>🌟</span>
                        <span>Chính xác! Đáp án: ${safeHtml(ex.displayAnswer || ex.answer)}${ex.unit ? ' ' + safeHtml(ex.unit) : ''}</span>
                    </div>
                    <div class="text-sm font-medium leading-relaxed text-emerald-900">${ex.solution}</div>
                </div>
            `;
        } else if (rec.checked && !rec.isCorrect) {
            feedbackHtml = `
                <div class="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 animate-pop">
                    <div class="flex items-center gap-2 font-black text-sm text-amber-800 mb-1.5">
                        <span>💡</span>
                        <span>Gợi ý cách làm (em hãy sửa lại đáp án rồi bấm E nhé):</span>
                    </div>
                    <div class="text-sm font-medium leading-relaxed text-amber-950">${ex.guidance}</div>
                </div>
            `;
        }

        let bodyHtml = '';
        if (qType === 'mcq') {
            const selectedKey = String(rec.raw || '').toUpperCase();
            const optionsHtml = (ex.options || []).map((opt) => {
                const isSelected = selectedKey === opt.key;
                let optClass = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300';
                if (isSelected) {
                    if (rec.checked && rec.isCorrect) {
                        optClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200';
                    } else if (rec.checked && !rec.isCorrect) {
                        optClass = 'bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-200';
                    } else {
                        optClass = 'bg-blue-50 border-blue-600 text-blue-900 ring-2 ring-blue-200';
                    }
                }
                return `
                    <button type="button"
                        data-ex-id="${ex.id}"
                        data-opt-key="${safeHtml(opt.key)}"
                        onclick="window.ontapSelectMcq(${ex.id}, '${safeHtml(opt.key)}')"
                        class="text-left p-3.5 sm:p-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all flex items-start gap-3 ${optClass}">
                        <span class="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center font-black text-xs ${isSelected ? 'bg-blue-600 text-white' : 'bg-white border border-slate-300 text-slate-700'}">
                            ${safeHtml(opt.key)}
                        </span>
                        <span class="leading-snug">${safeHtml(opt.text)}</span>
                    </button>
                `;
            }).join('');

            bodyHtml = `
                <div class="space-y-4">
                    ${ex.tag ? `<div class="inline-block px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-extrabold uppercase tracking-wide">${safeHtml(ex.tag)}</div>` : ''}
                    ${ex.passage ? `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-700 font-medium leading-relaxed whitespace-pre-line">${safeHtml(ex.passage)}</div>` : ''}
                    <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${optionsHtml}</div>
                    <div class="flex justify-end pt-1">
                        <button type="button" onclick="window.ontapCheckSingle(${ex.id})" title="Kiểm tra Bài ${ex.id}"
                            class="px-5 py-2.5 rounded-2xl ${style.btn} text-white font-black text-base shadow-md transition-all active:scale-95 flex items-center gap-2">
                            <span>E</span>
                            <span class="text-xs font-extrabold uppercase tracking-wider">Chấm bài</span>
                        </button>
                    </div>
                </div>
            `;
        } else if (qType === 'text' || ex.layout === 'word') {
            const inputStateClass = rec.checked ? (rec.isCorrect ? 'is-correct' : 'is-wrong') : '';
            const widthPx = Math.min(320, Math.max(150, String(rec.raw || '').length * 14 + 48));
            const labelText = ex.inputLabel || 'Đáp án:';
            const placeholderText = qType === 'text' ? (ex.placeholder || 'Nhập câu trả lời...') : 'Nhập số...';

            bodyHtml = `
                <div class="space-y-4">
                    ${ex.tag ? `<div class="inline-block px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-extrabold uppercase tracking-wide">${safeHtml(ex.tag)}</div>` : ''}
                    ${ex.passage ? `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-700 font-medium leading-relaxed whitespace-pre-line">${safeHtml(ex.passage)}</div>` : ''}
                    <p class="text-base sm:text-xl font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    ${ex.svg ? `<div class="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 flex justify-center">${ex.svg}</div>` : ''}
                    <div class="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <span class="text-sm sm:text-base font-black text-slate-700">${safeHtml(labelText)}</span>
                            <input type="text"
                                id="input-ex-${ex.id}"
                                data-ex-id="${ex.id}"
                                value="${safeHtml(rec.raw || '')}"
                                oninput="window.ontapAutoResizeInput(this)"
                                onkeydown="window.ontapInputKeydown(event, ${ex.id})"
                                inputmode="${qType === 'number' ? 'decimal' : 'text'}"
                                placeholder="${safeHtml(placeholderText)}"
                                style="width: ${widthPx}px;"
                                class="olm-input px-4 py-2.5 rounded-xl border-2 border-blue-200 bg-blue-50/40 text-lg sm:text-xl font-black text-blue-700 text-center placeholder:text-slate-400 placeholder:text-sm placeholder:font-semibold ${inputStateClass}">
                            ${ex.unit ? `<span class="text-base sm:text-xl font-black text-slate-700">${safeHtml(ex.unit)}</span>` : ''}
                        </div>
                        <button type="button" onclick="window.ontapCheckSingle(${ex.id})" title="Kiểm tra Bài ${ex.id}"
                            class="px-5 py-3 rounded-2xl ${style.btn} text-white font-black text-base sm:text-lg shadow-md transition-all active:scale-95 flex items-center gap-2 shrink-0">
                            <span>E</span>
                            <span class="text-xs font-extrabold uppercase tracking-wider">Chấm bài</span>
                        </button>
                    </div>
                </div>
            `;
        } else {
            // Numeric expression (Toán phần 1-4): câu dài tự xuống dòng trên mobile, câu ngắn giữ ô nhập sát dấu =
            const inputStateClass = rec.checked ? (rec.isCorrect ? 'is-correct' : 'is-wrong') : '';
            const widthPx = Math.min(240, Math.max(115, String(rec.raw || '').length * 15 + 42));
            const isLongPrompt = String(ex.prompt || '').length > 26;

            if (isLongPrompt) {
                bodyHtml = `
                    <div class="space-y-3.5">
                        <p class="text-base sm:text-xl font-black text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                            <div class="flex items-center gap-2.5 flex-wrap">
                                <span class="text-sm sm:text-base font-black text-slate-600">Kết quả:</span>
                                <input type="text"
                                    id="input-ex-${ex.id}"
                                    data-ex-id="${ex.id}"
                                    value="${safeHtml(rec.raw || '')}"
                                    oninput="window.ontapAutoResizeInput(this)"
                                    onkeydown="window.ontapInputKeydown(event, ${ex.id})"
                                    inputmode="decimal"
                                    placeholder="?"
                                    style="width: ${widthPx}px;"
                                    class="olm-input shrink-0 px-3 py-2 rounded-xl border-2 border-blue-200 bg-blue-50/40 text-xl sm:text-2xl font-black text-blue-700 text-center placeholder:text-slate-400 ${inputStateClass}">
                                ${ex.unit ? `<span class="text-base sm:text-xl font-black text-slate-700">${safeHtml(ex.unit)}</span>` : ''}
                            </div>
                            <button type="button" onclick="window.ontapCheckSingle(${ex.id})" title="Kiểm tra Bài ${ex.id}"
                                class="px-4 sm:px-5 py-2.5 rounded-2xl ${style.btn} text-white font-black text-base sm:text-lg shadow-md transition-all active:scale-95 flex items-center gap-2 shrink-0 ml-auto">
                                <span>E</span>
                                <span class="text-xs font-extrabold uppercase tracking-wider">Chấm</span>
                            </button>
                        </div>
                    </div>
                `;
            } else {
                bodyHtml = `
                    <div class="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                        <div class="flex flex-nowrap items-center gap-2.5 sm:gap-3 overflow-x-auto py-1 max-w-full">
                            <span class="text-lg sm:text-2xl font-black text-slate-800 whitespace-nowrap">${safeHtml(ex.prompt)}</span>
                            <input type="text"
                                id="input-ex-${ex.id}"
                                data-ex-id="${ex.id}"
                                value="${safeHtml(rec.raw || '')}"
                                oninput="window.ontapAutoResizeInput(this)"
                                onkeydown="window.ontapInputKeydown(event, ${ex.id})"
                                inputmode="decimal"
                                placeholder="?"
                                style="width: ${widthPx}px;"
                                class="olm-input shrink-0 px-3 py-2 rounded-xl border-2 border-blue-200 bg-blue-50/40 text-xl sm:text-2xl font-black text-blue-700 text-center placeholder:text-slate-400 ${inputStateClass}">
                            ${ex.unit ? `<span class="text-lg sm:text-2xl font-black text-slate-700 whitespace-nowrap">${safeHtml(ex.unit)}</span>` : ''}
                        </div>
                        <button type="button" onclick="window.ontapCheckSingle(${ex.id})" title="Kiểm tra Bài ${ex.id}"
                            class="px-4 sm:px-5 py-2.5 rounded-2xl ${style.btn} text-white font-black text-base sm:text-lg shadow-md transition-all active:scale-95 flex items-center gap-2 shrink-0 ml-auto">
                            <span>E</span>
                            <span class="text-xs font-extrabold uppercase tracking-wider">Chấm</span>
                        </button>
                    </div>
                `;
            }
        }

        return `
            <article id="card-ex-${ex.id}" class="bg-white rounded-2xl sm:rounded-3xl border-2 ${cardBorder} p-4 sm:p-6 shadow-sm transition-colors">
                <div class="flex items-center justify-between gap-2 mb-3">
                    <div class="flex items-center gap-2.5 flex-wrap">
                        <span class="w-8 h-8 rounded-xl ${style.badgeNum} text-white font-black text-sm flex items-center justify-center shadow-sm">${ex.id}</span>
                        <span class="text-sm font-black text-slate-700 uppercase tracking-wide">Bài ${ex.id}</span>
                        ${getLevelBadge(ex.level)}
                        <span class="text-xs font-bold text-slate-400">(${ptsPerEx} điểm)</span>
                    </div>
                    <div id="status-ex-${ex.id}">${statusBadge}</div>
                </div>
                ${bodyHtml}
                <div id="feedback-ex-${ex.id}">${feedbackHtml}</div>
            </article>
        `;
    }

    function updateExerciseCardDom(exId) {
        const ex = state.exerciseMap.get(exId);
        const oldCard = document.getElementById(`card-ex-${exId}`);
        if (!ex || !oldCard) return;
        const wrapper = document.createElement('div');
        wrapper.innerHTML = renderExerciseCard(ex);
        oldCard.replaceWith(wrapper.firstElementChild);
    }

    function updateSubjectHeaderAndTabs() {
        const metrics = computeSubjectMetrics();
        if (!metrics) return;

        const scoreEl = document.getElementById('header-score');
        const correctEl = document.getElementById('header-correct');
        const attemptedEl = document.getElementById('progress-attempted');
        const progCorrectEl = document.getElementById('progress-correct');
        const bestEl = document.getElementById('progress-best');
        const barEl = document.getElementById('overall-progress-bar');
        const rankTagEl = document.getElementById('overall-rank-tag');

        if (scoreEl) scoreEl.textContent = `${metrics.totalScore}/100`;
        if (correctEl) correctEl.textContent = `${metrics.totalCorrect}/${metrics.totalCount} câu`;
        if (attemptedEl) attemptedEl.textContent = `${metrics.totalAttempted}/${metrics.totalCount}`;
        if (progCorrectEl) progCorrectEl.textContent = `${metrics.totalCorrect}/${metrics.totalCount}`;
        if (bestEl) bestEl.textContent = `${state.bestScore}/100`;
        if (barEl) barEl.style.width = `${Math.round((metrics.totalCorrect / metrics.totalCount) * 100)}%`;

        if (rankTagEl) {
            if (metrics.totalAttempted === 0) {
                rankTagEl.className = 'px-2.5 py-0.5 rounded-full text-xs font-black bg-slate-100 text-slate-600';
                rankTagEl.textContent = 'Chưa làm bài';
            } else {
                const cls = getRankClassification(metrics.totalScore);
                rankTagEl.className = `px-2.5 py-0.5 rounded-full text-xs font-black border ${cls.badge}`;
                rankTagEl.textContent = `${cls.emoji} ${cls.label}`;
            }
        }

        renderSubjectTabs();
    }

    function renderSubjectTabs() {
        const tabsEl = document.getElementById('part-tabs');
        if (!tabsEl || !state.subjectConfig) return;
        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const metrics = computeSubjectMetrics();

        const partTabHtml = state.subjectConfig.parts.map((p) => {
            const isActive = state.activeTab === p.id;
            const pScore = metrics.partScores[p.id] || 0;
            const pMax = metrics.partMaxScores[p.id] || 20;
            const inactiveCls = 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700';
            const badgeCls = isActive ? 'bg-white/20 text-white' : (pScore === pMax ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200/80 text-slate-700');

            return `
                <button type="button" onclick="window.ontapSwitchTab(${p.id})"
                    class="shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-extrabold transition-all ${isActive ? style.tabActive : inactiveCls}">
                    <span>${safeHtml(p.shortTitle)}</span>
                    <span class="px-2 py-0.5 rounded-lg text-[11px] font-black ${badgeCls}">${pScore}/${pMax}</span>
                </button>
            `;
        }).join('');

        const isSummary = state.activeTab === 'summary';
        const summaryBtn = `
            <button type="button" onclick="window.ontapSwitchTab('summary')"
                class="shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-black transition-all ${isSummary ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'}">
                <span>🏆</span>
                <span>Tổng kết &amp; Xếp hạng</span>
            </button>
        `;

        tabsEl.innerHTML = partTabHtml + summaryBtn;
    }

    function renderActiveSubjectPart() {
        const container = document.getElementById('part-container');
        if (!container || !state.subjectConfig) return;

        if (state.activeTab === 'summary') {
            renderSubjectSummaryAndRanking(container);
            return;
        }

        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const parts = state.subjectConfig.parts;
        const part = parts.find(p => p.id === state.activeTab) || parts[0];
        const metrics = computeSubjectMetrics();
        const partScore = metrics.partScores[part.id] || 0;
        const partMax = metrics.partMaxScores[part.id] || 20;
        const partCorrect = metrics.partCorrect[part.id] || 0;
        const partIdx = parts.findIndex(p => p.id === part.id);
        const nextTab = partIdx < parts.length - 1 ? parts[partIdx + 1].id : 'summary';
        const nextLabel = partIdx < parts.length - 1 ? `Chuyển sang Phần ${partIdx + 2} →` : 'Xem Tổng kết & Xếp hạng 🏆';

        container.innerHTML = `
            <div class="bg-gradient-to-r ${style.hero} rounded-3xl p-5 sm:p-7 text-white shadow-lg">
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <div class="text-xs font-extrabold uppercase tracking-widest text-white/80 mb-1">Chuyên đề ${partIdx + 1} / ${parts.length} • ${part.exercises.length} bài tập</div>
                        <h2 class="text-xl sm:text-2xl font-black">${safeHtml(part.title)}</h2>
                        <p class="text-xs sm:text-sm text-white/90 font-medium mt-1">${safeHtml(part.subtitle)}</p>
                    </div>
                    <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl px-4 py-2.5 text-center shrink-0">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-white/80">Điểm phần này</div>
                        <div class="text-2xl font-black">${partScore} / ${partMax}</div>
                        <div class="text-[11px] font-bold text-white/90">Đúng ${partCorrect}/${part.exercises.length} bài</div>
                    </div>
                </div>
            </div>

            <div class="space-y-4">
                ${part.exercises.map(renderExerciseCard).join('')}
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                <div class="flex flex-wrap items-center gap-2.5">
                    <button type="button" onclick="window.ontapCheckAllInPart(${part.id})"
                        class="px-5 py-3 rounded-xl ${style.btn} text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all active:scale-95">
                        ✓ Chấm tất cả câu đã làm (Phần ${partIdx + 1})
                    </button>
                    ${partIdx > 0 ? `
                        <button type="button" onclick="window.ontapSwitchTab(${parts[partIdx - 1].id})"
                            class="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition-colors">
                            ← Phần ${partIdx}
                        </button>
                    ` : ''}
                </div>
                <button type="button" onclick="window.ontapSwitchTab(${typeof nextTab === 'string' ? `'${nextTab}'` : nextTab})"
                    class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-emerald-200 transition-all active:scale-95 ml-auto">
                    ${nextLabel}
                </button>
            </div>
        `;
    }

    function renderSubjectSummaryAndRanking(container) {
        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const metrics = computeSubjectMetrics();
        const clsInfo = getRankClassification(metrics.totalScore);

        const partRowsHtml = state.subjectConfig.parts.map((p) => {
            const s = metrics.partScores[p.id] || 0;
            const maxS = metrics.partMaxScores[p.id] || 20;
            const c = metrics.partCorrect[p.id] || 0;
            const pct = maxS > 0 ? Math.round((s / maxS) * 100) : 0;
            return `
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-sm font-black text-slate-800">${safeHtml(p.shortTitle)}</span>
                        <button type="button" onclick="window.ontapSwitchTab(${p.id})" class="text-xs font-bold text-blue-600 hover:underline">Xem lại →</button>
                    </div>
                    <div class="flex items-baseline justify-between">
                        <span class="text-2xl font-black text-blue-700">${s}<span class="text-sm text-slate-400 font-bold">/${maxS} đ</span></span>
                        <span class="text-xs font-bold text-emerald-700">${c}/${p.exercises.length} câu đúng</span>
                    </div>
                    <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div class="h-full bg-blue-600 rounded-full" style="width: ${pct}%;"></div>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <section class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm">
                <div class="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                        <div class="text-xs font-black uppercase tracking-widest text-blue-600 mb-1">Báo cáo kết quả môn ${safeHtml(meta?.name || '')}</div>
                        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Tổng kết bài ôn tập HK1</h2>
                        <p class="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                            ${state.user
                                ? `Học sinh: <strong>${safeHtml(state.profile?.name || 'Học sinh')}</strong> • Lớp: <strong>${safeHtml(state.profile?.studentClass || 'Chưa chọn lớp')}</strong>`
                                : 'Em đang làm ở chế độ Khách. Đăng nhập để ghi nhận điểm chính thức lên Bảng xếp hạng.'}
                        </p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <a href="ontaphocky1.html"
                            class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-black uppercase tracking-wider transition-colors">
                            🏠 Về cổng 6 môn
                        </a>
                        ${state.user ? `
                            <button type="button" onclick="window.ontapSyncNow()"
                                class="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                                ☁️ Lưu điểm lên Cloud
                            </button>
                        ` : `
                            <button type="button" onclick="window.ontapOpenLoginModal()"
                                class="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                                🔑 Đăng nhập để lưu hạng
                            </button>
                        `}
                        <button type="button" onclick="window.ontapResetSubject()"
                            class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 text-xs font-black uppercase tracking-wider transition-colors">
                            🔄 Làm lại
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
                    <div class="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-center">
                        <div class="text-[11px] font-black uppercase tracking-wider text-blue-700">Tổng điểm hiện tại</div>
                        <div class="text-3xl font-black text-blue-800 mt-1">${metrics.totalScore}<span class="text-base text-blue-500">/100</span></div>
                    </div>
                    <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                        <div class="text-[11px] font-black uppercase tracking-wider text-emerald-700">Số bài đúng</div>
                        <div class="text-3xl font-black text-emerald-800 mt-1">${metrics.totalCorrect}<span class="text-base text-emerald-600">/${metrics.totalCount}</span></div>
                    </div>
                    <div class="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
                        <div class="text-[11px] font-black uppercase tracking-wider text-sky-700">Kỷ lục cao nhất</div>
                        <div class="text-3xl font-black text-sky-800 mt-1">${state.bestScore}<span class="text-base text-sky-600">/100</span></div>
                    </div>
                    <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                        <div class="text-[11px] font-black uppercase tracking-wider text-amber-800">Xếp loại</div>
                        <div class="text-lg sm:text-xl font-black text-amber-900 mt-2">${clsInfo.emoji} ${clsInfo.label}</div>
                        <div class="text-[11px] font-bold text-amber-700 mt-0.5">⏱️ ${formatSeconds(state.elapsedSeconds)}</div>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(5, state.subjectConfig.parts.length)} gap-3">
                    ${partRowsHtml}
                </div>
            </section>

            <section id="subject-leaderboard-section" class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm"></section>
        `;

        renderSubjectLeaderboard();
    }

    function renderSubjectLeaderboard() {
        const sec = document.getElementById('subject-leaderboard-section');
        if (!sec || !state.subjectConfig) return;

        const subjectId = state.subjectConfig.subjectId;
        const meta = SUBJECT_MAP.get(subjectId);
        const filter = state.leaderboardClassFilter;
        const isTeacher = ['teacher', 'admin', 'teacher-admin'].includes(state.profile?.role);

        const classButtons = ['ALL', ...CLASS_LIST].map((cls) => {
            const active = filter === cls;
            const label = cls === 'ALL' ? 'Toàn khối 5' : `Lớp ${cls}`;
            return `
                <button type="button" onclick="window.ontapSetClassFilter('${cls}')"
                    class="px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${active ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:text-blue-700'}">
                    ${label}
                </button>
            `;
        }).join('');

        const filtered = state.leaderboardRows.filter(r => r.subjectId === subjectId && (filter === 'ALL' || r.studentClass === filter));
        filtered.sort((a, b) => (b.bestScore - a.bestScore) || (b.bestCorrectCount - a.bestCorrectCount) || ((a.bestElapsedSeconds || 999999) - (b.bestElapsedSeconds || 999999)) || ((a.updatedAtMs || 0) - (b.updatedAtMs || 0)));

        const myRankIndex = state.user ? filtered.findIndex(r => r.ownerUid === state.user.uid) : -1;
        const myRankBanner = state.user && state.profile?.role === 'student'
            ? (myRankIndex >= 0
                ? `<div class="mb-5 p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-blue-900">
                        <span>🎯 Thứ hạng môn ${safeHtml(meta?.name || '')} của em (${filter === 'ALL' ? 'Toàn khối 5' : 'Lớp ' + safeHtml(filter)}): <strong class="text-lg text-blue-700">Hạng #${myRankIndex + 1}</strong> / ${filtered.length} học sinh</span>
                        <span>Điểm xếp hạng: <strong class="text-emerald-700">${filtered[myRankIndex].bestScore}/100</strong></span>
                   </div>`
                : `<div class="mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600">
                        Em chưa có điểm trong bảng xếp hạng môn này ở ${filter === 'ALL' ? 'Toàn khối 5' : 'Lớp ' + safeHtml(filter)}.
                   </div>`)
            : '';

        const parts = state.subjectConfig.parts;
        const partHeaders = parts.map((p, i) => `<th class="px-2 py-3 text-center hidden md:table-cell" title="${safeHtml(p.shortTitle)}">P${i + 1}</th>`).join('');

        const tableBodyHtml = filtered.length > 0
            ? filtered.map((r, idx) => {
                const rank = idx + 1;
                const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}`;
                const isMe = state.user && r.ownerUid === state.user.uid;
                const clsInfo = getRankClassification(r.bestScore);
                const ps = r.bestPartScores || {};
                const pCells = parts.map(p => `<td class="px-2 py-3 text-center text-xs font-bold text-slate-600 hidden md:table-cell">${Number(ps[p.id] || 0)}</td>`).join('');

                return `
                    <tr class="border-b border-slate-100 ${isMe ? 'bg-blue-50/70' : 'hover:bg-slate-50'} transition-colors">
                        <td class="px-3 py-3 text-center font-black text-sm text-slate-700">${medal}</td>
                        <td class="px-3 py-3">
                            <div class="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                                <span>${safeHtml(r.studentName)}</span>
                                ${isMe ? '<span class="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-black">Bạn</span>' : ''}
                            </div>
                            <div class="text-[11px] font-semibold text-slate-500">${safeHtml(r.studentSchool || '')}</div>
                        </td>
                        <td class="px-3 py-3 text-center">
                            <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-black">${safeHtml(r.studentClass)}</span>
                        </td>
                        ${pCells}
                        <td class="px-3 py-3 text-center font-black text-base text-blue-700">${r.bestScore}</td>
                        <td class="px-3 py-3 text-center text-xs font-bold text-emerald-700">${r.bestCorrectCount}/${r.totalCount}</td>
                        <td class="px-3 py-3 text-center text-xs font-bold text-slate-600 tabular-nums">${formatSeconds(r.bestElapsedSeconds)}</td>
                        <td class="px-3 py-3 text-center">
                            <span class="px-2 py-0.5 rounded-full text-[11px] font-black border ${clsInfo.badge}">${clsInfo.label}</span>
                        </td>
                    </tr>
                `;
            }).join('')
            : `<tr><td colspan="${7 + parts.length}" class="text-center py-10 text-slate-400 font-bold text-sm">Chưa có học sinh nào nộp điểm ở ${filter === 'ALL' ? 'Toàn khối 5' : 'Lớp ' + safeHtml(filter)}.</td></tr>`;

        sec.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                    <h3 class="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                        <span>🏆</span>
                        <span>Bảng xếp hạng môn ${safeHtml(meta?.name || '')} theo lớp</span>
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Xếp hạng theo điểm cao nhất (/100), số câu đúng và thời gian hoàn thành</p>
                </div>
                ${isTeacher ? `
                    <button type="button" onclick="window.ontapExportExcel()"
                        class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                        📊 Xuất Excel
                    </button>
                ` : ''}
            </div>

            <div class="flex flex-wrap gap-2 mb-5">${classButtons}</div>
            ${myRankBanner}

            <div class="overflow-x-auto rounded-2xl border border-slate-200">
                <table class="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                        <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                            <th class="px-3 py-3 text-center w-14">Hạng</th>
                            <th class="px-3 py-3">Học sinh</th>
                            <th class="px-3 py-3 text-center">Lớp</th>
                            ${partHeaders}
                            <th class="px-3 py-3 text-center">Tổng điểm</th>
                            <th class="px-3 py-3 text-center">Đúng</th>
                            <th class="px-3 py-3 text-center">Thời gian</th>
                            <th class="px-3 py-3 text-center">Xếp loại</th>
                        </tr>
                    </thead>
                    <tbody>${tableBodyHtml}</tbody>
                </table>
            </div>
        `;
    }

    function renderSubjectSwitcherBar() {
        const bar = document.getElementById('subject-switcher-bar');
        if (!bar || !state.subjectConfig) return;
        const currentId = state.subjectConfig.subjectId;
        bar.innerHTML = SUBJECTS.map((s) => {
            const isCurrent = s.id === currentId;
            const style = COLOR_STYLES[s.color] || COLOR_STYLES.blue;
            return `
                <a href="${s.href}"
                    class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${isCurrent ? style.tabActive : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'}">
                    <span>${s.icon}</span>
                    <span>${safeHtml(s.shortName)}</span>
                </a>
            `;
        }).join('');
    }

    function syncStickyTabsOffset() {
        const header = document.querySelector('header');
        const tabsBar = document.getElementById('part-tabs-bar') || document.getElementById('part-tabs')?.parentElement?.parentElement;
        if (!header || !tabsBar) return;
        const h = Math.ceil(header.getBoundingClientRect().height);
        if (h > 0) {
            tabsBar.style.top = `${h}px`;
        }
    }

    function renderSubjectPage() {
        renderSubjectSwitcherBar();
        updateSubjectHeaderAndTabs();
        renderActiveSubjectPart();
        syncStickyTabsOffset();
    }

    // =========================================================================
    // CHẤM ĐIỂM & TƯƠNG TÁC MÔN HỌC
    // =========================================================================
    window.ontapAutoResizeInput = function (inputEl) {
        if (!inputEl) return;
        const len = Math.max(4, String(inputEl.value || '').length);
        const newWidth = Math.min(320, Math.max(120, len * 15 + 46));
        inputEl.style.width = `${newWidth}px`;

        const exId = Number(inputEl.dataset.exId);
        if (exId) {
            const prev = state.answers[exId] || { raw: '', isCorrect: false, checked: false, attempts: 0 };
            state.answers[exId] = { ...prev, raw: inputEl.value };
        }
    };

    window.ontapInputKeydown = function (event, exId) {
        if (event.key === 'Enter') {
            event.preventDefault();
            window.ontapCheckSingle(exId);
        }
    };

    window.ontapSelectMcq = function (exId, optKey) {
        const prev = state.answers[exId] || { raw: '', isCorrect: false, checked: false, attempts: 0 };
        state.answers[exId] = { ...prev, raw: optKey };
        updateExerciseCardDom(exId);
        saveCurrentSubjectLocal();
    };

    function gradeSingleExercise(exId, silentEmpty = false) {
        const ex = state.exerciseMap.get(exId);
        if (!ex) return { status: 'missing' };
        const qType = ex.type || 'number';

        if (qType === 'mcq') {
            const rawVal = String(state.answers[exId]?.raw || '').trim().toUpperCase();
            if (!rawVal) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy chọn một đáp án A, B, C hoặc D trước khi bấm chấm nhé!`, 'warning');
                }
                return { status: 'invalid' };
            }
            const isCorrect = rawVal === String(ex.answer).trim().toUpperCase();
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = { raw: rawVal, isCorrect, checked: true, attempts: (prev.attempts || 0) + 1 };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect };
        }

        if (qType === 'text') {
            const inputEl = document.getElementById(`input-ex-${exId}`);
            const rawVal = inputEl ? inputEl.value : (state.answers[exId]?.raw || '');
            const norm = normalizeTextAnswer(rawVal);
            if (!norm) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy điền câu trả lời trước khi bấm chấm nhé!`, 'warning');
                    if (inputEl) inputEl.focus();
                }
                return { status: 'invalid' };
            }
            const accepted = Array.isArray(ex.acceptedAnswers) ? ex.acceptedAnswers : [ex.answer];
            const isCorrect = accepted.some(ans => normalizeTextAnswer(ans) === norm);
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = { raw: String(rawVal).trim(), isCorrect, checked: true, attempts: (prev.attempts || 0) + 1 };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect };
        }

        // Default: number
        const inputEl = document.getElementById(`input-ex-${exId}`);
        const rawVal = inputEl ? inputEl.value : (state.answers[exId]?.raw || '');
        const parsed = parseNumericAnswer(rawVal);

        if (!parsed.valid) {
            if (!silentEmpty) {
                const msg = String(rawVal || '').trim()
                    ? `Bài ${exId}: Em hãy nhập giá trị số hợp lệ (dùng dấu phẩy hoặc dấu chấm cho số thập phân).`
                    : `Bài ${exId}: Em hãy điền đáp án vào ô trống trước khi bấm kiểm tra nhé!`;
                showToast(msg, 'warning');
                if (inputEl) inputEl.focus();
            }
            return { status: 'invalid' };
        }

        const isCorrect = Math.abs(parsed.value - Number(ex.answer)) <= 1e-6;
        const prev = state.answers[exId] || { attempts: 0 };
        state.answers[exId] = { raw: String(rawVal).trim(), isCorrect, checked: true, attempts: (prev.attempts || 0) + 1 };
        return { status: isCorrect ? 'correct' : 'wrong', isCorrect };
    }

    window.ontapCheckSingle = function (exId) {
        const res = gradeSingleExercise(exId, false);
        if (res.status === 'invalid' || res.status === 'missing') return;

        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const ptsPerEx = meta ? meta.pointsPerEx : 4;
        updateExerciseCardDom(exId);
        updateSubjectHeaderAndTabs();
        scheduleCloudSync(false);

        if (res.isCorrect) {
            showToast(`Bài ${exId} chính xác! +${ptsPerEx} điểm`, 'success');
        } else {
            showToast(`Bài ${exId} chưa đúng. Em xem gợi ý và thử lại nhé!`, 'error');
        }
    };

    window.ontapCheckAllInPart = function (partId) {
        if (!state.subjectConfig) return;
        const part = state.subjectConfig.parts.find(p => p.id === partId);
        if (!part) return;

        let graded = 0;
        let correct = 0;
        for (const ex of part.exercises) {
            const inputEl = document.getElementById(`input-ex-${ex.id}`);
            const rawVal = inputEl ? inputEl.value.trim() : String(state.answers[ex.id]?.raw || '').trim();
            if (!rawVal) continue;

            const res = gradeSingleExercise(ex.id, true);
            if (res.status === 'correct' || res.status === 'wrong') {
                graded++;
                if (res.isCorrect) correct++;
                updateExerciseCardDom(ex.id);
            }
        }

        if (graded === 0) {
            showToast('Em hãy làm ít nhất 1 bài trong phần này trước khi chấm nhé!', 'warning');
            return;
        }

        updateSubjectHeaderAndTabs();
        scheduleCloudSync(true);
        showToast(`Đã chấm ${graded} bài: đúng ${correct}/${graded} bài!`, 'info');
    };

    window.ontapResetSubject = function () {
        if (!confirm('Em có chắc muốn xóa các đáp án đang làm để làm lại lượt mới không? (Kỷ lục điểm cao nhất vẫn được giữ lại!)')) return;
        state.answers = {};
        state.elapsedSeconds = 0;
        saveCurrentSubjectLocal();
        renderSubjectPage();
        scheduleCloudSync(true);
        showToast('Đã làm mới bài tập! Chúc em đạt điểm cao hơn!', 'info');
    };

    window.ontapSwitchTab = function (tabId) {
        state.activeTab = tabId;
        renderSubjectTabs();
        renderActiveSubjectPart();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.ontapSetClassFilter = function (cls) {
        state.leaderboardClassFilter = cls;
        if (state.mode === 'home') renderHomeLeaderboard();
        else renderSubjectLeaderboard();
    };

    window.ontapSetHomeSubjectFilter = function (subId) {
        state.leaderboardSubjectFilter = subId;
        renderHomeLeaderboard();
    };

    window.ontapSyncNow = function () {
        syncToFirestoreNow();
    };

    window.ontapExportExcel = function () {
        if (typeof XLSX === 'undefined') {
            showToast('Thư viện xuất Excel đang tải, vui lòng thử lại sau vài giây.', 'warning');
            return;
        }

        let sheetData = [];
        let fileName = 'XepHang_OnTapHK1.xlsx';

        if (state.mode === 'home') {
            const rows = aggregateHomeLeaderboardRows();
            const subFilter = state.leaderboardSubjectFilter;
            const clsFilter = state.leaderboardClassFilter;
            fileName = `XepHang_HK1_${subFilter}_${clsFilter === 'ALL' ? 'Khoi5' : clsFilter.replace('/', '-')}.xlsx`;
            sheetData = rows.map((r, idx) => {
                const rowObj = {
                    'Hạng': idx + 1,
                    'Họ và Tên': r.studentName,
                    'Lớp': r.studentClass,
                    'Trường': r.studentSchool
                };
                if (subFilter === 'ALL') {
                    SUBJECTS.forEach(s => {
                        rowObj[`${s.shortName} (/100)`] = Number(r.subjectScores[s.id] || 0);
                    });
                }
                rowObj[`Tổng điểm (/${r.maxScore})`] = r.score;
                rowObj[`Số câu đúng (/${r.totalCount})`] = r.correctCount;
                rowObj['Thời gian'] = formatSeconds(r.elapsedSeconds);
                rowObj['Xếp loại'] = getRankClassification(r.score, r.maxScore).label;
                return rowObj;
            });
        } else {
            const subjectId = state.subjectConfig.subjectId;
            const filter = state.leaderboardClassFilter;
            fileName = `XepHang_${subjectId}_${filter === 'ALL' ? 'Khoi5' : filter.replace('/', '-')}.xlsx`;
            const rows = state.leaderboardRows
                .filter(r => r.subjectId === subjectId && (filter === 'ALL' || r.studentClass === filter))
                .sort((a, b) => (b.bestScore - a.bestScore) || (b.bestCorrectCount - a.bestCorrectCount) || ((a.bestElapsedSeconds || 999999) - (b.bestElapsedSeconds || 999999)));

            sheetData = rows.map((r, idx) => {
                const ps = r.bestPartScores || {};
                const obj = {
                    'Hạng': idx + 1,
                    'Họ và Tên': r.studentName,
                    'Lớp': r.studentClass,
                    'Trường': r.studentSchool
                };
                state.subjectConfig.parts.forEach((p, pIdx) => {
                    obj[`P${pIdx + 1}`] = Number(ps[p.id] || 0);
                });
                obj['Tổng điểm (/100)'] = r.bestScore;
                obj[`Số câu đúng (/${r.totalCount})`] = r.bestCorrectCount;
                obj['Thời gian'] = formatSeconds(r.bestElapsedSeconds);
                obj['Xếp loại'] = getRankClassification(r.bestScore).label;
                return obj;
            });
        }

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(sheetData);
        XLSX.utils.book_append_sheet(wb, ws, 'XepHang');
        XLSX.writeFile(wb, fileName);
    };

    // =========================================================================
    // KHỞI TẠO CHUNG
    // =========================================================================
    function ensureFirebaseInit() {
        if (window.firebase && !firebase.apps.length && window.__FIREBASE_CONFIG) {
            firebase.initializeApp(window.__FIREBASE_CONFIG);
            if (typeof firebase.firestore === 'function') window.db = firebase.firestore();
            if (typeof firebase.auth === 'function') window.auth = firebase.auth();
        }
    }

    function observeAuth() {
        if (!window.firebase || typeof firebase.auth !== 'function') return;
        if (typeof window.ensureLocalAuthPersistence === 'function') {
            window.ensureLocalAuthPersistence();
        }
        firebase.auth().onAuthStateChanged(async (user) => {
            if (user) {
                let profile = null;
                if (typeof window.resolveEduUserProfile === 'function') {
                    profile = await window.resolveEduUserProfile(user);
                }
                if (profile && !profile.offlineError && profile.approved) {
                    state.user = user;
                    state.profile = profile;
                    if (typeof window.syncAuthProfileToStorage === 'function') {
                        window.syncAuthProfileToStorage(profile);
                    }
                    if (profile.studentClass && CLASS_LIST.includes(profile.studentClass)) {
                        state.leaderboardClassFilter = profile.studentClass;
                    }
                    updateAuthUi();
                    if (state.mode === 'subject') {
                        await loadSubjectSessionFromFirestore(user.uid);
                    } else {
                        const mySummaries = {};
                        state.leaderboardRows.filter(r => r.ownerUid === user.uid).forEach(r => {
                            mySummaries[r.subjectId] = r;
                        });
                        state.cloudSubjectSummaries = mySummaries;
                        updateSyncBadge('synced');
                        renderHomeView();
                    }
                    return;
                }
            }

            state.user = null;
            state.profile = null;
            state.cloudSubjectSummaries = {};
            updateAuthUi();
            if (state.mode === 'home') renderHomeView();
            else renderSubjectPage();
        });
    }

    window.initOntapHome = function () {
        state.mode = 'home';
        ensureFirebaseInit();
        renderSharedAuthModalsIfMissing();
        updateAuthUi();
        renderHomeView();
        if (window.db) subscribeLeaderboardData();
        observeAuth();
    };

    window.initOntapSubject = function (subjectConfig) {
        state.mode = 'subject';
        state.subjectConfig = subjectConfig;
        state.allExercises = subjectConfig.parts.flatMap(p => p.exercises);
        state.exerciseMap = new Map(state.allExercises.map(ex => [ex.id, ex]));
        state.activeTab = subjectConfig.parts[0]?.id || 1;
        state.bestPartScores = {};
        subjectConfig.parts.forEach(p => { state.bestPartScores[p.id] = 0; });

        ensureFirebaseInit();
        renderSharedAuthModalsIfMissing();

        const localGuest = loadSubjectLocalData(subjectConfig.subjectId, 'guest');
        if (localGuest) {
            applySavedData(localGuest, false);
        }

        updateAuthUi();
        renderSubjectPage();
        syncStickyTabsOffset();

        if (typeof ResizeObserver === 'function') {
            const headerEl = document.querySelector('header');
            if (headerEl) {
                new ResizeObserver(syncStickyTabsOffset).observe(headerEl);
            }
        }
        window.addEventListener('resize', syncStickyTabsOffset);

        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            state.elapsedSeconds += 1;
            const formatted = formatSeconds(state.elapsedSeconds);
            const tEl = document.getElementById('header-timer');
            if (tEl) tEl.textContent = formatted;
            document.querySelectorAll('.ontap-timer-display').forEach((el) => {
                el.textContent = formatted;
            });
        }, 1000);

        if (window.db) subscribeLeaderboardData();
        observeAuth();
    };

    window.OntapHK1 = {
        SUBJECTS,
        CLASS_LIST
    };
})();
