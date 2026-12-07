const metadata = {
    "lessonInfo": {
        "period": "62",
        "week": "13",
        "topic": "Hình học",
        "title": "BÀI 26: HÌNH THANG (TIẾT 3 - DIỆN TÍCH HÌNH THANG)",
        "desc": "Tìm hiểu công thức tính diện tích hình thang và thực hành giải các bài toán tính diện tích hình thang trong thực tế."
    },
    "bai_tap": [
        {
            "id": "62_bt1_a",
            "type": "fill_multiple",
            "title": "Bài 1a: Tính diện tích hình thang biết độ dài hai đáy lần lượt là 4 cm và 6 cm; chiều cao là 3 cm.",
            "answers": ["15"],
            "guidance": "Áp dụng công thức tính diện tích hình thang: S = (a + b) x h : 2. Ở đây đáy bé a = 4 cm, đáy lớn b = 6 cm, chiều cao h = 3 cm.",
            "solution": "Diện tích hình thang đó là:<br>(4 + 6) x 3 : 2 = 15 (cm²).<br>Đáp số: 15 cm²."
        },
        {
            "id": "62_bt1_b",
            "type": "fill_multiple",
            "title": "Bài 1b: Tính diện tích hình thang biết độ dài hai đáy lần lượt là 11 cm và 9 cm; chiều cao là 8 cm.",
            "answers": ["80"],
            "guidance": "Áp dụng công thức tính diện tích hình thang: S = (a + b) x h : 2. Ở đây đáy lớn b = 11 cm, đáy bé a = 9 cm, chiều cao h = 8 cm.",
            "solution": "Diện tích hình thang đó là:<br>(11 + 9) x 8 : 2 = 80 (cm²).<br>Đáp số: 80 cm²."
        },
        {
            "id": "62_bt2",
            "type": "fill_multiple",
            "title": "Bài 2: Tính diện tích mặt bàn đa năng ghép từ 6 bàn hình thang.",
            "answers": ["29700"],
            "guidance": "Đầu tiên, em hãy tính diện tích của một cái bàn hình thang có đáy bé 60 cm, đáy lớn 120 cm và chiều cao 55 cm. Sau đó, nhân diện tích đó với 6 để ra diện tích bàn đa năng.",
            "solution": "Diện tích của 1 cái bàn hình thang là:<br>(60 + 120) x 55 : 2 = 4950 (cm²).<br>Diện tích của mặt bàn đa năng (gồm 6 cái bàn ghép lại) là:<br>4950 x 6 = 29700 (cm²).<br>Đáp số: 29700 cm²."
        },
        {
            "id": "62_bt3_a",
            "type": "fill_multiple",
            "title": "Bài 3a: Tính diện tích mảnh đất có dạng hình thang vuông.",
            "answers": ["104"],
            "guidance": "Quan sát bản vẽ: Mảnh đất có dạng hình thang vuông với chiều cao là 13 m. Đáy bé là 7 m, đáy lớn là 7 m + 2 m = 9 m. Áp dụng công thức để tính diện tích.",
            "solution": "Độ dài đáy lớn của mảnh đất hình thang vuông là:<br>7 + 2 = 9 (m).<br>Diện tích mảnh đất đó là:<br>(7 + 9) x 13 : 2 = 104 (m²).<br>Đáp số: 104 m²."
        },
        {
            "id": "62_bt3_b",
            "type": "fill_multiple",
            "title": "Bài 3b: Thiết kế lại các phòng theo ý thích của em.",
            "answers": ["Đã hoàn thành"],
            "guidance": "Hãy viết ý tưởng chia phòng của em trên mảnh đất 104 m² này (ví dụ: tăng diện tích phòng khách, thu nhỏ phòng ngủ, hoặc dời vị trí bếp...). Em hãy chia sẻ ý kiến của mình nhé!",
            "solution": "Ý kiến thiết kế sáng tạo của em đã được ghi lại thành công.<br>Ý tưởng rất độc đáo và hợp lý!"
        }
    ],
    "quizPool": [
        { "question": "Công thức tính diện tích hình thang S là gì (a, b là độ dài hai đáy, h là chiều cao)?", "options": ["S = a x h : 2", "S = (a + b) x h : 2", "S = (a + b) x h", "S = (a x b) x h : 2"], "answer": 1 },
        { "question": "Muốn tính diện tích hình thang, ta lấy tổng độ dài hai đáy nhân với chiều cao (cùng đơn vị đo) rồi làm gì tiếp theo?", "options": ["Nhân với 2", "Chia cho 2", "Cộng thêm 2", "Giữ nguyên kết quả"], "answer": 1 },
        { "question": "Một hình thang có đáy lớn 10 cm, đáy bé 6 cm và chiều cao 5 cm. Diện tích của hình thang đó là bao nhiêu?", "options": ["80 cm²", "40 cm²", "30 cm²", "20 cm²"], "answer": 1 },
        { "question": "Một hình thang vuông có chiều cao chính là cạnh nào của nó?", "options": ["Đường chéo", "Cạnh bên vuông góc với hai đáy", "Cạnh đáy lớn", "Cạnh bên xiên"], "answer": 1 },
        { "question": "Hình thang có độ dài hai đáy là 8 dm và 12 dm, chiều cao là 6 dm. Diện tích hình thang đó là:", "options": ["60 dm²", "120 dm²", "48 dm²", "96 dm²"], "answer": 0 },
        { "question": "Để tính diện tích hình thang, hai đáy và chiều cao bắt buộc phải:", "options": ["Có cùng đơn vị đo", "Có độ dài bằng nhau", "Nằm chéo nhau", "Lớn hơn 10 cm"], "answer": 0 },
        { "question": "Diện tích hình thang ABCD có đáy lớn 15 m, đáy bé bằng 2/3 đáy lớn, chiều cao 8 m là bao nhiêu?", "options": ["100 m²", "200 m²", "80 m²", "120 m²"], "answer": 0 },
        { "question": "Một hình thang có diện tích 50 cm², tổng độ dài hai đáy là 20 cm. Chiều cao của hình thang đó là:", "options": ["5 cm", "10 cm", "2.5 cm", "8 cm"], "answer": 0 },
        { "question": "Robot đã đọc bài thơ về diện tích hình thang. Câu đầu tiên của bài thơ đó là gì?", "options": ["Đáy lớn đáy bé ta mang cộng vào", "Muốn tính diện tích hình thang", "Chia đôi kết quả thế nào cũng ra", "Rồi đem nhân với chiều cao"], "answer": 1 },
        { "question": "Khi ghép hình thang ABCD thành hình tam giác ADK để tính diện tích, chiều cao của hình tam giác ADK như thế nào so với hình thang?", "options": ["Gấp đôi", "Bằng nhau (chung đường cao AH)", "Nhỏ hơn một nửa", "Lớn hơn"], "answer": 1 },
        { "question": "Tính diện tích mặt bàn hình thang có đáy bé 60 cm, đáy lớn 120 cm và chiều cao 55 cm.", "options": ["9900 cm²", "4950 cm²", "29700 cm²", "5400 cm²"], "answer": 1 },
        { "question": "Một mảnh đất hình thang vuông có đáy bé 7 m, đáy lớn 9 m và đường cao 13 m. Diện tích mảnh đất là:", "options": ["104 m²", "208 m²", "91 m²", "117 m²"], "answer": 0 },
        { "question": "Nếu tăng chiều cao của một hình thang lên 2 lần và giữ nguyên hai đáy, diện tích hình thang đó thay đổi thế nào?", "options": ["Không đổi", "Tăng 2 lần", "Tăng 4 lần", "Giảm 2 lần"], "answer": 1 },
        { "question": "Hình thang cân có hai cạnh bên bằng nhau. Công thức tính diện tích hình thang cân có khác công thức hình thang thường không?", "options": ["Có khác biệt", "Hoàn toàn giống nhau", "Chỉ tính bằng tổng 4 cạnh", "Không thể tính được"], "answer": 1 },
        { "question": "Một hình thang có diện tích 30 dm², chiều cao 5 dm. Tổng độ dài hai đáy của nó là:", "options": ["12 dm", "6 dm", "15 dm", "24 dm"], "answer": 0 }
    ]
};

window.MATH_BUILDER_METADATA = metadata;

window.INTERACTIVE_VIDEO_CONFIGS = window.INTERACTIVE_VIDEO_CONFIGS || {};
window.INTERACTIVE_VIDEO_CONFIGS['math62-trapezoid-area'] = {
    checkpoints: [
        {
            time: 15.6,
            rewindTo: 4.5,
            label: 'Ghép thành tam giác',
            question: 'Khi cắt ghép hình thang ABCD thành hình tam giác ADK, độ dài đáy DK của tam giác ADK bằng gì?',
            options: [
                'Bằng tổng hai đáy của hình thang (DC + AB)',
                'Bằng hiệu hai đáy của hình thang (DC - AB)',
                'Chỉ bằng đáy bé AB',
                'Bằng chiều cao AH'
            ],
            correctIndex: 0,
            hint: 'Em hãy quan sát đoạn CK vừa xoay sang nối tiếp cạnh DC — đoạn CK có độ dài bằng cạnh nào của hình thang ban đầu?',
            explanation: 'Đoạn CK bằng đáy bé AB nên đáy tam giác DK = DC + CK = DC + AB (tổng độ dài hai đáy hình thang).'
        },
        {
            time: 20.6,
            rewindTo: 16.0,
            label: 'Công thức diện tích',
            question: 'Muốn tính diện tích hình thang có hai đáy a, b và chiều cao h (cùng đơn vị đo), ta làm thế nào?',
            options: [
                'Lấy (a + b) × h',
                'Lấy (a + b) × h : 2',
                'Lấy (a × b) × h : 2',
                'Lấy (a + b + h) : 2'
            ],
            correctIndex: 1,
            hint: 'Em nhớ bài thơ Rô-bốt đọc nhé: hai đáy cộng vào, nhân với chiều cao, rồi làm phép tính cuối cùng nào?',
            explanation: 'Diện tích hình thang bằng tổng độ dài hai đáy nhân với chiều cao (cùng một đơn vị đo) rồi chia cho 2: S = (a + b) × h : 2.'
        },
        {
            time: 25.4,
            rewindTo: 21.0,
            label: 'Tính nhẩm nhanh',
            question: 'Tính nhẩm nhanh: Diện tích hình thang có hai đáy 7 cm và 3 cm, chiều cao 4 cm là bao nhiêu?',
            options: [
                '40 cm²',
                '20 cm²',
                '14 cm²',
                '10 cm²'
            ],
            correctIndex: 1,
            hint: 'Em hãy tính tổng hai đáy trước, sau đó nhân với chiều cao rồi nhớ chia đôi kết quả nhé!',
            explanation: 'Áp dụng công thức S = (a + b) × h : 2, ta có: (7 + 3) × 4 : 2 = 10 × 4 : 2 = 20 (cm²).'
        }
    ]
};

export const lesson62 = {
    ...metadata.lessonInfo,
    metadata: metadata,
    quizPool: [...metadata.quizPool].sort(() => Math.random() - 0.5).slice(0, 10),
    "content": `
        <div class="-mx-8 md:-mx-12 mt-2 -mb-8 md:-mb-12">
            <div id="ltViewport" style="overflow:hidden; width:100%; position:relative;">
                <div id="ltTrack" class="flex transition-transform duration-500 ease-out" style="width: 100%; display: flex;">
                    
                    <!-- Slide 1: Khám phá lý thuyết cắt ghép hình -->
                    <div class="ltTrang" style="width: 100%; min-width: 100%; max-width: 100%; flex-shrink: 0; box-sizing: border-box; overflow: hidden; padding: 0 1rem;">
                        <div class="space-y-6">
                            <!-- Khám phá a -->
                            <div class="bg-white p-6 rounded-3xl border border-blue-100 shadow-md space-y-4">
                                <div class="border-l-4 border-blue-600 pl-4 py-1">
                                    <h3 class="text-xl md:text-2xl font-black text-blue-900">a) Thảo luận cắt ghép hình</h3>
                                </div>
                                <div class="flex justify-center">
                                    <img src="./assets/images/toan/toan_tap_1/62/kp.png" alt="Thảo luận diện tích hình thang" class="max-h-72 object-contain rounded-2xl">
                                </div>
                                <p class="text-sm md:text-base font-bold text-slate-700 leading-relaxed text-center">
                                    Chúng mình có thể cắt ghép hình thang thành các hình đã học (hình tam giác, hình chữ nhật) để tính diện tích đấy!
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Slide 2: Công thức hình học cụ thể -->
                    <div class="ltTrang" style="width: 100%; min-width: 100%; max-width: 100%; flex-shrink: 0; box-sizing: border-box; overflow: hidden; padding: 0 1rem;">
                        <div class="space-y-6">
                            <!-- Banner -->
                            <div class="bg-gradient-to-r from-emerald-600 to-teal-500 text-white p-6 rounded-[2.5rem] shadow-lg">
                                <span class="text-sm font-black uppercase tracking-wider opacity-90">Chứng minh công thức</span>
                                <h2 class="text-2xl md:text-4xl font-black mt-1">CÁCH TÍNH DIỆN TÍCH HÌNH THANG</h2>
                            </div>

                            <div class="grid grid-cols-1 gap-6">
                                <!-- Khám phá b -->
                                <div class="bg-white p-6 rounded-3xl border border-emerald-100 shadow-md space-y-4">
                                    <div class="flex justify-center">
                                        <img src="./assets/images/toan/toan_tap_1/62/kp b.png" alt="Cách ghép hình tính diện tích" class="max-h-56 object-contain rounded-2xl">
                                    </div>

                                    <!-- Video tương tác: Cắt ghép & công thức diện tích hình thang -->
                                    <div class="bg-white p-4 md:p-5 rounded-3xl border border-emerald-200 shadow-sm space-y-3"
                                         data-interactive-video="math62-trapezoid-area"
                                         data-video-src="assets/videos/toan/62-dien-tich-hinh-thang.mp4"
                                         data-video-title="🎬 Video tương tác: Cắt ghép hình thang &amp; Công thức tính diện tích"
                                         data-video-desc="Quan sát cách cắt ghép hình thang ABCD thành hình tam giác ADK để rút ra công thức S = (a + b) × h : 2 và trả lời 3 câu hỏi dừng hình.">
                                    </div>
                                    <div class="space-y-2 text-sm md:text-base font-medium text-slate-700 leading-relaxed">
                                        <p class="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                                            🌟 Cắt hình thang <strong>ABCD</strong> theo đường thẳng <strong>AM</strong> (với M là trung điểm cạnh bên BC). Nối tam giác ABM vào góc bên phải để tạo thành hình tam giác lớn <strong>ADK</strong>.
                                        </p>
                                        <ul class="list-disc pl-5 space-y-1 font-bold text-slate-800">
                                            <li>Diện tích hình thang ABCD bằng diện tích hình tam giác ADK.</li>
                                            <li>Diện tích hình tam giác ADK là: <span class="text-blue-600">DK x AH : 2</span>.</li>
                                            <li>Mà ta thấy cạnh đáy tam giác: <span class="text-orange-600">DK = DC + CK = DC + AB</span>.</li>
                                            <li>Do đó, diện tích hình thang ABCD là: <span class="text-blue-600">(DC + AB) x AH : 2</span>.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Slide 3: Công thức và thơ Robot -->
                    <div class="ltTrang" style="width: 100%; min-width: 100%; max-width: 100%; flex-shrink: 0; box-sizing: border-box; overflow: hidden; padding: 0 1rem;">
                        <div class="space-y-6">
                            <!-- Banner -->
                            <div class="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6 rounded-[2.5rem] shadow-lg">
                                <span class="text-sm font-black uppercase tracking-wider opacity-90">Ghi nhớ kiến thức</span>
                                <h2 class="text-2xl md:text-4xl font-black mt-1">CÔNG THỨC DIỆN TÍCH HÌNH THANG</h2>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                                <!-- Ảnh công thức -->
                                <div class="bg-white p-6 rounded-3xl border border-amber-100 shadow-md flex justify-center">
                                    <img src="./assets/images/toan/toan_tap_1/62/Hình công thức.png" alt="Công thức diện tích hình thang" class="max-h-56 object-contain rounded-2xl">
                                </div>

                                <!-- Thơ Robot -->
                                <div class="bg-orange-50 p-6 rounded-[2rem] border border-orange-200 shadow-sm flex flex-col justify-center space-y-4">
                                    <h3 class="text-lg md:text-xl font-black text-orange-950 flex items-center gap-2">
                                        <span>🤖</span> Bài thơ dễ nhớ của Robot:
                                    </h3>
                                    <div class="italic text-base md:text-xl font-black text-center text-orange-900 leading-relaxed bg-white/70 p-4 rounded-2xl border border-orange-100">
                                        "Muốn tính diện tích hình thang<br>
                                        Đáy lớn, đáy bé ta mang cộng vào<br>
                                        Rồi đem nhân với chiều cao<br>
                                        Chia đôi kết quả thế nào cũng ra."
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    `,
    "practice": `
        <div class="-mx-8 md:-mx-12 mt-2 -mb-8 md:-mb-12">
            <div id="ltViewport" style="overflow:hidden; width:100%; position:relative;">
                <div id="ltTrack" class="flex transition-transform duration-500 ease-out" style="width: 100%; display: flex;">
                    
                    <!-- Bài 1: Tính diện tích hình thang (a & b trên cùng 1 slide, không tab phụ) -->
                    <div class="ltTrang" style="width: 100%; min-width: 100%; max-width: 100%; flex-shrink: 0; box-sizing: border-box; overflow: hidden; padding: 0 1rem;">
                        <div class="space-y-6">
                            <div class="flex items-center justify-between border-b border-slate-100 pb-4">
                                <div class="flex items-center gap-3">
                                    <span class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl">1</span>
                                    <h3 class="text-xl md:text-2xl font-black text-blue-700">Bài 1. Tính diện tích hình thang</h3>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <!-- Câu a -->
                                <div class="bg-blue-50/50 p-6 rounded-3xl border border-blue-200 shadow-sm space-y-4">
                                    <p class="text-base md:text-lg font-bold text-slate-700 leading-relaxed">
                                        a) Độ dài hai đáy lần lượt là <strong class="text-blue-600">4 cm</strong> và <strong class="text-blue-600">6 cm</strong>; chiều cao là <strong class="text-orange-600">3 cm</strong>.
                                    </p>
                                    <div class="flex items-center flex-nowrap whitespace-nowrap overflow-x-auto gap-2 text-lg md:text-xl font-black text-slate-800">
                                        <span>Diện tích =</span>
                                        <input type="number" id="ans-62-1-a" class="w-24 h-10 text-center border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none bg-white text-blue-600 shadow-inner" style="padding: 0px !important; font-size: 1.25rem !important; line-height: 38px !important;">
                                        <span>cm²</span>
                                    </div>
                                </div>

                                <!-- Câu b -->
                                <div class="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-200 shadow-sm space-y-4">
                                    <p class="text-base md:text-lg font-bold text-slate-700 leading-relaxed">
                                        b) Độ dài hai đáy lần lượt là <strong class="text-blue-600">11 cm</strong> và <strong class="text-blue-600">9 cm</strong>; chiều cao là <strong class="text-orange-600">8 cm</strong>.
                                    </p>
                                    <div class="flex items-center flex-nowrap whitespace-nowrap overflow-x-auto gap-2 text-lg md:text-xl font-black text-slate-800">
                                        <span>Diện tích =</span>
                                        <input type="number" id="ans-62-1-b" class="w-24 h-10 text-center border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none bg-white text-emerald-600 shadow-inner" style="padding: 0px !important; font-size: 1.25rem !important; line-height: 38px !important;">
                                        <span>cm²</span>
                                    </div>
                                </div>
                            </div>

                            <div class="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4">
                                <button onclick="window.toggleSolution('sol-62-bt1')" class="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-black text-sm md:text-lg rounded-2xl shadow-md active:scale-95 transition-all">Hiện bài giải</button>
                                <button id="btn-check-62-bt1" onclick="window.check_62_bt1()" class="w-16 h-16 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-black text-2xl md:text-4xl flex items-center justify-center shadow-lg transition-all active:scale-95">E</button>
                            </div>
                            <div id="sol-62-bt1" class="hidden p-6 bg-amber-50 border-2 border-dashed border-amber-200 rounded-3xl animate-in fade-in duration-300">
                                <h4 class="font-black text-amber-800 text-lg mb-2">📖 LỜI GIẢI CHI TIẾT BÀI 1:</h4>
                                <p class="text-slate-700 leading-relaxed font-bold text-sm md:text-base">
                                    a) Diện tích hình thang đó là:<br>
                                    (4 + 6) x 3 : 2 = 15 (cm²).<br>
                                    b) Diện tích hình thang đó là:<br>
                                    (11 + 9) x 8 : 2 = 80 (cm²).<br>
                                    Đáp số:<br>
                                    a) 15 cm²;<br>
                                    b) 80 cm².
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Bài 2: Mặt bàn đa năng -->
                    <div class="ltTrang" style="width: 100%; min-width: 100%; max-width: 100%; flex-shrink: 0; box-sizing: border-box; overflow: hidden; padding: 0 1rem;">
                        <div class="space-y-6">
                            <div class="flex items-center justify-between border-b border-slate-100 pb-4">
                                <div class="flex items-center gap-3">
                                    <span class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl">2</span>
                                    <h3 class="text-xl md:text-2xl font-black text-blue-700">Bài 2. Diện tích mặt bàn đa năng ghép từ 6 bàn nhỏ</h3>
                                </div>
                            </div>

                            <div class="bg-white p-4 rounded-3xl border border-slate-150 shadow-sm flex flex-col items-center">
                                <img src="./assets/images/toan/toan_tap_1/62/2.png" alt="Bài 2: Ghép mặt bàn hình thang" class="max-h-56 object-contain rounded-xl">
                            </div>

                            <div class="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-200 shadow-sm space-y-4">
                                <p class="text-sm md:text-base font-bold text-slate-700 leading-relaxed">
                                    Mỗi mặt bàn nhỏ hình thang có kích thước: Đáy bé <strong>60 cm</strong>, đáy lớn <strong>120 cm</strong> và chiều cao <strong>55 cm</strong>.<br>
                                    Hãy tính diện tích mặt bàn đa năng gồm 6 cái bàn như thế ghép lại.
                                </p>
                                <div class="flex items-center flex-wrap gap-2 text-lg md:text-2xl font-black text-slate-800">
                                    <span>Diện tích mặt bàn đa năng =</span>
                                    <input type="number" id="ans-62-2" class="w-32 h-12 text-center border-3 border-slate-300 rounded-2xl focus:border-blue-500 focus:outline-none bg-white text-blue-600 shadow-inner" style="padding: 0px !important; font-size: 1.5rem !important; line-height: 48px !important;">
                                    <span>cm²</span>
                                </div>
                            </div>

                            <div class="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4">
                                <button onclick="window.toggleSolution('sol-62-bt2')" class="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-black text-sm md:text-lg rounded-2xl shadow-md active:scale-95 transition-all">Hiện bài giải</button>
                                <button id="btn-check-62-bt2" onclick="window.check_62_bt2()" class="w-16 h-16 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-black text-2xl md:text-4xl flex items-center justify-center shadow-lg transition-all active:scale-95">E</button>
                            </div>
                            <div id="sol-62-bt2" class="hidden p-6 bg-amber-50 border-2 border-dashed border-amber-200 rounded-3xl animate-in fade-in duration-300">
                                <h4 class="font-black text-amber-800 text-lg mb-2">📖 LỜI GIẢI CHI TIẾT BÀI 2:</h4>
                                <p class="text-slate-700 leading-relaxed font-bold text-sm md:text-base">
                                    Diện tích của 1 cái bàn hình thang là:<br>
                                    (60 + 120) x 55 : 2 = 4950 (cm²).<br>
                                    Diện tích mặt bàn đa năng (ghép từ 6 cái bàn giống nhau) là:<br>
                                    4950 x 6 = 29700 (cm²).<br>
                                    Đáp số: 29700 cm².
                                </p>
                            </div>
                        </div>
                    </div>

                    <!-- Bài 3: Bản vẽ thiết kế ngôi nhà (a & b chia tab phụ) -->
                    <div class="ltTrang" style="width: 100%; min-width: 100%; max-width: 100%; flex-shrink: 0; box-sizing: border-box; overflow: hidden; padding: 0 1rem;">
                        <div class="space-y-6">
                            <!-- Tiêu đề + Tabs phụ -->
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
                                <div class="flex items-center gap-3">
                                    <span class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xl">3</span>
                                    <h3 class="text-xl md:text-2xl font-black text-blue-700">Bài 3. Mảnh đất hình thang vuông</h3>
                                </div>
                                <div class="flex gap-2 bg-slate-100 p-1.5 rounded-2xl self-start sm:self-auto">
                                    <button id="tab-62-3-1" onclick="window.switch_62_3_tab(0)" class="px-4 py-2 text-xs md:text-sm font-black rounded-xl bg-blue-600 text-white shadow transition-all">a) Diện tích đất</button>
                                    <button id="tab-62-3-2" onclick="window.switch_62_3_tab(1)" class="px-4 py-2 text-xs md:text-sm font-black rounded-xl text-blue-600 hover:bg-blue-200/50 transition-all">b) Thiết kế phòng</button>
                                </div>
                            </div>

                            <div class="bg-white p-4 rounded-3xl border border-slate-150 shadow-sm flex flex-col items-center">
                                <img src="./assets/images/toan/toan_tap_1/62/3.png" alt="Bài 3: Bản thiết kế ngôi nhà" class="max-h-56 object-contain rounded-xl">
                            </div>

                            <!-- Tab 3a Content -->
                            <div id="pane-62-3-0" class="space-y-6">
                                <div class="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-200 shadow-sm space-y-4">
                                    <p class="text-sm md:text-base font-bold text-slate-700 leading-relaxed">
                                        a) Hình bên là bản vẽ thiết kế một ngôi nhà trên mảnh đất có dạng hình thang vuông.<br>
                                        Đáy bé: <strong>7 m</strong>. Đáy lớn: 7 m + 2 m = <strong>9 m</strong>. Chiều cao: <strong>13 m</strong>.<br>
                                        Hãy tính diện tích của mảnh đất đó.
                                    </p>
                                    <div class="flex items-center flex-wrap gap-2 text-lg md:text-2xl font-black text-slate-800">
                                        <span>Diện tích mảnh đất =</span>
                                        <input type="number" id="ans-62-3-a" class="w-24 h-12 text-center border-3 border-slate-300 rounded-2xl focus:border-blue-500 focus:outline-none bg-white text-blue-600 shadow-inner" style="padding: 0px !important; font-size: 1.5rem !important; line-height: 48px !important;">
                                        <span>m²</span>
                                    </div>
                                </div>
                                <div class="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4">
                                    <button onclick="window.toggleSolution('sol-62-bt3-a')" class="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-black text-sm md:text-lg rounded-2xl shadow-md active:scale-95 transition-all">Hiện bài giải</button>
                                    <button id="btn-check-62-bt3-a" onclick="window.check_62_bt3_a()" class="w-16 h-16 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-black text-2xl md:text-4xl flex items-center justify-center shadow-lg transition-all active:scale-95">E</button>
                                </div>
                                <div id="sol-62-bt3-a" class="hidden p-6 bg-amber-50 border-2 border-dashed border-amber-200 rounded-3xl animate-in fade-in duration-300">
                                    <h4 class="font-black text-amber-800 text-lg mb-2">📖 LỜI GIẢI CHI TIẾT BÀI 3a:</h4>
                                    <p class="text-slate-700 leading-relaxed font-bold text-sm md:text-base">
                                        Độ dài đáy lớn của mảnh đất là:<br>
                                        7 + 2 = 9 (m).<br>
                                        Diện tích mảnh đất đó là:<br>
                                        (7 + 9) x 13 : 2 = 104 (m²).<br>
                                        Đáp số: 104 m².
                                    </p>
                                </div>
                            </div>

                            <!-- Tab 3b Content -->
                            <div id="pane-62-3-1" class="hidden space-y-6">
                                <div class="bg-emerald-50/50 p-6 rounded-[2rem] border border-emerald-200 shadow-sm space-y-4">
                                    <p class="text-sm md:text-base font-bold text-slate-700 leading-relaxed">
                                        b) Với mảnh đất như vậy, hãy chia sẻ ý tưởng thiết kế lại các phòng theo ý thích của em:
                                    </p>
                                    <textarea id="ans-62-3-b" rows="3" placeholder="Nhập ý tưởng thiết kế phòng của em ở đây..." class="w-full p-4 border-2 border-slate-300 rounded-2xl focus:border-blue-500 focus:outline-none bg-white text-slate-800 text-sm md:text-base font-bold shadow-inner resize-none"></textarea>
                                </div>
                                <div class="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4">
                                    <button onclick="window.toggleSolution('sol-62-bt3-b')" class="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-black text-sm md:text-lg rounded-2xl shadow-md active:scale-95 transition-all">Hiện bài giải</button>
                                    <button id="btn-check-62-bt3-b" onclick="window.check_62_bt3_b()" class="w-16 h-16 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-black text-2xl md:text-4xl flex items-center justify-center shadow-lg transition-all active:scale-95">E</button>
                                </div>
                                <div id="sol-62-bt3-b" class="hidden p-6 bg-amber-50 border-2 border-dashed border-amber-200 rounded-3xl animate-in fade-in duration-300">
                                    <h4 class="font-black text-amber-800 text-lg mb-2">📖 LỜI GIẢI CHI TIẾT BÀI 3b:</h4>
                                    <p class="text-slate-700 leading-relaxed font-bold text-sm md:text-base">
                                        Ý tưởng chia phòng của em rất thú vị!<br>
                                        Mảnh đất hình thang vuông này có thể chia phòng ngủ lớn hơn, hoặc thiết kế thêm một khoảng sân vườn nhỏ ở góc để trồng cây xanh.<br>
                                        Cảm ơn em đã chia sẻ ý kiến sáng tạo!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <script>
            // Tải lại các sự kiện điều hướng tab khi render
            setTimeout(() => {
                window.switch_62_3_tab(0);
            }, 100);
        </script>
    `
};

// Đăng ký toàn cục
window.lesson62 = lesson62;

// --- ĐIỀU HƯỚNG TABS PHỤ BÀI 3 ---
window._62_3_active_tab = 0;
window.switch_62_3_tab = function(index) {
    window._62_3_active_tab = index;
    for (let i = 0; i < 2; i++) {
        const pane = document.getElementById('pane-62-3-' + i);
        const tab = document.getElementById('tab-62-3-' + (i + 1));
        if (pane) {
            if (i === index) pane.classList.remove('hidden');
            else pane.classList.add('hidden');
        }
        if (tab) {
            if (i === index) {
                tab.className = "px-4 py-2 text-xs md:text-sm font-black rounded-xl bg-blue-600 text-white shadow transition-all";
            } else {
                tab.className = "px-4 py-2 text-xs md:text-sm font-black rounded-xl text-blue-600 hover:bg-blue-200/50 transition-all";
            }
        }
    }
};

// --- CHẤM ĐIỂM BÀI 1 ---
window.check_62_bt1 = function() {
    const valA = document.getElementById('ans-62-1-a').value.trim();
    const valB = document.getElementById('ans-62-1-b').value.trim();
    const isCorrectA = (valA === '15');
    const isCorrectB = (valB === '80');
    const isCorrect = isCorrectA && isCorrectB;
    
    const rightAnswer = "a) 15; b) 80";
    const studentAnswer = `a) ${valA || 'Chưa nhập'}; b) ${valB || 'Chưa nhập'}`;
    const guidance = "Để tính diện tích hình thang, em hãy cộng độ dài hai đáy rồi nhân với chiều cao, sau đó chia cho 2 nhé!";
    const solution = "a) Diện tích hình thang là: (4 + 6) x 3 : 2 = 15 (cm²).<br>b) Diện tích hình thang là: (11 + 9) x 8 : 2 = 80 (cm²).";

    window.showMathFeedback(isCorrect, rightAnswer, studentAnswer, guidance, solution);

    if (window.submitMathLesson) {
        window.submitMathLesson("Bài 1: Tính diện tích hình thang", isCorrect ? 100 : 0, 'btn-check-62-bt1', 0, 2, (isCorrectA ? 1 : 0) + (isCorrectB ? 1 : 0));
    }
};

// --- CHẤM ĐIỂM BÀI 2 ---
window.check_62_bt2 = function() {
    const inputVal = document.getElementById('ans-62-2').value.trim();
    const isCorrect = (inputVal === '29700');
    
    const rightAnswer = "29700 cm²";
    const studentAnswer = inputVal ? inputVal + " cm²" : "Chưa nhập";
    const guidance = metadata.bai_tap[2].guidance;
    const solution = metadata.bai_tap[2].solution;

    window.showMathFeedback(isCorrect, rightAnswer, studentAnswer, guidance, solution);

    if (window.submitMathLesson) {
        window.submitMathLesson("Bài 2: Tính diện tích mặt bàn đa năng", isCorrect ? 100 : 0, 'btn-check-62-bt2', 0, 1, isCorrect ? 1 : 0);
    }
};

// --- CHẤM ĐIỂM BÀI 3A ---
window.check_62_bt3_a = function() {
    const inputVal = document.getElementById('ans-62-3-a').value.trim();
    const isCorrect = (inputVal === '104');
    
    const rightAnswer = "104 m²";
    const studentAnswer = inputVal ? inputVal + " m²" : "Chưa nhập";
    const guidance = metadata.bai_tap[3].guidance;
    const solution = metadata.bai_tap[3].solution;

    window.showMathFeedback(isCorrect, rightAnswer, studentAnswer, guidance, solution);

    if (window.submitMathLesson) {
        window.submitMathLesson("Bài 3a: Tính diện tích mảnh đất", isCorrect ? 100 : 0, 'btn-check-62-bt3-a', 0, 1, isCorrect ? 1 : 0);
    }
};

// --- CHẤM ĐIỂM BÀI 3B ---
window.check_62_bt3_b = function() {
    const inputVal = document.getElementById('ans-62-3-b').value.trim();
    const isCorrect = (inputVal.length >= 3); // Chấp nhận bất kỳ thiết kế nào dài hơn 3 ký tự
    
    const rightAnswer = "Ý tưởng thiết kế phòng hợp lệ";
    const studentAnswer = inputVal ? inputVal : "Chưa nhập";
    const guidance = metadata.bai_tap[4].guidance;
    const solution = metadata.bai_tap[4].solution;

    window.showMathFeedback(isCorrect, rightAnswer, studentAnswer, guidance, solution);

    if (window.submitMathLesson) {
        window.submitMathLesson("Bài 3b: Thiết kế phòng của em", isCorrect ? 100 : 0, 'btn-check-62-bt3-b', 0, 1, isCorrect ? 1 : 0);
    }
};

export default lesson62;
