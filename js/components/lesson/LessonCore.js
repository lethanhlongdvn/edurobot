// js/components/lesson/LessonCore.js
import { common } from '../common.js';
import { LessonMetaService } from '../../services/LessonMetaService.js';

let currentSegmentAudio = null;
if (typeof window !== 'undefined') {
    window.playSegmentAudio = function(url) {
        if (currentSegmentAudio && !currentSegmentAudio.paused) {
            currentSegmentAudio.pause();
            if (currentSegmentAudio.src.endsWith(url)) {
                return;
            }
        }
        currentSegmentAudio = new Audio(url);
        currentSegmentAudio.play().catch(err => console.log("Audio segment play failed:", err));
    };
}

export const LessonCore = {
    toggleAccordion(el) {
        const item = el.closest('.question-item');
        if (!item) return;

        const answer = item.querySelector('.answer-block');
        const icon = item.querySelector('.icon-expand');

        if (answer) {
            answer.classList.toggle('hidden');
        }

        if (icon) {
            icon.classList.toggle('rotate-180');
        }
    },

    submitEssayAI(id, questionText) {
        const input = document.getElementById(`essay-input-${id}`);
        const solution = input ? input.value : '';
        
        if (!solution.trim()) { 
            alert("Thầy E nhắc: Em hãy viết câu trả lời trước khi nộp bài nhé! ✏️"); 
            return; 
        }

        const displayPrompt = `Câu hỏi:\n${questionText}\n\nBài làm của học sinh:\n${solution}`;
        const hiddenPrompt = `\n\n[HƯỚNG DẪN DÀNH RIÊNG CHO AI/EDUROBOT]:
Em hãy đóng vai Thầy E - một giáo viên Tiểu học tâm huyết, vui tính và cực kỳ giỏi về Công nghệ & Đời sống.
Nhiệm vụ của em là:
1. Nhận xét bài làm của học sinh một cách chi tiết (Khen ngợi điểm tốt, chỉ ra điểm cần sửa).
2. Trình bày LỜI GIẢI CHI TIẾT hoặc GỢI Ý để học sinh học hỏi.
3. CHẤM ĐIỂM bài làm trên thang điểm 10. Định dạng bắt buộc ở cuối bài: "Điểm số: X/10" (với X là số điểm).
4. Ngôn ngữ: Gần gũi, khích lệ (Dùng các từ như: Wow, Tuyệt vời, Cố gắng lên...).
5. Format nội dung đẹp, dễ đọc.`;

        if (window.AIInteraction && typeof window.AIInteraction.gradeWithModal === 'function') {
            // Callback để lưu dữ liệu sau khi AI chấm xong
            const onGradeComplete = (score, aiResponse) => {
                if (window.submitMathLesson) {
                    // Trích xuất số thứ tự bài từ ID (vd: 069-1 -> bài 1)
                    const exNumMatch = id.match(/-(\d+)$/);
                    const exNum = exNumMatch ? exNumMatch[1] : "1";
                    
                    const saveContent = `Bài ${exNum}. ${questionText}\n\nBài làm: ${solution}`;
                    
                    // Gọi hàm nộp bài (Hệ thống sẽ tự nhận diện Bài N để lưu scoreExN)
                    window.submitMathLesson(saveContent, score, null, 0);
                    console.log(`[LessonCore] Đã gửi yêu cầu lưu bài tự luận ${exNum} với điểm: ${score}`);
                }
            };

            window.AIInteraction.gradeWithModal("👨‍🏫 Thầy E Nhận Xét & Chấm Điểm", displayPrompt + hiddenPrompt, onGradeComplete);
        }
    },

    renderLessonPage(subject, lesson, allSubjects = []) {
        const hasStudy = !!(typeof lesson.content === 'function' || (typeof lesson.content === 'string' && lesson.content.trim()) || (Array.isArray(lesson.tabs) && lesson.tabs.some(t => t.id === 'study')));
        const hasPractice = !!(typeof lesson.practice === 'function' || (typeof lesson.practice === 'string' && lesson.practice.trim()) || (typeof lesson.practice === 'object' && lesson.practice !== null && Object.keys(lesson.practice).length > 0) || (Array.isArray(lesson.tabs) && lesson.tabs.some(t => t.id === 'practice')));
        const hasQuiz = !!(lesson.quizPool || (lesson.metadata && lesson.metadata.quizPool) || lesson.quizFile || lesson.period === "156" || (Array.isArray(lesson.tabs) && lesson.tabs.some(t => t.id === 'quiz')));
        const hasPptx = !!(lesson.pptLink);

        const isTeacher = window.router && typeof window.router.isAdmin === 'function' ? window.router.isAdmin() : false;

        // Kiểm tra chế độ hiển thị di động để ẩn nút Trình chiếu
        const isMobileMode = document.body.classList.contains('mobile-mode');

        return `
            <div class="max-w-full mx-auto pb-10 px-1 pt-1">
                <div class="text-center mb-3 md:mb-6 animate-slide-down flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 relative">
                    <h1 class="${lesson.title.length > 60 ? 'text-xl md:text-2xl' : lesson.title.length > 35 ? 'text-2xl md:text-3xl' : 'text-3xl md:text-5xl'} font-black text-blue-600 dark:text-blue-400 leading-tight tracking-tight uppercase">${lesson.title}</h1>
                    <div class="hidden md:flex absolute right-0 -top-6 flex-col items-end gap-2 z-[100]">
                        ${(isTeacher && !isMobileMode && Array.isArray(lesson.presentation) && lesson.presentation.length > 0) ? `
                        <button onclick="if(window.Lesson && window.Lesson.startPresentation) window.Lesson.startPresentation('${lesson.id || lesson.key || ''}')" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1 border border-blue-700 w-full min-w-[120px]">
                            <span class="text-xs">🖥️</span> Trình chiếu
                        </button>` : ''}
                        ${(isTeacher && !isMobileMode) ? `
                        <a href="${(window.location.pathname.includes('/pages/') ? '' : 'pages/')}${({math:'teacher-toan.html',vietnamese:'teacher-tiengviet.html',history:'teacher-lichsu.html',science:'teacher-khoahoc.html'})[router.currentSubject] || 'teacher-toan.html'}?week=${lesson.week || ''}&period=${lesson.period || lesson.id || ''}${(lesson.period === '141' || lesson.id === '141') ? '&export=practice' : ''}" target="_blank" class="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1 border border-emerald-700 decoration-none w-full min-w-[120px]">
                            <span class="text-xs">${(lesson.period === '141' || lesson.id === '141') ? '📥' : '📊'}</span> ${(lesson.period === '141' || lesson.id === '141') ? 'Tải báo cáo thực hành' : 'Xem kết quả'}
                        </a>` : ''}
                    </div>
                </div>

                <div class="lesson-tabs-bar flex justify-center mb-3 md:mb-4 overflow-x-auto px-1 sticky top-[92px] md:top-[96px] z-40">
                    <div class="lesson-tabs-inner bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl p-1 rounded-full border border-gray-100 dark:border-slate-800 shadow-xl shadow-blue-900/5 dark:shadow-slate-950/40 flex gap-1 w-full max-w-full px-2 items-center">
                        ${hasStudy ? `
                        <button id="tab-study" onclick="router.switchTab('study')" class="tab-btn active flex-1 py-2.5 rounded-full text-[16px] md:text-xl font-black uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 active:scale-95">
                            <span class="text-2xl">📖</span> Tìm hiểu bài
                        </button>` : ''}
                        
                        ${hasPractice ? `
                        <button id="tab-practice" onclick="router.switchTab('practice')" class="tab-btn flex-1 py-2.5 rounded-full text-[16px] md:text-xl font-black uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 active:scale-95 text-gray-400">
                            <span class="text-2xl">✍️</span> Luyện tập
                        </button>` : ''}
                        
                        ${hasQuiz ? `
                        <button id="tab-quiz" onclick="router.switchTab('quiz')" class="tab-btn flex-1 py-2.5 rounded-full text-[16px] md:text-xl font-black uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 active:scale-95 text-gray-400">
                            <span class="text-2xl">🏆</span> Củng cố
                        </button>` : ''}
                        
                        ${(isTeacher && hasPptx) ? `
                        <button id="tab-pptx" onclick="router.switchTab('pptx')" class="tab-btn flex-1 py-2.5 rounded-full text-[16px] md:text-xl font-black uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 active:scale-95 text-orange-500 bg-orange-50/50 border border-orange-200">
                            <span class="text-2xl">🎦</span> Bài Giảng
                        </button>` : ''}
                        


                        ${lesson.audio ? `
                        <button id="btn-audio-play" onclick="router.toggleAudio()" title="Đọc mẫu" class="icon-btn-compact w-10 h-10 shrink-0 ml-1 bg-gradient-to-br from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white rounded-xl flex items-center justify-center transition-all active:scale-90 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/30">
                            <svg id="icon-audio-play" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                            <svg id="icon-audio-pause" class="w-5 h-5 hidden" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                        </button>
                        <audio id="lesson-audio" src="${lesson.audio}" preload="metadata"></audio>
                        ` : ''}
                    </div>
                </div>

                <div id="tab-content" class="lesson-content min-h-[300px] animate-fade-in px-1"></div>
                <div id="lesson-attachments-slot" class="mt-6 px-1"></div>

                <div id="ai-chat-window" class="fixed inset-2 sm:inset-4 md:inset-auto md:bottom-32 md:right-8 md:w-[420px] md:h-[600px] max-h-[calc(100dvh-1rem)] md:max-h-[600px] bg-white dark:bg-slate-900 rounded-[24px] md:rounded-[40px] shadow-2xl border border-gray-100 dark:border-slate-800 hidden flex-col z-[2147483647] animate-scale-up overflow-hidden">
                    <div class="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 md:p-6 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 md:w-11 md:h-11 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-xl md:text-2xl font-black">E</div>
                            <div>
                                <h3 class="text-sm md:text-base font-black leading-tight">Thầy E - Trợ lý học tập</h3>
                                <p class="text-[10px] md:text-[11px] font-bold uppercase tracking-widest opacity-80">Hỏi thầy bao nhiêu câu cũng được nhé!</p>
                            </div>
                        </div>
                        <button onclick="AIInteraction.toggleChat()" class="icon-btn-compact w-10 h-10 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center text-xl">✕</button>
                    </div>
                    <div id="ai-chat-messages" class="flex-grow p-4 md:p-6 overflow-y-auto space-y-4 bg-gray-50/50 dark:bg-slate-900/50" style="min-height:0">
                        <div class="flex mb-3 animate-slide-up">
                            <div class="bg-white dark:bg-slate-800 border border-blue-50 dark:border-slate-700 p-4 rounded-2xl rounded-tl-none max-w-[88%] md:max-w-[85%] text-sm text-gray-700 dark:text-slate-200 font-medium shadow-sm leading-relaxed">
                                <div class="flex items-center gap-2 mb-1">
                                    <span class="text-xs font-black uppercase text-blue-600 dark:text-blue-400 tracking-widest">Thầy E</span>
                                </div>
                                <p class="mb-2">Chào em! Thầy là <b>Thầy E</b>, thầy rất vui được đồng hành cùng em trong bài học <b>${lesson.title}</b> này.</p>
                                <p>Em có thắc mắc gì về bài học hay cần thầy gợi ý cách làm bài tập không? <b>Em có thể bấm nhanh các nút gợi ý bên dưới hoặc gõ câu hỏi nhé!</b> 😊</p>
                            </div>
                        </div>
                    </div>
                    <div class="px-3 md:px-4 pt-2.5 pb-2 bg-blue-50/60 dark:bg-slate-800/80 border-t border-blue-100/70 dark:border-slate-700 flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap gap-2 shrink-0">
                        ${subject.id === 'vietnamese' ? `
                            <button onclick="AIInteraction.sendQuickPrompt('Thầy E giải thích giúp em các từ ngữ khó hoặc hình ảnh hay trong bài này ạ!')" class="shrink-0 whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-600 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-all shadow-sm">📖 Giải nghĩa từ khó</button>
                            <button onclick="AIInteraction.sendQuickPrompt('Thầy E gợi ý giúp em vài ý tưởng và từ ngữ hay để em tự viết câu văn nhé!')" class="shrink-0 whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-600 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-all shadow-sm">✍️ Gợi ý ý tưởng viết</button>
                            <button onclick="AIInteraction.sendQuickPrompt('Làm thế nào để em sửa câu văn trong bài này sinh động và giàu cảm xúc hơn ạ?')" class="shrink-0 whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-600 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-all shadow-sm">✨ Cách làm câu hay hơn</button>
                        ` : `
                            <button onclick="AIInteraction.sendQuickPrompt('Thầy E ơi, nhắc giúp em công thức hoặc quy tắc cần dùng trong bài này với ạ!')" class="shrink-0 whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-600 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-all shadow-sm">📐 Nhắc công thức</button>
                            <button onclick="AIInteraction.sendQuickPrompt('Thầy E cho em 1 ví dụ tương tự (khác số liệu) để em hiểu cách làm nhé!')" class="shrink-0 whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-600 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-all shadow-sm">💡 Cho 1 ví dụ tương tự</button>
                            <button onclick="AIInteraction.sendQuickPrompt('Thầy E hướng dẫn em từng bước suy nghĩ để giải bài này mà không cần cho đáp án ạ!')" class="shrink-0 whitespace-nowrap px-3 py-1.5 bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-600 rounded-full text-xs font-bold text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-all shadow-sm">🔍 Kiểm tra cách làm</button>
                        `}
                    </div>
                    <div class="p-3 md:p-4 bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700 flex gap-2 shrink-0">
                        <input id="ai-chat-input" type="text" placeholder="Hỏi Thầy E điều gì đó..." 
                            class="flex-grow bg-gray-50 dark:bg-slate-900 border-2 border-gray-100 dark:border-slate-700 rounded-2xl px-4 md:px-5 py-2.5 md:py-3 text-base md:text-sm font-bold text-gray-800 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition-all placeholder:text-gray-400 outline-none"
                            onkeypress="if(event.key === 'Enter') AIInteraction.sendAiMessage()">
                        <button onclick="AIInteraction.sendAiMessage()" class="icon-btn-compact w-11 h-11 md:w-12 md:h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 transition-all active:scale-90 shrink-0">
                            <svg class="w-5 h-5 transform rotate-90" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderSubjectHeader(subject) {
        const color = common.getColorClasses(subject.color);
        return `
            <div class="flex items-center gap-8 mb-16 animate-fade-in px-4">
                <div class="w-24 h-24 ${color.bg} text-white rounded-[32px] flex items-center justify-center text-5xl shadow-2xl ${color.shadow} transform rotate-3">${subject.icon}</div>
                <div>
                    <h2 class="text-4xl font-black text-gray-900 mb-2 leading-none">${subject.name}</h2>
                    <div class="flex items-center gap-3">
                        <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                        <p class="text-gray-400 font-bold uppercase text-[11px] tracking-[0.2em] mt-1">Danh sách bài giảng tối ưu từ NotebookLM</p>
                    </div>
                </div>
            </div>
        `;
    },

    renderEmptyContent() {
        return `
        <div class="py-32 text-center animate-fade-in">
            <div class="text-6xl mb-8 opacity-20">🏝️</div>
            <h3 class="text-2xl font-black text-gray-300 mb-2">Sách EduRobot đang được cập nhật</h3>
            <p class="text-gray-400 font-bold uppercase text-[10px] tracking-[0.3em]">Nội dung này sẽ sớm ra mắt</p>
        </div>
        `;
    },

    renderAttachmentsSection(attachments = []) {
        const safeList = LessonMetaService.sanitizeAttachments(attachments);
        if (safeList.length === 0) return '';

        const esc = (str) => {
            if (typeof window !== 'undefined' && typeof window.escapeHTML === 'function') {
                return window.escapeHTML(str);
            }
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        };

        const typeMeta = {
            pdf: { icon: '📄', label: 'PDF', badgeCls: 'bg-rose-50 text-rose-700 border-rose-200' },
            image: { icon: '🖼️', label: 'Hình ảnh', badgeCls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            link: { icon: '🔗', label: 'Liên kết', badgeCls: 'bg-blue-50 text-blue-700 border-blue-200' }
        };

        return `
            <section class="glass-card rounded-2xl md:rounded-3xl p-4 md:p-6 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-sm">
                <div class="flex items-center gap-2.5 mb-3">
                    <span class="text-lg">📎</span>
                    <h3 class="text-sm md:text-base font-black text-slate-800 dark:text-white uppercase tracking-wide">Phiếu bài tập &amp; Tài liệu đính kèm</h3>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    ${safeList.map(att => {
                        const tm = typeMeta[att.type] || typeMeta.link;
                        return `
                            <a href="${esc(att.url)}" target="_blank" rel="noopener noreferrer"
                               class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all group">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="text-xl shrink-0">${tm.icon}</span>
                                    <div class="min-w-0">
                                        <p class="text-sm font-black text-slate-800 dark:text-white truncate group-hover:text-blue-600">${esc(att.title)}</p>
                                        <span class="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-black border ${tm.badgeCls}">${tm.label}</span>
                                    </div>
                                </div>
                                <span class="text-xs font-black text-blue-600 shrink-0">Mở ↗</span>
                            </a>
                        `;
                    }).join('')}
                </div>
            </section>
        `;
    },

    renderLessonVideo(video) {
        if (!video) return '';

        const config = typeof video === 'string' ? { src: video } : video;
        const rawSrc = typeof config?.src === 'string' ? config.src.trim() : '';
        if (!rawSrc) return '';

        // Chỉ cho phép đường dẫn tương đối hoặc http(s)
        if (/^(javascript|data|vbscript):/i.test(rawSrc)) return '';

        const esc = (str) => {
            if (typeof window !== 'undefined' && typeof window.escapeHTML === 'function') {
                return window.escapeHTML(str);
            }
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        };

        const title = config.title ? esc(config.title) : 'Video minh họa bài học';
        const description = config.description ? esc(config.description) : '';
        const poster = typeof config.poster === 'string' && config.poster.trim() && !/^(javascript|data|vbscript):/i.test(config.poster.trim())
            ? ` poster="${esc(config.poster.trim())}"`
            : '';

        const isEmbed = /^https?:\/\/(www\.)?(youtube\.com\/embed|player\.vimeo\.com)/i.test(rawSrc);

        const mediaHtml = isEmbed
            ? `<iframe src="${esc(rawSrc)}" class="w-full rounded-2xl bg-slate-950 shadow-lg aspect-video border-0" allowfullscreen loading="lazy"></iframe>`
            : `<video controls playsinline preload="metadata"${poster} class="w-full rounded-2xl bg-slate-950 shadow-lg aspect-video">
                   <source src="${esc(rawSrc)}" type="video/mp4">
                   Trình duyệt của em chưa hỗ trợ phát video trực tiếp.
               </video>`;

        return `
            <details open class="mb-6 md:mb-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 border-2 border-indigo-200/80 dark:border-slate-700 shadow-sm overflow-hidden group">
                <summary class="cursor-pointer select-none list-none flex items-center justify-between gap-3 px-4 py-3.5 md:px-6 md:py-4 hover:bg-white/40 dark:hover:bg-slate-700/30 transition-colors">
                    <div class="flex items-center gap-3 min-w-0">
                        <span class="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center text-lg md:text-xl shadow-md shrink-0">🎬</span>
                        <div class="min-w-0">
                            <span class="block text-sm md:text-base font-black text-indigo-900 dark:text-indigo-200 truncate">${title}</span>
                            ${description ? `<span class="block text-xs md:text-sm font-semibold text-slate-600 dark:text-slate-300 truncate">${description}</span>` : ''}
                        </div>
                    </div>
                    <span class="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-300 bg-white/80 dark:bg-slate-900/70 px-3 py-1 rounded-full border border-indigo-200 dark:border-slate-600 shrink-0 group-open:hidden">Mở video ▾</span>
                    <span class="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-300 bg-white/80 dark:bg-slate-900/70 px-3 py-1 rounded-full border border-indigo-200 dark:border-slate-600 shrink-0 hidden group-open:inline-block">Thu gọn ▴</span>
                </summary>
                <div class="px-4 pb-4 md:px-6 md:pb-6 pt-1">
                    <div class="max-w-4xl mx-auto">
                        ${mediaHtml}
                    </div>
                </div>
            </details>
        `;
    },

    _initFillBlanksSlotClick() {
        document.addEventListener('click', (e) => {
            const slot = e.target.closest('[id^="fb-slot-"]');
            if (!slot) return;
            const id = slot.getAttribute('data-id');
            const state = window[`fbState_${id}`];
            if (!state || !state.selectedWord) return;

            if (slot.dataset.value) {
                const bank = document.getElementById(`fb-bank-${id}`);
                const btns = bank.querySelectorAll('button');
                btns.forEach(b => {
                    if (b.dataset.word === slot.dataset.value && b.classList.contains('hidden')) {
                        b.classList.remove('hidden');
                    }
                });
            }

            slot.textContent = state.selectedWord;
            slot.dataset.value = state.selectedWord;
            slot.classList.remove('bg-amber-100', 'border-amber-400', 'text-amber-700', 'bg-red-100', 'border-red-400', 'text-red-700');
            slot.classList.add('bg-emerald-100', 'border-emerald-400', 'text-emerald-700');

            state.selectedBtn.classList.add('hidden');
            state.selectedBtn.classList.remove('ring-4', 'ring-amber-400', 'scale-105');
            state.selectedWord = null;
            state.selectedBtn = null;
        });
    },

    // Inject Fullscreen capabilities for iframe
    _initFullscreenPPTX() {
        window.toggleFullscreenPPTX = function () {
            const container = document.getElementById('pptx-container');
            if (!container) return;

            if (!document.fullscreenElement) {
                if (container.requestFullscreen) {
                    container.requestFullscreen().catch(err => {
                        console.error(`Error attempting to enable fullscreen: ${err.message}`);
                    });
                } else if (container.mozRequestFullScreen) { /* Firefox */
                    container.mozRequestFullScreen();
                } else if (container.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
                    container.webkitRequestFullscreen();
                } else if (container.msRequestFullscreen) { /* IE/Edge */
                    container.msRequestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }
            }
        };

        // Listen for fullscreen change to update buttons if necessary
        document.addEventListener('fullscreenchange', () => {
            const btnExpand = document.getElementById('btn-expand-pptx');
            const btnCollapse = document.getElementById('btn-collapse-pptx');
            if (!btnExpand || !btnCollapse) return;

            if (document.fullscreenElement) {
                btnExpand.classList.add('hidden');
                btnCollapse.classList.remove('hidden');
            } else {
                btnExpand.classList.remove('hidden');
                btnCollapse.classList.add('hidden');
            }
        });
    }
};

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        if (LessonCore._initFullscreenPPTX) LessonCore._initFullscreenPPTX();
    });
}
