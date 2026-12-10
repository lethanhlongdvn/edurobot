/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5 (6 Môn • Nhiều bộ đề) Core Engine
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

    function normalizeExamId(raw) {
        if (window.OntapHK1Catalog && typeof window.OntapHK1Catalog.normalizeExamId === 'function') {
            return window.OntapHK1Catalog.normalizeExamId(raw);
        }
        const s = String(raw ?? '').trim().toLowerCase();
        if (!s) return 'de1';
        if (/^\d+$/.test(s)) return `de${Number(s)}`;
        const match = s.match(/^de[-_]?0*(\d+)$/);
        if (match) return `de${Number(match[1])}`;
        return s.replace(/[^a-z0-9_-]/g, '') || 'de1';
    }

    function getExamLabel(examId) {
        if (window.OntapHK1Catalog && typeof window.OntapHK1Catalog.getExamLabel === 'function') {
            return window.OntapHK1Catalog.getExamLabel(examId);
        }
        const norm = normalizeExamId(examId);
        const match = norm.match(/^de(\d+)$/);
        return match ? `Đề ${match[1]}` : norm.toUpperCase();
    }

    const FALLBACK_SUBJECTS = [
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
            desc: 'Cộng, trừ, nhân, chia số thập phân & Toán có lời văn, Hình học (50 bài × 2đ).',
            exams: [
                { examId: 'de1', number: 1, title: 'Đề 1', shortTitle: 'Đề 1', subtitle: 'Cộng, trừ, nhân, chia số thập phân & Toán có lời văn, Hình học', status: 'ready', source: 'inline', totalCount: 50, pointsPerEx: 2, partsCount: 5 }
            ]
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
            desc: 'Từ loại, đại từ, đồng nghĩa, đa nghĩa, dấu gạch ngang, kết từ, điệp ngữ & Đọc hiểu (25 bài × 4đ).',
            exams: [
                { examId: 'de1', number: 1, title: 'Đề 1', shortTitle: 'Đề 1', subtitle: 'Từ loại, đại từ, đồng nghĩa, đa nghĩa, dấu gạch ngang, kết từ, điệp ngữ & Đọc hiểu', status: 'ready', source: 'inline', totalCount: 25, pointsPerEx: 4, partsCount: 5 }
            ]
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
            desc: 'Đất và bảo vệ đất, Hỗn hợp – dung dịch, Biến đổi chất, Năng lượng & Điện (25 bài × 4đ).',
            exams: [
                { examId: 'de1', number: 1, title: 'Đề 1', shortTitle: 'Đề 1', subtitle: 'Đất và bảo vệ đất, Hỗn hợp – dung dịch, Biến đổi chất, Năng lượng & Điện', status: 'ready', source: 'inline', totalCount: 25, pointsPerEx: 4, partsCount: 5 }
            ]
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
            desc: 'Lãnh thổ, Thiên nhiên, Dân cư Việt Nam, Văn Lang – Âu Lạc đến Triều Lý – Trần (25 bài × 4đ).',
            exams: [
                { examId: 'de1', number: 1, title: 'Đề 1', shortTitle: 'Đề 1', subtitle: 'Lãnh thổ, Thiên nhiên, Dân cư Việt Nam, Văn Lang – Âu Lạc đến Triều Lý – Trần', status: 'ready', source: 'inline', totalCount: 25, pointsPerEx: 4, partsCount: 5 }
            ]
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
            desc: 'Vai trò công nghệ, Nhà sáng chế, Thiết kế sản phẩm, Điện thoại & Tủ lạnh (20 bài × 5đ).',
            exams: [
                { examId: 'de1', number: 1, title: 'Đề 1', shortTitle: 'Đề 1', subtitle: 'Vai trò công nghệ, Nhà sáng chế, Thiết kế sản phẩm, Điện thoại & Tủ lạnh', status: 'ready', source: 'inline', totalCount: 20, pointsPerEx: 5, partsCount: 4 }
            ]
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
            desc: 'Units 1–10 Global Success: Từ vựng, Ngữ pháp, Hội thoại & Thì quá khứ đơn (25 bài × 4đ).',
            exams: [
                { examId: 'de1', number: 1, title: 'Đề 1', shortTitle: 'Đề 1', subtitle: 'Units 1–10 Global Success: Từ vựng, Ngữ pháp, Hội thoại & Thì quá khứ đơn', status: 'ready', source: 'inline', totalCount: 25, pointsPerEx: 4, partsCount: 5 }
            ]
        }
    ];

    const SUBJECTS = (window.OntapHK1Catalog && Array.isArray(window.OntapHK1Catalog.SUBJECTS))
        ? window.OntapHK1Catalog.SUBJECTS
        : FALLBACK_SUBJECTS;

    const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));

    function getSubjectExams(subjectId) {
        if (window.OntapHK1Catalog && typeof window.OntapHK1Catalog.getExams === 'function') {
            return window.OntapHK1Catalog.getExams(subjectId);
        }
        const sub = SUBJECT_MAP.get(subjectId);
        return sub && Array.isArray(sub.exams) ? sub.exams : [];
    }

    function getReadyExams(subjectId) {
        return getSubjectExams(subjectId).filter((ex) => ex.status === 'ready');
    }

    function getExamMeta(subjectId, examId) {
        const norm = normalizeExamId(examId);
        return getSubjectExams(subjectId).find((ex) => normalizeExamId(ex.examId) === norm) || null;
    }

    function getAllReadyExamIds() {
        if (window.OntapHK1Catalog && typeof window.OntapHK1Catalog.getAllReadyExamIds === 'function') {
            return window.OntapHK1Catalog.getAllReadyExamIds();
        }
        const ids = [];
        const seen = new Set();
        SUBJECTS.forEach((s) => {
            (s.exams || []).forEach((ex) => {
                if (ex.status === 'ready') {
                    const norm = normalizeExamId(ex.examId);
                    if (!seen.has(norm)) {
                        seen.add(norm);
                        ids.push(norm);
                    }
                }
            });
        });
        return ids.length ? ids : ['de1'];
    }

    function getExamTotalCount(subjectId, examMeta, activeExamConfig) {
        if (activeExamConfig && Array.isArray(activeExamConfig.parts)) {
            const c = activeExamConfig.parts.reduce((acc, p) => acc + (p.exercises?.length || 0), 0);
            if (c > 0) return c;
        }
        if (examMeta && Number(examMeta.totalCount) > 0) return Number(examMeta.totalCount);
        const sub = SUBJECT_MAP.get(subjectId);
        return Number(sub?.totalCount || 25);
    }

    function buildExamHref(sub, examId) {
        const norm = normalizeExamId(examId);
        if (!sub) return '#';
        return norm === 'de1' ? sub.href : `${sub.href}?de=${encodeURIComponent(norm)}`;
    }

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
        subjectConfig: null, // { subjectId, ... }
        activeExamId: 'de1',
        activeExamMeta: null,
        activeExamConfig: null, // { subjectId, examId, title, subtitle, pointsPerEx, parts }
        subjectInlineExams: {}, // { [examId]: examConfig }
        allExercises: [],
        exerciseMap: new Map(),
        activeTab: 1,
        answers: {},
        bestScore: 0,
        bestCorrectCount: 0,
        bestPartScores: {},
        bestElapsedSeconds: 0,
        elapsedSeconds: 0,
        hasStarted: false,
        user: null,
        profile: null,
        loginMode: 'student',
        leaderboardClassFilter: 'ALL',
        leaderboardSubjectFilter: 'ALL', // used on Home page: 'ALL' or subjectId
        leaderboardExamFilter: 'ALL', // used on Home page: 'ALL' or 'de1', 'de2', ...
        subjectLeaderboardExamFilter: 'de1', // used on Subject page: 'de1', 'de2', ... or 'ALL'
        leaderboardRows: [], // array of session docs from Firestore
        leaderboardUnsub: null,
        syncState: 'guest',
        saveDebounceTimer: null,
        cloudSubjectSummaries: {}, // { [subjectId]: latest/best docData }
        cloudExamSummaries: {}, // { [`${subjectId}::${examId}`]: docData }
        isSwitchingExam: false,
        activeBlankTarget: null
    };

    let timerInterval = null;

    function updateTimerDisplays() {
        const formatted = formatSeconds(state.elapsedSeconds);
        const tEl = document.getElementById('header-timer');
        if (tEl) {
            tEl.textContent = formatted;
            if (tEl.parentElement) {
                tEl.parentElement.className = state.hasStarted
                    ? 'hidden md:flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-xl px-2.5 py-1.5 text-emerald-700'
                    : 'hidden md:flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-500';
            }
        }
        document.querySelectorAll('.ontap-timer-display').forEach((el) => {
            el.textContent = formatted;
        });
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
        updateTimerDisplays();
    }

    function startTimer() {
        stopTimer();
        state.hasStarted = true;
        updateTimerDisplays();
        timerInterval = setInterval(() => {
            state.elapsedSeconds += 1;
            updateTimerDisplays();
        }, 1000);
    }

    window.ontapStartExam = function () {
        if (state.mode !== 'subject' || !state.subjectConfig) return;
        const wasResuming = state.elapsedSeconds > 0 || Object.values(state.answers).some((a) => a && a.checked);
        if (state.activeTab === 'summary') {
            state.activeTab = getActiveParts()[0]?.id || 1;
        }
        state.hasStarted = true;
        startTimer();
        renderSubjectPage();
        showToast(
            wasResuming
                ? 'Đã tiếp tục tính giờ! Chúc em làm bài thật tốt nhé!'
                : 'Đã bắt đầu tính giờ! Chúc em làm bài thật tốt nhé!',
            'info'
        );
    };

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

    function roundScore(val) {
        return Math.round((Number(val) || 0) * 10) / 10;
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
    // LƯU TRỮ CỤC BỘ & KẾ THỪA DỮ LIỆU ĐỀ 1 / MÔN TOÁN CŨ
    // =========================================================================
    function getStorageKey(subjectId, examId = 'de1', uidOverride) {
        const uid = uidOverride !== undefined ? uidOverride : (state.user?.uid || 'guest');
        const normExam = normalizeExamId(examId);
        // Giữ nguyên 100% key cũ cho Đề 1 để không làm mất điểm đã lưu của học sinh
        if (normExam === 'de1') {
            return `${STORAGE_PREFIX}_${subjectId}_${uid}`;
        }
        return `${STORAGE_PREFIX}_${subjectId}_${normExam}_${uid}`;
    }

    function getFirestoreDocId(subjectId, examId = 'de1', uid) {
        const normExam = normalizeExamId(examId);
        // Giữ nguyên 100% docId cũ cho Đề 1 trên Firestore
        if (normExam === 'de1') {
            return `ontaphk1_${subjectId}_${uid}`;
        }
        return `ontaphk1_${subjectId}_${normExam}_${uid}`;
    }

    function loadSubjectLocalData(subjectId, examId = 'de1', uidOverride) {
        const normExam = normalizeExamId(examId);
        const uid = uidOverride !== undefined ? uidOverride : (state.user?.uid || 'guest');
        try {
            const raw = localStorage.getItem(getStorageKey(subjectId, normExam, uid));
            if (raw) return JSON.parse(raw);

            // Fallback kế thừa từ ontaptoanhk1.html cũ (chỉ áp dụng cho Toán - Đề 1)
            if (subjectId === 'toan' && normExam === 'de1') {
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
        const examId = state.activeExamId || 'de1';
        try {
            const payload = {
                examId: examId,
                answers: state.answers,
                bestScore: state.bestScore,
                bestCorrectCount: state.bestCorrectCount,
                bestPartScores: state.bestPartScores,
                bestElapsedSeconds: state.bestElapsedSeconds,
                elapsedSeconds: state.elapsedSeconds,
                updatedAtMs: Date.now()
            };
            localStorage.setItem(getStorageKey(subjectId, examId), JSON.stringify(payload));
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
                } else if (incoming) {
                    const incPts = Number(incoming.earnedPoints) || (incoming.isCorrect ? 1 : 0);
                    const extPts = Number(existing.earnedPoints) || (existing.isCorrect ? 1 : 0);
                    if ((!existing.isCorrect && incoming.isCorrect) || incPts > extPts) {
                        state.answers[k] = incoming;
                    }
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

    function getActiveParts() {
        if (state.activeExamConfig && Array.isArray(state.activeExamConfig.parts)) {
            return state.activeExamConfig.parts;
        }
        if (state.subjectConfig && Array.isArray(state.subjectConfig.parts)) {
            return state.subjectConfig.parts;
        }
        return [];
    }

    function getDefaultPointsPerEx() {
        const subjectId = state.subjectConfig?.subjectId;
        const meta = SUBJECT_MAP.get(subjectId);
        const raw = state.activeExamConfig?.pointsPerEx
            ?? state.activeExamMeta?.pointsPerEx
            ?? meta?.pointsPerEx
            ?? (100 / Math.max(1, state.allExercises.length));
        return Number(raw) || 4;
    }

    function computeSubjectMetrics() {
        if (!state.subjectConfig) return null;
        const parts = getActiveParts();
        const ptsPerEx = getDefaultPointsPerEx();
        const partScores = {};
        const partCorrect = {};
        const partAttempted = {};
        const partMaxScores = {};
        let totalCorrect = 0;
        let totalAttempted = 0;
        let rawTotalScore = 0;

        for (const part of parts) {
            let pScoreRaw = 0;
            let pMaxRaw = 0;
            partCorrect[part.id] = 0;
            partAttempted[part.id] = 0;

            for (const ex of part.exercises) {
                const exPts = Number(ex.points ?? ptsPerEx) || 0;
                pMaxRaw += exPts;
                const rec = state.answers[ex.id];
                if (rec && rec.checked) {
                    totalAttempted++;
                    partAttempted[part.id]++;
                    const earned = typeof rec.earnedPoints === 'number'
                        ? Math.min(exPts, Math.max(0, rec.earnedPoints))
                        : (rec.isCorrect ? exPts : 0);
                    if (rec.isCorrect) {
                        totalCorrect++;
                        partCorrect[part.id]++;
                    }
                    pScoreRaw += earned;
                    rawTotalScore += earned;
                }
            }

            partScores[part.id] = roundScore(pScoreRaw);
            partMaxScores[part.id] = roundScore(pMaxRaw);
        }

        const totalScore = Math.min(100, roundScore(rawTotalScore));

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
        const examId = state.activeExamId || 'de1';
        const metrics = computeSubjectMetrics();
        const docId = getFirestoreDocId(subjectId, examId, state.user.uid);
        const role = state.profile?.role || 'student';
        const studentName = state.profile?.name || localStorage.getItem('eduMathName') || state.user.email?.split('@')[0] || 'Học sinh';
        const studentClass = state.profile?.studentClass || localStorage.getItem('eduMathClass') || '';
        const studentSchool = state.profile?.school || localStorage.getItem('eduMathSchool') || 'Tiểu học Đỗ Văn Nại';

        const compactAnswers = {};
        Object.keys(state.answers).forEach((k) => {
            const a = state.answers[k];
            if (a && (a.raw || a.checked || a.selections || a.values || a.selected)) {
                const item = {
                    raw: String(a.raw || ''),
                    isCorrect: Boolean(a.isCorrect),
                    checked: Boolean(a.checked),
                    attempts: Number(a.attempts) || 0
                };
                if (typeof a.earnedPoints === 'number') item.earnedPoints = a.earnedPoints;
                if (a.selections && typeof a.selections === 'object') item.selections = a.selections;
                if (Array.isArray(a.values)) item.values = a.values;
                if (Array.isArray(a.selected)) item.selected = a.selected;
                compactAnswers[k] = item;
            }
        });

        const payload = {
            sessionType: MULTI_SESSION_TYPE,
            subjectId: subjectId,
            examId: examId,
            examTitle: state.activeExamMeta?.title || getExamLabel(examId),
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
        const targetExamId = state.activeExamId || 'de1';
        const docId = getFirestoreDocId(subjectId, targetExamId, uid);

        try {
            const doc = await window.db.collection(COLLECTION_NAME).doc(docId).get();

            // Bảo vệ chống race condition nếu học sinh đã chuyển sang đề khác trong lúc chờ mạng
            if (state.mode !== 'subject' || state.subjectConfig?.subjectId !== subjectId || state.activeExamId !== targetExamId) {
                return;
            }

            const guestData = loadSubjectLocalData(subjectId, targetExamId, 'guest');
            const userLocalData = loadSubjectLocalData(subjectId, targetExamId, uid);

            if (userLocalData) applySavedData(userLocalData, true);
            if (doc.exists) applySavedData(doc.data(), true);

            // Kiểm tra tài liệu cũ môn Toán Đề 1 nếu chưa có doc mới
            if (!doc.exists && subjectId === 'toan' && targetExamId === 'de1') {
                const legacyDoc = await window.db.collection(COLLECTION_NAME).doc(`${LEGACY_MATH_SESSION_TYPE}_${uid}`).get().catch(() => null);
                if (state.mode !== 'subject' || state.subjectConfig?.subjectId !== subjectId || state.activeExamId !== targetExamId) {
                    return;
                }
                if (legacyDoc && legacyDoc.exists) {
                    applySavedData(legacyDoc.data(), true);
                }
            }

            if (guestData && Object.keys(guestData.answers || {}).length > 0) {
                applySavedData(guestData, true);
                localStorage.removeItem(getStorageKey(subjectId, targetExamId, 'guest'));
            }

            computeSubjectMetrics();
            saveCurrentSubjectLocal();
            renderSubjectPage();
            updateTimerDisplays();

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
                        const subjectId = d.subjectId || '';
                        const examId = normalizeExamId(d.examId || 'de1');
                        rows.push({
                            id: doc.id,
                            subjectId: subjectId,
                            examId: examId,
                            examTitle: d.examTitle || getExamLabel(examId),
                            ownerUid: d.ownerUid || '',
                            studentName: d.studentName || 'Học sinh',
                            studentClass: d.studentClass || 'Chưa xếp lớp',
                            studentSchool: d.studentSchool || '',
                            bestScore: Number(d.bestScore ?? d.score ?? 0),
                            bestCorrectCount: Number(d.bestCorrectCount ?? d.correctCount ?? 0),
                            totalCount: Number(d.totalCount || getExamMeta(subjectId, examId)?.totalCount || SUBJECT_MAP.get(subjectId)?.totalCount || 25),
                            bestPartScores: d.bestPartScores || d.partScores || {},
                            bestElapsedSeconds: Number(d.bestElapsedSeconds ?? d.elapsedSeconds ?? 0),
                            updatedAtMs: Number(d.updatedAtMs || 0)
                        });
                    });
                    state.leaderboardRows = rows;

                    if (state.user) {
                        const mySubSummaries = {};
                        const myExamSummaries = {};
                        rows.filter((r) => r.ownerUid === state.user.uid).forEach((r) => {
                            const key = `${r.subjectId}::${r.examId}`;
                            if (!myExamSummaries[key] || r.bestScore >= myExamSummaries[key].bestScore) {
                                myExamSummaries[key] = r;
                            }
                            if (!mySubSummaries[r.subjectId] || r.bestScore >= mySubSummaries[r.subjectId].bestScore) {
                                mySubSummaries[r.subjectId] = r;
                            }
                        });
                        state.cloudExamSummaries = myExamSummaries;
                        state.cloudSubjectSummaries = mySubSummaries;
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
    // TRANG CHỦ ĐA MÔN & NHIỀU ĐỀ (ontaphocky1.html)
    // =========================================================================
    function computeLocalSummaryForExam(subjectId, examId = 'de1') {
        const normExam = normalizeExamId(examId);
        const uid = state.user?.uid || 'guest';
        const localData = loadSubjectLocalData(subjectId, normExam, uid);
        const cloudData = state.cloudExamSummaries[`${subjectId}::${normExam}`] || null;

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
                const att = Object.values(src.answers).filter((a) => a && a.checked).length;
                if (att > attemptedCount) attemptedCount = att;
            }
        });

        return { bestScore: roundScore(bestScore), correctCount, attemptedCount, elapsedSeconds };
    }

    function renderHomeView() {
        const root = document.getElementById('ontap-home-root');
        if (!root) return;

        let totalScoreAll = 0;
        let totalReadyExams = 0;
        let completedExams = 0;

        const subjectCardsHtml = SUBJECTS.map((sub) => {
            const style = COLOR_STYLES[sub.color] || COLOR_STYLES.blue;
            const allExams = getSubjectExams(sub.id);
            const readyExams = allExams.filter((ex) => ex.status === 'ready');
            totalReadyExams += readyExams.length;

            let subScore = 0;
            let subCorrect = 0;
            let subTotalQuestions = 0;
            let firstActionExam = readyExams[0] || { examId: 'de1', title: 'Đề 1' };
            let foundIncomplete = false;
            let anyAttempted = false;

            const examRowsHtml = allExams.map((ex) => {
                if (ex.status === 'ready') {
                    const stats = computeLocalSummaryForExam(sub.id, ex.examId);
                    const qTotal = Number(ex.totalCount || sub.totalCount || 25);
                    const pts = Number(ex.pointsPerEx || sub.pointsPerEx || 4);
                    subScore += stats.bestScore;
                    subCorrect += stats.correctCount;
                    subTotalQuestions += qTotal;
                    totalScoreAll += stats.bestScore;

                    if (stats.bestScore > 0 || stats.attemptedCount > 0) {
                        completedExams++;
                        anyAttempted = true;
                    } else if (!foundIncomplete) {
                        firstActionExam = ex;
                        foundIncomplete = true;
                    }
                    if (stats.bestScore < 100 && !foundIncomplete && stats.attemptedCount > 0) {
                        firstActionExam = ex;
                        foundIncomplete = true;
                    }

                    const statusBadge = stats.bestScore >= 100
                        ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-black shrink-0">100/100 đ</span>`
                        : (stats.attemptedCount > 0 || stats.bestScore > 0)
                            ? `<span class="px-2 py-0.5 rounded-lg ${style.pill} border text-[11px] font-black shrink-0">${stats.bestScore}/100 đ</span>`
                            : `<span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-bold shrink-0">Chưa làm</span>`;

                    const examSubLabel = ex.variablePoints
                        ? `${qTotal} câu • Ma trận 100đ`
                        : `${qTotal} bài × ${pts}đ`;

                    return `
                        <a href="${buildExamHref(sub, ex.examId)}"
                            class="flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 transition-all group">
                            <div class="min-w-0">
                                <div class="text-xs sm:text-sm font-black text-slate-800 group-hover:text-blue-700 truncate">${safeHtml(ex.title)}</div>
                                <div class="text-[11px] font-semibold text-slate-500">${examSubLabel}</div>
                            </div>
                            <div class="flex items-center gap-1.5 shrink-0">
                                ${statusBadge}
                                <span class="text-xs font-black text-slate-400 group-hover:text-blue-600">→</span>
                            </div>
                        </a>
                    `;
                }

                return `
                    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-slate-50/60 border border-dashed border-slate-200 text-slate-400">
                        <div class="min-w-0">
                            <div class="text-xs font-bold truncate">${safeHtml(ex.title)}</div>
                        </div>
                        <span class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-500 text-[10px] font-extrabold shrink-0">Đang biên soạn</span>
                    </div>
                `;
            }).join('');

            const subMaxScore = Math.max(100, readyExams.length * 100);
            const pct = subMaxScore > 0 ? Math.min(100, Math.round((subScore / subMaxScore) * 100)) : 0;
            const readyCountLabel = allExams.length > readyExams.length
                ? `${readyExams.length}/${allExams.length} đề sẵn sàng`
                : `${readyExams.length} đề`;

            const subCountText = allExams.some((e) => e.variablePoints)
                ? `${readyCountLabel} • Thang 100đ/đề`
                : `${readyCountLabel} • ${sub.totalCount} bài/đề`;

            return `
                <article class="bg-white rounded-3xl border-2 border-slate-200 ${style.cardAccent} p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                    <div>
                        <div class="flex items-start justify-between gap-3 mb-3">
                            <div class="flex items-center gap-3 min-w-0">
                                <div class="w-12 h-12 rounded-2xl border ${style.pill} flex items-center justify-center text-2xl shadow-sm shrink-0">
                                    ${sub.icon}
                                </div>
                                <div class="min-w-0">
                                    <h3 class="text-lg sm:text-xl font-black text-slate-900 truncate">${safeHtml(sub.name)}</h3>
                                    <div class="text-xs font-bold text-slate-500">${subCountText}</div>
                                </div>
                            </div>
                            <span class="px-2.5 py-1 rounded-xl text-xs font-black border ${style.pill} shrink-0">
                                ${roundScore(subScore)}/${subMaxScore} đ
                            </span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-3.5">${safeHtml(sub.desc)}</p>
                        <div class="space-y-2">${examRowsHtml}</div>
                    </div>

                    <div class="space-y-3 pt-2 border-t border-slate-100">
                        <div>
                            <div class="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5">
                                <span>Tiến độ các đề đã mở</span>
                                <span class="text-slate-800 font-black">${subCorrect}/${subTotalQuestions} bài đúng (${pct}%)</span>
                            </div>
                            <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                                <div class="h-full ${style.bar} rounded-full transition-all duration-500" style="width: ${pct}%;"></div>
                            </div>
                        </div>

                        <a href="${buildExamHref(sub, firstActionExam.examId)}"
                            class="w-full py-3 rounded-2xl ${style.btn} text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all active:scale-95">
                            <span>${anyAttempted ? `Làm ${firstActionExam.title}` : `Vào ${firstActionExam.title}`}</span>
                            <span>→</span>
                        </a>
                    </div>
                </article>
            `;
        }).join('');

        const maxTotalScore = Math.max(600, totalReadyExams * 100);
        const avg100 = Math.round(totalScoreAll / Math.max(1, totalReadyExams));
        const overallRank = getRankClassification(totalScoreAll, maxTotalScore);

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
                            Mỗi môn được tổ chức thành nhiều bộ đề luyện tập (Đề 1, Đề 2...), chấm điểm tự động thang 100 điểm/đề, lưu tiến độ bằng tài khoản EduRobot và xếp hạng theo lớp.
                        </p>
                    </div>
                    <div class="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
                        <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-2.5 sm:p-3.5 text-center">
                            <div class="text-[10px] sm:text-[11px] font-bold uppercase text-blue-100">Tổng điểm</div>
                            <div class="text-xl sm:text-3xl font-black mt-0.5">${roundScore(totalScoreAll)}<span class="text-xs sm:text-sm font-bold text-blue-100">/${maxTotalScore}</span></div>
                        </div>
                        <div class="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-2.5 sm:p-3.5 text-center">
                            <div class="text-[10px] sm:text-[11px] font-bold uppercase text-blue-100">Đề đã làm</div>
                            <div class="text-xl sm:text-3xl font-black mt-0.5">${completedExams}<span class="text-xs sm:text-sm font-bold text-blue-100">/${totalReadyExams} đề</span></div>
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
                        <h3 class="text-xl sm:text-2xl font-black text-slate-900">Chọn môn &amp; bộ đề ôn tập Học kì 1</h3>
                        <p class="text-xs sm:text-sm text-slate-500 font-medium">Mỗi bộ đề là một bài luyện tập hoàn chỉnh chấm theo thang 100 điểm</p>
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
        const examFilter = state.leaderboardExamFilter;
        const readyExamIds = getAllReadyExamIds();
        const activeSingleExam = examFilter !== 'ALL' ? normalizeExamId(examFilter) : null;

        // Trường hợp: lọc 1 môn và 1 đề cụ thể
        if (subFilter !== 'ALL' && activeSingleExam) {
            const byStudent = new Map();
            state.leaderboardRows.forEach((r) => {
                if (!r.ownerUid) return;
                if (r.subjectId !== subFilter || normalizeExamId(r.examId) !== activeSingleExam) return;
                if (clsFilter !== 'ALL' && r.studentClass !== clsFilter) return;

                const existing = byStudent.get(r.ownerUid);
                if (!existing || r.bestScore >= existing.score) {
                    byStudent.set(r.ownerUid, {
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
                    });
                }
            });
            return Array.from(byStudent.values())
                .sort((a, b) => (b.score - a.score) || (b.correctCount - a.correctCount) || ((a.elapsedSeconds || 999999) - (b.elapsedSeconds || 999999)));
        }

        // Trường hợp tổng hợp: theo tất cả đề hoặc tất cả môn
        let maxScore = 600;
        let totalQuestionsMax = 170;
        if (subFilter !== 'ALL') {
            const readyList = getReadyExams(subFilter);
            maxScore = Math.max(100, readyList.length * 100);
            totalQuestionsMax = readyList.reduce((acc, ex) => acc + Number(ex.totalCount || SUBJECT_MAP.get(subFilter)?.totalCount || 25), 0);
        } else if (activeSingleExam) {
            const subsWithExam = SUBJECTS.filter((s) => getExamMeta(s.id, activeSingleExam)?.status === 'ready');
            maxScore = Math.max(100, subsWithExam.length * 100);
            totalQuestionsMax = subsWithExam.reduce((acc, s) => acc + Number(getExamMeta(s.id, activeSingleExam)?.totalCount || s.totalCount || 25), 0);
        } else {
            let mScore = 0;
            let mQ = 0;
            SUBJECTS.forEach((s) => {
                const readyList = getReadyExams(s.id);
                mScore += readyList.length * 100;
                readyList.forEach((ex) => { mQ += Number(ex.totalCount || s.totalCount || 25); });
            });
            maxScore = Math.max(600, mScore);
            totalQuestionsMax = mQ || 170;
        }

        const byStudent = new Map();
        state.leaderboardRows.forEach((r) => {
            if (!r.ownerUid) return;
            if (clsFilter !== 'ALL' && r.studentClass !== clsFilter) return;
            if (subFilter !== 'ALL' && r.subjectId !== subFilter) return;
            const normExam = normalizeExamId(r.examId || 'de1');
            if (activeSingleExam && normExam !== activeSingleExam) return;
            if (!activeSingleExam && !readyExamIds.includes(normExam)) return;

            if (!byStudent.has(r.ownerUid)) {
                byStudent.set(r.ownerUid, {
                    ownerUid: r.ownerUid,
                    studentName: r.studentName,
                    studentClass: r.studentClass,
                    studentSchool: r.studentSchool,
                    score: 0,
                    maxScore: maxScore,
                    correctCount: 0,
                    totalCount: totalQuestionsMax,
                    elapsedSeconds: 0,
                    subjectScores: {},
                    examRecords: {},
                    updatedAtMs: 0
                });
            }

            const agg = byStudent.get(r.ownerUid);
            const uniqueKey = `${r.subjectId}::${normExam}`;
            const prevRec = agg.examRecords[uniqueKey];

            if (!prevRec || r.bestScore >= prevRec.bestScore) {
                if (prevRec) {
                    agg.score = roundScore(agg.score - prevRec.bestScore);
                    agg.correctCount -= prevRec.bestCorrectCount;
                    agg.elapsedSeconds -= (prevRec.bestElapsedSeconds || 0);
                    agg.subjectScores[r.subjectId] = roundScore((agg.subjectScores[r.subjectId] || 0) - prevRec.bestScore);
                }
                agg.examRecords[uniqueKey] = {
                    bestScore: r.bestScore,
                    bestCorrectCount: r.bestCorrectCount,
                    bestElapsedSeconds: r.bestElapsedSeconds || 0
                };
                agg.score = roundScore(agg.score + r.bestScore);
                agg.correctCount += r.bestCorrectCount;
                agg.elapsedSeconds += (r.bestElapsedSeconds || 0);
                agg.subjectScores[r.subjectId] = roundScore((agg.subjectScores[r.subjectId] || 0) + r.bestScore);
            }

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
        const readyExamIds = getAllReadyExamIds();
        if (state.leaderboardExamFilter !== 'ALL' && !readyExamIds.includes(state.leaderboardExamFilter)) {
            state.leaderboardExamFilter = 'ALL';
        }
        const examFilter = state.leaderboardExamFilter;
        const isTeacher = ['teacher', 'admin', 'teacher-admin'].includes(state.profile?.role);

        let examTabsHtml = '';
        if (readyExamIds.length >= 2) {
            const items = [
                { id: 'ALL', label: `🏆 Tất cả đề (${readyExamIds.length} đề)` },
                ...readyExamIds.map((id) => ({ id, label: `📝 ${getExamLabel(id)}` }))
            ];
            examTabsHtml = items.map((item) => {
                const active = examFilter === item.id;
                return `
                    <button type="button" onclick="window.ontapSetHomeExamFilter('${item.id}')"
                        class="px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${active ? 'bg-sky-600 text-white border-sky-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:text-sky-700'}">
                        ${safeHtml(item.label)}
                    </button>
                `;
            }).join('');
        } else {
            const onlyId = readyExamIds[0] || 'de1';
            const isOnlyActive = examFilter === 'ALL' || examFilter === onlyId;
            examTabsHtml = `
                <button type="button" onclick="window.ontapSetHomeExamFilter('${onlyId}')"
                    class="px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${isOnlyActive ? 'bg-sky-600 text-white border-sky-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200'}">
                    📝 ${safeHtml(getExamLabel(onlyId))}
                </button>
                <button type="button" onclick="window.ontapNotifyComingSoonExam('Đề 2')"
                    class="px-3.5 py-2 rounded-xl text-xs font-bold border border-dashed border-slate-300 bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors">
                    📝 Đề 2 (Sắp mở)
                </button>
            `;
        }

        const totalAllMax = readyExamIds.length === 1
            ? 600
            : SUBJECTS.reduce((acc, s) => acc + (examFilter === 'ALL' ? getReadyExams(s.id).length : (getExamMeta(s.id, examFilter)?.status === 'ready' ? 1 : 0)) * 100, 0);

        const subjectTabsHtml = [
            { id: 'ALL', label: `🏆 Tổng 6 môn (/${totalAllMax})` },
            ...SUBJECTS.map((s) => ({ id: s.id, label: `${s.icon} ${s.shortName}` }))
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
        const myIndex = state.user ? rows.findIndex((r) => r.ownerUid === state.user.uid) : -1;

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
                    ? SUBJECTS.map((s) => `<td class="px-2 py-3 text-center text-xs font-bold text-slate-600 hidden lg:table-cell">${Number(r.subjectScores[s.id] || 0)}</td>`).join('')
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
            ? SUBJECTS.map((s) => `<th class="px-2 py-3 text-center hidden lg:table-cell" title="${safeHtml(s.name)}">${s.icon} ${safeHtml(s.shortName)}</th>`).join('')
            : '';

        sec.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                    <h3 class="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                        <span>🏆</span>
                        <span>Bảng xếp hạng ôn tập theo lớp</span>
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Theo dõi thứ hạng theo bộ đề, tổng hợp 6 môn hoặc lọc riêng từng môn</p>
                </div>
                ${isTeacher ? `
                    <button type="button" onclick="window.ontapExportExcel()"
                        class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                        📊 Xuất Excel
                    </button>
                ` : ''}
            </div>

            <div class="flex flex-wrap gap-2 mb-2.5">${examTabsHtml}</div>
            <div class="flex flex-wrap gap-2 mb-2.5">${subjectTabsHtml}</div>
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
    // ĐỊNH TUYẾN BỘ ĐỀ & TRANG CON MỖI MÔN (ontap-*.html)
    // =========================================================================
    function getRequestedExamIdFromUrl() {
        try {
            const params = new URLSearchParams(window.location.search);
            const raw = params.get('de') || params.get('exam');
            return raw ? normalizeExamId(raw) : null;
        } catch (_) {
            return null;
        }
    }

    function updateExamQueryInUrl(examId) {
        if (!window.history || typeof window.history.replaceState !== 'function') return;
        try {
            const url = new URL(window.location.href);
            const norm = normalizeExamId(examId);
            if (norm === 'de1') {
                url.searchParams.delete('de');
                url.searchParams.delete('exam');
            } else {
                url.searchParams.set('de', norm);
                url.searchParams.delete('exam');
            }
            window.history.replaceState({}, '', url.toString());
        } catch (_) {}
    }

    async function resolveExamConfig(subjectId, examId) {
        const norm = normalizeExamId(examId);
        if (state.subjectInlineExams[norm]) {
            return state.subjectInlineExams[norm];
        }
        if (window.OntapHK1ExamStore) {
            const cached = window.OntapHK1ExamStore.get(subjectId, norm);
            if (cached) return cached;

            const examMeta = getExamMeta(subjectId, norm);
            if (examMeta && examMeta.scriptSrc) {
                return await window.OntapHK1ExamStore.load(subjectId, norm, examMeta.scriptSrc);
            }
        }
        throw new Error(`Chưa có dữ liệu cho ${getExamLabel(norm)} môn ${subjectId}.`);
    }

    function applyActiveExamConfig(examId, examConfig) {
        const subjectId = state.subjectConfig.subjectId;
        const norm = normalizeExamId(examId);
        const examMeta = getExamMeta(subjectId, norm) || {
            examId: norm,
            title: examConfig.title || getExamLabel(norm),
            shortTitle: examConfig.shortTitle || getExamLabel(norm),
            subtitle: examConfig.subtitle || '',
            status: 'ready',
            pointsPerEx: examConfig.pointsPerEx
        };

        state.activeExamId = norm;
        state.activeExamMeta = examMeta;
        state.activeExamConfig = {
            ...examConfig,
            subjectId,
            examId: norm
        };
        state.allExercises = (examConfig.parts || []).flatMap((p) => p.exercises || []);
        state.exerciseMap = new Map(state.allExercises.map((ex) => [ex.id, ex]));
        state.activeTab = examConfig.parts?.[0]?.id || 1;
        state.answers = {};
        state.bestScore = 0;
        state.bestCorrectCount = 0;
        state.bestPartScores = {};
        (examConfig.parts || []).forEach((p) => { state.bestPartScores[p.id] = 0; });
        state.bestElapsedSeconds = 0;
        state.elapsedSeconds = 0;
        state.hasStarted = false;
        stopTimer();
        state.subjectLeaderboardExamFilter = norm;
    }

    window.ontapNotifyComingSoonExam = function (examLabel) {
        showToast(`${examLabel || 'Bộ đề này'} đang được biên soạn và sẽ sớm ra mắt nhé!`, 'info');
    };

    window.ontapSwitchExam = async function (examId) {
        if (!state.subjectConfig || state.mode !== 'subject') return;
        const subjectId = state.subjectConfig.subjectId;
        const normExam = normalizeExamId(examId);
        const meta = SUBJECT_MAP.get(subjectId);
        const examMeta = getExamMeta(subjectId, normExam);

        if (examMeta && examMeta.status !== 'ready') {
            showToast(`${examMeta.title} môn ${meta?.name || subjectId} đang được biên soạn và sẽ sớm ra mắt nhé!`, 'info');
            return;
        }
        if (normExam === state.activeExamId || state.isSwitchingExam) return;

        state.isSwitchingExam = true;
        try {
            // Lưu tiến độ đề hiện tại trước khi chuyển (nếu học sinh đã làm bài)
            if (Object.keys(state.answers).length > 0 || state.bestScore > 0) {
                saveCurrentSubjectLocal();
                if (state.user && window.db && Object.keys(state.answers).length > 0) {
                    syncToFirestoreNow();
                }
            }

            const targetConfig = await resolveExamConfig(subjectId, normExam);
            applyActiveExamConfig(normExam, targetConfig);
            updateExamQueryInUrl(normExam);

            const uid = state.user?.uid || 'guest';
            const localSaved = loadSubjectLocalData(subjectId, normExam, uid);
            if (localSaved) {
                applySavedData(localSaved, false);
            }

            renderSubjectPage();
            if (state.user && window.db) {
                await loadSubjectSessionFromFirestore(state.user.uid);
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showToast(`Đã chuyển sang ${examMeta?.title || getExamLabel(normExam)} — ${meta?.name || ''}`, 'info');
        } catch (err) {
            console.error('Switch exam failed:', err);
            showToast(err?.message || 'Không thể tải bộ đề này. Vui lòng thử lại.', 'error');
        } finally {
            state.isSwitchingExam = false;
        }
    };

    function getLevelBadge(level) {
        if (level === 'Cơ bản' || level === 'Mức 1') {
            return `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-50 text-sky-700 border border-sky-200">${safeHtml(level)}</span>`;
        }
        if (level === 'Vận dụng' || level === 'Mức 2') {
            return `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-blue-50 text-blue-700 border border-blue-200">${safeHtml(level)}</span>`;
        }
        return `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-50 text-amber-800 border border-amber-200">${safeHtml(level || 'Nâng cao')}</span>`;
    }

    function renderExerciseCard(ex) {
        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const ptsPerEx = Number(ex.points ?? getDefaultPointsPerEx()) || 4;
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const rec = state.answers[ex.id] || { raw: '', isCorrect: false, checked: false };
        const qType = ex.type || 'number';
        const earned = typeof rec.earnedPoints === 'number'
            ? Math.min(ptsPerEx, Math.max(0, rec.earnedPoints))
            : (rec.isCorrect ? ptsPerEx : 0);

        let statusBadge = '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500">Chưa làm</span>';
        let cardBorder = 'border-slate-200';
        if (rec.checked && rec.isCorrect) {
            statusBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-200">✓ +${ptsPerEx} điểm</span>`;
            cardBorder = 'border-emerald-300';
        } else if (rec.checked && !rec.isCorrect && earned > 0) {
            statusBadge = `<span class="px-2.5 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-800 border border-amber-200">◐ +${earned}/${ptsPerEx} điểm</span>`;
            cardBorder = 'border-amber-300';
        } else if (rec.checked && !rec.isCorrect) {
            statusBadge = '<span class="px-2.5 py-1 rounded-full text-xs font-black bg-rose-100 text-rose-700 border border-rose-200">✕ Thử lại</span>';
            cardBorder = 'border-rose-300';
        }

        let feedbackHtml = '';
        if (rec.checked && rec.isCorrect) {
            const ansSummary = ex.displayAnswer || (ex.answer !== undefined ? String(ex.answer) : '');
            feedbackHtml = `
                <div class="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 animate-pop">
                    <div class="flex items-center gap-2 font-black text-sm text-emerald-800 mb-1.5">
                        <span>🌟</span>
                        <span>Chính xác!${ansSummary ? ` Đáp án: ${safeHtml(ansSummary)}${ex.unit ? ' ' + safeHtml(ex.unit) : ''}` : ` (+${ptsPerEx} điểm)`}</span>
                    </div>
                    <div class="text-sm font-medium leading-relaxed text-emerald-900">${ex.solution}</div>
                </div>
            `;
        } else if (rec.checked && !rec.isCorrect) {
            const hintHeading = earned > 0
                ? `Em đạt ${earned}/${ptsPerEx} điểm! Xem gợi ý để hoàn thiện trọn điểm nhé:`
                : 'Gợi ý cách làm (em hãy sửa lại đáp án rồi bấm E nhé):';
            feedbackHtml = `
                <div class="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 animate-pop">
                    <div class="flex items-center gap-2 font-black text-sm text-amber-800 mb-1.5">
                        <span>💡</span>
                        <span>${hintHeading}</span>
                    </div>
                    <div class="text-sm font-medium leading-relaxed text-amber-950">${ex.guidance}</div>
                </div>
            `;
        }

        const tagBlock = ex.tag ? `<div class="inline-block px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-extrabold uppercase tracking-wide">${safeHtml(ex.tag)}</div>` : '';
        const passageBlock = ex.passage ? `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-700 font-medium leading-relaxed whitespace-pre-line">${safeHtml(ex.passage)}</div>` : '';
        const svgBlock = ex.svg ? `<div class="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 flex justify-center">${ex.svg}</div>` : '';
        const tableBlock = ex.tableHtml ? `<div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">${ex.tableHtml}</div>` : '';
        const checkBtnBlock = (label = 'Chấm bài') => `
            <div class="flex justify-end pt-1">
                <button type="button" onclick="window.ontapCheckSingle(${ex.id})" title="Kiểm tra Bài ${ex.id}"
                    class="px-5 py-2.5 rounded-2xl ${style.btn} text-white font-black text-base shadow-md transition-all active:scale-95 flex items-center gap-2">
                    <span>E</span>
                    <span class="text-xs font-extrabold uppercase tracking-wider">${label}</span>
                </button>
            </div>
        `;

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
                    ${tagBlock}
                    ${passageBlock}
                    <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    ${svgBlock}
                    ${tableBlock}
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${optionsHtml}</div>
                    ${checkBtnBlock('Chấm bài')}
                </div>
            `;
        } else if (qType === 'truefalse') {
            const selections = rec.selections || {};
            const itemsHtml = (ex.items || []).map((item) => {
                const chosen = selections[item.key] || '';
                const isItemRight = rec.checked && chosen === item.answer;
                const isItemWrong = rec.checked && chosen !== item.answer;
                const rowBorder = isItemRight
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : (isItemWrong ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200 bg-slate-50/70');

                const btnStyle = (val) => {
                    const active = chosen === val;
                    if (active) {
                        if (rec.checked) {
                            return val === item.answer
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                : 'bg-rose-600 text-white border-rose-600 shadow-sm';
                        }
                        return 'bg-blue-600 text-white border-blue-600 shadow-sm';
                    }
                    return 'bg-white text-slate-700 border-slate-300 hover:border-blue-400 hover:text-blue-700';
                };

                return `
                    <div class="p-3.5 rounded-2xl border-2 ${rowBorder} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="text-sm sm:text-base font-bold text-slate-800 leading-snug">
                            <span class="font-black text-blue-700 mr-1.5">${safeHtml(item.key)})</span>${safeHtml(item.text)}
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <button type="button" onclick="window.ontapSelectTrueFalse(${ex.id}, '${safeHtml(item.key)}', 'Đ')"
                                class="w-14 py-2 rounded-xl border-2 font-black text-xs sm:text-sm transition-all active:scale-95 ${btnStyle('Đ')}">Đ</button>
                            <button type="button" onclick="window.ontapSelectTrueFalse(${ex.id}, '${safeHtml(item.key)}', 'S')"
                                class="w-14 py-2 rounded-xl border-2 font-black text-xs sm:text-sm transition-all active:scale-95 ${btnStyle('S')}">S</button>
                        </div>
                    </div>
                `;
            }).join('');

            bodyHtml = `
                <div class="space-y-4">
                    ${tagBlock}
                    ${passageBlock}
                    <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    ${svgBlock}
                    ${tableBlock}
                    <div class="space-y-2.5">${itemsHtml}</div>
                    ${checkBtnBlock('Chấm bài')}
                </div>
            `;
        } else if (qType === 'match') {
            const selections = rec.selections || {};
            const optionsListHtml = (ex.options || []).map((opt) => `
                <div class="flex items-start gap-2 text-xs sm:text-sm font-bold text-slate-700 bg-white px-3 py-2 rounded-xl border border-slate-200">
                    <span class="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 font-black shrink-0">${safeHtml(opt.key)}</span>
                    <span class="leading-snug">${safeHtml(opt.text)}</span>
                </div>
            `).join('');

            const pairsHtml = (ex.pairs || []).map((pair) => {
                const chosen = selections[pair.key] || '';
                const isPairRight = rec.checked && chosen === pair.answer;
                const isPairWrong = rec.checked && chosen !== pair.answer;
                const rowBorder = isPairRight
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : (isPairWrong ? 'border-rose-300 bg-rose-50/50' : 'border-slate-200 bg-white');

                const keyBtns = (ex.options || []).map((opt) => {
                    const active = chosen === opt.key;
                    let cls = 'bg-slate-50 text-slate-700 border-slate-300 hover:border-blue-400 hover:text-blue-700';
                    if (active) {
                        if (rec.checked) {
                            cls = opt.key === pair.answer
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                : 'bg-rose-600 text-white border-rose-600 shadow-sm';
                        } else {
                            cls = 'bg-blue-600 text-white border-blue-600 shadow-sm';
                        }
                    }
                    return `
                        <button type="button" onclick="window.ontapSelectMatch(${ex.id}, '${safeHtml(pair.key)}', '${safeHtml(opt.key)}')"
                            class="w-9 h-9 rounded-xl border-2 font-black text-xs transition-all active:scale-95 ${cls}">
                            ${safeHtml(opt.key)}
                        </button>
                    `;
                }).join('');

                return `
                    <div class="p-3.5 rounded-2xl border-2 ${rowBorder} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="text-sm sm:text-base font-bold text-slate-800 leading-snug">
                            <span class="font-black text-blue-700 mr-1.5">${safeHtml(pair.key)}.</span>${safeHtml(pair.left)}
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">${keyBtns}</div>
                    </div>
                `;
            }).join('');

            bodyHtml = `
                <div class="space-y-4">
                    ${tagBlock}
                    ${passageBlock}
                    <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <div class="text-xs font-black uppercase tracking-wider text-slate-500">${safeHtml(ex.rightHeader || 'Cột B (Chọn chữ cái tương ứng)')}</div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${optionsListHtml}</div>
                    </div>
                    <div class="space-y-2.5">
                        <div class="text-xs font-black uppercase tracking-wider text-slate-500">${safeHtml(ex.leftHeader || 'Cột A — Chọn ý nối ở Cột B')}</div>
                        ${pairsHtml}
                    </div>
                    ${checkBtnBlock('Chấm bài')}
                </div>
            `;
        } else if (qType === 'fill_blanks') {
            const values = Array.isArray(rec.values) ? rec.values : [];
            const blanks = ex.blanks || [];

            const renderBlankInput = (idx, extraClass = '') => {
                const b = blanks[idx] || {};
                const val = values[idx] !== undefined ? values[idx] : '';
                const inputType = b.inputType || 'text';
                let stateCls = 'border-blue-200 bg-blue-50/40 text-blue-800';
                if (rec.checked) {
                    const ok = isSingleBlankCorrect(b, val);
                    stateCls = ok
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 is-correct'
                        : 'border-rose-500 bg-rose-50 text-rose-800 is-wrong';
                }
                const widthPx = Math.min(260, Math.max(105, String(val || '').length * 13 + 36));
                return `<input type="text"
                    id="input-ex-${ex.id}-blank-${idx}"
                    data-ex-id="${ex.id}"
                    data-blank-idx="${idx}"
                    value="${safeHtml(val)}"
                    onfocus="window.ontapFocusBlank(${ex.id}, ${idx})"
                    oninput="window.ontapBlankInput(this, ${ex.id}, ${idx})"
                    onkeydown="window.ontapInputKeydown(event, ${ex.id})"
                    inputmode="${inputType === 'number' ? 'decimal' : 'text'}"
                    placeholder="${safeHtml(b.placeholder || '...')}"
                    style="width: ${widthPx}px;"
                    class="px-3 py-1.5 rounded-xl border-2 text-sm sm:text-base font-black text-center outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all ${stateCls} ${extraClass}">`;
            };

            const wordBankHtml = Array.isArray(ex.wordBank) && ex.wordBank.length > 0
                ? `<div class="p-3 rounded-2xl bg-sky-50/70 border border-sky-200 flex flex-wrap items-center gap-2">
                        <span class="text-xs font-black text-sky-800 mr-1">Gợi ý từ (bấm để điền):</span>
                        ${ex.wordBank.map((w) => `
                            <button type="button" onclick="window.ontapPickWordBank(${ex.id}, '${safeHtml(w)}')"
                                class="px-3 py-1.5 rounded-xl bg-white hover:bg-blue-600 hover:text-white border border-sky-300 text-xs sm:text-sm font-extrabold text-slate-800 shadow-sm transition-colors active:scale-95">
                                ${safeHtml(w)}
                            </button>
                        `).join('')}
                   </div>`
                : '';

            let blanksBodyHtml = '';
            const mode = ex.layoutMode || 'inline';
            if (mode === 'diagram') {
                const stepsHtml = blanks.map((b, idx) => `
                    <div class="flex items-center gap-2">
                        <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center gap-1">
                            <span class="text-[10px] font-black uppercase text-slate-400">${safeHtml(b.stepLabel || `Bước ${idx + 1}`)}</span>
                            ${renderBlankInput(idx)}
                        </div>
                        ${idx < blanks.length - 1 ? '<span class="text-xl font-black text-blue-600 shrink-0">→</span>' : ''}
                    </div>
                `).join('');
                blanksBodyHtml = `<div class="flex flex-wrap items-center justify-center gap-2.5 p-3 sm:p-4 rounded-2xl bg-slate-50/80 border border-slate-200">${stepsHtml}</div>`;
            } else if (mode === 'list') {
                const listItems = (ex.items || blanks.map((_, idx) => ({ label: `Ý ${idx + 1}:`, blank: idx }))).map((it) => `
                    <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
                        <span class="text-sm sm:text-base font-extrabold text-slate-800">${safeHtml(it.label)}</span>
                        <div class="flex items-center gap-2">
                            ${renderBlankInput(it.blank)}
                            ${it.unit ? `<span class="text-sm sm:text-base font-black text-slate-700">${safeHtml(it.unit)}</span>` : ''}
                        </div>
                    </div>
                `).join('');
                blanksBodyHtml = `<div class="grid grid-cols-1 ${ex.listCols === 2 ? 'sm:grid-cols-2' : ''} gap-2.5">${listItems}</div>`;
            } else {
                const segsHtml = (ex.segments || []).map((seg) => {
                    if (typeof seg === 'string') {
                        return `<span class="leading-loose">${safeHtml(seg)}</span>`;
                    }
                    if (seg && typeof seg.blank === 'number') {
                        return `<span class="inline-block mx-1 my-1 align-middle">${renderBlankInput(seg.blank)}</span>`;
                    }
                    return '';
                }).join('');
                blanksBodyHtml = `<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-base sm:text-lg font-bold text-slate-800 leading-loose">${segsHtml}</div>`;
            }

            bodyHtml = `
                <div class="space-y-4">
                    ${tagBlock}
                    ${passageBlock}
                    <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    ${svgBlock}
                    ${tableBlock}
                    ${wordBankHtml}
                    ${blanksBodyHtml}
                    ${checkBtnBlock('Chấm bài')}
                </div>
            `;
        } else if (qType === 'multi_select') {
            const selectedArr = Array.isArray(rec.selected) ? rec.selected : [];
            const correctSet = new Set((ex.answers || []).map((a) => String(a).toUpperCase()));
            const optionsHtml = (ex.options || []).map((opt) => {
                const key = String(opt.key).toUpperCase();
                const isSelected = selectedArr.includes(key);
                let optClass = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300';
                let boxClass = 'bg-white border-slate-300 text-slate-500';
                let mark = '';

                if (isSelected) {
                    if (rec.checked) {
                        if (correctSet.has(key)) {
                            optClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200';
                            boxClass = 'bg-emerald-600 border-emerald-600 text-white';
                            mark = '✓';
                        } else {
                            optClass = 'bg-rose-50 border-rose-500 text-rose-900 ring-2 ring-rose-200';
                            boxClass = 'bg-rose-600 border-rose-600 text-white';
                            mark = '✕';
                        }
                    } else {
                        optClass = 'bg-blue-50 border-blue-600 text-blue-900 ring-2 ring-blue-200';
                        boxClass = 'bg-blue-600 border-blue-600 text-white';
                        mark = '✓';
                    }
                }

                return `
                    <button type="button"
                        onclick="window.ontapToggleMultiSelect(${ex.id}, '${safeHtml(key)}')"
                        class="w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all flex items-start gap-3 ${optClass}">
                        <span class="w-6 h-6 rounded-lg border-2 shrink-0 flex items-center justify-center font-black text-xs mt-0.5 ${boxClass}">
                            ${mark}
                        </span>
                        <span class="leading-snug"><strong class="mr-1">${safeHtml(key)}.</strong>${safeHtml(opt.text)}</span>
                    </button>
                `;
            }).join('');

            bodyHtml = `
                <div class="space-y-4">
                    ${tagBlock}
                    ${passageBlock}
                    <p class="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    ${svgBlock}
                    ${tableBlock}
                    <div class="text-xs font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl inline-block">
                        📌 Có thể chọn nhiều đáp án đúng
                    </div>
                    <div class="space-y-2.5">${optionsHtml}</div>
                    ${checkBtnBlock('Chấm bài')}
                </div>
            `;
        } else if (qType === 'text' || ex.layout === 'word') {
            const inputStateClass = rec.checked ? (rec.isCorrect ? 'is-correct' : 'is-wrong') : '';
            const widthPx = Math.min(320, Math.max(150, String(rec.raw || '').length * 14 + 48));
            const labelText = ex.inputLabel || 'Đáp án:';
            const placeholderText = qType === 'text' ? (ex.placeholder || 'Nhập câu trả lời...') : 'Nhập số...';

            bodyHtml = `
                <div class="space-y-4">
                    ${tagBlock}
                    ${passageBlock}
                    <p class="text-base sm:text-xl font-bold text-slate-800 leading-relaxed">${safeHtml(ex.prompt)}</p>
                    ${svgBlock}
                    ${tableBlock}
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
                        ${svgBlock}
                        ${tableBlock}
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
                    <div class="space-y-3">
                        ${svgBlock}
                        ${tableBlock}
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

    function updateSubjectMetaDom(metrics) {
        if (!state.subjectConfig) return;
        const subjectId = state.subjectConfig.subjectId;
        const meta = SUBJECT_MAP.get(subjectId);
        const examTitle = state.activeExamMeta?.title || getExamLabel(state.activeExamId);
        const totalCount = metrics ? metrics.totalCount : state.allExercises.length;
        const ptsPerEx = metrics ? metrics.ptsPerEx : getDefaultPointsPerEx();

        const isVariable = Boolean(state.activeExamMeta?.variablePoints || state.activeExamConfig?.variablePoints);

        const headerBadge = document.getElementById('header-exam-badge');
        if (headerBadge) {
            headerBadge.textContent = `${examTitle} • ${totalCount} ${isVariable ? 'câu' : 'bài'} • 100đ`;
        }

        const progressTitle = document.getElementById('progress-subject-title');
        if (progressTitle && meta) {
            progressTitle.textContent = `Tiến độ môn ${meta.name} — ${examTitle}`;
        }

        const footerMeta = document.getElementById('footer-exam-meta');
        if (footerMeta) {
            const detailText = isVariable
                ? `${safeHtml(examTitle)} (${totalCount} câu • Thang 100 điểm = 10,0đ)`
                : `${safeHtml(examTitle)} (${totalCount} bài × ${ptsPerEx} điểm = 100 điểm)`;
            footerMeta.innerHTML = `Phát triển bởi <strong class="text-blue-600">LÊ THÀNH LONG</strong> • ${detailText}`;
        }

        if (meta) {
            document.title = `Ôn tập ${meta.name} 5 HK1 (${examTitle}) — EduRobot`;
        }
    }

    function ensureExamSwitcherContainer() {
        let bar = document.getElementById('exam-switcher-bar');
        if (bar) return bar;
        const subjectSwitcher = document.getElementById('subject-switcher-bar');
        if (!subjectSwitcher || !subjectSwitcher.parentElement) return null;
        bar = document.createElement('div');
        bar.id = 'exam-switcher-bar';
        bar.className = 'bg-white border-b border-slate-200';
        subjectSwitcher.parentElement.insertAdjacentElement('afterend', bar);
        return bar;
    }

    function renderExamSwitcherBar() {
        const bar = ensureExamSwitcherContainer();
        if (!bar || !state.subjectConfig) return;
        const subjectId = state.subjectConfig.subjectId;
        const meta = SUBJECT_MAP.get(subjectId);
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const exams = getSubjectExams(subjectId);

        const buttonsHtml = exams.map((ex) => {
            const norm = normalizeExamId(ex.examId);
            const isReady = ex.status === 'ready';
            const isActive = norm === state.activeExamId;

            if (!isReady) {
                return `
                    <button type="button" onclick="window.ontapSwitchExam('${norm}')"
                        class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-dashed border-slate-300 bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors">
                        <span>📝</span>
                        <span>${safeHtml(ex.title)}</span>
                        <span class="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-500 text-[10px] font-extrabold">Sắp mở</span>
                    </button>
                `;
            }

            const summary = isActive
                ? { bestScore: state.bestScore, attemptedCount: Object.values(state.answers).filter((a) => a && a.checked).length }
                : computeLocalSummaryForExam(subjectId, norm);

            const scoreBadge = summary.bestScore > 0 || summary.attemptedCount > 0
                ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-black ${isActive ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'}">${summary.bestScore}/100đ</span>`
                : `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'}">Chưa làm</span>`;

            return `
                <button type="button" onclick="window.ontapSwitchExam('${norm}')"
                    data-exam-id="${norm}"
                    class="shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-black border transition-all ${isActive ? style.tabActive : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:text-blue-700'}">
                    <span>📝 ${safeHtml(ex.title)}</span>
                    ${scoreBadge}
                </button>
            `;
        }).join('');

        bar.innerHTML = `
            <div class="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto tab-scroll">
                <span class="text-[11px] font-black uppercase tracking-wider text-slate-400 shrink-0 mr-1">Bộ đề:</span>
                ${buttonsHtml}
            </div>
        `;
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
        if (barEl) barEl.style.width = `${metrics.totalCount > 0 ? Math.round((metrics.totalCorrect / metrics.totalCount) * 100) : 0}%`;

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

        updateSubjectMetaDom(metrics);
        renderExamSwitcherBar();
        renderSubjectTabs();
    }

    function renderSubjectTabs() {
        const tabsEl = document.getElementById('part-tabs');
        if (!tabsEl || !state.subjectConfig) return;
        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const metrics = computeSubjectMetrics();
        const parts = getActiveParts();

        const partTabHtml = parts.map((p) => {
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

    function renderExamStartScreen(container) {
        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const parts = getActiveParts();
        const metrics = computeSubjectMetrics();
        const examTitle = state.activeExamMeta?.title || getExamLabel(state.activeExamId);
        const isVariable = Boolean(state.activeExamMeta?.variablePoints || state.activeExamConfig?.variablePoints);
        const isResuming = metrics.totalAttempted > 0 || state.elapsedSeconds > 0;
        const examSubtitle = state.activeExamMeta?.subtitle || state.activeExamConfig?.subtitle || meta?.desc || '';

        container.innerHTML = `
            <div class="bg-gradient-to-r ${style.hero} rounded-3xl p-5 sm:p-7 text-white shadow-lg">
                <div class="text-xs font-extrabold uppercase tracking-widest text-white/80 mb-1">
                    ${safeHtml(meta?.name || 'Ôn tập HK1')} • ${safeHtml(examTitle)}
                </div>
                <h2 class="text-xl sm:text-2xl font-black">${isResuming ? 'Tiếp tục làm bài' : 'Sẵn sàng làm bài'} — ${safeHtml(examTitle)}</h2>
                ${examSubtitle ? `<p class="text-xs sm:text-sm text-white/90 font-medium mt-1.5">${safeHtml(examSubtitle)}</p>` : ''}
            </div>

            <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm text-center space-y-5 animate-pop">
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                    <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Cấu trúc</div>
                        <div class="text-lg sm:text-xl font-black text-slate-900 mt-0.5">${parts.length} phần</div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Số lượng</div>
                        <div class="text-lg sm:text-xl font-black text-slate-900 mt-0.5">${metrics.totalCount} ${isVariable ? 'câu' : 'bài'}</div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Thang điểm</div>
                        <div class="text-lg sm:text-xl font-black text-slate-900 mt-0.5">100 điểm</div>
                    </div>
                    <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Đồng hồ</div>
                        <div class="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
                            <span class="ontap-timer-display tabular-nums">${formatSeconds(state.elapsedSeconds)}</span>
                        </div>
                        <div class="text-[10px] font-bold text-slate-500">${isResuming ? 'Đang tạm dừng' : 'Chưa tính giờ'}</div>
                    </div>
                </div>

                ${isResuming ? `
                    <div class="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-blue-50 border border-blue-200 text-xs sm:text-sm font-bold text-blue-800">
                        <span>Đã làm <strong>${metrics.totalAttempted}/${metrics.totalCount}</strong></span>
                        <span class="text-blue-300">•</span>
                        <span>Điểm hiện tại: <strong>${metrics.totalScore}/100</strong></span>
                        <span class="text-blue-300">•</span>
                        <span>Kỷ lục: <strong>${state.bestScore}/100</strong></span>
                    </div>
                ` : ''}

                <p class="text-sm sm:text-base font-bold text-slate-600">
                    ⏱️ Hệ thống chỉ bắt đầu tính giờ sau khi em bấm nút bên dưới.
                </p>

                <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                    <button type="button" id="btn-start-exam" onclick="window.ontapStartExam()"
                        class="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 rounded-2xl ${style.btn} text-white font-black text-base sm:text-lg shadow-lg transition-all active:scale-95">
                        <span>▶</span>
                        <span>${isResuming ? 'Tiếp tục làm bài' : 'Bắt đầu làm bài'}</span>
                    </button>
                    <button type="button" onclick="window.ontapSwitchTab('summary')"
                        class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-black text-xs sm:text-sm transition-colors">
                        <span>🏆</span>
                        <span>Xem tổng kết &amp; bảng xếp hạng</span>
                    </button>
                </div>
            </div>
        `;
    }

    function renderActiveSubjectPart() {
        const container = document.getElementById('part-container');
        if (!container || !state.subjectConfig) return;

        if (state.activeTab === 'summary') {
            renderSubjectSummaryAndRanking(container);
            return;
        }

        if (!state.hasStarted) {
            renderExamStartScreen(container);
            return;
        }

        const meta = SUBJECT_MAP.get(state.subjectConfig.subjectId);
        const style = COLOR_STYLES[meta?.color || 'blue'] || COLOR_STYLES.blue;
        const parts = getActiveParts();
        const part = parts.find((p) => p.id === state.activeTab) || parts[0];
        if (!part) return;

        const metrics = computeSubjectMetrics();
        const partScore = metrics.partScores[part.id] || 0;
        const partMax = metrics.partMaxScores[part.id] || 20;
        const partCorrect = metrics.partCorrect[part.id] || 0;
        const partIdx = parts.findIndex((p) => p.id === part.id);
        const nextTab = partIdx < parts.length - 1 ? parts[partIdx + 1].id : 'summary';
        const nextLabel = partIdx < parts.length - 1 ? `Chuyển sang Phần ${partIdx + 2} →` : 'Xem Tổng kết & Xếp hạng 🏆';
        const examTitle = state.activeExamMeta?.title || getExamLabel(state.activeExamId);

        container.innerHTML = `
            <div class="bg-gradient-to-r ${style.hero} rounded-3xl p-5 sm:p-7 text-white shadow-lg">
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <div class="text-xs font-extrabold uppercase tracking-widest text-white/80 mb-1">${safeHtml(examTitle)} • Chuyên đề ${partIdx + 1} / ${parts.length} • ${part.exercises.length} bài tập</div>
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
        const parts = getActiveParts();
        const examTitle = state.activeExamMeta?.title || getExamLabel(state.activeExamId);

        const partRowsHtml = parts.map((p) => {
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
                        <div class="text-xs font-black uppercase tracking-widest text-blue-600 mb-1">Báo cáo kết quả môn ${safeHtml(meta?.name || '')} • ${safeHtml(examTitle)}</div>
                        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Tổng kết bài ôn tập HK1 — ${safeHtml(examTitle)}</h2>
                        <p class="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                            ${state.user
                                ? `Học sinh: <strong>${safeHtml(state.profile?.name || 'Học sinh')}</strong> • Lớp: <strong>${safeHtml(state.profile?.studentClass || 'Chưa chọn lớp')}</strong>`
                                : 'Em đang làm ở chế độ Khách. Đăng nhập để ghi nhận điểm chính thức lên Bảng xếp hạng.'}
                        </p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        ${!state.hasStarted ? `
                            <button type="button" onclick="window.ontapStartExam()"
                                class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                                ▶ ${(metrics.totalAttempted > 0 || state.elapsedSeconds > 0) ? 'Tiếp tục làm bài' : 'Bắt đầu làm bài'}
                            </button>
                        ` : ''}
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
                            🔄 Làm lại ${safeHtml(examTitle)}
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
                        <div class="text-[11px] font-black uppercase tracking-wider text-sky-700">Kỷ lục (${safeHtml(examTitle)})</div>
                        <div class="text-3xl font-black text-sky-800 mt-1">${state.bestScore}<span class="text-base text-sky-600">/100</span></div>
                    </div>
                    <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                        <div class="text-[11px] font-black uppercase tracking-wider text-amber-800">Xếp loại</div>
                        <div class="text-lg sm:text-xl font-black text-amber-900 mt-2">${clsInfo.emoji} ${clsInfo.label}</div>
                        <div class="text-[11px] font-bold text-amber-700 mt-0.5">⏱️ ${formatSeconds(state.elapsedSeconds)}</div>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(5, parts.length)} gap-3">
                    ${partRowsHtml}
                </div>
            </section>

            <section id="subject-leaderboard-section" class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm"></section>
        `;

        renderSubjectLeaderboard();
    }

    function aggregateSubjectLeaderboardRows(subjectId, examFilter, clsFilter) {
        const readyExams = getReadyExams(subjectId);
        const readyIds = readyExams.map((e) => normalizeExamId(e.examId));

        if (examFilter !== 'ALL') {
            const normExam = normalizeExamId(examFilter);
            const byStudent = new Map();
            state.leaderboardRows.forEach((r) => {
                if (!r.ownerUid) return;
                if (r.subjectId !== subjectId || normalizeExamId(r.examId) !== normExam) return;
                if (clsFilter !== 'ALL' && r.studentClass !== clsFilter) return;
                const prev = byStudent.get(r.ownerUid);
                if (!prev || r.bestScore >= prev.bestScore) {
                    byStudent.set(r.ownerUid, { ...r, maxScore: 100 });
                }
            });
            return Array.from(byStudent.values())
                .sort((a, b) => (b.bestScore - a.bestScore) || (b.bestCorrectCount - a.bestCorrectCount) || ((a.bestElapsedSeconds || 999999) - (b.bestElapsedSeconds || 999999)) || ((a.updatedAtMs || 0) - (b.updatedAtMs || 0)));
        }

        const maxScore = Math.max(100, readyIds.length * 100);
        const totalQuestions = readyExams.reduce((acc, ex) => acc + Number(ex.totalCount || SUBJECT_MAP.get(subjectId)?.totalCount || 25), 0);
        const byStudent = new Map();

        state.leaderboardRows.forEach((r) => {
            if (!r.ownerUid || r.subjectId !== subjectId) return;
            if (clsFilter !== 'ALL' && r.studentClass !== clsFilter) return;
            const normExam = normalizeExamId(r.examId || 'de1');
            if (!readyIds.includes(normExam)) return;

            if (!byStudent.has(r.ownerUid)) {
                byStudent.set(r.ownerUid, {
                    ownerUid: r.ownerUid,
                    studentName: r.studentName,
                    studentClass: r.studentClass,
                    studentSchool: r.studentSchool,
                    bestScore: 0,
                    maxScore: maxScore,
                    bestCorrectCount: 0,
                    totalCount: totalQuestions,
                    bestElapsedSeconds: 0,
                    examScores: {},
                    examRecords: {},
                    updatedAtMs: 0
                });
            }
            const agg = byStudent.get(r.ownerUid);
            const prevRec = agg.examRecords[normExam];
            if (!prevRec || r.bestScore >= prevRec.bestScore) {
                if (prevRec) {
                    agg.bestScore = roundScore(agg.bestScore - prevRec.bestScore);
                    agg.bestCorrectCount -= prevRec.bestCorrectCount;
                    agg.bestElapsedSeconds -= (prevRec.bestElapsedSeconds || 0);
                }
                agg.examRecords[normExam] = {
                    bestScore: r.bestScore,
                    bestCorrectCount: r.bestCorrectCount,
                    bestElapsedSeconds: r.bestElapsedSeconds || 0
                };
                agg.examScores[normExam] = r.bestScore;
                agg.bestScore = roundScore(agg.bestScore + r.bestScore);
                agg.bestCorrectCount += r.bestCorrectCount;
                agg.bestElapsedSeconds += (r.bestElapsedSeconds || 0);
            }
            if (r.studentName && r.studentName !== 'Học sinh') agg.studentName = r.studentName;
            if (r.studentClass && r.studentClass !== 'Chưa xếp lớp') agg.studentClass = r.studentClass;
            if (r.updatedAtMs > agg.updatedAtMs) agg.updatedAtMs = r.updatedAtMs;
        });

        return Array.from(byStudent.values())
            .sort((a, b) => (b.bestScore - a.bestScore) || (b.bestCorrectCount - a.bestCorrectCount) || ((a.bestElapsedSeconds || 999999) - (b.bestElapsedSeconds || 999999)) || ((a.updatedAtMs || 0) - (b.updatedAtMs || 0)));
    }

    function renderSubjectLeaderboard() {
        const sec = document.getElementById('subject-leaderboard-section');
        if (!sec || !state.subjectConfig) return;

        const subjectId = state.subjectConfig.subjectId;
        const meta = SUBJECT_MAP.get(subjectId);
        const filter = state.leaderboardClassFilter;
        const readyExams = getReadyExams(subjectId);
        const readyIds = readyExams.map((e) => normalizeExamId(e.examId));
        let examFilter = state.subjectLeaderboardExamFilter || state.activeExamId || 'de1';
        if (examFilter !== 'ALL' && !readyIds.includes(examFilter)) {
            examFilter = state.activeExamId || 'de1';
            state.subjectLeaderboardExamFilter = examFilter;
        }
        const isTeacher = ['teacher', 'admin', 'teacher-admin'].includes(state.profile?.role);

        const examFilterButtons = readyExams.map((ex) => {
            const norm = normalizeExamId(ex.examId);
            const active = examFilter === norm;
            return `
                <button type="button" onclick="window.ontapSetSubjectLeaderboardExamFilter('${norm}')"
                    class="px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${active ? 'bg-sky-600 text-white border-sky-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50 hover:text-sky-700'}">
                    📝 ${safeHtml(ex.title)}
                </button>
            `;
        }).join('') + (readyExams.length >= 2 ? `
            <button type="button" onclick="window.ontapSetSubjectLeaderboardExamFilter('ALL')"
                class="px-3.5 py-2 rounded-xl text-xs font-black border transition-all ${examFilter === 'ALL' ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700'}">
                🏆 Tổng ${readyExams.length} đề (/${readyExams.length * 100})
            </button>
        ` : '');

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

        const filtered = aggregateSubjectLeaderboardRows(subjectId, examFilter, filter);
        const maxScore = examFilter === 'ALL' ? Math.max(100, readyExams.length * 100) : 100;

        const myRankIndex = state.user ? filtered.findIndex((r) => r.ownerUid === state.user.uid) : -1;
        const myRankBanner = state.user && state.profile?.role === 'student'
            ? (myRankIndex >= 0
                ? `<div class="mb-5 p-4 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-blue-900">
                        <span>🎯 Thứ hạng môn ${safeHtml(meta?.name || '')} (${examFilter === 'ALL' ? 'Tổng các đề' : getExamLabel(examFilter)} • ${filter === 'ALL' ? 'Toàn khối 5' : 'Lớp ' + safeHtml(filter)}): <strong class="text-lg text-blue-700">Hạng #${myRankIndex + 1}</strong> / ${filtered.length} học sinh</span>
                        <span>Điểm xếp hạng: <strong class="text-emerald-700">${filtered[myRankIndex].bestScore}/${maxScore}</strong></span>
                   </div>`
                : `<div class="mb-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600">
                        Em chưa có điểm trong bảng xếp hạng ở mục lọc này.
                   </div>`)
            : '';

        const parts = getActiveParts();
        const showPartCols = examFilter !== 'ALL' && examFilter === state.activeExamId;
        const extraHeaders = showPartCols
            ? parts.map((p, i) => `<th class="px-2 py-3 text-center hidden md:table-cell" title="${safeHtml(p.shortTitle)}">P${i + 1}</th>`).join('')
            : (examFilter === 'ALL'
                ? readyExams.map((ex) => `<th class="px-2 py-3 text-center hidden md:table-cell">${safeHtml(ex.title)}</th>`).join('')
                : '');
        const extraColCount = showPartCols ? parts.length : (examFilter === 'ALL' ? readyExams.length : 0);

        const tableBodyHtml = filtered.length > 0
            ? filtered.map((r, idx) => {
                const rank = idx + 1;
                const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}`;
                const isMe = state.user && r.ownerUid === state.user.uid;
                const clsInfo = getRankClassification(r.bestScore, maxScore);

                let extraCells = '';
                if (showPartCols) {
                    const ps = r.bestPartScores || {};
                    extraCells = parts.map((p) => `<td class="px-2 py-3 text-center text-xs font-bold text-slate-600 hidden md:table-cell">${Number(ps[p.id] || 0)}</td>`).join('');
                } else if (examFilter === 'ALL') {
                    const es = r.examScores || {};
                    extraCells = readyExams.map((ex) => `<td class="px-2 py-3 text-center text-xs font-bold text-slate-600 hidden md:table-cell">${Number(es[normalizeExamId(ex.examId)] || 0)}</td>`).join('');
                }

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
                        ${extraCells}
                        <td class="px-3 py-3 text-center font-black text-base text-blue-700">${r.bestScore}<span class="text-xs text-slate-400">/${maxScore}</span></td>
                        <td class="px-3 py-3 text-center text-xs font-bold text-emerald-700">${r.bestCorrectCount}/${r.totalCount}</td>
                        <td class="px-3 py-3 text-center text-xs font-bold text-slate-600 tabular-nums">${formatSeconds(r.bestElapsedSeconds)}</td>
                        <td class="px-3 py-3 text-center">
                            <span class="px-2 py-0.5 rounded-full text-[11px] font-black border ${clsInfo.badge}">${clsInfo.label}</span>
                        </td>
                    </tr>
                `;
            }).join('')
            : `<tr><td colspan="${7 + extraColCount}" class="text-center py-10 text-slate-400 font-bold text-sm">Chưa có học sinh nào nộp điểm ở mục lọc này.</td></tr>`;

        sec.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                    <h3 class="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                        <span>🏆</span>
                        <span>Bảng xếp hạng môn ${safeHtml(meta?.name || '')} theo lớp</span>
                    </h3>
                    <p class="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Xếp hạng theo điểm cao nhất, số câu đúng và thời gian hoàn thành</p>
                </div>
                ${isTeacher ? `
                    <button type="button" onclick="window.ontapExportExcel()"
                        class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider shadow transition-all active:scale-95">
                        📊 Xuất Excel
                    </button>
                ` : ''}
            </div>

            <div class="flex flex-wrap gap-2 mb-3">${examFilterButtons}</div>
            <div class="flex flex-wrap gap-2 mb-5">${classButtons}</div>
            ${myRankBanner}

            <div class="overflow-x-auto rounded-2xl border border-slate-200">
                <table class="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                        <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                            <th class="px-3 py-3 text-center w-14">Hạng</th>
                            <th class="px-3 py-3">Học sinh</th>
                            <th class="px-3 py-3 text-center">Lớp</th>
                            ${extraHeaders}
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
        const activeExam = state.activeExamId || 'de1';

        bar.innerHTML = SUBJECTS.map((s) => {
            const isCurrent = s.id === currentId;
            const style = COLOR_STYLES[s.color] || COLOR_STYLES.blue;
            const targetExamMeta = getExamMeta(s.id, activeExam);
            const targetExamId = (targetExamMeta && targetExamMeta.status === 'ready') ? activeExam : 'de1';
            const href = buildExamHref(s, targetExamId);
            return `
                <a href="${href}"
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
        updateTimerDisplays();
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

    function isSingleBlankCorrect(blankDef, rawVal) {
        if (!blankDef) return false;
        const inputType = blankDef.inputType || 'text';
        if (inputType === 'number') {
            const parsed = parseNumericAnswer(rawVal);
            return parsed.valid && Math.abs(parsed.value - Number(blankDef.answer)) <= 1e-6;
        }
        const norm = normalizeTextAnswer(rawVal);
        if (!norm) return false;
        const accepted = Array.isArray(blankDef.accepted)
            ? blankDef.accepted
            : (Array.isArray(blankDef.acceptedAnswers) ? blankDef.acceptedAnswers : [blankDef.answer]);
        return accepted.some((ans) => normalizeTextAnswer(ans) === norm);
    }

    window.ontapSelectMcq = function (exId, optKey) {
        const prev = state.answers[exId] || { raw: '', isCorrect: false, checked: false, attempts: 0 };
        state.answers[exId] = { ...prev, raw: optKey };
        updateExerciseCardDom(exId);
        saveCurrentSubjectLocal();
    };

    window.ontapSelectTrueFalse = function (exId, itemKey, val) {
        const prev = state.answers[exId] || { raw: '', selections: {}, isCorrect: false, checked: false, attempts: 0 };
        const selections = { ...(prev.selections || {}), [itemKey]: val };
        state.answers[exId] = { ...prev, selections, raw: JSON.stringify(selections) };
        updateExerciseCardDom(exId);
        saveCurrentSubjectLocal();
    };

    window.ontapSelectMatch = function (exId, pairKey, optKey) {
        const prev = state.answers[exId] || { raw: '', selections: {}, isCorrect: false, checked: false, attempts: 0 };
        const selections = { ...(prev.selections || {}), [pairKey]: optKey };
        state.answers[exId] = { ...prev, selections, raw: JSON.stringify(selections) };
        updateExerciseCardDom(exId);
        saveCurrentSubjectLocal();
    };

    window.ontapFocusBlank = function (exId, blankIdx) {
        state.activeBlankTarget = { exId, idx: blankIdx };
    };

    window.ontapBlankInput = function (inputEl, exId, blankIdx) {
        if (!inputEl) return;
        const len = Math.max(4, String(inputEl.value || '').length);
        const newWidth = Math.min(260, Math.max(105, len * 13 + 36));
        inputEl.style.width = `${newWidth}px`;

        const prev = state.answers[exId] || { raw: '', values: [], isCorrect: false, checked: false, attempts: 0 };
        const values = Array.isArray(prev.values) ? [...prev.values] : [];
        values[blankIdx] = inputEl.value;
        state.answers[exId] = { ...prev, values, raw: values.join(' | ') };
        state.activeBlankTarget = { exId, idx: blankIdx };
    };

    window.ontapPickWordBank = function (exId, word) {
        const ex = state.exerciseMap.get(exId);
        if (!ex) return;
        const blanksCount = (ex.blanks || []).length;
        if (!blanksCount) return;

        const prev = state.answers[exId] || { raw: '', values: [], isCorrect: false, checked: false, attempts: 0 };
        const values = Array.isArray(prev.values) ? [...prev.values] : [];
        while (values.length < blanksCount) values.push('');

        let targetIdx = -1;
        if (state.activeBlankTarget && state.activeBlankTarget.exId === exId && state.activeBlankTarget.idx < blanksCount) {
            targetIdx = state.activeBlankTarget.idx;
        } else {
            targetIdx = values.findIndex((v) => !String(v || '').trim());
            if (targetIdx < 0) targetIdx = 0;
        }

        values[targetIdx] = word;
        state.answers[exId] = { ...prev, values, raw: values.join(' | ') };
        const nextEmpty = values.findIndex((v, i) => i > targetIdx && !String(v || '').trim());
        state.activeBlankTarget = { exId, idx: nextEmpty >= 0 ? nextEmpty : Math.min(blanksCount - 1, targetIdx + 1) };

        updateExerciseCardDom(exId);
        saveCurrentSubjectLocal();
    };

    window.ontapToggleMultiSelect = function (exId, optKey) {
        const key = String(optKey).toUpperCase();
        const prev = state.answers[exId] || { raw: '', selected: [], isCorrect: false, checked: false, attempts: 0 };
        const current = new Set(Array.isArray(prev.selected) ? prev.selected : []);
        if (current.has(key)) current.delete(key);
        else current.add(key);
        const selected = Array.from(current).sort();
        state.answers[exId] = { ...prev, selected, raw: selected.join(',') };
        updateExerciseCardDom(exId);
        saveCurrentSubjectLocal();
    };

    function gradeSingleExercise(exId, silentEmpty = false) {
        const ex = state.exerciseMap.get(exId);
        if (!ex) return { status: 'missing' };
        const qType = ex.type || 'number';
        const ptsPerEx = Number(ex.points ?? getDefaultPointsPerEx()) || 4;

        if (qType === 'mcq') {
            const rawVal = String(state.answers[exId]?.raw || '').trim().toUpperCase();
            if (!rawVal) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy chọn một đáp án A, B, C hoặc D trước khi bấm chấm nhé!`, 'warning');
                }
                return { status: 'invalid' };
            }
            const isCorrect = rawVal === String(ex.answer).trim().toUpperCase();
            const earnedPoints = isCorrect ? ptsPerEx : 0;
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = { raw: rawVal, isCorrect, earnedPoints, checked: true, attempts: (prev.attempts || 0) + 1 };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
        }

        if (qType === 'truefalse') {
            const items = ex.items || [];
            const selections = state.answers[exId]?.selections || {};
            const missing = items.some((it) => !selections[it.key]);
            if (missing) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy chọn Đ hoặc S cho tất cả các ý trước khi bấm chấm nhé!`, 'warning');
                }
                return { status: 'invalid' };
            }
            let rightCount = 0;
            items.forEach((it) => {
                if (selections[it.key] === it.answer) rightCount++;
            });
            const isCorrect = rightCount === items.length;
            const earnedPoints = items.length > 0 ? roundScore((ptsPerEx * rightCount) / items.length) : 0;
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = {
                raw: JSON.stringify(selections),
                selections: { ...selections },
                isCorrect,
                earnedPoints,
                checked: true,
                attempts: (prev.attempts || 0) + 1
            };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
        }

        if (qType === 'match') {
            const pairs = ex.pairs || [];
            const selections = state.answers[exId]?.selections || {};
            const missing = pairs.some((p) => !selections[p.key]);
            if (missing) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy chọn đầy đủ các cặp nối cho tất cả các dòng ở Cột A nhé!`, 'warning');
                }
                return { status: 'invalid' };
            }
            let rightCount = 0;
            pairs.forEach((p) => {
                if (selections[p.key] === p.answer) rightCount++;
            });
            const isCorrect = rightCount === pairs.length;
            const earnedPoints = pairs.length > 0 ? roundScore((ptsPerEx * rightCount) / pairs.length) : 0;
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = {
                raw: JSON.stringify(selections),
                selections: { ...selections },
                isCorrect,
                earnedPoints,
                checked: true,
                attempts: (prev.attempts || 0) + 1
            };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
        }

        if (qType === 'fill_blanks') {
            const blanks = ex.blanks || [];
            const prevVals = Array.isArray(state.answers[exId]?.values) ? state.answers[exId].values : [];
            const values = blanks.map((_, idx) => {
                const el = document.getElementById(`input-ex-${exId}-blank-${idx}`);
                return el ? el.value : (prevVals[idx] || '');
            });
            const hasEmpty = values.some((v) => !String(v || '').trim());
            if (hasEmpty) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy điền đầy đủ tất cả các ô trống trước khi bấm chấm nhé!`, 'warning');
                    const firstEmptyIdx = values.findIndex((v) => !String(v || '').trim());
                    const firstEl = document.getElementById(`input-ex-${exId}-blank-${firstEmptyIdx}`);
                    if (firstEl) firstEl.focus();
                }
                return { status: 'invalid' };
            }

            let rightCount = 0;
            blanks.forEach((b, idx) => {
                if (isSingleBlankCorrect(b, values[idx])) rightCount++;
            });
            const isCorrect = rightCount === blanks.length;
            const earnedPoints = blanks.length > 0 ? roundScore((ptsPerEx * rightCount) / blanks.length) : 0;
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = {
                raw: values.map((v) => String(v).trim()).join(' | '),
                values: values.map((v) => String(v).trim()),
                isCorrect,
                earnedPoints,
                checked: true,
                attempts: (prev.attempts || 0) + 1
            };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
        }

        if (qType === 'multi_select') {
            const selected = Array.isArray(state.answers[exId]?.selected) ? state.answers[exId].selected : [];
            if (!selected.length) {
                if (!silentEmpty) {
                    showToast(`Bài ${exId}: Em hãy chọn các ý đúng trước khi bấm chấm nhé!`, 'warning');
                }
                return { status: 'invalid' };
            }
            const expected = (ex.answers || []).map((a) => String(a).toUpperCase());
            const expectedSet = new Set(expected);
            let rightPicked = 0;
            let wrongPicked = 0;
            selected.forEach((k) => {
                if (expectedSet.has(k)) rightPicked++;
                else wrongPicked++;
            });
            const isCorrect = rightPicked === expected.length && wrongPicked === 0;
            const rawFraction = expected.length > 0 ? Math.max(0, rightPicked - wrongPicked) / expected.length : 0;
            const earnedPoints = roundScore(ptsPerEx * rawFraction);
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = {
                raw: selected.join(','),
                selected: [...selected],
                isCorrect,
                earnedPoints,
                checked: true,
                attempts: (prev.attempts || 0) + 1
            };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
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
            const isCorrect = accepted.some((ans) => normalizeTextAnswer(ans) === norm);
            const earnedPoints = isCorrect ? ptsPerEx : 0;
            const prev = state.answers[exId] || { attempts: 0 };
            state.answers[exId] = { raw: String(rawVal).trim(), isCorrect, earnedPoints, checked: true, attempts: (prev.attempts || 0) + 1 };
            return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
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
        const earnedPoints = isCorrect ? ptsPerEx : 0;
        const prev = state.answers[exId] || { attempts: 0 };
        state.answers[exId] = { raw: String(rawVal).trim(), isCorrect, earnedPoints, checked: true, attempts: (prev.attempts || 0) + 1 };
        return { status: isCorrect ? 'correct' : 'wrong', isCorrect, earnedPoints };
    }

    window.ontapCheckSingle = function (exId) {
        const res = gradeSingleExercise(exId, false);
        if (res.status === 'invalid' || res.status === 'missing') return;

        const ex = state.exerciseMap.get(exId);
        const ptsPerEx = Number(ex?.points ?? getDefaultPointsPerEx()) || 4;
        updateExerciseCardDom(exId);
        updateSubjectHeaderAndTabs();
        scheduleCloudSync(false);

        if (res.isCorrect) {
            showToast(`Bài ${exId} chính xác! +${ptsPerEx} điểm`, 'success');
        } else if (res.earnedPoints > 0) {
            showToast(`Bài ${exId}: đạt ${res.earnedPoints}/${ptsPerEx} điểm. Em xem gợi ý để hoàn thiện trọn điểm nhé!`, 'info');
        } else {
            showToast(`Bài ${exId} chưa đúng. Em xem gợi ý và thử lại nhé!`, 'error');
        }
    };

    function hasExerciseInput(ex) {
        const rec = state.answers[ex.id];
        const qType = ex.type || 'number';
        if (qType === 'truefalse') return Object.keys(rec?.selections || {}).length > 0;
        if (qType === 'match') return Object.keys(rec?.selections || {}).length > 0;
        if (qType === 'multi_select') return Array.isArray(rec?.selected) && rec.selected.length > 0;
        if (qType === 'fill_blanks') {
            return (ex.blanks || []).some((_, idx) => {
                const el = document.getElementById(`input-ex-${ex.id}-blank-${idx}`);
                const v = el ? el.value : (rec?.values?.[idx] || '');
                return String(v || '').trim().length > 0;
            });
        }
        const inputEl = document.getElementById(`input-ex-${ex.id}`);
        const rawVal = inputEl ? inputEl.value.trim() : String(rec?.raw || '').trim();
        return rawVal.length > 0;
    }

    window.ontapCheckAllInPart = function (partId) {
        if (!state.subjectConfig) return;
        const part = getActiveParts().find((p) => p.id === partId);
        if (!part) return;

        let graded = 0;
        let correct = 0;
        for (const ex of part.exercises) {
            if (!hasExerciseInput(ex)) continue;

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
        showToast(`Đã chấm ${graded} bài: đúng trọn ${correct}/${graded} bài!`, 'info');
    };

    window.ontapResetSubject = function () {
        const examTitle = state.activeExamMeta?.title || getExamLabel(state.activeExamId);
        if (!confirm(`Em có chắc muốn xóa các đáp án đang làm ở ${examTitle} để làm lại lượt mới không? (Kỷ lục điểm cao nhất vẫn được giữ lại!)`)) return;
        stopTimer();
        state.hasStarted = false;
        state.answers = {};
        state.elapsedSeconds = 0;
        state.activeTab = getActiveParts()[0]?.id || 1;
        saveCurrentSubjectLocal();
        renderSubjectPage();
        scheduleCloudSync(true);
        showToast(`Đã làm mới ${examTitle}! Bấm "Bắt đầu làm bài" khi em sẵn sàng nhé!`, 'info');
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

    window.ontapSetHomeExamFilter = function (examId) {
        state.leaderboardExamFilter = examId === 'ALL' ? 'ALL' : normalizeExamId(examId);
        renderHomeLeaderboard();
    };

    window.ontapSetSubjectLeaderboardExamFilter = function (examId) {
        state.subjectLeaderboardExamFilter = examId === 'ALL' ? 'ALL' : normalizeExamId(examId);
        renderSubjectLeaderboard();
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
            const examFilter = state.leaderboardExamFilter;
            fileName = `XepHang_HK1_${examFilter}_${subFilter}_${clsFilter === 'ALL' ? 'Khoi5' : clsFilter.replace('/', '-')}.xlsx`;
            sheetData = rows.map((r, idx) => {
                const rowObj = {
                    'Hạng': idx + 1,
                    'Họ và Tên': r.studentName,
                    'Lớp': r.studentClass,
                    'Trường': r.studentSchool
                };
                if (subFilter === 'ALL') {
                    SUBJECTS.forEach((s) => {
                        rowObj[`${s.shortName}`] = Number(r.subjectScores[s.id] || 0);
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
            const examFilter = state.subjectLeaderboardExamFilter || state.activeExamId || 'de1';
            const readyExams = getReadyExams(subjectId);
            const maxScore = examFilter === 'ALL' ? Math.max(100, readyExams.length * 100) : 100;
            fileName = `XepHang_${subjectId}_${examFilter}_${filter === 'ALL' ? 'Khoi5' : filter.replace('/', '-')}.xlsx`;
            const rows = aggregateSubjectLeaderboardRows(subjectId, examFilter, filter);
            const parts = getActiveParts();
            const showPartCols = examFilter !== 'ALL' && examFilter === state.activeExamId;

            sheetData = rows.map((r, idx) => {
                const obj = {
                    'Hạng': idx + 1,
                    'Họ và Tên': r.studentName,
                    'Lớp': r.studentClass,
                    'Trường': r.studentSchool
                };
                if (showPartCols) {
                    const ps = r.bestPartScores || {};
                    parts.forEach((p, pIdx) => {
                        obj[`P${pIdx + 1}`] = Number(ps[p.id] || 0);
                    });
                } else if (examFilter === 'ALL') {
                    const es = r.examScores || {};
                    readyExams.forEach((ex) => {
                        obj[ex.title] = Number(es[normalizeExamId(ex.examId)] || 0);
                    });
                }
                obj[`Tổng điểm (/${maxScore})`] = r.bestScore;
                obj[`Số câu đúng (/${r.totalCount})`] = r.bestCorrectCount;
                obj['Thời gian'] = formatSeconds(r.bestElapsedSeconds);
                obj['Xếp loại'] = getRankClassification(r.bestScore, maxScore).label;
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
                        const mySubSummaries = {};
                        const myExamSummaries = {};
                        state.leaderboardRows.filter((r) => r.ownerUid === user.uid).forEach((r) => {
                            const key = `${r.subjectId}::${r.examId}`;
                            myExamSummaries[key] = r;
                            if (!mySubSummaries[r.subjectId] || r.bestScore >= mySubSummaries[r.subjectId].bestScore) {
                                mySubSummaries[r.subjectId] = r;
                            }
                        });
                        state.cloudExamSummaries = myExamSummaries;
                        state.cloudSubjectSummaries = mySubSummaries;
                        updateSyncBadge('synced');
                        renderHomeView();
                    }
                    return;
                }
            }

            state.user = null;
            state.profile = null;
            state.cloudExamSummaries = {};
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
        if (!subjectConfig || !subjectConfig.subjectId) return;
        const subjectId = subjectConfig.subjectId;
        state.mode = 'subject';
        state.subjectConfig = subjectConfig;
        state.subjectInlineExams = {};

        // Hỗ trợ cả format cũ ({ subjectId, parts }) và format mới ({ subjectId, exams: [...] })
        if (Array.isArray(subjectConfig.exams)) {
            subjectConfig.exams.forEach((ex) => {
                const norm = normalizeExamId(ex.examId || 'de1');
                const normalized = { ...ex, subjectId, examId: norm };
                state.subjectInlineExams[norm] = normalized;
                if (window.OntapHK1ExamStore) {
                    window.OntapHK1ExamStore.register(subjectId, norm, normalized);
                }
            });
        } else if (Array.isArray(subjectConfig.parts)) {
            const de1Meta = getExamMeta(subjectId, 'de1');
            const subMeta = SUBJECT_MAP.get(subjectId);
            const normalizedDe1 = {
                subjectId,
                examId: 'de1',
                title: de1Meta?.title || 'Đề 1',
                shortTitle: de1Meta?.shortTitle || 'Đề 1',
                subtitle: de1Meta?.subtitle || '',
                pointsPerEx: de1Meta?.pointsPerEx ?? subMeta?.pointsPerEx,
                parts: subjectConfig.parts
            };
            state.subjectInlineExams.de1 = normalizedDe1;
            if (window.OntapHK1ExamStore) {
                window.OntapHK1ExamStore.register(subjectId, 'de1', normalizedDe1);
            }
        }

        const readyExams = getReadyExams(subjectId);
        const fallbackExamId = normalizeExamId(readyExams[0]?.examId || Object.keys(state.subjectInlineExams)[0] || 'de1');
        const requestedExamId = getRequestedExamIdFromUrl();
        const requestedMeta = requestedExamId ? getExamMeta(subjectId, requestedExamId) : null;

        let initialExamId = fallbackExamId;
        let deferredExternalExamId = null;

        if (requestedExamId) {
            if (requestedMeta && requestedMeta.status !== 'ready') {
                updateExamQueryInUrl(fallbackExamId);
                setTimeout(() => {
                    showToast(`${requestedMeta.title} môn ${SUBJECT_MAP.get(subjectId)?.name || ''} đang được biên soạn. Hệ thống mở ${getExamLabel(fallbackExamId)} cho em ôn tập nhé!`, 'info');
                }, 120);
            } else if (state.subjectInlineExams[requestedExamId] || window.OntapHK1ExamStore?.get(subjectId, requestedExamId)) {
                initialExamId = requestedExamId;
            } else if (requestedMeta && requestedMeta.status === 'ready' && requestedMeta.scriptSrc) {
                deferredExternalExamId = requestedExamId;
            }
        }

        const initialConfig = state.subjectInlineExams[initialExamId]
            || window.OntapHK1ExamStore?.get(subjectId, initialExamId)
            || Object.values(state.subjectInlineExams)[0]
            || { subjectId, examId: initialExamId, parts: subjectConfig.parts || [] };

        applyActiveExamConfig(initialExamId, initialConfig);

        ensureFirebaseInit();
        renderSharedAuthModalsIfMissing();

        const localGuest = loadSubjectLocalData(subjectId, initialExamId, 'guest');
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

        stopTimer();

        if (window.db) subscribeLeaderboardData();
        observeAuth();

        if (deferredExternalExamId) {
            window.ontapSwitchExam(deferredExternalExamId);
        }
    };

    window.OntapHK1 = {
        SUBJECTS,
        CLASS_LIST,
        normalizeExamId,
        getExamLabel
    };
})();
