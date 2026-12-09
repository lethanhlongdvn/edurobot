/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Toán học - Đề 2 (Theo cấu trúc & ma trận Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('toan', 'de2', {
        subjectId: 'toan',
        examId: 'de2',
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Đề kiểm tra tổng hợp theo ma trận 3 mức: Trắc nghiệm, Bảng thống kê, Đặt tính 4 phép tính & Hình học.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm (60đ)',
                title: 'Phần I: Trắc nghiệm & Đọc bảng thống kê (60 điểm)',
                subtitle: 'Chọn đáp án đúng nhất hoặc hoàn thành yêu cầu từ bảng thống kê (Câu 1–6).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Hỗn số → Số thập phân',
                        prompt: 'Hỗn số 4 3/5 viết dưới dạng số thập phân là:',
                        options: [
                            { key: 'A', text: '4,35' },
                            { key: 'B', text: '4,6' },
                            { key: 'C', text: '4,3' },
                            { key: 'D', text: '4,06' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (4,6)',
                        guidance: 'Em chuyển phần phân số thành phân số thập phân có mẫu số là 10, rồi ghép cùng phần nguyên để viết thành số thập phân.',
                        solution: 'Đáp án đúng là B.<br>Ta có 3/5 = 6/10 = 0,6.<br>Vậy hỗn số 4 3/5 viết thành số thập phân là 4,6.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Đổi đơn vị đo diện tích',
                        prompt: 'Số thập phân thích hợp để viết vào chỗ chấm: 15 m² 8 dm² = ... m² là:',
                        options: [
                            { key: 'A', text: '15,08' },
                            { key: 'B', text: '15,8' },
                            { key: 'C', text: '15,008' },
                            { key: 'D', text: '150,8' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (15,08)',
                        guidance: 'Nhớ mối quan hệ 1 m² = 100 dm². Hãy đổi phần đề-xi-mét vuông sang mét vuông dưới dạng số thập phân rồi cộng với phần nguyên.',
                        solution: 'Đáp án đúng là A.<br>Vì 1 m² = 100 dm² nên 8 dm² = 8/100 m² = 0,08 m².<br>Do đó 15 m² 8 dm² = 15,08 m².'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Diện tích hình tam giác',
                        prompt: 'Một tấm bìa hình tam giác có độ dài đáy là 12,5 dm và chiều cao tương ứng bằng 4 dm. Diện tích của tấm bìa đó là:',
                        svg: `<svg viewBox="0 0 320 165" class="w-full max-w-xs mx-auto" role="img" aria-label="Hình tam giác đáy 12,5 dm, chiều cao 4 dm"><polygon points="40,135 280,135 125,30" fill="#eff6ff" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><line x1="125" y1="30" x2="125" y2="135" stroke="#059669" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="125,123 137,123 137,135" fill="none" stroke="#059669" stroke-width="2"/><text x="160" y="156" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">Đáy: 12,5 dm</text><text x="134" y="88" fill="#047857" font-size="13" font-weight="800">h = 4 dm</text></svg>`,
                        options: [
                            { key: 'A', text: '50 dm²' },
                            { key: 'B', text: '16,5 dm²' },
                            { key: 'C', text: '25 dm²' },
                            { key: 'D', text: '20,5 dm²' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (25 dm²)',
                        guidance: 'Áp dụng công thức tính diện tích hình tam giác: lấy độ dài đáy nhân với chiều cao (cùng đơn vị đo) rồi chia cho 2.',
                        solution: 'Đáp án đúng là C.<br>Diện tích tấm bìa hình tam giác là: (12,5 × 4) : 2 = 50 : 2 = 25 (dm²).'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Làm tròn số thập phân',
                        prompt: 'Trong buổi khám sức khoẻ, bạn Nam đo được chiều cao là 142,6 cm. Khi làm tròn đến số tự nhiên gần nhất, chiều cao của Nam là:',
                        options: [
                            { key: 'A', text: '140 cm' },
                            { key: 'B', text: '142 cm' },
                            { key: 'C', text: '143 cm' },
                            { key: 'D', text: '145 cm' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (143 cm)',
                        guidance: 'Khi làm tròn số thập phân đến hàng đơn vị (số tự nhiên gần nhất), em hãy quan sát chữ số ở hàng phần mười xem lớn hơn hay nhỏ hơn 5.',
                        solution: 'Đáp án đúng là C.<br>Số 142,6 có chữ số hàng phần mười là 6 (lớn hơn 5) nên khi làm tròn lên ta được số tự nhiên gần nhất là 143 cm.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Tính nhẩm chia cho 0,25',
                        prompt: 'Số thích hợp điền vào chỗ chấm của phép tính 6,8 : 0,25 = 6,8 × ...... là:',
                        options: [
                            { key: 'A', text: '2' },
                            { key: 'B', text: '4' },
                            { key: 'C', text: '5' },
                            { key: 'D', text: '25' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (4)',
                        guidance: 'Hãy nhớ quy tắc tính nhẩm: 0,25 bằng phân số nào có tử số là 1? Từ đó suy ra phép chia cho 0,25 tương ứng với phép nhân với số nào.',
                        solution: 'Đáp án đúng là B.<br>Vì 0,25 = 1/4 nên chia một số cho 0,25 cũng chính là nhân số đó với 4.<br>Vậy 6,8 : 0,25 = 6,8 × 4.'
                    },
                    {
                        id: 6,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Bảng thống kê & Làm tròn số',
                        prompt: 'Cho bảng thống kê diện tích của một số tỉnh, thành phố dưới đây. Em hãy điền kết quả thích hợp vào hai ý a và b:',
                        tableHtml: `
                            <table class="w-full text-sm sm:text-base border-collapse">
                                <thead>
                                    <tr class="bg-blue-50 text-blue-900 border-b border-slate-200">
                                        <th class="px-4 py-2.5 text-left font-black border-r border-slate-200">Tỉnh / Thành phố</th>
                                        <th class="px-4 py-2.5 text-center font-black border-r border-slate-200">Đà Nẵng</th>
                                        <th class="px-4 py-2.5 text-center font-black border-r border-slate-200">Hải Phòng</th>
                                        <th class="px-4 py-2.5 text-center font-black">Nghệ An</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td class="px-4 py-2.5 font-extrabold text-slate-700 border-r border-slate-200">Diện tích (km²)</td>
                                        <td class="px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">1 284,9</td>
                                        <td class="px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">1 526,5</td>
                                        <td class="px-4 py-2.5 text-center font-bold text-slate-800">16 486,5</td>
                                    </tr>
                                </tbody>
                            </table>
                        `,
                        items: [
                            { label: 'a) Tỉnh/Thành phố có diện tích lớn nhất là:', blank: 0 },
                            { label: 'b) Diện tích của tỉnh Nghệ An sau khi làm tròn đến hàng nghìn là:', blank: 1, unit: 'km²' }
                        ],
                        blanks: [
                            { answer: 'Nghệ An', accepted: ['Nghệ An', 'tỉnh Nghệ An', 'nghe an'], inputType: 'text', placeholder: 'Tên tỉnh/TP...' },
                            { answer: 16000, inputType: 'number', placeholder: 'Số km²...' }
                        ],
                        displayAnswer: 'a) Nghệ An; b) 16 000 km²',
                        guidance: 'a) So sánh các số đo diện tích trong bảng để chọn địa phương có giá trị lớn nhất.<br>b) Khi làm tròn đến hàng nghìn, hãy xem chữ số ở hàng trăm của số đó lớn hơn hay nhỏ hơn 5.',
                        solution: 'a) So sánh: 1 284,9 < 1 526,5 < 16 486,5 nên Nghệ An có diện tích lớn nhất.<br>b) Số 16 486,5 có chữ số hàng trăm là 4 (< 5) nên khi làm tròn đến hàng nghìn ta được 16 000 km².'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Tự luận (40đ)',
                title: 'Phần II: Tự luận — Đặt tính & Giải toán (40 điểm)',
                subtitle: 'Thực hiện đặt tính rồi tính, giải toán có lời văn và vận dụng tính nhanh, hình học (Câu 7–10).',
                exercises: [
                    {
                        id: 7,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        listCols: 2,
                        level: 'Mức 2',
                        points: 20,
                        tag: 'Đặt tính rồi tính (4 phép tính)',
                        prompt: 'Đặt tính ra nháp rồi điền kết quả đúng cho từng phép tính dưới đây (mỗi phép tính đúng được 5 điểm):',
                        items: [
                            { label: 'a) 34,65 + 7,8 =', blank: 0 },
                            { label: 'b) 72,3 − 15,46 =', blank: 1 },
                            { label: 'c) 18,05 × 3,4 =', blank: 2 },
                            { label: 'd) 46,8 : 4,5 =', blank: 3 }
                        ],
                        blanks: [
                            { answer: 42.45, inputType: 'number', placeholder: '?' },
                            { answer: 56.84, inputType: 'number', placeholder: '?' },
                            { answer: 61.37, inputType: 'number', placeholder: '?' },
                            { answer: 10.4, inputType: 'number', placeholder: '?' }
                        ],
                        displayAnswer: 'a) 42,45 | b) 56,84 | c) 61,37 | d) 10,4',
                        guidance: 'Với phép cộng và trừ, nhớ đặt dấu phẩy thẳng cột và thêm chữ số 0 vào phần thập phân còn thiếu.<br>Với phép nhân, đếm tổng chữ số phần thập phân của cả hai thừa số.<br>Với phép chia cho số thập phân, dịch dấu phẩy của số bị chia và số chia sang phải 1 chữ số trước khi chia.',
                        solution: 'a) 34,65 + 7,8 = 34,65 + 7,80 = 42,45.<br>b) 72,3 − 15,46 = 72,30 − 15,46 = 56,84.<br>c) 18,05 × 3,4 = 61,370 = 61,37.<br>d) 46,8 : 4,5 = 468 : 45 = 10,4.<br>Rất chính xác!'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Toán có lời văn & Đổi đơn vị diện tích',
                        prompt: 'Một khu bảo tồn thiên nhiên có diện tích 180 ha. Trong đó 4/9 diện tích là rừng nguyên sinh, phần còn lại là hồ nước và khu tham quan. Hỏi diện tích hồ nước và khu tham quan là bao nhiêu héc-ta, bao nhiêu ki-lô-mét vuông?',
                        items: [
                            { label: 'a) Diện tích hồ nước và khu tham quan (ha):', blank: 0, unit: 'ha' },
                            { label: 'b) Đổi ra ki-lô-mét vuông (km²):', blank: 1, unit: 'km²' }
                        ],
                        blanks: [
                            { answer: 100, inputType: 'number', placeholder: '?' },
                            { answer: 1, inputType: 'number', placeholder: '?' }
                        ],
                        displayAnswer: '100 ha ; 1 km²',
                        guidance: 'Bước 1: Tìm diện tích rừng nguyên sinh bằng cách lấy tổng diện tích nhân với 4/9.<br>Bước 2: Lấy tổng diện tích trừ đi diện tích rừng nguyên sinh để tìm diện tích hồ nước và khu tham quan.<br>Bước 3: Đổi từ héc-ta sang ki-lô-mét vuông (chú ý 1 km² = 100 ha).',
                        solution: 'Diện tích rừng nguyên sinh là: 180 × 4/9 = 80 (ha).<br>Diện tích hồ nước và khu tham quan là: 180 − 80 = 100 (ha).<br>Đổi: 100 ha = 1 km².<br>Đáp số: 100 ha; 1 km². Tuyệt vời!'
                    },
                    {
                        id: 9,
                        type: 'number',
                        layout: 'word',
                        level: 'Mức 3',
                        points: 5,
                        tag: 'Tính bằng cách thuận tiện',
                        prompt: 'Tính bằng cách thuận tiện nhất: 24,5 × 6,4 + 24,5 × 3,6 =',
                        inputLabel: 'Kết quả:',
                        answer: 245,
                        displayAnswer: '245',
                        guidance: 'Áp dụng tính chất một số nhân với một tổng: đặt thừa số chung ra ngoài ngoặc, bên trong ngoặc cộng hai thừa số còn lại.',
                        solution: '24,5 × 6,4 + 24,5 × 3,6<br>= 24,5 × (6,4 + 3,6)<br>= 24,5 × 10 = 245.<br>Rất thông minh!'
                    },
                    {
                        id: 10,
                        type: 'number',
                        layout: 'word',
                        level: 'Mức 3',
                        points: 5,
                        tag: 'Diện tích hình thang',
                        prompt: 'Một thửa ruộng hình thang có độ dài đáy lớn 36 m, đáy bé 24 m và chiều cao 15 m. Tính diện tích thửa ruộng đó theo đơn vị mét vuông.',
                        svg: `<svg viewBox="0 0 340 170" class="w-full max-w-xs mx-auto" role="img" aria-label="Hình thang đáy lớn 36 m, đáy bé 24 m, chiều cao 15 m"><polygon points="85,32 245,32 295,135 45,135" fill="#ecfdf5" stroke="#059669" stroke-width="3" stroke-linejoin="round"/><line x1="100" y1="32" x2="100" y2="135" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6,4"/><polyline points="100,123 112,123 112,135" fill="none" stroke="#2563eb" stroke-width="2"/><text x="165" y="22" text-anchor="middle" fill="#065f46" font-size="13" font-weight="800">Đáy bé: 24 m</text><text x="170" y="156" text-anchor="middle" fill="#065f46" font-size="13" font-weight="800">Đáy lớn: 36 m</text><text x="108" y="88" fill="#1d4ed8" font-size="13" font-weight="800">h = 15 m</text></svg>`,
                        unit: 'm²',
                        inputLabel: 'Đáp số:',
                        answer: 450,
                        displayAnswer: '450',
                        guidance: 'Áp dụng công thức tính diện tích hình thang: tổng độ dài hai đáy nhân với chiều cao rồi chia cho 2.',
                        solution: 'Diện tích thửa ruộng hình thang là:<br>(36 + 24) × 15 : 2 = 60 × 15 : 2 = 450 (m²).<br>Đáp số: 450 m². Chúc mừng em!'
                    }
                ]
            }
        ]
    });
})();
