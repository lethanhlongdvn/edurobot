// js/components/lesson/InteractiveVideo.js

const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const formatTime = (sec) => {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
};

export const InteractiveVideo = {
    initInteractiveVideos(root = document) {
        if (!root || typeof root.querySelectorAll !== 'function') return;
        const containers = root.querySelectorAll('[data-interactive-video]');
        containers.forEach((el) => {
            if (el.dataset.ivInitialized === '1') return;
            el.dataset.ivInitialized = '1';

            const key = el.dataset.interactiveVideo || '';
            const src = el.dataset.videoSrc || '';
            if (!src || /^(javascript|data|vbscript):/i.test(src.trim())) return;

            const title = el.dataset.videoTitle || 'Video tương tác bài học';
            const desc = el.dataset.videoDesc || '';
            const registry = (typeof window !== 'undefined' && window.INTERACTIVE_VIDEO_CONFIGS) || {};
            const config = registry[key] || { checkpoints: [] };
            const checkpoints = Array.isArray(config.checkpoints)
                ? [...config.checkpoints].sort((a, b) => (a.time || 0) - (b.time || 0))
                : [];

            el.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="min-w-0">
                        <p class="text-sm md:text-base font-black text-emerald-900">${esc(title)}</p>
                        ${desc ? `<p class="text-xs md:text-sm font-semibold text-slate-600">${esc(desc)}</p>` : ''}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 shrink-0">
                        ${checkpoints.length > 0 ? `
                        <span class="iv-progress px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black">Câu hỏi: 0/${checkpoints.length}</span>
                        <button type="button" class="iv-toggle px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-black transition-all active:scale-95 cursor-pointer">🧩 Câu hỏi: Bật</button>
                        ` : ''}
                        <button type="button" class="iv-fullscreen px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs md:text-sm font-black border border-blue-200 transition-all active:scale-95 cursor-pointer" title="Xem toàn màn hình">⛶ Toàn màn hình</button>
                    </div>
                </div>

                <div class="max-w-3xl mx-auto">
                    <div class="iv-stage relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-md flex items-center justify-center">
                        <video controls controlsList="nofullscreen" playsinline preload="metadata" class="iv-video w-full h-full object-contain">
                            <source src="${esc(src)}" type="video/mp4">
                            Trình duyệt của em chưa hỗ trợ phát video trực tiếp.
                        </video>

                        <button type="button" class="iv-exit-fs hidden absolute top-3 right-3 z-30 px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white border border-white/25 text-xs md:text-sm font-black backdrop-blur-sm transition-all cursor-pointer">✕ Thoát toàn màn hình</button>

                        <div class="iv-overlay hidden absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto">
                            <div class="bg-white rounded-3xl max-w-xl w-full p-4 md:p-6 shadow-2xl space-y-3 text-slate-800">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="iv-q-badge px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-black uppercase">Câu hỏi</span>
                                    <button type="button" class="iv-skip px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-black transition-all cursor-pointer">Bỏ qua →</button>
                                </div>
                                <p class="iv-q-text font-black text-slate-900 text-sm md:text-lg leading-snug"></p>
                                <div class="iv-options grid grid-cols-1 gap-2"></div>
                                <div class="iv-feedback hidden rounded-2xl p-3 text-xs md:text-sm font-bold space-y-2"></div>
                            </div>
                        </div>
                    </div>
                </div>

                ${checkpoints.length > 0 ? `
                <div class="iv-pills max-w-3xl mx-auto flex flex-wrap items-center gap-2 pt-1">
                    ${checkpoints.map((cp, i) => `
                        <button type="button" data-cp-idx="${i}" class="iv-pill px-3 py-1.5 rounded-full bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5">
                            <span class="iv-pill-icon">⚪</span>
                            <span>${i + 1}. ${formatTime(cp.time)} • ${esc(cp.label || 'Câu hỏi')}</span>
                        </button>
                    `).join('')}
                </div>
                <div class="iv-complete hidden max-w-3xl mx-auto p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                    <span class="iv-complete-text text-sm font-black text-emerald-800">🏆 Tuyệt vời! Em đã hoàn thành ${checkpoints.length}/${checkpoints.length} câu hỏi trong video!</span>
                    <button type="button" class="iv-reset px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all cursor-pointer">↺ Làm lại câu hỏi</button>
                </div>
                ` : ''}
            `;

            const video = el.querySelector('.iv-video');
            const stage = el.querySelector('.iv-stage');
            const overlay = el.querySelector('.iv-overlay');
            const qBadge = el.querySelector('.iv-q-badge');
            const qText = el.querySelector('.iv-q-text');
            const optionsWrap = el.querySelector('.iv-options');
            const feedbackEl = el.querySelector('.iv-feedback');
            const skipBtn = el.querySelector('.iv-skip');
            const progressEl = el.querySelector('.iv-progress');
            const toggleBtn = el.querySelector('.iv-toggle');
            const fsBtn = el.querySelector('.iv-fullscreen');
            const exitFsBtn = el.querySelector('.iv-exit-fs');
            const completeBox = el.querySelector('.iv-complete');
            const resetBtn = el.querySelector('.iv-reset');
            const pills = el.querySelectorAll('.iv-pill');

            if (!video || !stage) return;

            let quizEnabled = true;
            let activeIdx = null;
            const answeredSet = new Set();
            const dismissedSet = new Set();

            const updateProgressUI = () => {
                if (progressEl) {
                    progressEl.textContent = `Câu hỏi: ${answeredSet.size}/${checkpoints.length}`;
                }
                pills.forEach((pill, idx) => {
                    const iconEl = pill.querySelector('.iv-pill-icon');
                    const done = answeredSet.has(idx);
                    if (iconEl) iconEl.textContent = done ? '✅' : '⚪';
                    pill.classList.toggle('bg-emerald-50', done);
                    pill.classList.toggle('border-emerald-300', done);
                    pill.classList.toggle('text-emerald-800', done);
                });
                if (completeBox && checkpoints.length > 0) {
                    if (answeredSet.size === checkpoints.length) {
                        completeBox.classList.remove('hidden');
                    } else {
                        completeBox.classList.add('hidden');
                    }
                }
            };

            const closeOverlay = (shouldResume) => {
                if (!overlay) return;
                overlay.classList.add('hidden');
                activeIdx = null;
                if (shouldResume && !video.ended && video.currentTime < (video.duration || Infinity) - 0.2) {
                    video.play().catch(() => {});
                }
            };

            const openCheckpoint = (idx) => {
                const cp = checkpoints[idx];
                if (!cp || !overlay || !qBadge || !qText || !optionsWrap || !feedbackEl) return;
                activeIdx = idx;
                video.pause();
                if (document.fullscreenElement === video && document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                }

                qBadge.textContent = `Câu hỏi ${idx + 1} / ${checkpoints.length} • ${formatTime(cp.time)}`;
                qText.textContent = cp.question || '';
                feedbackEl.classList.add('hidden');
                feedbackEl.innerHTML = '';

                const opts = Array.isArray(cp.options) ? cp.options : [];
                optionsWrap.innerHTML = opts.map((optText, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    return `
                        <button type="button" data-opt-idx="${optIdx}" class="iv-opt-btn w-full p-2.5 md:p-3 rounded-xl border-2 border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 font-bold text-left text-xs md:text-sm text-slate-800 transition-all cursor-pointer flex items-center gap-2.5">
                            <span class="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center shrink-0">${letter}</span>
                            <span>${esc(optText)}</span>
                        </button>
                    `;
                }).join('');

                const optButtons = optionsWrap.querySelectorAll('.iv-opt-btn');
                optButtons.forEach((btn) => {
                    btn.addEventListener('click', () => {
                        const chosen = Number(btn.dataset.optIdx);
                        const isRight = chosen === Number(cp.correctIndex);

                        if (isRight) {
                            answeredSet.add(idx);
                            dismissedSet.add(idx);
                            updateProgressUI();

                            optButtons.forEach((b) => { b.disabled = true; });
                            btn.classList.remove('border-slate-200', 'hover:border-blue-400', 'hover:bg-blue-50/40');
                            btn.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900');

                            const isLast = idx === checkpoints.length - 1;
                            const continueLabel = isLast ? '🏆 Hoàn thành' : '▶ Tiếp tục xem';
                            feedbackEl.className = 'iv-feedback rounded-2xl p-3 text-xs md:text-sm font-bold space-y-2 bg-emerald-50 border border-emerald-200 text-emerald-900';
                            feedbackEl.innerHTML = `
                                <p>🎉 Chính xác! ${esc(cp.explanation || '')}</p>
                                <div class="flex justify-end">
                                    <button type="button" class="iv-continue px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-black transition-all cursor-pointer">${continueLabel}</button>
                                </div>
                            `;
                            feedbackEl.classList.remove('hidden');
                            const contBtn = feedbackEl.querySelector('.iv-continue');
                            if (contBtn) {
                                contBtn.addEventListener('click', () => closeOverlay(true));
                            }
                        } else {
                            // Không làm lộ đáp án đúng khi chọn sai
                            btn.classList.remove('border-slate-200', 'hover:border-blue-400', 'hover:bg-blue-50/40');
                            btn.classList.add('border-rose-400', 'bg-rose-50', 'text-rose-800');
                            btn.disabled = true;

                            feedbackEl.className = 'iv-feedback rounded-2xl p-3 text-xs md:text-sm font-bold space-y-2 bg-amber-50 border border-amber-200 text-amber-900';
                            feedbackEl.innerHTML = `
                                <p>💡 <strong>Gợi ý:</strong> ${esc(cp.hint || 'Em hãy xem lại đoạn vừa rồi và suy nghĩ thêm nhé!')}</p>
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="text-xs text-amber-700">Hãy chọn lại đáp án khác hoặc xem lại đoạn này.</span>
                                    <button type="button" class="iv-rewind px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black transition-all cursor-pointer">↺ Xem lại đoạn này</button>
                                </div>
                            `;
                            feedbackEl.classList.remove('hidden');
                            const rewindBtn = feedbackEl.querySelector('.iv-rewind');
                            if (rewindBtn) {
                                rewindBtn.addEventListener('click', () => {
                                    dismissedSet.delete(idx);
                                    video.currentTime = Math.max(0, Number(cp.rewindTo) || 0);
                                    closeOverlay(true);
                                });
                            }
                        }
                    });
                });

                overlay.classList.remove('hidden');
            };

            if (skipBtn) {
                skipBtn.addEventListener('click', () => {
                    if (activeIdx !== null) {
                        dismissedSet.add(activeIdx);
                    }
                    closeOverlay(true);
                });
            }

            if (toggleBtn) {
                toggleBtn.addEventListener('click', () => {
                    quizEnabled = !quizEnabled;
                    toggleBtn.textContent = quizEnabled ? '🧩 Câu hỏi: Bật' : '🧩 Câu hỏi: Tắt';
                    toggleBtn.classList.toggle('bg-amber-50', quizEnabled);
                    toggleBtn.classList.toggle('text-amber-800', quizEnabled);
                    toggleBtn.classList.toggle('border-amber-200', quizEnabled);
                    toggleBtn.classList.toggle('bg-slate-100', !quizEnabled);
                    toggleBtn.classList.toggle('text-slate-600', !quizEnabled);
                    toggleBtn.classList.toggle('border-slate-200', !quizEnabled);
                    if (!quizEnabled && activeIdx !== null) {
                        closeOverlay(true);
                    }
                });
            }

            const toggleStageFullscreen = () => {
                const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
                if (fsEl === stage) {
                    if (document.exitFullscreen) document.exitFullscreen();
                    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
                } else if (stage.requestFullscreen) {
                    stage.requestFullscreen();
                } else if (stage.webkitRequestFullscreen) {
                    stage.webkitRequestFullscreen();
                }
            };

            const syncFsUI = () => {
                const isStageFs = (document.fullscreenElement || document.webkitFullscreenElement) === stage;
                stage.classList.toggle('aspect-video', !isStageFs);
                stage.classList.toggle('rounded-2xl', !isStageFs);
                stage.classList.toggle('w-screen', isStageFs);
                stage.classList.toggle('h-screen', isStageFs);
                if (exitFsBtn) exitFsBtn.classList.toggle('hidden', !isStageFs);
                if (fsBtn) fsBtn.textContent = isStageFs ? '✕ Thu nhỏ' : '⛶ Toàn màn hình';
            };

            if (fsBtn) fsBtn.addEventListener('click', toggleStageFullscreen);
            if (exitFsBtn) exitFsBtn.addEventListener('click', toggleStageFullscreen);
            video.addEventListener('dblclick', (e) => {
                e.preventDefault();
                toggleStageFullscreen();
            });
            document.addEventListener('fullscreenchange', syncFsUI);
            document.addEventListener('webkitfullscreenchange', syncFsUI);

            pills.forEach((pill, idx) => {
                pill.addEventListener('click', () => {
                    const cp = checkpoints[idx];
                    if (!cp) return;
                    if (!answeredSet.has(idx)) {
                        dismissedSet.delete(idx);
                    }
                    video.currentTime = Math.max(0, Number(cp.rewindTo) || 0);
                    closeOverlay(true);
                });
            });

            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    answeredSet.clear();
                    dismissedSet.clear();
                    updateProgressUI();
                    video.currentTime = 0;
                    closeOverlay(true);
                });
            }

            video.addEventListener('timeupdate', () => {
                if (!quizEnabled || activeIdx !== null || checkpoints.length === 0) return;
                const t = video.currentTime;
                for (let i = 0; i < checkpoints.length; i++) {
                    if (!dismissedSet.has(i) && t >= (Number(checkpoints[i].time) || 0) - 0.15) {
                        openCheckpoint(i);
                        break;
                    }
                }
            });

            video.addEventListener('ended', () => {
                if (!quizEnabled || activeIdx !== null || checkpoints.length === 0) return;
                for (let i = 0; i < checkpoints.length; i++) {
                    if (!dismissedSet.has(i)) {
                        openCheckpoint(i);
                        break;
                    }
                }
            });

            updateProgressUI();
        });
    }
};
