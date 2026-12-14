// js/data/math/70/games.js
// Trò chơi tương tác Toán 5 - Tiết 70: Tangram 7 mảnh (Bài 2) & Gấp thuyền buồm 8 bước (Bài 3)

const S = Math.SQRT2;
const G_ARROW = 3 * S - 4;
const Y_RUNNER = 2 * S + 1;

function centerPts(pts) {
    const cx = pts.reduce((acc, p) => acc + p[0], 0) / pts.length;
    const cy = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
    return pts.map((p) => [p[0] - cx, p[1] - cy]);
}

function triLocal(leg) {
    return centerPts([[0, 0], [leg, 0], [0, leg]]);
}

function degToRad(deg) {
    return (deg * Math.PI) / 180;
}

function normAngle(deg) {
    let a = ((deg % 360) + 360) % 360;
    if (a > 180) a -= 360;
    return a;
}

function angleDiff(a, b, period) {
    const d = ((((a - b) % period) + period) % period);
    return Math.min(d, period - d);
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function lerpPts(ptsA, ptsB, t) {
    return ptsA.map((p, i) => [lerp(p[0], ptsB[i][0], t), lerp(p[1], ptsB[i][1], t)]);
}

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function ptsToStr(pts) {
    return pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ');
}

function darkenHex(hex, factor = 0.72) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = Math.max(0, Math.round(((num >> 16) & 255) * factor));
    const g = Math.max(0, Math.round(((num >> 8) & 255) * factor));
    const b = Math.max(0, Math.round((num & 255) * factor));
    return `rgb(${r},${g},${b})`;
}

// Âm thanh phản hồi nhẹ bằng Web Audio API
let sharedAudioCtx = null;
function playTone(type) {
    try {
        if (type === 'win' && window.Quiz && typeof window.Quiz.playSFX === 'function') {
            window.Quiz.playSFX('correct');
            return;
        }
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
        if (sharedAudioCtx.state === 'suspended') {
            sharedAudioCtx.resume().catch(() => {});
        }
        const now = sharedAudioCtx.currentTime;
        const freqs = type === 'win'
            ? [523.25, 659.25, 783.99, 1046.5]
            : type === 'fold'
                ? [420, 560]
                : [660];
        freqs.forEach((f, idx) => {
            const osc = sharedAudioCtx.createOscillator();
            const gain = sharedAudioCtx.createGain();
            osc.type = type === 'win' ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(f, now + idx * 0.07);
            gain.gain.setValueAtTime(0.001, now + idx * 0.07);
            gain.gain.exponentialRampToValueAtTime(type === 'win' ? 0.14 : 0.08, now + idx * 0.07 + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + (type === 'win' ? 0.24 : 0.11));
            osc.connect(gain);
            gain.connect(sharedAudioCtx.destination);
            osc.start(now + idx * 0.07);
            osc.stop(now + idx * 0.07 + (type === 'win' ? 0.26 : 0.13));
        });
    } catch {
        // Bỏ qua nếu trình duyệt chặn tự động phát âm thanh
    }
}

function getSvgPoint(svg, clientX, clientY) {
    const ctm = svg.getScreenCTM();
    if (ctm) {
        const pt = svg.createSVGPoint();
        pt.x = clientX;
        pt.y = clientY;
        const mapped = pt.matrixTransform(ctm.inverse());
        return { x: mapped.x, y: mapped.y };
    }
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    return {
        x: ((clientX - rect.left) / (rect.width || 1)) * vb.width,
        y: ((clientY - rect.top) / (rect.height || 1)) * vb.height
    };
}

// ============================================================
// GAME 1: XẾP HÌNH TANGRAM 7 MẢNH (BÀI 2)
// ============================================================

const TANGRAM_PIECES_DEF = [
    {
        id: 'large1',
        kind: 'large',
        name: 'Tam giác lớn 1',
        color: '#C49A7C',
        localPts: triLocal(2 * S),
        tray: { x: 632, y: 84, deg: 135, flip: false, scale: 36 }
    },
    {
        id: 'large2',
        kind: 'large',
        name: 'Tam giác lớn 2',
        color: '#FF453A',
        localPts: triLocal(2 * S),
        tray: { x: 742, y: 84, deg: 45, flip: false, scale: 36 }
    },
    {
        id: 'medium',
        kind: 'medium',
        name: 'Tam giác vừa',
        color: '#4CC3E0',
        localPts: triLocal(2),
        tray: { x: 632, y: 204, deg: 90, flip: false, scale: 42 }
    },
    {
        id: 'square',
        kind: 'square',
        name: 'Hình vuông',
        color: '#ECD046',
        localPts: [[-S / 2, -S / 2], [S / 2, -S / 2], [S / 2, S / 2], [-S / 2, S / 2]],
        tray: { x: 746, y: 204, deg: 45, flip: false, scale: 44 }
    },
    {
        id: 'small1',
        kind: 'small',
        name: 'Tam giác nhỏ 1',
        color: '#FF7A6B',
        localPts: triLocal(S),
        tray: { x: 618, y: 318, deg: 225, flip: false, scale: 48 }
    },
    {
        id: 'small2',
        kind: 'small',
        name: 'Tam giác nhỏ 2',
        color: '#FFA726',
        localPts: triLocal(S),
        tray: { x: 752, y: 318, deg: 315, flip: false, scale: 48 }
    },
    {
        id: 'para',
        kind: 'para',
        name: 'Hình bình hành',
        color: '#9CCC4C',
        localPts: centerPts([[0, 0], [1, 1], [1, 3], [0, 2]]),
        tray: { x: 688, y: 422, deg: 90, flip: false, scale: 44 }
    }
];

const TANGRAM_PUZZLES = [
    {
        id: 'rabbit',
        name: 'Con thỏ',
        badge: '🐇',
        scaleU: 45,
        offsetX: 188,
        offsetY: 46,
        slots: [
            { pieceId: 'medium', kind: 'medium', cx: 1.5286, cy: 1.4142, deg: 315, flip: false },
            { pieceId: 'small1', kind: 'small', cx: 2.6906, cy: 2.0321, deg: 157.5, flip: false },
            { pieceId: 'small2', kind: 'small', cx: 3.3813, cy: 1.2358, deg: 337.5, flip: false },
            { pieceId: 'square', kind: 'square', cx: 2.7071, cy: 3.5355, deg: 0, flip: false },
            { pieceId: 'large1', kind: 'large', cx: 1.3333, cy: 6.2426, deg: 315, flip: false },
            { pieceId: 'large2', kind: 'large', cx: 0.9428, cy: 8.1283, deg: 270, flip: false },
            { pieceId: 'para', kind: 'para', cx: 2.5, cy: 6.7426, deg: 0, flip: false }
        ]
    },
    {
        id: 'runner',
        name: 'Người chạy',
        badge: '🏃',
        scaleU: 50,
        offsetX: 120,
        offsetY: 48,
        slots: [
            { pieceId: 'medium', kind: 'medium', cx: 1.4142, cy: 0.9428, deg: 45, flip: false },
            { pieceId: 'small2', kind: 'small', cx: 1.4142, cy: 1.7475, deg: 225, flip: false },
            { pieceId: 'large1', kind: 'large', cx: 2.0, cy: 3.1618, deg: 45, flip: false },
            { pieceId: 'square', kind: 'square', cx: 2.0, cy: 4.8284, deg: 45, flip: false },
            { pieceId: 'small1', kind: 'small', cx: 2.4714, cy: 6.7712, deg: 270, flip: false },
            { pieceId: 'large2', kind: 'large', cx: 3.8856, cy: 4.7712, deg: 90, flip: false },
            { pieceId: 'para', kind: 'para', cx: 5.5355, cy: 6.6569, deg: 135, flip: true }
        ]
    },
    {
        id: 'arrow',
        name: 'Mũi tên vuông',
        badge: '↗️',
        scaleU: 80,
        offsetX: 106,
        offsetY: 80,
        slots: [
            { pieceId: 'large1', kind: 'large', cx: 0.6667, cy: 2.0, deg: 135, flip: false },
            { pieceId: 'large2', kind: 'large', cx: 2.2426, cy: 3.576, deg: 45, flip: false },
            { pieceId: 'small1', kind: 'small', cx: 0.9428, cy: 0.4714, deg: 90, flip: false },
            { pieceId: 'small2', kind: 'small', cx: 3.2998, cy: 0.4714, deg: 0, flip: false },
            { pieceId: 'square', kind: 'square', cx: 2.1213, cy: 0.7071, deg: 0, flip: false },
            { pieceId: 'para', kind: 'para', cx: 3.5355, cy: 1.4142, deg: 45, flip: false },
            { pieceId: 'medium', kind: 'medium', cx: 3.7712, cy: 2.8284, deg: 315, flip: false }
        ]
    },
    {
        id: 'square',
        name: 'Hình vuông mẫu',
        badge: '🟦',
        scaleU: 82,
        offsetX: 112,
        offsetY: 86,
        slots: [
            { pieceId: 'large1', kind: 'large', cx: 0.6667, cy: 2.0, deg: 135, flip: false },
            { pieceId: 'large2', kind: 'large', cx: 2.0, cy: 3.3333, deg: 45, flip: false },
            { pieceId: 'medium', kind: 'medium', cx: 3.3333, cy: 0.6667, deg: 90, flip: false },
            { pieceId: 'square', kind: 'square', cx: 2.0, cy: 1.0, deg: 135, flip: false },
            { pieceId: 'small1', kind: 'small', cx: 1.0, cy: 0.3333, deg: 225, flip: false },
            { pieceId: 'small2', kind: 'small', cx: 2.6667, cy: 2.0, deg: 315, flip: false },
            { pieceId: 'para', kind: 'para', cx: 3.5, cy: 2.5, deg: 0, flip: false }
        ]
    },
    {
        id: 'free',
        name: 'Tự do sáng tạo',
        badge: '✨',
        scaleU: 60,
        offsetX: 120,
        offsetY: 120,
        slots: []
    }
];

function transformPiecePts(localPts, x, y, deg, flip, scale) {
    const rad = degToRad(deg);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return localPts.map(([lx, ly]) => {
        const sx = (flip ? -lx : lx) * scale;
        const sy = ly * scale;
        return [
            x + sx * cos - sy * sin,
            y + sx * sin + sy * cos
        ];
    });
}

function initTangramGame() {
    const root = document.getElementById('tangram-game-70');
    if (!root || root.dataset.initialized === '1') return;
    root.dataset.initialized = '1';

    const state = {
        puzzleId: 'rabbit',
        selectedId: null,
        hintSlotIdx: -1,
        hintTimer: null,
        completedIds: new Set(),
        celebratedCurrent: false,
        pieces: {}
    };

    const getCurrentPuzzle = () => TANGRAM_PUZZLES.find((p) => p.id === state.puzzleId) || TANGRAM_PUZZLES[0];

    function resetPiecesForPuzzle() {
        const puzzle = getCurrentPuzzle();
        state.selectedId = null;
        state.hintSlotIdx = -1;
        state.celebratedCurrent = false;
        if (state.hintTimer) {
            clearTimeout(state.hintTimer);
            state.hintTimer = null;
        }
        TANGRAM_PIECES_DEF.forEach((def) => {
            state.pieces[def.id] = {
                id: def.id,
                kind: def.kind,
                name: def.name,
                color: def.color,
                x: def.tray.x,
                y: def.tray.y,
                deg: def.tray.deg,
                flip: def.tray.flip,
                inTray: true,
                snappedSlot: -1,
                scale: puzzle.scaleU
            };
        });
    }

    function getDisplayScale(piece) {
        if (piece.inTray) {
            const def = TANGRAM_PIECES_DEF.find((d) => d.id === piece.id);
            return def ? def.tray.scale : 40;
        }
        return getCurrentPuzzle().scaleU;
    }

    function getSlotWorldPos(slot, puzzle) {
        return {
            x: puzzle.offsetX + slot.cx * puzzle.scaleU,
            y: puzzle.offsetY + slot.cy * puzzle.scaleU
        };
    }

    function evaluateCoverageCompletion() {
        const puzzle = getCurrentPuzzle();
        if (!puzzle.slots.length) return false;
        const allOnBoard = Object.values(state.pieces).every((p) => p.x < 540);
        if (!allOnBoard) return false;

        try {
            const w = 140;
            const h = 130;
            const sx = w / 540;
            const sy = h / 500;
            const c1 = document.createElement('canvas');
            const c2 = document.createElement('canvas');
            c1.width = c2.width = w;
            c1.height = c2.height = h;
            const ctx1 = c1.getContext('2d');
            const ctx2 = c2.getContext('2d');
            ctx1.fillStyle = '#000';
            ctx2.fillStyle = '#000';

            puzzle.slots.forEach((slot) => {
                const def = TANGRAM_PIECES_DEF.find((d) => d.id === slot.pieceId);
                const pos = getSlotWorldPos(slot, puzzle);
                const pts = transformPiecePts(def.localPts, pos.x, pos.y, slot.deg, slot.flip, puzzle.scaleU);
                ctx1.beginPath();
                pts.forEach(([px, py], i) => {
                    if (i === 0) ctx1.moveTo(px * sx, py * sy);
                    else ctx1.lineTo(px * sx, py * sy);
                });
                ctx1.closePath();
                ctx1.fill();
            });

            Object.values(state.pieces).forEach((piece) => {
                const def = TANGRAM_PIECES_DEF.find((d) => d.id === piece.id);
                const pts = transformPiecePts(def.localPts, piece.x, piece.y, piece.deg, piece.flip, puzzle.scaleU);
                ctx2.beginPath();
                pts.forEach(([px, py], i) => {
                    if (i === 0) ctx2.moveTo(px * sx, py * sy);
                    else ctx2.lineTo(px * sx, py * sy);
                });
                ctx2.closePath();
                ctx2.fill();
            });

            const d1 = ctx1.getImageData(0, 0, w, h).data;
            const d2 = ctx2.getImageData(0, 0, w, h).data;
            let inter = 0;
            let union = 0;
            for (let i = 3; i < d1.length; i += 4) {
                const a1 = d1[i] > 60;
                const a2 = d2[i] > 60;
                if (a1 && a2) inter++;
                if (a1 || a2) union++;
            }
            return union > 0 && inter / union >= 0.90;
        } catch {
            return false;
        }
    }

    function trySnapPiece(piece) {
        const puzzle = getCurrentPuzzle();
        if (!puzzle.slots.length) {
            piece.snappedSlot = -1;
            return false;
        }

        const occupied = new Set(
            Object.values(state.pieces)
                .filter((p) => p.id !== piece.id && p.snappedSlot >= 0)
                .map((p) => p.snappedSlot)
        );

        let bestIdx = -1;
        let bestDist = Infinity;

        puzzle.slots.forEach((slot, idx) => {
            if (occupied.has(idx) || slot.kind !== piece.kind) return;
            if (piece.kind === 'para' && Boolean(slot.flip) !== Boolean(piece.flip)) return;

            const pos = getSlotWorldPos(slot, puzzle);
            const dist = Math.hypot(piece.x - pos.x, piece.y - pos.y);
            if (dist > Math.max(30, puzzle.scaleU * 0.58)) return;

            const period = piece.kind === 'square' ? 90 : piece.kind === 'para' ? 180 : 360;
            const diff = angleDiff(piece.deg, slot.deg, period);
            if (diff <= 28 && dist < bestDist) {
                bestDist = dist;
                bestIdx = idx;
            }
        });

        if (bestIdx >= 0) {
            const slot = puzzle.slots[bestIdx];
            const pos = getSlotWorldPos(slot, puzzle);
            piece.x = pos.x;
            piece.y = pos.y;
            piece.deg = slot.deg;
            piece.flip = Boolean(slot.flip);
            piece.snappedSlot = bestIdx;
            piece.inTray = false;
            playTone('snap');
            return true;
        }

        piece.snappedSlot = -1;
        return false;
    }

    function checkSolvedState() {
        const puzzle = getCurrentPuzzle();
        if (!puzzle.slots.length) return;
        const snappedCount = Object.values(state.pieces).filter((p) => p.snappedSlot >= 0).length;
        const isSolved = snappedCount === 7 || evaluateCoverageCompletion();

        if (isSolved && !state.celebratedCurrent) {
            state.celebratedCurrent = true;
            state.completedIds.add(puzzle.id);
            playTone('win');
            showStageBanner(`Tuyệt vời! Em đã xếp xong hình ${puzzle.name}! 🎉`);
            if (window.UI && typeof window.UI.showToast === 'function') {
                window.UI.showToast(`Xuất sắc! Đã ghép đúng hình ${puzzle.name}! 🎉`, 'success', 3000);
            }
        }
    }

    function showStageBanner(text) {
        const banner = document.getElementById('tangram-banner-70');
        if (!banner) return;
        banner.textContent = text;
        banner.classList.remove('hidden');
        setTimeout(() => {
            banner.classList.add('hidden');
        }, 3800);
    }

    function render() {
        const puzzle = getCurrentPuzzle();
        const tabsEl = document.getElementById('tangram-modes-70');
        const svgEl = document.getElementById('tangram-stage-70');
        const statusEl = document.getElementById('tangram-status-70');
        const selectedLabelEl = document.getElementById('tangram-selected-70');
        const flipBtn = document.getElementById('btn-tangram-flip-70');
        if (!tabsEl || !svgEl) return;

        tabsEl.innerHTML = TANGRAM_PUZZLES.map((p) => {
            const active = p.id === state.puzzleId;
            const done = state.completedIds.has(p.id);
            return `
                <button type="button" onclick="window.tangram70.selectPuzzle('${p.id}')"
                    class="px-3.5 py-2 rounded-2xl font-black text-xs md:text-sm transition-all active:scale-95 flex items-center gap-1.5 border-2 ${active
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50'}">
                    <span>${p.badge}</span>
                    <span>${p.name}</span>
                    ${done ? '<span class="ml-0.5 text-emerald-500 bg-white rounded-full px-1.5 text-xs">✓</span>' : ''}
                </button>
            `;
        }).join('');

        const snappedCount = Object.values(state.pieces).filter((p) => p.snappedSlot >= 0).length;
        if (statusEl) {
            statusEl.innerHTML = puzzle.slots.length
                ? `Đã ghép: <span class="text-blue-700">${snappedCount} / 7</span> mảnh • Hoàn tất: <span class="text-emerald-600">${state.completedIds.size} / 4</span> hình`
                : `Chế độ Tự do: kéo, xoay 45° và lật mảnh để ghép hình em thích! • Đã xếp: <span class="text-emerald-600">${state.completedIds.size} / 4</span> hình mẫu`;
        }

        const selPiece = state.selectedId ? state.pieces[state.selectedId] : null;
        if (selectedLabelEl) {
            selectedLabelEl.textContent = selPiece
                ? `Đang chọn: ${selPiece.name} (${Math.round(((selPiece.deg % 360) + 360) % 360)}°${selPiece.flip ? ', đã lật' : ''})`
                : 'Chạm vào một mảnh ghép để xoay hoặc lật';
        }
        if (flipBtn) {
            flipBtn.className = selPiece && selPiece.kind === 'para'
                ? 'px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-400 font-black text-xs md:text-sm transition-all active:scale-95'
                : 'px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-200 font-black text-xs md:text-sm transition-all active:scale-95';
        }

        // Vẽ bóng mục tiêu
        let targetHtml = '';
        if (puzzle.slots.length) {
            const slotPolys = puzzle.slots.map((slot) => {
                const def = TANGRAM_PIECES_DEF.find((d) => d.id === slot.pieceId);
                const pos = getSlotWorldPos(slot, puzzle);
                const pts = transformPiecePts(def.localPts, pos.x, pos.y, slot.deg, slot.flip, puzzle.scaleU);
                return ptsToStr(pts);
            });
            targetHtml += `<g opacity="0.92">` +
                slotPolys.map((pts) => `<polygon points="${pts}" fill="#dcfce7" stroke="#22c55e" stroke-width="5" stroke-linejoin="round" />`).join('') +
                slotPolys.map((pts) => `<polygon points="${pts}" fill="#dcfce7" stroke="none" />`).join('') +
                `</g>`;

            if (state.hintSlotIdx >= 0 && puzzle.slots[state.hintSlotIdx]) {
                const hSlot = puzzle.slots[state.hintSlotIdx];
                const def = TANGRAM_PIECES_DEF.find((d) => d.id === hSlot.pieceId);
                const pos = getSlotWorldPos(hSlot, puzzle);
                const pts = ptsToStr(transformPiecePts(def.localPts, pos.x, pos.y, hSlot.deg, hSlot.flip, puzzle.scaleU));
                targetHtml += `<polygon points="${pts}" fill="rgba(59,130,246,0.18)" stroke="#2563eb" stroke-width="3" stroke-dasharray="8 6" stroke-linejoin="round" />`;
            }
        }

        // Sắp xếp mảnh: mảnh đang chọn nổi lên trên cùng, mảnh đã khớp nằm dưới mảnh tự do
        const orderedPieces = Object.values(state.pieces).sort((a, b) => {
            if (a.id === state.selectedId) return 1;
            if (b.id === state.selectedId) return -1;
            if (a.snappedSlot >= 0 && b.snappedSlot < 0) return -1;
            if (b.snappedSlot >= 0 && a.snappedSlot < 0) return 1;
            return 0;
        });

        const piecesHtml = orderedPieces.map((piece) => {
            const def = TANGRAM_PIECES_DEF.find((d) => d.id === piece.id);
            const scale = getDisplayScale(piece);
            const pts = ptsToStr(transformPiecePts(def.localPts, piece.x, piece.y, piece.deg, piece.flip, scale));
            const isSel = piece.id === state.selectedId;
            const isSnapped = piece.snappedSlot >= 0;
            const strokeColor = isSel ? '#1d4ed8' : isSnapped ? '#ffffff' : darkenHex(piece.color, 0.72);
            const strokeWidth = isSel ? 3.5 : 2;
            return `
                <g data-piece-id="${piece.id}" style="cursor: grab;">
                    ${isSel ? `<polygon points="${pts}" fill="none" stroke="#93c5fd" stroke-width="9" stroke-linejoin="round" opacity="0.7" />` : ''}
                    <polygon points="${pts}" fill="${piece.color}" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
                </g>
            `;
        }).join('');

        // Lưới chấm mờ trên bảng chơi
        let dotsHtml = '';
        for (let gx = 48; gx <= 504; gx += 38) {
            for (let gy = 48; gy <= 452; gy += 38) {
                dotsHtml += `<circle cx="${gx}" cy="${gy}" r="1.5" fill="#cbd5e1" />`;
            }
        }

        svgEl.innerHTML = `
            <rect x="12" y="12" width="522" height="476" rx="26" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
            <g opacity="0.7">${dotsHtml}</g>
            <text x="32" y="40" font-size="14" font-weight="800" fill="#64748b">BẢNG XẾP HÌNH</text>

            <rect x="550" y="12" width="278" height="476" rx="26" fill="#f5ebe0" stroke="#d4a373" stroke-width="2" />
            <text x="689" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#7c5230">KHAY 7 MẢNH TANGRAM</text>

            ${targetHtml}
            <g id="tangram-pieces-layer-70">${piecesHtml}</g>
        `;
    }

    // Gắn sự kiện kéo thả bằng Pointer Events
    const svg = document.getElementById('tangram-stage-70');
    let dragState = null;
    let lastTapInfo = { id: null, time: 0 };

    if (svg) {
        // Chặn sự kiện vuốt chuyển slide của router.js
        svg.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
        svg.addEventListener('touchend', (e) => e.stopPropagation(), { passive: true });

        svg.addEventListener('pointerdown', (e) => {
            const targetGroup = e.target.closest('[data-piece-id]');
            if (!targetGroup) {
                state.selectedId = null;
                render();
                return;
            }
            e.preventDefault();
            e.stopPropagation();

            const id = targetGroup.getAttribute('data-piece-id');
            const piece = state.pieces[id];
            if (!piece) return;

            const pt = getSvgPoint(svg, e.clientX, e.clientY);
            state.selectedId = id;
            const prevScale = getDisplayScale(piece);
            const wasInTray = piece.inTray;
            if (wasInTray) {
                piece.inTray = false;
            }
            piece.snappedSlot = -1;

            dragState = {
                id,
                pointerId: e.pointerId,
                startClientX: e.clientX,
                startClientY: e.clientY,
                offsetX: piece.x - pt.x,
                offsetY: piece.y - pt.y,
                moved: false,
                wasInTray,
                prevScale
            };

            try {
                svg.setPointerCapture(e.pointerId);
            } catch {
                // ignore
            }
            render();
        });

        svg.addEventListener('pointermove', (e) => {
            if (!dragState || e.pointerId !== dragState.pointerId) return;
            e.preventDefault();
            e.stopPropagation();

            const piece = state.pieces[dragState.id];
            if (!piece) return;

            const distMoved = Math.hypot(e.clientX - dragState.startClientX, e.clientY - dragState.startClientY);
            if (distMoved > 4) dragState.moved = true;

            const pt = getSvgPoint(svg, e.clientX, e.clientY);
            piece.x = Math.max(24, Math.min(816, pt.x + dragState.offsetX));
            piece.y = Math.max(24, Math.min(476, pt.y + dragState.offsetY));
            piece.inTray = piece.x >= 550;
            render();
        });

        const endDrag = (e) => {
            if (!dragState || e.pointerId !== dragState.pointerId) return;
            e.stopPropagation();
            const piece = state.pieces[dragState.id];
            const wasMoved = dragState.moved;
            dragState = null;

            try {
                svg.releasePointerCapture(e.pointerId);
            } catch {
                // ignore
            }

            if (piece) {
                if (!wasMoved) {
                    const now = Date.now();
                    if (lastTapInfo.id === piece.id && now - lastTapInfo.time < 320) {
                        piece.deg = (piece.deg + 45) % 360;
                        lastTapInfo = { id: null, time: 0 };
                    } else {
                        lastTapInfo = { id: piece.id, time: now };
                    }
                    if (piece.x >= 550) {
                        piece.inTray = true;
                    } else {
                        trySnapPiece(piece);
                        checkSolvedState();
                    }
                } else {
                    piece.inTray = piece.x >= 550;
                    if (!piece.inTray) {
                        trySnapPiece(piece);
                        checkSolvedState();
                    }
                }
            }
            render();
        };

        svg.addEventListener('pointerup', endDrag);
        svg.addEventListener('pointercancel', endDrag);
    }

    window.tangram70 = {
        selectPuzzle(id) {
            if (!TANGRAM_PUZZLES.some((p) => p.id === id)) return;
            state.puzzleId = id;
            resetPiecesForPuzzle();
            render();
        },
        rotate(deltaDeg) {
            if (!state.selectedId) {
                showStageBanner('Em hãy chạm chọn một mảnh ghép trước khi xoay nhé!');
                return;
            }
            const piece = state.pieces[state.selectedId];
            if (!piece) return;
            piece.deg = ((piece.deg + deltaDeg) % 360 + 360) % 360;
            if (!piece.inTray) {
                trySnapPiece(piece);
                checkSolvedState();
            }
            render();
        },
        flipSelected() {
            if (!state.selectedId) {
                showStageBanner('Em hãy chạm chọn một mảnh ghép (nhất là hình bình hành) để lật!');
                return;
            }
            const piece = state.pieces[state.selectedId];
            if (!piece) return;
            if (piece.kind === 'para') {
                piece.flip = !piece.flip;
            } else {
                piece.deg = (piece.deg + 90) % 360;
            }
            if (!piece.inTray) {
                trySnapPiece(piece);
                checkSolvedState();
            }
            render();
        },
        showHint() {
            const puzzle = getCurrentPuzzle();
            if (!puzzle.slots.length) {
                showStageBanner('Ở chế độ Tự do, em thỏa sức xếp theo trí tưởng tượng của mình nhé!');
                return;
            }
            const occupied = new Set(
                Object.values(state.pieces)
                    .filter((p) => p.snappedSlot >= 0)
                    .map((p) => p.snappedSlot)
            );
            const nextIdx = puzzle.slots.findIndex((_, idx) => !occupied.has(idx));
            if (nextIdx < 0) {
                showStageBanner('Em đã ghép hoàn chỉnh cả 7 mảnh rồi!');
                return;
            }
            state.hintSlotIdx = nextIdx;
            if (state.hintTimer) clearTimeout(state.hintTimer);
            state.hintTimer = setTimeout(() => {
                state.hintSlotIdx = -1;
                render();
            }, 4500);

            const targetSlot = puzzle.slots[nextIdx];
            const slotDef = TANGRAM_PIECES_DEF.find((d) => d.id === targetSlot.pieceId);
            showStageBanner(`Gợi ý: Đặt mảnh ${slotDef ? slotDef.name : ''} vào vùng nét đứt màu xanh dương!`);
            render();
        },
        reset() {
            resetPiecesForPuzzle();
            render();
        }
    };

    resetPiecesForPuzzle();
    render();
}

// ============================================================
// GAME 2: GẤP THUYỀN BUỒM 8 BƯỚC TƯƠNG TÁC (BÀI 3)
// ============================================================

const ORIGAMI_THEMES = [
    { id: 'sgk', name: 'Hồng – Xanh (SGK)', front: '#fbcfe8', back: '#cbd5e1', stroke: '#7c4a58', accent: '#f472b6' },
    { id: 'sun', name: 'Vàng – Cam', front: '#fde68a', back: '#fed7aa', stroke: '#9a3412', accent: '#f59e0b' },
    { id: 'mint', name: 'Ngọc – Trắng', front: '#a7f3d0', back: '#f1f5f9', stroke: '#065f46', accent: '#10b981' },
    { id: 'ocean', name: 'Biển – Vàng', front: '#bae6fd', back: '#fef08a', stroke: '#075985', accent: '#0284c7' }
];

const ORIGAMI_STEPS = [
    {
        step: 1,
        title: 'Bước 1: Chuẩn bị một tờ giấy hình chữ nhật. Gấp tờ giấy làm đôi.',
        tip: 'Kéo nửa trên của tờ giấy xuống dưới hoặc bấm "Gấp bước này".',
        axis: 'down',
        arrowCoords: { x1: 260, y1: 92, x2: 260, y2: 210 }
    },
    {
        step: 2,
        title: 'Bước 2: Gấp tạo thành hình tam giác.',
        tip: 'Kéo hai góc trên chéo vào trục giữa để tạo mái nhọn hình tam giác.',
        axis: 'down',
        arrowCoords: { x1: 205, y1: 112, x2: 245, y2: 162 }
    },
    {
        step: 3,
        title: 'Bước 3: Gấp mép giấy lên trên.',
        tip: 'Kéo dải mép chữ nhật ở đáy gấp ngược lên trên để lộ mặt giấy kia.',
        axis: 'up',
        arrowCoords: { x1: 260, y1: 224, x2: 260, y2: 145 }
    },
    {
        step: 4,
        title: 'Bước 4: Gấp góc tờ giấy vào trong.',
        tip: 'Gấp gọn hai góc nhỏ nhô ra ở hai đầu vào phía trong.',
        axis: 'in',
        arrowCoords: { x1: 155, y1: 190, x2: 205, y2: 190 }
    },
    {
        step: 5,
        title: 'Bước 5: Tạo thành hình vuông.',
        tip: 'Mở nhẹ phần đáy tam giác kéo sang hai bên để tạo thành hình vuông xoay.',
        axis: 'out',
        arrowCoords: { x1: 260, y1: 190, x2: 345, y2: 190 }
    },
    {
        step: 6,
        title: 'Bước 6: Gấp thành hình tam giác.',
        tip: 'Gấp góc dưới lên trùng với đỉnh trên để tạo thành hình tam giác.',
        axis: 'up',
        arrowCoords: { x1: 260, y1: 225, x2: 260, y2: 105 }
    },
    {
        step: 7,
        title: 'Bước 7: Tạo thành hình vuông.',
        tip: 'Kéo mở phần đáy tam giác ra hai bên rồi miết phẳng thành hình vuông nhỏ.',
        axis: 'out',
        arrowCoords: { x1: 260, y1: 190, x2: 340, y2: 190 }
    },
    {
        step: 8,
        title: 'Bước 8: Tạo thành hình thuyền buồm.',
        tip: 'Kéo hai mép giấy ở đỉnh sang trái và sang phải để mở bung thành chiếc thuyền buồm!',
        axis: 'out',
        arrowCoords: { x1: 270, y1: 88, x2: 365, y2: 120 }
    }
];

function renderOrigamiStepSvg(stepIdx, rawT, theme, isSailReady) {
    const t = easeInOutCubic(Math.max(0, Math.min(1, rawT)));
    const { front, back, stroke } = theme;
    const cx = 260;

    const poly = (pts, fill, sw = 2.4, dash = '') =>
        `<polygon points="${ptsToStr(pts)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;
    const line = (x1, y1, x2, y2, dash = '6 5', col = stroke, sw = 1.8) =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;

    let body = '';

    if (stepIdx === 0) {
        // Bước 1: Hình chữ nhật đứng (190..330 x 40..256) gấp đôi xuống nửa dưới (148..256)
        const baseY = 148;
        const topY = 40;
        const botY = 256;
        const left = 186;
        const right = 334;
        const foldY = lerp(topY, botY, t);
        const flapFill = t < 0.5 ? front : back;

        body += poly([[left, baseY], [right, baseY], [right, botY], [left, botY]], front);
        if (t < 0.5) {
            body += poly([[left, foldY], [right, foldY], [right, baseY], [left, baseY]], flapFill);
        } else {
            body += poly([[left, baseY], [right, baseY], [right, foldY], [left, foldY]], flapFill);
        }
        body += line(cx, Math.min(baseY, foldY), cx, botY, '6 5');
        if (t < 0.08) {
            body += line(left, baseY, right, baseY, '6 5');
            body += `<path d="M 272 105 Q 294 125 272 152" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round" />`;
            body += `<polygon points="272,158 265,144 281,146" fill="#ef4444" />`;
        }
    } else if (stepIdx === 1) {
        // Bước 2: Chữ nhật ngang (176..344, 100..216) gấp 2 góc trên vào giữa tạo tam giác + mép dưới
        const left = 176;
        const right = 344;
        const top = 100;
        const bot = 216;
        const eaveY = 184;
        const innerY = 184;
        body += poly([[left, top], [right, top], [right, bot], [left, bot]], back);
        // Hai cánh gấp từ [left, top] -> [left, eaveY] đến [cx, eaveY]
        const lTipX = lerp(left, cx, t);
        const lTipY = lerp(top, innerY, t);
        const rTipX = lerp(right, cx, t);
        const rTipY = lerp(top, innerY, t);
        body += poly([[cx, top], [left, eaveY], [lTipX, lTipY]], back);
        body += poly([[cx, top], [right, eaveY], [rTipX, rTipY]], back);
        body += line(cx, top, cx, bot, '5 5');
        if (t < 0.15) {
            body += line(cx, top, left, eaveY, '5 5');
            body += line(cx, top, right, eaveY, '5 5');
            body += `<path d="M 210 124 Q 230 144 228 164" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />`;
            body += `<polygon points="228,170 220,157 236,158" fill="#ef4444" />`;
            body += `<path d="M 310 124 Q 290 144 292 164" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />`;
            body += `<polygon points="292,170 284,158 300,157" fill="#ef4444" />`;
        }
    } else if (stepIdx === 2) {
        // Bước 3: Gấp mép dưới (184..216) lên trên (152..184) lộ mặt trước
        const left = 176;
        const right = 344;
        const top = 100;
        const eaveY = 184;
        const bot = 216;
        const flapY = lerp(bot, 152, t);
        body += poly([[cx, top], [right, eaveY], [left, eaveY]], back);
        body += line(cx, top, cx, eaveY, '4 4');
        const flapFill = t > 0.35 ? front : back;
        body += poly([[left, eaveY], [right, eaveY], [right, flapY], [left, flapY]], flapFill);
        body += line(cx, eaveY, cx, flapY, '4 4');
        if (t < 0.15) {
            body += `<path d="M 244 205 Q 230 184 244 162" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />`;
            body += `<polygon points="248,156 236,164 251,170" fill="#ef4444" />`;
        }
    } else if (stepIdx === 3) {
        // Bước 4: Gấp 2 góc ngoài của dải mép vào trong thành tam giác hoàn chỉnh
        const left = 176;
        const right = 344;
        const top = 100;
        const rimTop = 152;
        const eaveY = 184;
        const wingL = lerp(left, 208, t);
        const wingR = lerp(right, 312, t);
        const peakOutL = lerp(left, 144, t);
        const peakOutR = lerp(right, 376, t);
        // Mái tam giác rộng ra khi cánh mở/gập gọn
        body += poly([[cx, top], [peakOutR, eaveY], [peakOutL, eaveY]], back);
        body += line(cx, top, cx, eaveY, '4 4');
        body += poly([[wingL, rimTop], [wingR, rimTop], [wingR, eaveY], [wingL, eaveY]], front);
        // Hai góc gập
        const tipL = lerp(left, 208, t);
        const tipR = lerp(right, 312, t);
        body += poly([[left, rimTop], [wingL, rimTop], [wingL, eaveY], [tipL, eaveY]], front);
        body += poly([[right, rimTop], [wingR, rimTop], [wingR, eaveY], [tipR, eaveY]], front);
        if (t < 0.15) {
            body += `<path d="M 178 176 Q 194 190 206 176" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />`;
            body += `<polygon points="210,171 198,175 206,184" fill="#ef4444" />`;
            body += `<path d="M 342 176 Q 326 190 314 176" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />`;
            body += `<polygon points="310,171 314,184 322,175" fill="#ef4444" />`;
        }
    } else if (stepIdx === 4) {
        // Bước 5: Mở đáy tam giác tạo thành hình vuông xoay (hình thoi)
        const topP = [cx, lerp(100, 68, t)];
        const leftP = [lerp(168, 178, t), lerp(188, 150, t)];
        const rightP = [lerp(352, 342, t), lerp(188, 150, t)];
        const botP = [cx, lerp(188, 232, t)];
        body += poly([topP, rightP, botP, leftP], back);
        // Phần mép màu trước tạo hình chữ V ở nửa dưới
        const bandTopL = [lerp(200, 198, t), lerp(156, 130, t)];
        const bandTopR = [lerp(320, 322, t), lerp(156, 130, t)];
        const midBand = [cx, lerp(156, 192, t)];
        body += poly([bandTopL, leftP, botP, rightP, bandTopR, midBand], front);
        body += line(cx, topP[1], cx, botP[1], '4 4');
        if (t < 0.15) {
            body += `<path d="M 240 198 L 204 198" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />`;
            body += `<polygon points="196,198 208,192 208,204" fill="#ef4444" />`;
            body += `<path d="M 280 198 L 316 198" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />`;
            body += `<polygon points="324,198 312,192 312,204" fill="#ef4444" />`;
        }
    } else if (stepIdx === 5) {
        // Bước 6: Gấp góc dưới của hình vuông lên góc trên thành hình tam giác màu front
        const topY = 68;
        const midY = 150;
        const botY = 232;
        const foldTipY = lerp(botY, topY, t);
        body += poly([[cx, topY], [342, midY], [cx, midY], [178, midY]], back);
        if (t < 0.5) {
            body += poly([[178, midY], [342, midY], [cx, foldTipY]], front);
        } else {
            body += poly([[178, midY], [342, midY], [cx, foldTipY]], front);
        }
        body += line(cx, Math.min(midY, foldTipY), cx, midY, '5 4');
        if (t < 0.15) {
            body += line(178, midY, 342, midY, '5 4');
            body += `<path d="M 244 202 Q 216 160 244 108" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />`;
            body += `<polygon points="248,101 236,110 251,116" fill="#ef4444" />`;
        }
    } else if (stepIdx === 6) {
        // Bước 7: Từ tam giác mở đáy sang thành hình vuông nhỏ
        const topP = [cx, lerp(84, 72, t)];
        const leftP = [lerp(184, 192, t), lerp(180, 150, t)];
        const rightP = [lerp(336, 328, t), lerp(180, 150, t)];
        const botP = [cx, lerp(180, 228, t)];
        body += poly([topP, rightP, botP, leftP], front);
        body += line(cx, topP[1], cx, botP[1], '4 4');
        if (t > 0.45) {
            body += line(cx - 2, topP[1] + 2, cx - 2, botP[1] - 4, '');
            body += line(cx + 2, topP[1] + 2, cx + 2, botP[1] - 4, '');
        }
        if (t < 0.15) {
            body += `<path d="M 240 190 L 204 190" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />`;
            body += `<polygon points="196,190 208,184 208,196" fill="#ef4444" />`;
            body += `<path d="M 280 190 L 316 190" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />`;
            body += `<polygon points="324,190 312,184 312,196" fill="#ef4444" />`;
        }
    } else {
        // Bước 8: Kéo 2 mép sang trái và phải mở bung thành thuyền buồm!
        const leftWing = [lerp(192, 118, t), lerp(150, 148, t)];
        const rightWing = [lerp(328, 402, t), lerp(150, 148, t)];
        const sailTop = [cx, lerp(72, 118, t)];
        const hullBotL = [lerp(cx, 178, t), lerp(228, 226, t)];
        const hullBotR = [lerp(cx, 342, t), lerp(228, 226, t)];
        const midRimL = [lerp(cx, 206, t), lerp(150, 188, t)];
        const midRimR = [lerp(cx, 314, t), lerp(150, 188, t)];
        const midBase = [cx, lerp(150, 212, t)];

        // Cánh buồm chính ở giữa
        body += poly([sailTop, midRimR, midBase, midRimL], back);
        // Thân thuyền hai bên và đáy thuyền
        body += poly([leftWing, midRimL, midBase, hullBotL], front);
        body += poly([rightWing, hullBotR, midBase, midRimR], front);
        body += poly([hullBotL, midBase, hullBotR], front);
        // Đường gập chi tiết mặt thuyền
        body += line(leftWing[0], leftWing[1], midBase[0], midBase[1], '');
        body += line(rightWing[0], rightWing[1], midBase[0], midBase[1], '');
        body += line(cx, sailTop[1], cx, midBase[1], '4 4');

        if (t < 0.15) {
            body += `<path d="M 240 84 Q 212 72 192 94" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />`;
            body += `<polygon points="186,100 190,86 200,95" fill="#ef4444" />`;
            body += `<path d="M 280 84 Q 308 72 328 94" fill="none" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />`;
            body += `<polygon points="334,100 320,95 330,86" fill="#ef4444" />`;
        }
    }

    const waveHtml = isSailReady ? `
        <g>
            <path d="M 0 236 Q 65 224 130 236 T 260 236 T 390 236 T 520 236 L 520 290 L 0 290 Z" fill="#bae6fd" opacity="0.85" />
            <path d="M 0 250 Q 65 240 130 250 T 260 250 T 390 250 T 520 250 L 520 290 L 0 290 Z" fill="#7dd3fc" opacity="0.7" />
        </g>
    ` : '';

    return `
        <rect x="0" y="0" width="520" height="290" rx="24" fill="${isSailReady ? '#f0f9ff' : '#f8fafc'}" />
        ${isSailReady ? '<circle cx="445" cy="52" r="24" fill="#fde047" opacity="0.9" />' : ''}
        <g style="${isSailReady ? 'animation: boatFloat70 2.6s ease-in-out infinite; transform-origin: 260px 180px;' : ''}">
            ${body}
        </g>
        ${waveHtml}
    `;
}

function initOrigamiGame() {
    const root = document.getElementById('origami-game-70');
    if (!root || root.dataset.initialized === '1') return;
    root.dataset.initialized = '1';

    if (window._origami70AutoTimer) {
        clearInterval(window._origami70AutoTimer);
        window._origami70AutoTimer = null;
    }

    const state = {
        stepIdx: 0,
        progress: 0,
        themeId: 'sgk',
        autoPlaying: false,
        animating: false,
        animRaf: null,
        showSgkDiagram: false
    };

    const getTheme = () => ORIGAMI_THEMES.find((t) => t.id === state.themeId) || ORIGAMI_THEMES[0];

    function stopAutoPlay() {
        state.autoPlaying = false;
        if (window._origami70AutoTimer) {
            clearInterval(window._origami70AutoTimer);
            window._origami70AutoTimer = null;
        }
    }

    function animateFoldTo(targetProgress, onDone) {
        if (state.animRaf) cancelAnimationFrame(state.animRaf);
        state.animating = true;
        const start = state.progress;
        const startTime = performance.now();
        const duration = 520;

        const tick = (now) => {
            const p = Math.min(1, (now - startTime) / duration);
            state.progress = lerp(start, targetProgress, p);
            renderStageOnly();
            if (p < 1) {
                state.animRaf = requestAnimationFrame(tick);
            } else {
                state.progress = targetProgress;
                state.animating = false;
                state.animRaf = null;
                render();
                if (onDone) onDone();
            }
        };
        state.animRaf = requestAnimationFrame(tick);
    }

    function advanceAfterFold() {
        playTone(state.stepIdx === 7 ? 'win' : 'fold');
        if (state.stepIdx < 7) {
            setTimeout(() => {
                if (state.progress >= 0.99 && state.stepIdx < 7) {
                    state.stepIdx += 1;
                    state.progress = 0;
                    render();
                }
            }, 520);
        } else {
            if (window.UI && typeof window.UI.showToast === 'function') {
                window.UI.showToast('Tuyệt vời! Em đã gấp xong chiếc thuyền buồm rồi! ⛵', 'success', 3000);
            }
            render();
        }
    }

    function renderStageOnly() {
        const svg = document.getElementById('origami-stage-70');
        if (!svg) return;
        const isSailReady = state.stepIdx === 7 && state.progress >= 0.96;
        svg.innerHTML = renderOrigamiStepSvg(state.stepIdx, state.progress, getTheme(), isSailReady);
    }

    function render() {
        const stepsBar = document.getElementById('origami-steps-70');
        const themesBar = document.getElementById('origami-themes-70');
        const titleEl = document.getElementById('origami-step-title-70');
        const tipEl = document.getElementById('origami-step-tip-70');
        const foldBtn = document.getElementById('btn-origami-fold-70');
        const autoBtn = document.getElementById('btn-origami-auto-70');
        const sgkWrap = document.getElementById('origami-sgk-wrap-70');
        const sgkBtn = document.getElementById('btn-origami-sgk-70');

        renderStageOnly();

        if (stepsBar) {
            stepsBar.innerHTML = ORIGAMI_STEPS.map((st, idx) => {
                const isCur = idx === state.stepIdx;
                const isDone = idx < state.stepIdx || (idx === 7 && state.progress >= 0.96);
                return `
                    <button type="button" onclick="window.origami70.goToStep(${idx})"
                        class="px-3 py-1.5 rounded-xl font-black text-xs md:text-sm transition-all active:scale-95 border-2 ${isCur
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : isDone
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                                : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'}">
                        B${st.step}${isDone && !isCur ? ' ✓' : ''}
                    </button>
                `;
            }).join('');
        }

        if (themesBar) {
            themesBar.innerHTML = ORIGAMI_THEMES.map((th) => {
                const active = th.id === state.themeId;
                return `
                    <button type="button" onclick="window.origami70.setTheme('${th.id}')"
                        title="${th.name}"
                        class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${active
                            ? 'border-blue-600 bg-blue-50 text-blue-800 shadow-sm'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}">
                        <span class="w-4 h-4 rounded-full border border-slate-300 inline-block" style="background: linear-gradient(135deg, ${th.front} 50%, ${th.back} 50%);"></span>
                        <span class="hidden sm:inline">${th.name}</span>
                    </button>
                `;
            }).join('');
        }

        const cur = ORIGAMI_STEPS[state.stepIdx];
        const isFinished = state.stepIdx === 7 && state.progress >= 0.96;
        if (titleEl) {
            titleEl.textContent = isFinished
                ? '🎉 Hoàn tất 8 bước: Em đã gấp được chiếc thuyền buồm ra khơi!'
                : cur.title;
        }
        if (tipEl) {
            tipEl.textContent = isFinished
                ? 'Em có thể thử đổi màu giấy hoặc bấm "Gấp lại từ đầu" để luyện tập thêm nhé.'
                : cur.tip;
        }
        if (foldBtn) {
            foldBtn.disabled = isFinished;
            foldBtn.className = isFinished
                ? 'px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-black text-sm md:text-base shadow-sm opacity-90 cursor-default'
                : 'px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm md:text-base shadow-md active:scale-95 transition-all';
            foldBtn.textContent = isFinished ? '⛵ Đã xong thuyền buồm!' : '✨ Gấp bước này';
        }
        if (autoBtn) {
            autoBtn.textContent = state.autoPlaying ? '⏸ Tạm dừng' : '▶ Tự động gấp';
            autoBtn.className = state.autoPlaying
                ? 'px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs md:text-sm shadow-sm active:scale-95 transition-all'
                : 'px-4 py-2.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-800 border-2 border-sky-300 font-black text-xs md:text-sm active:scale-95 transition-all';
        }
        if (sgkWrap && sgkBtn) {
            sgkWrap.classList.toggle('hidden', !state.showSgkDiagram);
            sgkBtn.textContent = state.showSgkDiagram ? '📖 Ẩn sơ đồ SGK' : '📖 Xem sơ đồ SGK';
        }
    }

    // Kéo trực tiếp hoặc chạm trên sân khấu SVG để gấp
    const svg = document.getElementById('origami-stage-70');
    let dragFold = null;
    if (svg) {
        svg.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
        svg.addEventListener('touchend', (e) => e.stopPropagation(), { passive: true });

        svg.addEventListener('pointerdown', (e) => {
            if (state.animating) return;
            if (state.stepIdx === 7 && state.progress >= 0.96) return;
            e.preventDefault();
            e.stopPropagation();
            stopAutoPlay();
            const pt = getSvgPoint(svg, e.clientX, e.clientY);
            dragFold = {
                pointerId: e.pointerId,
                startX: pt.x,
                startY: pt.y,
                startProgress: state.progress,
                moved: false
            };
            try {
                svg.setPointerCapture(e.pointerId);
            } catch {
                // ignore
            }
        });

        svg.addEventListener('pointermove', (e) => {
            if (!dragFold || e.pointerId !== dragFold.pointerId) return;
            e.preventDefault();
            e.stopPropagation();
            const pt = getSvgPoint(svg, e.clientX, e.clientY);
            const dx = pt.x - dragFold.startX;
            const dy = pt.y - dragFold.startY;
            if (Math.hypot(dx, dy) > 4) dragFold.moved = true;

            const axis = ORIGAMI_STEPS[state.stepIdx].axis;
            let delta = 0;
            if (axis === 'down') delta = dy / 90;
            else if (axis === 'up') delta = -dy / 90;
            else if (axis === 'in') delta = Math.abs(dx) / 70;
            else delta = (Math.abs(dx) + Math.abs(dy) * 0.4) / 80;

            state.progress = Math.max(0, Math.min(1, dragFold.startProgress + delta));
            renderStageOnly();
        });

        const endFoldDrag = (e) => {
            if (!dragFold || e.pointerId !== dragFold.pointerId) return;
            e.stopPropagation();
            const wasMoved = dragFold.moved;
            dragFold = null;
            try {
                svg.releasePointerCapture(e.pointerId);
            } catch {
                // ignore
            }
            if (!wasMoved) {
                animateFoldTo(1, advanceAfterFold);
            } else if (state.progress >= 0.42) {
                animateFoldTo(1, advanceAfterFold);
            } else {
                animateFoldTo(0);
            }
        };

        svg.addEventListener('pointerup', endFoldDrag);
        svg.addEventListener('pointercancel', endFoldDrag);
    }

    window.origami70 = {
        foldCurrent() {
            stopAutoPlay();
            if (state.animating) return;
            if (state.stepIdx === 7 && state.progress >= 0.96) return;
            animateFoldTo(1, advanceAfterFold);
        },
        prevStep() {
            stopAutoPlay();
            if (state.stepIdx > 0) {
                state.stepIdx -= 1;
                state.progress = 0;
                render();
            }
        },
        nextStep() {
            stopAutoPlay();
            if (state.stepIdx < 7) {
                state.stepIdx += 1;
                state.progress = 0;
                render();
            }
        },
        goToStep(idx) {
            stopAutoPlay();
            if (idx >= 0 && idx <= 7) {
                state.stepIdx = idx;
                state.progress = 0;
                render();
            }
        },
        setTheme(id) {
            if (!ORIGAMI_THEMES.some((t) => t.id === id)) return;
            state.themeId = id;
            render();
        },
        toggleSgkDiagram() {
            state.showSgkDiagram = !state.showSgkDiagram;
            render();
        },
        toggleAutoPlay() {
            if (state.autoPlaying) {
                stopAutoPlay();
                render();
                return;
            }
            if (state.stepIdx === 7 && state.progress >= 0.96) {
                state.stepIdx = 0;
                state.progress = 0;
            }
            state.autoPlaying = true;
            render();

            const runNext = () => {
                if (!state.autoPlaying) return;
                animateFoldTo(1, () => {
                    playTone(state.stepIdx === 7 ? 'win' : 'fold');
                    if (!state.autoPlaying) return;
                    if (state.stepIdx >= 7) {
                        stopAutoPlay();
                        render();
                        return;
                    }
                    setTimeout(() => {
                        if (!state.autoPlaying) return;
                        state.stepIdx += 1;
                        state.progress = 0;
                        render();
                        setTimeout(runNext, 450);
                    }, 650);
                });
            };
            runNext();
        },
        restart() {
            stopAutoPlay();
            if (state.animRaf) cancelAnimationFrame(state.animRaf);
            state.animating = false;
            state.stepIdx = 0;
            state.progress = 0;
            render();
        }
    };

    render();
}

export function initLesson70Games() {
    initTangramGame();
    initOrigamiGame();
}

window.initLesson70Games = initLesson70Games;
