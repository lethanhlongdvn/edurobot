/**
 * LessonMetaService.js - Quản lý tài liệu đính kèm (Attachments) & Kiểm tra chuẩn xuất bản bài học
 */

const attachmentsCache = new Map();

function getDb() {
    if (typeof window !== 'undefined' && window.db) return window.db;
    if (typeof firebase !== 'undefined' && typeof firebase.firestore === 'function') {
        return firebase.firestore();
    }
    return null;
}

export const LessonMetaService = {
    isSafeAttachmentUrl(url) {
        if (typeof url !== 'string') return false;
        const trimmed = url.trim();
        if (!trimmed) return false;

        const lower = trimmed.toLowerCase();
        if (
            lower.startsWith('javascript:') ||
            lower.startsWith('data:') ||
            lower.startsWith('vbscript:')
        ) {
            return false;
        }

        return (
            lower.startsWith('https://') ||
            lower.startsWith('http://') ||
            trimmed.startsWith('/') ||
            trimmed.startsWith('./') ||
            trimmed.startsWith('assets/') ||
            trimmed.startsWith('docs/')
        );
    },

    sanitizeAttachments(list) {
        if (!Array.isArray(list)) return [];
        const allowedTypes = new Set(['pdf', 'image', 'link']);
        return list
            .filter(item => item && this.isSafeAttachmentUrl(String(item.url || '')))
            .map((item, idx) => ({
                id: String(item.id || `att_${Date.now()}_${idx}`),
                title: String(item.title || 'Tài liệu đính kèm').trim().slice(0, 140),
                type: allowedTypes.has(item.type) ? item.type : 'link',
                url: String(item.url).trim()
            }));
    },

    async fetchLessonAttachments(lessonId) {
        if (!lessonId) return [];
        if (attachmentsCache.has(lessonId)) {
            return attachmentsCache.get(lessonId);
        }

        const db = getDb();
        if (!db) return [];

        try {
            const doc = await db.collection('lessons').doc(String(lessonId)).get();
            const raw = doc.exists ? (doc.data()?.attachments || []) : [];
            const sanitized = this.sanitizeAttachments(raw);
            attachmentsCache.set(lessonId, sanitized);
            return sanitized;
        } catch (e) {
            console.warn('[LessonMetaService] Failed to fetch attachments:', e);
            return [];
        }
    },

    async saveLessonAttachments(lessonId, attachments) {
        if (!lessonId) throw new Error('Thiếu mã bài học (lessonId).');
        const db = getDb();
        if (!db) throw new Error('Firestore chưa sẵn sàng.');

        const sanitized = this.sanitizeAttachments(attachments);
        await db.collection('lessons').doc(String(lessonId)).set({
            attachments: sanitized,
            updatedAt: Date.now()
        }, { merge: true });

        attachmentsCache.set(String(lessonId), sanitized);
        return sanitized;
    },

    clearCache(lessonId) {
        if (lessonId) attachmentsCache.delete(String(lessonId));
        else attachmentsCache.clear();
    },

    evaluateLessonReadiness(lessonObj) {
        const obj = lessonObj || {};
        const hasStudy = !!(
            typeof obj.content === 'function' ||
            (typeof obj.content === 'string' && obj.content.trim()) ||
            obj.tabs?.study?.blocks?.length ||
            obj.tabs?.lesson?.blocks?.length ||
            obj.blocks?.length
        );
        const hasPractice = !!(
            typeof obj.practice === 'function' ||
            (typeof obj.practice === 'string' && obj.practice.trim()) ||
            (typeof obj.practice === 'object' && obj.practice !== null && Object.keys(obj.practice).length > 0) ||
            obj.tabs?.practice?.blocks?.length
        );
        const quizList = obj.quizPool || obj.metadata?.quizPool || obj.tabs?.quiz?.questions || obj.quiz?.questions || [];
        const hasQuiz15 = (Array.isArray(quizList) && quizList.length >= 15) || !!obj.hasQuizBank;
        const hasTitleAndWeek = !!(String(obj.title || '').trim() && Number(obj.week) > 0);

        const checks = [
            { key: 'hasStudy', label: 'Có nội dung Tìm hiểu bài', passed: hasStudy },
            { key: 'hasPractice', label: 'Có phần Luyện tập', passed: hasPractice },
            { key: 'hasQuiz15', label: 'Có đủ ≥ 15 câu Củng cố', passed: hasQuiz15 },
            { key: 'hasTitleAndWeek', label: 'Có tiêu đề và tuần học hợp lệ', passed: hasTitleAndWeek }
        ];

        const passedCount = checks.filter(c => c.passed).length;
        return {
            passedCount,
            totalCount: checks.length,
            isReady: passedCount === checks.length,
            checks
        };
    },

    async inspectLessonModule(subId, manifestItem) {
        const item = manifestItem || {};
        const period = String(item.period || item.id || '');
        const padded = period.padStart(3, '0');
        const pathsToTry = [];

        if (item.modulePath) {
            const cleanModulePath = String(item.modulePath).replace('./', '').replace(/\.js$/i, '');
            pathsToTry.push(`/js/data/${subId}/${cleanModulePath}.js`);
        }
        pathsToTry.push(`/js/data/${subId}/${padded}/index.js`);
        pathsToTry.push(`/js/data/${subId}/${padded}.js`);

        let mod = null;
        for (const p of pathsToTry) {
            try {
                mod = await import(/* @vite-ignore */ `${p}?v=${Date.now()}`);
                if (mod) break;
            } catch {
                // try next candidate path
            }
        }

        let loadedData = {};
        if (mod) {
            const legacyKey = `lesson${subId === 'math' ? period : padded}`;
            loadedData =
                (item.exportName && mod[item.exportName]) ||
                mod.lessonData ||
                mod[legacyKey] ||
                mod.default ||
                Object.values(mod)[0] ||
                {};
        }

        let hasQuizBank = false;
        try {
            if (typeof window !== 'undefined' && window.QuestionBankManager && typeof window.QuestionBankManager.hasPeriod === 'function') {
                hasQuizBank = await window.QuestionBankManager.hasPeriod(period);
            }
        } catch {
            hasQuizBank = false;
        }

        return this.evaluateLessonReadiness({
            ...item,
            ...loadedData,
            hasQuizBank
        });
    }
};

if (typeof window !== 'undefined') {
    window.LessonMetaService = LessonMetaService;
}
