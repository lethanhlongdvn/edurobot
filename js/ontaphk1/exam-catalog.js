/**
 * EduRobot - Danh mục bộ đề & Kho lưu trữ cấu hình đề Ôn tập HK1 Lớp 5
 * Hỗ trợ nhiều bộ đề (Đề 1, Đề 2, ...) cho mỗi môn học.
 */
(function () {
    'use strict';

    function normalizeExamId(raw) {
        const s = String(raw ?? '').trim().toLowerCase();
        if (!s) return 'de1';
        if (/^\d+$/.test(s)) return `de${Number(s)}`;
        const match = s.match(/^de[-_]?0*(\d+)$/);
        if (match) return `de${Number(match[1])}`;
        return s.replace(/[^a-z0-9_-]/g, '') || 'de1';
    }

    function getExamLabel(examId) {
        const norm = normalizeExamId(examId);
        const match = norm.match(/^de(\d+)$/);
        if (match) return `Đề ${match[1]}`;
        return norm.toUpperCase();
    }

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
            desc: 'Cộng, trừ, nhân, chia số thập phân & Toán có lời văn, Hình học (50 bài × 2đ).',
            exams: [
                {
                    examId: 'de1',
                    number: 1,
                    title: 'Đề 1',
                    shortTitle: 'Đề 1',
                    subtitle: 'Cộng, trừ, nhân, chia số thập phân & Toán có lời văn, Hình học',
                    status: 'ready',
                    source: 'inline',
                    totalCount: 50,
                    pointsPerEx: 2,
                    partsCount: 5
                },
                {
                    examId: 'de2',
                    number: 2,
                    title: 'Đề 2',
                    shortTitle: 'Đề 2',
                    subtitle: 'Đề kiểm tra tổng hợp theo ma trận 3 mức: Trắc nghiệm, Bảng thống kê, Đặt tính 4 phép tính & Hình học',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/toan-de2.js',
                    variablePoints: true,
                    totalCount: 10,
                    partsCount: 2
                },
                {
                    examId: 'de3',
                    number: 3,
                    title: 'Đề 3',
                    shortTitle: 'Đề 3',
                    subtitle: 'Đề kiểm tra tổng hợp số 3 theo ma trận 3 mức: Hỗn số, Đơn vị diện tích, Hình tròn, Bảng thống kê & Đặt tính',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/toan-de3.js',
                    variablePoints: true,
                    totalCount: 10,
                    partsCount: 2
                }
            ]
        },
        {
            id: 'tiengviet',
            name: 'Tiếng Việt',
            shortName: 'Tiếng Việt',
            icon: '📖',
            href: 'ontap-tiengviet.html',
            color: 'blue',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Từ loại, đại từ, đồng nghĩa, đa nghĩa, dấu gạch ngang, kết từ, điệp ngữ & Đọc hiểu (25 bài × 4đ).',
            exams: [
                {
                    examId: 'de1',
                    number: 1,
                    title: 'Đề 1',
                    shortTitle: 'Đề 1',
                    subtitle: 'Từ loại, đại từ, đồng nghĩa, đa nghĩa, dấu gạch ngang, kết từ, điệp ngữ & Đọc hiểu',
                    status: 'ready',
                    source: 'inline',
                    totalCount: 25,
                    pointsPerEx: 4,
                    partsCount: 5
                },
                {
                    examId: 'de2',
                    number: 2,
                    title: 'Đề 2',
                    shortTitle: 'Đề 2',
                    subtitle: 'Đọc hiểu văn bản, Luyện từ và câu (Kết từ, Từ đa nghĩa, Đồng nghĩa, Điệp ngữ) & Viết đoạn văn',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/tiengviet-de2.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 3
                },
                {
                    examId: 'de3',
                    number: 3,
                    title: 'Đề 3',
                    shortTitle: 'Đề 3',
                    subtitle: 'Đọc hiểu văn bản, Luyện từ và câu (Kết từ, Đa nghĩa, Đồng nghĩa, Đại từ) & Văn tả phong cảnh',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/tiengviet-de3.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 3
                }
            ]
        },
        {
            id: 'khoahoc',
            name: 'Khoa học',
            shortName: 'Khoa học',
            icon: '🔬',
            href: 'ontap-khoahoc.html',
            color: 'blue',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Đất và bảo vệ đất, Hỗn hợp – dung dịch, Biến đổi chất, Năng lượng & Điện (25 bài × 4đ).',
            exams: [
                {
                    examId: 'de1',
                    number: 1,
                    title: 'Đề 1',
                    shortTitle: 'Đề 1',
                    subtitle: 'Đất và bảo vệ đất, Hỗn hợp – dung dịch, Biến đổi chất, Năng lượng & Điện',
                    status: 'ready',
                    source: 'inline',
                    totalCount: 25,
                    pointsPerEx: 4,
                    partsCount: 5
                },
                {
                    examId: 'de2',
                    number: 2,
                    title: 'Đề 2',
                    shortTitle: 'Đề 2',
                    subtitle: 'Ma trận 3 chủ đề (Chất, Năng lượng, Thực vật & Động vật): Trắc nghiệm, Điền từ, Nối cột, Đ/S, Sơ đồ & Vận dụng',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/khoahoc-de2.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                },
                {
                    examId: 'de3',
                    number: 3,
                    title: 'Đề 3',
                    shortTitle: 'Đề 3',
                    subtitle: 'Ma trận 3 chủ đề (Chất, Năng lượng, Thực vật & Động vật): Xói mòn, Tách chất, Thụ phấn, Vòng đời ếch & An toàn chất đốt',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/khoahoc-de3.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                }
            ]
        },
        {
            id: 'lichsudiali',
            name: 'Lịch sử và Địa lý',
            shortName: 'LS & ĐL',
            icon: '🗺️',
            href: 'ontap-lichsu-diali.html',
            color: 'blue',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Lãnh thổ, Thiên nhiên, Dân cư Việt Nam, Văn Lang – Âu Lạc đến Triều Lý – Trần (25 bài × 4đ).',
            exams: [
                {
                    examId: 'de1',
                    number: 1,
                    title: 'Đề 1',
                    shortTitle: 'Đề 1',
                    subtitle: 'Lãnh thổ, Thiên nhiên, Dân cư Việt Nam, Văn Lang – Âu Lạc đến Triều Lý – Trần',
                    status: 'ready',
                    source: 'inline',
                    totalCount: 25,
                    pointsPerEx: 4,
                    partsCount: 5
                },
                {
                    examId: 'de2',
                    number: 2,
                    title: 'Đề 2',
                    shortTitle: 'Đề 2',
                    subtitle: 'Địa lí Việt Nam & Lịch sử Văn Lang – Triều Trần: Trắc nghiệm, Nối cột, Đ/S, Trục thời gian & Vận dụng',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/lichsudiali-de2.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                },
                {
                    examId: 'de3',
                    number: 3,
                    title: 'Đề 3',
                    shortTitle: 'Đề 3',
                    subtitle: 'Thiên nhiên & Dân cư Việt Nam, Văn Lang – Âu Lạc, Bạch Đằng 938, Lý – Trần & Trục thời gian lịch sử',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/lichsudiali-de3.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                }
            ]
        },
        {
            id: 'congnghe',
            name: 'Công nghệ',
            shortName: 'Công nghệ',
            icon: '⚙️',
            href: 'ontap-congnghe.html',
            color: 'blue',
            totalCount: 20,
            pointsPerEx: 5,
            partsCount: 4,
            desc: 'Vai trò công nghệ, Nhà sáng chế, Thiết kế sản phẩm, Điện thoại & Tủ lạnh (20 bài × 5đ).',
            exams: [
                {
                    examId: 'de1',
                    number: 1,
                    title: 'Đề 1',
                    shortTitle: 'Đề 1',
                    subtitle: 'Vai trò công nghệ, Nhà sáng chế, Thiết kế sản phẩm, Điện thoại & Tủ lạnh',
                    status: 'ready',
                    source: 'inline',
                    totalCount: 20,
                    pointsPerEx: 5,
                    partsCount: 4
                },
                {
                    examId: 'de2',
                    number: 2,
                    title: 'Đề 2',
                    shortTitle: 'Đề 2',
                    subtitle: 'Vai trò công nghệ, Nhà sáng chế, Quy trình thiết kế, Điện thoại & Tủ lạnh (Trắc nghiệm, Nối cột, Đ/S, Vận dụng)',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/congnghe-de2.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                },
                {
                    examId: 'de3',
                    number: 3,
                    title: 'Đề 3',
                    shortTitle: 'Đề 3',
                    subtitle: 'Công nghệ trong đời sống, Đầu số khẩn cấp 111–115, An toàn điện thoại, Tủ lạnh & Đánh giá sản phẩm',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/congnghe-de3.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                }
            ]
        },
        {
            id: 'tienganh',
            name: 'Tiếng Anh',
            shortName: 'Tiếng Anh',
            icon: '🔤',
            href: 'ontap-tienganh.html',
            color: 'blue',
            totalCount: 25,
            pointsPerEx: 4,
            partsCount: 5,
            desc: 'Units 1–10 Global Success: Từ vựng, Ngữ pháp, Hội thoại & Thì quá khứ đơn (25 bài × 4đ).',
            exams: [
                {
                    examId: 'de1',
                    number: 1,
                    title: 'Đề 1',
                    shortTitle: 'Đề 1',
                    subtitle: 'Units 1–10 Global Success: Từ vựng, Ngữ pháp, Hội thoại & Thì quá khứ đơn',
                    status: 'ready',
                    source: 'inline',
                    totalCount: 25,
                    pointsPerEx: 4,
                    partsCount: 5
                },
                {
                    examId: 'de2',
                    number: 2,
                    title: 'Đề 2',
                    shortTitle: 'Đề 2',
                    subtitle: 'Global Success Units 1–10: Vocabulary, Grammar, Matching, Reading Đ/S, Timeline & Writing',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/tienganh-de2.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                },
                {
                    examId: 'de3',
                    number: 3,
                    title: 'Đề 3',
                    shortTitle: 'Đề 3',
                    subtitle: 'Global Success Units 1–10 (Test 3): Hobbies, School Activities, Reading Đ/S, Schedule & Writing',
                    status: 'ready',
                    source: 'script',
                    scriptSrc: './js/ontaphk1/data/tienganh-de3.js',
                    variablePoints: true,
                    totalCount: 12,
                    partsCount: 2
                }
            ]
        }
    ];

    const SUBJECT_MAP = new Map(SUBJECTS.map((s) => [s.id, s]));

    function getSubject(subjectId) {
        return SUBJECT_MAP.get(subjectId) || null;
    }

    function getExams(subjectId) {
        const sub = getSubject(subjectId);
        return sub && Array.isArray(sub.exams) ? sub.exams : [];
    }

    function getReadyExams(subjectId) {
        return getExams(subjectId).filter((ex) => ex.status === 'ready');
    }

    function getExam(subjectId, examId) {
        const norm = normalizeExamId(examId);
        return getExams(subjectId).find((ex) => normalizeExamId(ex.examId) === norm) || null;
    }

    function getAllReadyExamIds() {
        const ids = [];
        const seen = new Set();
        SUBJECTS.forEach((sub) => {
            (sub.exams || []).forEach((ex) => {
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

    // =========================================================================
    // KHO NẠP DỮ LIỆU ĐỀ (OntapHK1ExamStore)
    // =========================================================================
    const _cache = new Map();
    const _loading = new Map();

    function makeStoreKey(subjectId, examId) {
        return `${subjectId}::${normalizeExamId(examId)}`;
    }

    function register(subjectId, examId, examConfig) {
        if (!subjectId || !examConfig) return null;
        const norm = normalizeExamId(examId || examConfig.examId || 'de1');
        const normalizedConfig = {
            ...examConfig,
            subjectId,
            examId: norm
        };
        _cache.set(makeStoreKey(subjectId, norm), normalizedConfig);
        return normalizedConfig;
    }

    function get(subjectId, examId) {
        return _cache.get(makeStoreKey(subjectId, examId)) || null;
    }

    function load(subjectId, examId, scriptSrc) {
        const norm = normalizeExamId(examId);
        const key = makeStoreKey(subjectId, norm);
        const existing = _cache.get(key);
        if (existing) return Promise.resolve(existing);

        if (_loading.has(key)) return _loading.get(key);

        if (!scriptSrc) {
            return Promise.reject(new Error(`Không tìm thấy nguồn dữ liệu cho ${subjectId} (${norm}).`));
        }

        const promise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            const sep = scriptSrc.includes('?') ? '&' : '?';
            script.src = `${scriptSrc}${sep}v=2.2`;
            script.async = true;

            script.onload = () => {
                _loading.delete(key);
                const loaded = _cache.get(key);
                if (loaded) {
                    resolve(loaded);
                } else {
                    reject(new Error(`Đã tải ${scriptSrc} nhưng chưa đăng ký dữ liệu cho ${subjectId} (${norm}).`));
                }
            };

            script.onerror = () => {
                _loading.delete(key);
                script.remove();
                reject(new Error(`Không thể tải tệp bộ đề ${scriptSrc}.`));
            };

            document.head.appendChild(script);
        });

        _loading.set(key, promise);
        return promise;
    }

    window.OntapHK1Catalog = {
        SUBJECTS,
        normalizeExamId,
        getSubject,
        getExams,
        getReadyExams,
        getExam,
        getAllReadyExamIds,
        getExamLabel
    };

    window.OntapHK1ExamStore = {
        register,
        get,
        load
    };
})();
