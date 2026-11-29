/**
 * dashboard-tt27.js
 * Chuẩn hóa đánh giá theo Thông tư 27/2020/TT-BGDĐT,
 * hỗ trợ lọc phân hóa nhóm học sinh và tạo báo cáo Zalo gửi phụ huynh.
 */

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/**
 * Phân loại mức đạt của học sinh theo Thông tư 27 và sinh gợi ý nhận xét sư phạm.
 */
export function classifyStudentTT27(record, subjectLabel = 'học tập') {
    const attempts = record?.attemptsCount || 0;
    const avg = record?.avgScore ?? 0;
    const luyenTap = record?.luyenTapScore ?? 0;
    const cungCo = record?.cungCoScore;

    if (attempts === 0) {
        return {
            code: 'CHUA_NOP',
            label: 'Chưa nộp',
            icon: '⏳',
            badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
            comment: 'Chưa ghi nhận bài làm. Nhắc em hoàn thành để thầy/cô theo dõi tiến bộ.'
        };
    }

    if (avg >= 85) {
        return {
            code: 'HTT',
            label: 'Hoàn thành tốt',
            icon: '🌟',
            badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            comment: `Em nắm vững kiến thức môn ${subjectLabel}, làm bài chính xác và chủ động. Rất đáng khen!`
        };
    }

    if (avg >= 50) {
        const focusHint = luyenTap < (cungCo ?? 100)
            ? 'Cần rèn thêm phần Luyện tập để trình bày chắc hơn.'
            : 'Cần rà lại các câu sai trong phần Củng cố để nâng cao độ chính xác.';
        return {
            code: 'HT',
            label: 'Hoàn thành',
            icon: '✅',
            badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
            comment: `Em đã nắm được kiến thức cơ bản môn ${subjectLabel}. ${focusHint}`
        };
    }

    return {
        code: 'CCG',
        label: 'Cần hỗ trợ',
        icon: '🌱',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
        comment: `Em còn lúng túng kiến thức môn ${subjectLabel}. Cần hướng dẫn 1-1 và cho em làm lại các câu trong Sổ tay lỗi sai.`
    };
}

/**
 * Thống kê số lượng từng nhóm phân hóa theo Thông tư 27.
 */
export function calculateTT27Summary(dataList = []) {
    const summary = { total: dataList.length, htt: 0, ht: 0, ccg: 0, chuaNop: 0 };
    dataList.forEach(item => {
        const cls = classifyStudentTT27(item);
        if (cls.code === 'HTT') summary.htt++;
        else if (cls.code === 'HT') summary.ht++;
        else if (cls.code === 'CCG') summary.ccg++;
        else summary.chuaNop++;
    });
    return summary;
}

/**
 * Tạo nội dung tin nhắn tổng hợp gửi nhóm Zalo phụ huynh (không nêu tên HS điểm thấp/chưa nộp).
 */
export function buildParentZaloSummary(dataList = [], subjectLabel = 'Học tập', meta = {}) {
    const summary = calculateTT27Summary(dataList);
    const submitted = summary.htt + summary.ht + summary.ccg;
    const classPart = meta.className ? `Lớp ${meta.className}` : 'Khối 5';
    const weekPart = meta.week ? `Tuần ${meta.week}` : 'Tuần học hiện tại';
    const periodPart = meta.period ? ` (Tiết ${meta.period})` : '';

    const httNames = dataList
        .filter(d => classifyStudentTT27(d, subjectLabel).code === 'HTT')
        .slice(0, 10)
        .map(d => d.studentName)
        .filter(Boolean);

    const lines = [
        `📚 BÁO CÁO HỌC TẬP MÔN ${subjectLabel.toUpperCase()} - ${classPart}`,
        `📅 ${weekPart}${periodPart}`,
        `👩‍🎓 Sĩ số tham gia hoàn thành bài: ${submitted}/${summary.total} em`,
        `🌟 Hoàn thành tốt: ${summary.htt} em | ✅ Hoàn thành: ${summary.ht} em | 🌱 Đang rèn luyện thêm: ${summary.ccg} em`
    ];

    if (httNames.length > 0) {
        const extra = summary.htt > httNames.length ? ` (và ${summary.htt - httNames.length} em khác)` : '';
        lines.push(`🏆 Tuyên dương các em hoàn thành tốt: ${httNames.join(', ')}${extra}.`);
    }

    lines.push('💡 Nhắn gửi Quý phụ huynh: Tối nay dành 10 phút nhắc con mở mục "📓 Sổ tay lỗi sai của em" trên EduRobot để tự ôn lại các câu chưa chắc nhé. Trân trọng!');
    return lines.join('\n');
}

/**
 * Render thanh lọc phân hóa Thông tư 27 + nút Copy báo cáo Zalo lớp.
 */
export function renderTT27FilterBar(containerId, summary, activeFilter = 'ALL', onFilterChange = null, onCopyZalo = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const buttons = [
        { code: 'ALL', label: 'Tất cả', count: summary.total, activeCls: 'bg-slate-800 text-white border-slate-800', idleCls: 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50' },
        { code: 'HTT', label: '🌟 Hoàn thành tốt', count: summary.htt, activeCls: 'bg-emerald-600 text-white border-emerald-600', idleCls: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' },
        { code: 'HT', label: '✅ Hoàn thành', count: summary.ht, activeCls: 'bg-blue-600 text-white border-blue-600', idleCls: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' },
        { code: 'CCG', label: '🌱 Cần hỗ trợ', count: summary.ccg, activeCls: 'bg-amber-500 text-white border-amber-500', idleCls: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' },
        { code: 'CHUA_NOP', label: '⏳ Chưa nộp', count: summary.chuaNop, activeCls: 'bg-slate-600 text-white border-slate-600', idleCls: 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100' }
    ];

    container.innerHTML = `
        <div class="bg-white rounded-[2rem] p-5 shadow-lg border border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">Phân hóa TT27:</span>
                ${buttons.map(b => {
                    const isAct = activeFilter === b.code;
                    return `
                        <button type="button" data-tt27-filter="${escapeHtml(b.code)}"
                            class="px-3.5 py-2 rounded-xl border text-xs font-black transition-all active:scale-95 ${isAct ? b.activeCls + ' shadow-md' : b.idleCls}">
                            ${escapeHtml(b.label)} <span class="ml-1 opacity-80">(${b.count})</span>
                        </button>
                    `;
                }).join('')}
            </div>
            <button type="button" data-action="copy-zalo-summary"
                class="shrink-0 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-black shadow-md transition-all active:scale-95 flex items-center justify-center gap-2">
                <span>📋</span> Copy báo cáo Zalo lớp
            </button>
        </div>
    `;

    container.querySelectorAll('[data-tt27-filter]').forEach(btn => {
        btn.onclick = () => {
            const code = btn.getAttribute('data-tt27-filter');
            if (typeof onFilterChange === 'function') onFilterChange(code);
        };
    });

    const copyBtn = container.querySelector('[data-action="copy-zalo-summary"]');
    if (copyBtn) {
        copyBtn.onclick = () => {
            if (typeof onCopyZalo === 'function') onCopyZalo();
        };
    }
}
