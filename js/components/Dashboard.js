import { common } from './common.js';
import { ProgressService } from '../services/ProgressService.js';

export const Dashboard = {
    renderHero(title, subtitle, tag) {
        return `
            <section class="max-w-4xl mx-auto text-center mb-6 animate-fade-in px-4">
                ${tag ? `<span class="inline-block bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-[0.15em] mb-3 border border-blue-100/50 dark:border-blue-800/50 shadow-sm">${tag}</span>` : ''}
                <h2 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-2 tracking-tight leading-[1.1]">${title}</h2>
                <p class="text-base text-gray-400 dark:text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">${subtitle}</p>
            </section>
        `;
    },

    renderSubjectCard(sub) {
        const color = common.getColorClasses(sub.color);
        const isAdmin = window.router && window.router.isAdmin();
        const isLocked = (sub.locked || (window.router && window.router.contentLocks && window.router.contentLocks.subjects[sub.id])) && !isAdmin;

        return `
            <div class="subject-card group rounded-[24px] bg-white dark:bg-slate-900 p-4 border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col items-center text-center cursor-pointer relative overflow-hidden ${isLocked ? 'opacity-60 grayscale' : ''}" 
                 onclick="${isLocked ? `alert('Môn học này hiện đang bị khóa!')` : `router.navigateSubject('${sub.id}')`}">
                <div class="absolute top-0 left-0 w-full h-1 ${color.bg} opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div class="w-12 h-12 ${color.light} dark:bg-slate-800 ${color.text} rounded-[16px] flex items-center justify-center text-2xl mb-3 shadow-inner group-hover:scale-110 transition-transform duration-500 relative">
                    ${sub.icon}
                    ${isLocked ? '<span class="absolute -bottom-1 -right-1 text-sm bg-white dark:bg-slate-800 rounded-full shadow-md p-0.5">🔒</span>' : ''}
                </div>
                <h3 class="text-xl font-black text-gray-800 dark:text-white mb-1 tracking-tighter">${sub.name}</h3>
                <p class="text-gray-500 dark:text-slate-400 font-black uppercase text-xs tracking-wider mb-4">${sub.shortName}</p>
                <button class="mt-auto w-full py-2.5 min-h-[44px] rounded-[12px] ${color.bg} text-white font-black text-xs uppercase tracking-[0.15em] shadow-md ${color.shadow} transition-all active:scale-95">
                    ${isLocked ? 'Đã khóa' : 'Học ngay'}
                </button>
            </div>
        `;
    },

    renderLessonList(lessons, color) {
        if (lessons.length === 0) {
            return `
                <div class="col-span-full py-6 bg-white/40 rounded-2xl border-2 border-dashed border-gray-100 text-center animate-fade-in">
                    <div class="text-3xl mb-2 opacity-20">📚</div>
                    <p class="text-gray-500 font-black italic mb-1 text-sm">Vùng kiến thức này đang được chuẩn bị...</p>
                    <p class="text-gray-400 text-xs font-black uppercase tracking-[0.2em]">EduRobot 5.0</p>
                </div>
            `;
        }
        return lessons.map(lesson => this.renderLessonCard(lesson, color)).join('');
    },

    renderLessonCard(lesson, subjectColor) {
        const color = common.getColorClasses(subjectColor);
        const subId = (window.router && window.router.currentSubject) || 'math';
        const periodKey = lesson.period || lesson.id;
        const lessonId = `${subId}_${periodKey}`;
        const isAdmin = window.router && typeof window.router.isAdmin === 'function' ? window.router.isAdmin() : false;
        const isLocked = (lesson.hidden || (window.router && window.router.contentLocks && window.router.contentLocks.lessons[lessonId])) && !isAdmin;
        const prog = isLocked ? { percent: 0, completed: false } : ProgressService.getLessonProgress(subId, periodKey);
        const safeTitle = this._escapeText(lesson.title);

        let progressBadge = '';
        if (!isLocked && prog.completed) {
            progressBadge = `<span class="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-black">✅ Hoàn thành</span>`;
        } else if (!isLocked && prog.percent > 0) {
            progressBadge = `<span class="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-[11px] font-black">${prog.percent}%</span>`;
        }

        const progressBarHtml = (!isLocked && prog.percent > 0 && !prog.completed)
            ? `<div class="w-full h-1.5 bg-blue-100 dark:bg-slate-700 rounded-full overflow-hidden mt-2.5"><div class="h-full bg-blue-600 rounded-full transition-all" style="width:${prog.percent}%"></div></div>`
            : '';

        return `
            <div class="clay-card p-4 flex flex-col h-full cursor-pointer group transition-all ${prog.completed && !isLocked ? 'border-2 border-emerald-200 dark:border-emerald-800/60' : ''} ${isLocked ? 'opacity-60 grayscale' : 'hover:scale-[1.02] active:scale-95'}" 
                 onclick="${isLocked ? `alert('Bài học này hiện đang bị khóa!')` : `router.renderLesson('${subId}', '${periodKey}')`}">
                <div class="flex justify-between items-start gap-2 mb-2">
                    <div class="p-2 ${color.light} rounded-lg ${isLocked ? '' : 'group-hover:rotate-12'} transition-transform shadow-sm relative shrink-0">
                        <span class="text-lg">📖</span>
                        ${isLocked ? '<span class="absolute -bottom-1 -right-1 text-xs bg-white dark:bg-slate-800 rounded-full shadow-md px-0.5">🔒</span>' : ''}
                    </div>
                    <div class="flex flex-wrap items-center justify-end gap-1.5">
                        ${progressBadge}
                        <span class="px-2.5 py-1 rounded-full ${color.bg} text-white text-xs font-black uppercase tracking-wider shadow-lg ${color.shadow}">
                            Tiết ${this._escapeText(lesson.period)}
                        </span>
                    </div>
                </div>
                <h3 class="text-base font-black text-indigo-950 dark:text-white leading-snug mb-1.5 ${isLocked ? '' : 'group-hover:text-indigo-600'} transition-colors">
                    ${safeTitle}
                </h3>
                <div class="mt-auto">
                    <div class="flex items-center justify-between text-xs text-indigo-900/50 dark:text-indigo-200/50 font-bold uppercase tracking-tight">
                        <span class="flex items-center gap-1">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            35 phút
                        </span>
                        ${lesson.week ? `<span>Tuần ${this._escapeText(lesson.week)}</span>` : ''}
                    </div>
                    ${progressBarHtml}
                </div>
            </div>
        `;
    },

    _escapeText(str) {
        if (typeof window !== 'undefined' && typeof window.escapeHTML === 'function') {
            return window.escapeHTML(str);
        }
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    _getMistakeNotebookCount() {
        try {
            const raw = JSON.parse(localStorage.getItem('edurobot_mistake_notebook') || '[]');
            return raw.filter(item => item && (item.subject === 'math' || item.subject === 'vietnamese')).length;
        } catch (e) {
            return 0;
        }
    },

    renderDashboard(subjects, activeSubject, activePeriod, weeks, lessons, lastLesson, meta = {}) {
        const subject = subjects.find(s => s.id === activeSubject);
        const isAdmin = (window.router && typeof window.router.isAdmin === 'function')
            ? window.router.isAdmin()
            : false;
        const mistakeCount = this._getMistakeNotebookCount();

        const weekLessons = Array.isArray(meta.weekLessons) ? meta.weekLessons : lessons;
        const weekSummary = ProgressService.getLessonsSummary(activeSubject, weekLessons);
        const searchQuery = (window.router && window.router.dashboardSearch) || '';
        const statusFilter = (window.router && window.router.dashboardStatusFilter) || 'all';

        // Continue Learning card (skip if subject/lesson is locked for non-admin)
        let continueCardHtml = '';
        const lastObj = lastLesson || ProgressService.getLastVisited();
        if (lastObj && lastObj.period) {
            const lastSubId = lastObj.subject || lastObj.subjectId || 'math';
            const lastSubObj = subjects.find(s => s.id === lastSubId);
            const locks = (window.router && window.router.contentLocks) || { subjects: {}, lessons: {} };
            const subLocked = !lastSubObj || ((lastSubObj.locked || lastSubObj.hidden || locks.subjects?.[lastSubId]) && !isAdmin);
            const lessonLocked = locks.lessons?.[`${lastSubId}_${lastObj.period}`] && !isAdmin;

            if (!subLocked && !lessonLocked) {
                const lastProg = ProgressService.getLessonProgress(lastSubId, lastObj.period);
                const safeLastTitle = this._escapeText(lastObj.title || `Tiết ${lastObj.period}`);
                const safeSubName = this._escapeText(lastSubObj.name);
                const safeLastPeriod = this._escapeText(lastObj.period);
                const safeLastWeek = lastObj.week ? `Tuần ${this._escapeText(lastObj.week)} • ` : '';
                continueCardHtml = `
                    <div id="dashboard-continue-card" class="glass-card-premium p-3 sm:p-4 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            <div class="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl shrink-0">🚀</div>
                            <div class="min-w-0">
                                <div class="flex flex-wrap items-center gap-2 mb-0.5">
                                    <span class="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">Tiếp tục bài đang học</span>
                                    <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${lastProg.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}">${lastProg.completed ? '✅ 100%' : `${lastProg.percent}%`}</span>
                                </div>
                                <p class="text-sm sm:text-base font-black text-slate-800 dark:text-white truncate">${safeLastTitle}</p>
                                <p class="text-xs font-bold text-slate-500 dark:text-slate-400">${safeSubName} • ${safeLastWeek}Tiết ${safeLastPeriod}</p>
                            </div>
                        </div>
                        <button onclick="router.renderLesson('${lastSubId}', '${safeLastPeriod}')"
                            class="shrink-0 min-h-[42px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all active:scale-95">
                            Học tiếp →
                        </button>
                    </div>
                `;
            }
        }

        const filterButtons = [
            { id: 'all', label: 'Tất cả' },
            { id: 'not_started', label: 'Chưa học' },
            { id: 'in_progress', label: 'Đang học' },
            { id: 'completed', label: 'Đã hoàn thành' }
        ];

        return `
            <div class="animate-fade-in max-w-7xl mx-auto">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
                    
                    <!-- Sidebar Bento Card -->
                    <aside class="lg:col-span-3 space-y-3">
                        <div class="hidden md:block glass-card-premium p-3 shadow-xl shadow-indigo-500/5">
                            <h3 class="text-xs font-black text-indigo-500 uppercase tracking-[0.15em] mb-3">Môn học</h3>
                            <nav class="space-y-1.5">
                                ${subjects.filter(s => !s.externalUrl && (isAdmin || !s.hidden)).map(s => {
                                    const isActive = activeSubject === s.id;
                                    const isLocked = (s.locked || (window.router && window.router.contentLocks && window.router.contentLocks.subjects[s.id])) && !isAdmin;
                    
                                    return `
                                        <button onclick="${isLocked ? `alert('Môn học này hiện đang bị khóa!')` : `router.navigateSubject('${s.id}')`}" 
                                           class="w-full text-left px-3 py-2.5 min-h-[42px] rounded-xl flex items-center justify-between font-black text-sm tracking-wide transition-all ${isActive 
                                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none' 
                                                : 'text-indigo-950/75 dark:text-indigo-200/75 hover:bg-white/60 dark:hover:bg-white/5'} ${isLocked ? 'opacity-50 grayscale cursor-not-allowed' : ''}">
                                            <span class="flex items-center gap-2.5">
                                                <span class="text-lg ${isLocked ? 'grayscale' : ''}">${s.icon}</span>
                                                ${s.name}
                                            </span>
                                            ${isActive ? '●' : (isLocked ? '🔒' : '')}
                                        </button>
                                    `;
                                }).join('')}
                            </nav>
                        </div>
                        
                        <div class="grid grid-cols-2 lg:grid-cols-1 gap-2.5 lg:gap-3">
                        <!-- Star Stats Bento Card -->
                        <div class="glass-card-premium p-3 md:p-4 bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-xl shadow-orange-200/20 group cursor-pointer flex flex-col justify-between" onclick="window.location.hash = (window.router && window.router.isAdmin()) ? '#/star-admin' : '#/honors'">
                            <h3 class="text-[11px] md:text-xs font-black text-white/90 uppercase tracking-[0.08em] md:tracking-[0.12em] mb-1.5 md:mb-2 flex justify-between items-center">
                                Sao chăm ngoan
                                ${isAdmin ? `<span onclick="event.stopPropagation(); window.location.hash='#/star-admin'" class="hover:scale-110 transition-transform cursor-pointer text-sm">⚙️</span>` : ''}
                            </h3>
                            ${(() => {
                                const stats = window.StarService ? window.StarService.getStats() : { total: 0, week: 0 };
                                return `
                                    <div class="flex items-center gap-2 mb-1.5 md:mb-2">
                                        <span class="text-2xl md:text-3xl animate-bounce-slow">⭐</span>
                                        <div>
                                            <p class="text-xl md:text-2xl font-black leading-none">${stats.total}</p>
                                            <p class="text-[10px] md:text-xs font-bold text-white/85 uppercase mt-0.5">Tổng số Sao</p>
                                        </div>
                                    </div>
                                    <div class="flex justify-between items-center gap-1 text-[11px] md:text-xs font-bold border-t border-white/25 pt-1.5 md:pt-2" onclick="event.stopPropagation()">
                                        <span class="truncate">Tuần: +${stats.week}</span>
                                        <span onclick="document.getElementById('dashboard-leaderboard-card').classList.toggle('hidden')" class="bg-white/25 px-2 py-1 rounded-lg cursor-pointer hover:bg-white/40 active:scale-95 transition-transform select-none shrink-0">
                                            Vinh danh 🏆
                                        </span>
                                    </div>
                                `;
                            })()}
                        </div>

                        <!-- Mistake Notebook Bento Card -->
                        <div id="dashboard-mistake-card" onclick="window.DashboardUtils && window.DashboardUtils.openMistakeNotebook()" class="glass-card-premium p-3 md:p-4 bg-gradient-to-br from-blue-50 to-amber-50/70 dark:from-slate-800 dark:to-slate-900 border border-blue-100 dark:border-slate-700 shadow-lg cursor-pointer hover:shadow-xl transition-all group flex flex-col justify-between">
                            <div class="flex items-start justify-between gap-1.5 mb-1.5">
                                <h3 class="text-[11px] md:text-xs font-black text-blue-700 dark:text-blue-300 uppercase tracking-[0.06em] md:tracking-[0.1em] flex items-center gap-1 leading-tight">
                                    <span>📓</span> Sổ tay lỗi sai của em
                                </h3>
                                <span id="mistake-notebook-badge" class="px-2 py-0.5 rounded-full text-[11px] md:text-xs font-black shrink-0 ${mistakeCount > 0 ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'}">${mistakeCount}</span>
                            </div>
                            <p id="mistake-notebook-desc" class="text-[11px] md:text-xs font-bold ${mistakeCount > 0 ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300'} leading-snug">
                                ${mistakeCount > 0 ? `Có ${mistakeCount} câu cần ôn lại — bấm xem!` : 'Chưa có câu cần ôn lại 🌟'}
                            </p>
                        </div>
                        </div>
 
                        <!-- Leaderboard Bento Card (Top 30%) - Mặc định ẩn, bấm Vinh danh mới hiện -->
                        <div id="dashboard-leaderboard-card" class="glass-card-premium p-4 shadow-xl shadow-indigo-500/5 hidden transition-all" onclick="event.stopPropagation()">
                            <h3 class="flex justify-between items-center mb-3 cursor-pointer select-none" onclick="document.getElementById('dashboard-leaderboard-card').classList.add('hidden')">
                                <span class="text-xs font-black text-indigo-500 uppercase tracking-[0.12em]">Bảng Vàng Tuần</span>
                                <div class="flex items-center gap-1.5">
                                    <select id="dashboard-class-filter" onclick="event.stopPropagation()" class="bg-indigo-50/50 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 text-xs font-bold text-indigo-600 px-1.5 py-1 rounded outline-none" onchange="window.DashboardUtils && window.DashboardUtils.loadLeaderboard(this.value)">
                                        <option value="">Lớp...</option>
                                    </select>
                                    <span class="text-gray-400 text-sm hover:text-indigo-600 transition-colors">✕</span>
                                </div>
                            </h3>
                            <div id="dashboard-leaderboard-list" class="space-y-2 min-h-[120px] relative">
                                <div class="absolute inset-0 flex items-center justify-center text-xs italic text-indigo-400">Đang tải...</div>
                            </div>
                        </div>
                    </aside>

                    <!-- Main Dashboard Bento -->
                    <div class="lg:col-span-9 space-y-3">
                        ${continueCardHtml}

                        <!-- Filters Header -->
                        <div class="glass-card-premium p-2 sm:p-2.5 flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 justify-start sm:justify-center items-center shadow-indigo-500/5">
                            ${Object.keys(router.periodRanges).map(period => `
                                <button onclick="router.selectDashboardPeriod('${period}')" 
                                    class="shrink-0 min-h-[40px] px-3 sm:px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${activePeriod === period
                                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                                        : 'text-indigo-900/60 dark:text-indigo-200/60 hover:text-indigo-600 hover:bg-white/50 dark:hover:bg-white/5'
                                    }">
                                    ${period}
                                </button>
                            `).join('')}
                        </div>

                        <!-- Week Timeline Bento -->
                        <div class="glass-card-premium p-2.5 sm:p-3 shadow-indigo-500/5">
                            <div id="dashboard-week-strip" class="flex items-center justify-start sm:justify-between mb-2 overflow-x-auto no-scrollbar gap-2 px-1">
                                ${weeks.map(w => {
                                    const isActive = router.currentWeek === w;
                                    return `
                                        <button onclick="router.selectDashboardWeek(${w})" ${isActive ? 'data-active-week="true"' : ''}
                                           class="flex items-center gap-1.5 shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl transition-all ${isActive 
                                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105' 
                                                : 'bg-white/60 dark:bg-white/5 text-indigo-900/65 dark:text-indigo-200/65 border border-indigo-50 dark:border-white/5 hover:opacity-100'}">
                                            <span class="text-xs font-black uppercase ${isActive ? 'text-indigo-200' : 'text-indigo-500'}">Tuần</span>
                                            <span class="text-sm font-black">${w}</span>
                                        </button>
                                    `;
                                }).join('')}
                            </div>
                            
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-indigo-50 dark:border-white/5 pt-2.5">
                                <div class="flex items-center gap-2.5">
                                    <div class="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-sm shrink-0">📅</div>
                                    <div>
                                        <h4 class="text-xs font-black text-indigo-900/50 dark:text-indigo-200/50 uppercase tracking-wider leading-none mb-0.5">Tuần thực học</h4>
                                        <p class="text-base font-black text-indigo-950 dark:text-white capitalize">${subject.name} - Tuần ${router.currentWeek}</p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-3 flex-wrap">
                                    <div id="dashboard-week-progress" class="flex items-center gap-2.5 bg-blue-50/70 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-blue-100 dark:border-slate-700">
                                        <div class="text-xs font-black text-blue-700 dark:text-blue-300 whitespace-nowrap">
                                            Hoàn thành ${weekSummary.completedCount}/${weekSummary.totalCount} tiết (${weekSummary.percent}%)
                                        </div>
                                        <div class="w-20 sm:w-24 h-2 bg-blue-100 dark:bg-slate-700 rounded-full overflow-hidden shrink-0">
                                            <div class="h-full ${weekSummary.percent >= 100 ? 'bg-emerald-500' : 'bg-blue-600'} rounded-full transition-all" style="width:${weekSummary.percent}%"></div>
                                        </div>
                                    </div>
                                    ${isAdmin ? `
                                        <button onclick="window.AcademicCalendar && window.AcademicCalendar.openModal()" 
                                            class="px-3 py-2 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm border border-indigo-100 dark:border-slate-700" 
                                            title="Cài đặt thời gian năm học">
                                            <span>⚙️</span>
                                            <span class="hidden sm:inline">Lịch năm học</span>
                                        </button>
                                    ` : ''}
                                </div>
                            </div>
                        </div>

                        <!-- Search & Status Filter Bar -->
                        <div class="glass-card-premium p-2.5 sm:p-3 bg-white/90 dark:bg-slate-900/90 border border-blue-100/80 dark:border-slate-800 space-y-2.5">
                            <div class="flex flex-col sm:flex-row gap-2 sm:items-center">
                                <div class="relative flex-1">
                                    <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">🔍</span>
                                    <input id="lesson-search" type="search" value="${this._escapeText(searchQuery)}"
                                        placeholder="Tìm bài học theo tên hoặc số tiết (VD: hinh thang, tiet 15)..."
                                        oninput="window.router && window.router.setDashboardSearch(this.value)"
                                        class="w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800 border-2 border-blue-100 dark:border-slate-700 focus:border-blue-500 outline-none text-sm font-bold text-slate-800 dark:text-white placeholder:text-slate-400 transition-colors" />
                                </div>
                                <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
                                    ${filterButtons.map(btn => {
                                        const isBtnActive = statusFilter === btn.id;
                                        return `
                                            <button type="button" data-status-filter="${btn.id}"
                                                onclick="window.router && window.router.setDashboardStatusFilter('${btn.id}')"
                                                class="shrink-0 min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-black transition-all ${isBtnActive
                                                    ? 'bg-blue-600 text-white shadow-sm'
                                                    : 'bg-blue-50/70 dark:bg-slate-800 text-blue-700 dark:text-slate-300 hover:bg-blue-100'}">
                                                ${btn.label}
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                            <div id="dashboard-search-meta" class="text-xs font-bold text-slate-500 dark:text-slate-400 ${searchQuery.trim() ? '' : 'hidden'}">
                                ${searchQuery.trim() ? `Tìm thấy ${lessons.length} bài học khớp với "${this._escapeText(searchQuery.trim())}"` : ''}
                            </div>
                        </div>

                        <!-- Lesson List Bento Grid -->
                        <div id="dashboard-lesson-list" class="bento-grid !p-0">
                            ${this.renderLessonList(lessons, subject.color)}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Tab Bar (Mobile Only) -->
            <nav id="mobile-bottom-nav" style="padding-bottom: max(0.5rem, env(safe-area-inset-bottom));" class="fixed bottom-0 left-0 right-0 md:hidden glass-card-premium !rounded-t-2xl !rounded-b-none border-t border-white/30 dark:border-slate-700/70 px-2 pt-1.5 flex justify-around items-center z-50 shadow-[0_-8px_32px_rgba(79,70,229,0.15)]">
                ${subjects.filter(s => !s.externalUrl && (isAdmin || !s.hidden)).map(s => {
                    const isActive = activeSubject === s.id;
                    const isLocked = (s.locked || (window.router && window.router.contentLocks && window.router.contentLocks.subjects[s.id])) && !isAdmin;
                    return `
                        <button onclick="${isLocked ? `alert('Môn học này hiện đang bị khóa!')` : `router.navigateSubject('${s.id}')`}" 
                           class="tab-btn-bottom flex flex-col items-center gap-0.5 min-w-[72px] min-h-[44px] justify-center relative px-3 py-1 rounded-xl ${isLocked ? 'opacity-50 grayscale cursor-not-allowed' : 'active:scale-95 transition-transform'}">
                            <div class="h-7 w-7 flex items-center justify-center rounded-lg transition-all ${isActive ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105' : 'text-indigo-900/50 dark:text-indigo-200/50'}">
                                <span class="text-base">${s.icon}</span>
                                ${isLocked ? '<span class="absolute -top-1 -right-1 text-xs">🔒</span>' : ''}
                            </div>
                            <p class="text-[11px] font-black uppercase tracking-wide ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-indigo-900/65 dark:text-slate-300'}">
                                ${s.name}
                            </p>
                        </button>
                    `;
                }).join('')}
            </nav>
        `;
    },

    initDashboard() {
        const activeWeekBtn = document.querySelector('#dashboard-week-strip [data-active-week="true"]');
        if (activeWeekBtn && typeof activeWeekBtn.scrollIntoView === 'function') {
            activeWeekBtn.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
        }
        if (!window.DashboardUtils) {
            window.DashboardUtils = {
                allStudents: [],
                currentClass: '',
                initData: async () => {
                    try {
                        if (window.DashboardUtils.allStudents.length === 0) {
                            if (window.StarAdmin && window.StarAdmin.allStudents && window.StarAdmin.allStudents.length > 0) {
                                window.DashboardUtils.allStudents = window.StarAdmin.allStudents;
                            } else {
                                const pathPrefix = window.location.pathname.includes('/games/') ? '../' : '';
                                const res = await fetch(`${pathPrefix}students_data.json`);
                                window.DashboardUtils.allStudents = await res.json();
                            }
                        }
                        
                        const data = window.DashboardUtils.allStudents;
                        let classes = [...new Set(data.map(s => s.studentClass))].sort();
                        
                        // Lọc lớp theo cài đặt phân công của admin
                        const role = localStorage.getItem('userRole');
                        const assigned = JSON.parse(localStorage.getItem('admin_assigned_classes') || '[]');
                        
                        if (role === 'teacher') {
                            if (assigned.length > 0) {
                                classes = classes.filter(c => assigned.includes(c));
                            } else {
                                classes = []; // Giáo viên chưa được phân công -> Không thấy lớp nào
                            }
                        } else if (assigned.length > 0) {
                            classes = classes.filter(c => assigned.includes(c));
                        }
                        
                        const select = document.getElementById('dashboard-class-filter');
                        if (select) {
                            if (classes.length === 0) {
                                select.innerHTML = '<option value="">(Chưa phân công lớp)</option>';
                                window.DashboardUtils.loadLeaderboard('');
                            } else {
                                select.innerHTML = classes.map(c => `<option value="${c}">Lớp ${c}</option>`).join('');
                                
                                // Ưu tiên chọn lớp của Giáo viên hoặc lớp của Học sinh đang đăng nhập
                                const studentClass = localStorage.getItem('eduMathClass');
                                const savedClass = localStorage.getItem('edurobot_board_class');
                                
                                if (studentClass && classes.includes(studentClass)) {
                                    window.DashboardUtils.currentClass = studentClass;
                                } else if (savedClass && classes.includes(savedClass)) {
                                    window.DashboardUtils.currentClass = savedClass;
                                } else {
                                    window.DashboardUtils.currentClass = classes[0];
                                }
                                
                                select.value = window.DashboardUtils.currentClass;
                                window.DashboardUtils.loadLeaderboard(window.DashboardUtils.currentClass);
                            }
                        }
                    } catch(e) { 
                        console.error("Lỗi khi tải danh sách Bảng Vàng:", e); 
                    }
                },
                loadLeaderboard: (className) => {
                    window.DashboardUtils.currentClass = className;
                    localStorage.setItem('edurobot_board_class', className);
                    
                    const container = document.getElementById('dashboard-leaderboard-list');
                    if (!container) return;
                    
                    const students = window.DashboardUtils.allStudents.filter(s => s.studentClass === className);
                    
                    // Lấy điểm
                    const studentsWithStars = students.map(s => ({
                        ...s,
                        stars: window.StarService ? window.StarService.getStudentStars(s.email) : 0
                    }));
                    
                    // Sắp xếp giảm dần
                    studentsWithStars.sort((a,b) => b.stars - a.stars);
                    const topCount = Math.ceil(studentsWithStars.length * 0.3) || 5; // Hiển thị top 30% hoặc ít nhất 5
                    const winners = studentsWithStars.slice(0, Math.max(topCount, 5));
                    
                    if (winners.length === 0) {
                        container.innerHTML = `<div class="text-center text-xs text-gray-400 py-4 absolute inset-0 flex items-center justify-center">Chưa có dữ liệu</div>`;
                        return;
                    }

                    container.innerHTML = winners.map((s, idx) => {
                        const rank = idx + 1;
                        let medal = '';
                        if (rank === 1) medal = '🥇';
                        else if (rank === 2) medal = '🥈';
                        else if (rank === 3) medal = '🥉';
                        else medal = `<span class="text-gray-400">${rank}</span>`;
                        
                        return `
                            <div class="flex items-center justify-between gap-2">
                                <div class="flex items-center gap-1.5 overflow-hidden">
                                    <span class="text-sm shrink-0 w-5 text-center">${medal}</span>
                                    <span class="text-sm font-bold truncate text-indigo-900/80 dark:text-indigo-200/80">
                                        ${s.name}
                                    </span>
                                </div>
                                <span class="text-xs font-black text-orange-500 shrink-0">${s.stars}⭐</span>
                            </div>
                        `;
                    }).join('');
                },
                _escapeHtml: (str) => {
                    if (typeof window !== 'undefined' && typeof window.escapeHTML === 'function') {
                        return window.escapeHTML(str);
                    }
                    return String(str ?? '')
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')
                        .replace(/"/g, '&quot;')
                        .replace(/'/g, '&#039;');
                },
                getMistakeNotebookItems: () => {
                    try {
                        const raw = JSON.parse(localStorage.getItem('edurobot_mistake_notebook') || '[]');
                        return raw.filter(item => item && (item.subject === 'math' || item.subject === 'vietnamese'));
                    } catch (e) {
                        return [];
                    }
                },
                refreshMistakeCard: () => {
                    const count = window.DashboardUtils.getMistakeNotebookItems().length;
                    const badge = document.getElementById('mistake-notebook-badge');
                    const desc = document.getElementById('mistake-notebook-desc');
                    if (badge) {
                        badge.textContent = count;
                        badge.className = `px-2 py-0.5 rounded-full text-xs font-black ${count > 0 ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'}`;
                    }
                    if (desc) {
                        desc.textContent = count > 0
                            ? `Có ${count} câu cần ôn lại — bấm để xem ngay!`
                            : 'Tuyệt vời! Chưa có câu nào cần ôn lại 🌟';
                        desc.className = `text-xs font-bold leading-snug ${count > 0 ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300'}`;
                    }
                },
                openMistakeNotebook: () => {
                    let modal = document.getElementById('mistake-notebook-modal');
                    if (!modal) {
                        modal = document.createElement('div');
                        modal.id = 'mistake-notebook-modal';
                        modal.className = 'fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm';
                        modal.onclick = (e) => {
                            if (e.target === modal) window.DashboardUtils.closeMistakeNotebook();
                        };
                        document.body.appendChild(modal);
                    }

                    const items = window.DashboardUtils.getMistakeNotebookItems();
                    const esc = window.DashboardUtils._escapeHtml;

                    const listHtml = items.length === 0
                        ? `<div class="text-center py-10">
                               <div class="text-5xl mb-3">🌟</div>
                               <p class="text-lg font-black text-emerald-600">Tuyệt vời! Em chưa có câu nào cần ôn lại.</p>
                               <p class="text-sm font-bold text-slate-500 mt-1">Khi làm trắc nghiệm có câu chưa đúng, hệ thống sẽ tự ghi lại vào đây để em ôn tập.</p>
                           </div>`
                        : items.map((item, idx) => {
                            const subLabel = item.subject === 'vietnamese' ? 'Tiếng Việt' : 'Toán học';
                            const badgeCls = item.subject === 'vietnamese' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700';
                            const safeSub = item.subject === 'vietnamese' ? 'vietnamese' : 'math';
                            const safePeriod = esc(item.period || '');
                            return `
                                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2.5">
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <span class="px-2.5 py-0.5 rounded-full text-xs font-black ${badgeCls}">${subLabel} • Tiết ${safePeriod}</span>
                                        <span class="text-xs font-bold text-slate-500 dark:text-slate-400 truncate max-w-[260px]">${esc(item.title || '')}</span>
                                    </div>
                                    <p class="text-sm md:text-base font-bold text-slate-800 dark:text-slate-100">${esc(item.question)}</p>
                                    <div class="flex flex-wrap gap-2 pt-1">
                                        <button onclick="window.DashboardUtils.closeMistakeNotebook(); window.router && window.router.renderLesson('${safeSub}', '${safePeriod}')" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-all">📖 Mở bài ôn lại</button>
                                        <button onclick="window.DashboardUtils.markMistakeUnderstood(${idx})" class="px-4 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-700 text-xs font-black transition-all">✓ Đã hiểu</button>
                                    </div>
                                </div>
                            `;
                        }).join('');

                    modal.innerHTML = `
                        <div class="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                            <div class="p-5 bg-gradient-to-r from-blue-600 to-sky-600 text-white flex items-center justify-between shrink-0">
                                <div>
                                    <h3 class="text-lg md:text-xl font-black flex items-center gap-2"><span>📓</span> Sổ tay lỗi sai của em</h3>
                                    <p class="text-xs font-bold opacity-90">Xem lại câu cần lưu ý và mở bài để tự chinh phục lại nhé!</p>
                                </div>
                                <button onclick="window.DashboardUtils.closeMistakeNotebook()" class="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-lg font-black">✕</button>
                            </div>
                            <div class="p-5 overflow-y-auto space-y-3 flex-1">${listHtml}</div>
                        </div>
                    `;
                    modal.classList.remove('hidden');
                },
                markMistakeUnderstood: (idx) => {
                    try {
                        const raw = JSON.parse(localStorage.getItem('edurobot_mistake_notebook') || '[]');
                        const allowed = raw.filter(item => item && (item.subject === 'math' || item.subject === 'vietnamese'));
                        const target = allowed[idx];
                        if (target) {
                            const updated = raw.filter(item => !(item.question === target.question && item.period === target.period && item.subject === target.subject));
                            localStorage.setItem('edurobot_mistake_notebook', JSON.stringify(updated));
                        }
                    } catch (e) {
                        console.warn('Lỗi cập nhật sổ tay lỗi sai:', e);
                    }
                    window.DashboardUtils.refreshMistakeCard();
                    window.DashboardUtils.openMistakeNotebook();
                },
                closeMistakeNotebook: () => {
                    const modal = document.getElementById('mistake-notebook-modal');
                    if (modal) modal.classList.add('hidden');
                }
            };
        }
        
        // Gọi initData
        setTimeout(() => {
            if (window.DashboardUtils) window.DashboardUtils.initData();
        }, 50);
    }
};
