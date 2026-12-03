/**
 * dashboard-analytics.js - Trung tâm Phân tích Học tập Lớp học (Class Analytics Hub)
 */

import { parseScore } from './utils.js';

let analyticsChartInstance = null;
let latestWarningStudents = [];

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getRecordTimestampMs(record) {
    if (!record || !record.timestamp) return 0;
    if (typeof record.timestamp.seconds === 'number') return record.timestamp.seconds * 1000;
    if (typeof record.timestamp === 'number') return record.timestamp;
    const parsed = Date.parse(record.timestamp);
    return Number.isFinite(parsed) ? parsed : 0;
}

function getRecordScore(record) {
    if (!record) return null;
    if (record.scoreQuiz !== undefined) return Math.min(100, parseScore(record.scoreQuiz));
    if (record.score !== undefined) return Math.min(100, parseScore(record.score));
    if (record.aiScore !== undefined) return Math.min(100, parseScore(record.aiScore));
    if (record.scorePractice !== undefined) return Math.min(100, parseScore(record.scorePractice));

    const exKeys = Object.keys(record).filter(k => k.startsWith('scoreEx') && !k.includes('Practice') && !k.includes('Quiz'));
    if (exKeys.length > 0) {
        const sum = exKeys.reduce((acc, k) => acc + Math.min(100, parseScore(record[k])), 0);
        return Math.round(sum / exKeys.length);
    }
    return null;
}

export function destroyAnalyticsChart() {
    if (analyticsChartInstance) {
        analyticsChartInstance.destroy();
        analyticsChartInstance = null;
    }
}

export function exportEarlyWarningExcel(students = latestWarningStudents) {
    if (!Array.isArray(students) || students.length === 0) {
        alert('Không có học sinh nào trong danh sách cần chú ý.');
        return;
    }
    if (typeof XLSX === 'undefined') {
        alert('Thư viện xuất Excel chưa sẵn sàng.');
        return;
    }
    const rows = students.map((s, idx) => ({
        STT: idx + 1,
        'Họ và Tên': s.name,
        'Lớp': s.studentClass || '-',
        'Trường': s.school || '-',
        'Điểm TB': s.avgScore !== null ? s.avgScore : 'Chưa làm',
        'Lý do cần chú ý': s.reason
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'CanHoTro');
    XLSX.writeFile(wb, `danh-sach-can-ho-tro-${new Date().toISOString().slice(0, 10)}.xlsx`);
}

if (typeof window !== 'undefined') {
    window.exportEarlyWarningExcel = () => exportEarlyWarningExcel(latestWarningStudents);
}

export function renderClassAnalytics(containerId, context = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const {
        rawCungCo = [],
        rawLuyenTapEssays = [],
        rawLuyenTapProgress = [],
        rawStudents = [],
        manifest = [],
        filters = {}
    } = context;

    const selectedClass = filters.class && filters.class !== '__lop5chon__' ? filters.class : '';
    const selectedSchool = filters.school || '';
    const selectedWeek = filters.week ? String(filters.week) : '';

    // 1. Filter student roster
    const roster = rawStudents.filter(s => {
        if (selectedClass && s.studentClass !== selectedClass) return false;
        if (selectedSchool && s.school !== selectedSchool) return false;
        return true;
    });

    // 2. Filter all submission records by class/school and selected week (across periods in that scope)
    const allRecords = [...rawCungCo, ...rawLuyenTapEssays, ...rawLuyenTapProgress];
    const scopedRecords = allRecords.filter(d => {
        const dClass = d.studentClass || d.className || d.lop || d.grade || '';
        const dSchool = d.school || d.studentSchool || '';
        if (selectedClass && dClass !== selectedClass) return false;
        if (selectedSchool && dSchool !== selectedSchool) return false;
        if (selectedWeek && String(d.week) !== selectedWeek) return false;
        return true;
    });

    // 3. Aggregate per-student stats (within scoped records + last 7 days activity across all weeks)
    const nowMs = Date.now();
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    const studentMap = new Map();

    roster.forEach(s => {
        const key = `${s.name}_${s.studentClass || '-'}`;
        studentMap.set(key, {
            name: s.name,
            studentClass: s.studentClass || '-',
            school: s.school || '',
            scores: [],
            lastActivityMs: 0,
            hasRecentActivity: false
        });
    });

    allRecords.forEach(r => {
        const dClass = r.studentClass || r.className || r.lop || r.grade || '-';
        const dSchool = r.school || r.studentSchool || '';
        if (selectedClass && dClass !== selectedClass) return;
        if (selectedSchool && dSchool !== selectedSchool) return;
        const key = `${r.studentName}_${dClass}`;
        if (!studentMap.has(key)) {
            studentMap.set(key, {
                name: r.studentName || 'Học sinh',
                studentClass: dClass,
                school: dSchool,
                scores: [],
                lastActivityMs: 0,
                hasRecentActivity: false
            });
        }
        const entry = studentMap.get(key);
        const ts = getRecordTimestampMs(r);
        if (ts > entry.lastActivityMs) entry.lastActivityMs = ts;
        if (ts > 0 && nowMs - ts <= sevenDaysMs) entry.hasRecentActivity = true;
    });

    scopedRecords.forEach(r => {
        const dClass = r.studentClass || r.className || r.lop || r.grade || '-';
        const key = `${r.studentName}_${dClass}`;
        const entry = studentMap.get(key);
        if (!entry) return;
        const sc = getRecordScore(r);
        if (sc !== null) entry.scores.push(sc);
    });

    const studentStats = Array.from(studentMap.values()).map(st => {
        const avgScore = st.scores.length > 0
            ? Math.round(st.scores.reduce((a, b) => a + b, 0) / st.scores.length)
            : null;
        return { ...st, avgScore };
    });

    const totalRosterCount = studentStats.length;
    const activeStudents = studentStats.filter(s => s.avgScore !== null);
    const participationRate = totalRosterCount > 0
        ? Math.round((activeStudents.length / totalRosterCount) * 100)
        : 0;
    const highAchievers = activeStudents.filter(s => s.avgScore >= 80);
    const masteryRate = activeStudents.length > 0
        ? Math.round((highAchievers.length / activeStudents.length) * 100)
        : 0;
    const classAvg = activeStudents.length > 0
        ? Math.round(activeStudents.reduce((acc, s) => acc + s.avgScore, 0) / activeStudents.length)
        : 0;

    latestWarningStudents = studentStats
        .filter(s => !s.hasRecentActivity || (s.avgScore !== null && s.avgScore < 50))
        .map(s => {
            const reasons = [];
            if (!s.hasRecentActivity) reasons.push('Chưa có bài mới trong 7 ngày');
            if (s.avgScore !== null && s.avgScore < 50) reasons.push(`Điểm TB thấp (${s.avgScore}%)`);
            return { ...s, reason: reasons.join(' • ') };
        })
        .sort((a, b) => (a.avgScore ?? -1) - (b.avgScore ?? -1));

    // 4. Aggregate per-lesson stats for Chart + Top 5 bottlenecks
    const manifestMap = new Map();
    manifest.forEach(m => manifestMap.set(String(m.period || m.id), m));

    const lessonStatsMap = new Map();
    scopedRecords.forEach(r => {
        const p = String(r.period || '');
        if (!p || p === 'N/A') return;
        const sc = getRecordScore(r);
        if (sc === null) return;
        if (!lessonStatsMap.has(p)) {
            const meta = manifestMap.get(p);
            lessonStatsMap.set(p, {
                period: p,
                title: r.lessonTitle || meta?.title || `Tiết ${p}`,
                scores: [],
                lowStudents: new Set()
            });
        }
        const ls = lessonStatsMap.get(p);
        ls.scores.push(sc);
        if (sc < 50 && r.studentName) {
            ls.lowStudents.add(r.studentName);
        }
    });

    const lessonStats = Array.from(lessonStatsMap.values()).map(ls => ({
        period: ls.period,
        title: ls.title,
        avg: Math.round(ls.scores.reduce((a, b) => a + b, 0) / ls.scores.length),
        lowCount: ls.lowStudents.size,
        count: ls.scores.length
    }));

    const chartLessons = [...lessonStats].sort((a, b) => (parseInt(a.period) || 0) - (parseInt(b.period) || 0));
    const bottlenecks = [...lessonStats].sort((a, b) => a.avg - b.avg).slice(0, 5);

    const scopeLabel = selectedWeek ? `Tuần ${escapeHtml(selectedWeek)}` : 'Tất cả các tuần';

    container.innerHTML = `
        <section class="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-xl shadow-blue-100/40 border border-blue-50 space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 class="text-xl font-black text-gray-800 flex items-center gap-3">
                        <span class="w-2 h-8 bg-blue-600 rounded-full"></span>
                        Phân tích Học tập Lớp học
                    </h2>
                    <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Phạm vi: ${scopeLabel}${selectedClass ? ` • Lớp ${escapeHtml(selectedClass)}` : ''}</p>
                </div>
                <button type="button" onclick="window.exportEarlyWarningExcel()"
                    class="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-black text-xs uppercase tracking-wider border border-blue-200 transition-all">
                    📥 Xuất DS cần hỗ trợ (Excel)
                </button>
            </div>

            <!-- 4 KPI Cards -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
                    <p class="text-[11px] font-black text-blue-600 uppercase tracking-wider">Tỷ lệ HS tham gia</p>
                    <p class="text-2xl md:text-3xl font-black text-slate-800 mt-1">${participationRate}%</p>
                    <p class="text-xs font-bold text-slate-500 mt-0.5">${activeStudents.length}/${totalRosterCount} học sinh</p>
                </div>
                <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                    <p class="text-[11px] font-black text-emerald-700 uppercase tracking-wider">Đạt mức Tốt (≥ 80%)</p>
                    <p class="text-2xl md:text-3xl font-black text-slate-800 mt-1">${masteryRate}%</p>
                    <p class="text-xs font-bold text-slate-500 mt-0.5">${highAchievers.length} học sinh đạt chuẩn</p>
                </div>
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <p class="text-[11px] font-black text-slate-600 uppercase tracking-wider">Điểm TB chung</p>
                    <p class="text-2xl md:text-3xl font-black text-slate-800 mt-1">${classAvg}</p>
                    <p class="text-xs font-bold text-slate-500 mt-0.5">Thang điểm 100</p>
                </div>
                <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                    <p class="text-[11px] font-black text-amber-700 uppercase tracking-wider">HS cần chú ý</p>
                    <p class="text-2xl md:text-3xl font-black text-amber-700 mt-1">${latestWarningStudents.length}</p>
                    <p class="text-xs font-bold text-slate-500 mt-0.5">Chưa làm 7 ngày hoặc &lt; 50%</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <!-- Lesson Average Bar Chart -->
                <div class="lg:col-span-7 p-4 rounded-2xl bg-slate-50/60 border border-slate-100">
                    <h3 class="text-sm font-black text-slate-700 uppercase tracking-wider mb-3">Điểm trung bình theo Tiết học</h3>
                    ${chartLessons.length > 0
                        ? `<div class="h-64"><canvas id="analytics-lesson-chart"></canvas></div>`
                        : `<div class="h-48 flex items-center justify-center text-sm font-bold text-slate-400">Chưa có dữ liệu bài làm trong phạm vi đã chọn</div>`
                    }
                </div>

                <!-- Top 5 Bottlenecks -->
                <div class="lg:col-span-5 p-4 rounded-2xl bg-slate-50/60 border border-slate-100">
                    <h3 class="text-sm font-black text-slate-700 uppercase tracking-wider mb-3">Top 5 Điểm nghẽn kiến thức</h3>
                    ${bottlenecks.length > 0
                        ? `<div class="space-y-2.5">
                            ${bottlenecks.map(b => `
                                <div class="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3">
                                    <div class="min-w-0">
                                        <p class="text-xs font-black text-slate-800 truncate">Tiết ${escapeHtml(b.period)}: ${escapeHtml(b.title)}</p>
                                        <p class="text-[11px] font-bold text-slate-500 mt-0.5">${b.lowCount} HS dưới 50% • ${b.count} lượt làm</p>
                                    </div>
                                    <span class="shrink-0 px-2.5 py-1 rounded-lg text-xs font-black ${b.avg >= 80 ? 'bg-emerald-100 text-emerald-700' : (b.avg >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700')}">
                                        ${b.avg}%
                                    </span>
                                </div>
                            `).join('')}
                        </div>`
                        : `<div class="h-48 flex items-center justify-center text-sm font-bold text-slate-400">Chưa có tiết học nào có dữ liệu</div>`
                    }
                </div>
            </div>

            <!-- Early Warning List -->
            <div class="p-4 rounded-2xl bg-amber-50/40 border border-amber-100">
                <h3 class="text-sm font-black text-amber-800 uppercase tracking-wider mb-3">Danh sách Cảnh báo sớm (${latestWarningStudents.length})</h3>
                ${latestWarningStudents.length > 0
                    ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto">
                        ${latestWarningStudents.slice(0, 30).map(st => `
                            <div class="p-3 rounded-xl bg-white border border-amber-200/70 flex items-center justify-between gap-2">
                                <div class="min-w-0">
                                    <p class="text-xs font-black text-slate-800 truncate">${escapeHtml(st.name)} <span class="text-slate-400">(${escapeHtml(st.studentClass)})</span></p>
                                    <p class="text-[11px] font-bold text-amber-700 truncate">${escapeHtml(st.reason)}</p>
                                </div>
                                <span class="shrink-0 text-xs font-black text-slate-600">${st.avgScore !== null ? `${st.avgScore}%` : '—'}</span>
                            </div>
                        `).join('')}
                    </div>`
                    : `<p class="text-sm font-bold text-emerald-700">🎉 Tuyệt vời! Tất cả học sinh đều đang học tập đều đặn và đạt kết quả tốt.</p>`
                }
            </div>
        </section>
    `;

    // Render Chart.js bar chart safely
    destroyAnalyticsChart();
    const chartCanvas = document.getElementById('analytics-lesson-chart');
    if (chartCanvas && chartLessons.length > 0 && typeof window.Chart !== 'undefined') {
        analyticsChartInstance = new window.Chart(chartCanvas, {
            type: 'bar',
            data: {
                labels: chartLessons.map(l => `T${l.period}`),
                datasets: [{
                    label: 'Điểm TB (%)',
                    data: chartLessons.map(l => l.avg),
                    backgroundColor: chartLessons.map(l => l.avg >= 80 ? '#10b981' : (l.avg >= 50 ? '#f59e0b' : '#ef4444')),
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, max: 100 }
                }
            }
        });
    }
}
