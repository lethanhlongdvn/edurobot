/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Toán học - Đề 3 (Theo cấu trúc & ma trận Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('toan', 'de3', {
        subjectId: 'toan',
        examId: 'de3',
        title: 'Đề 3',
        shortTitle: 'Đề 3',
        subtitle: 'Đề kiểm tra tổng hợp số 3 theo ma trận 3 mức: Hỗn số, Đơn vị diện tích, Hình tròn, Bảng thống kê & Đặt tính.',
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
                        prompt: 'Hỗn số 6 3/4 viết dưới dạng số thập phân là:',
                        options: [
                            { key: 'A', text: '6,34' },
                            { key: 'B', text: '6,75' },
                            { key: 'C', text: '6,43' },
                            { key: 'D', text: '6,25' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (6,75)',
                        guidance: 'Em chuyển phần phân số thành phân số thập phân có mẫu số là 100, rồi viết ghép với phần nguyên thành số thập phân.',
                        solution: 'Đáp án đúng là B.<br>Ta có 3/4 = 75/100 = 0,75.<br>Vậy hỗn số 6 3/4 viết thành số thập phân là 6,75.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Đổi đơn vị đo diện tích',
                        prompt: 'Số thập phân thích hợp để điền vào chỗ chấm: 7 km² 4 ha = ... km² là:',
                        options: [
                            { key: 'A', text: '7,04' },
                            { key: 'B', text: '7,4' },
                            { key: 'C', text: '7,004' },
                            { key: 'D', text: '70,4' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (7,04)',
                        guidance: 'Nhớ mối quan hệ 1 km² = 100 ha. Hãy đổi 4 ha sang ki-lô-mét vuông dưới dạng số thập phân rồi cộng với 7 km².',
                        solution: 'Đáp án đúng là A.<br>Vì 1 km² = 100 ha nên 4 ha = 4/100 km² = 0,04 km².<br>Vậy 7 km² 4 ha = 7,04 km².'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Chu vi hình tròn',
                        prompt: 'Một mặt đồng hồ hình tròn có đường kính 6 cm. Chu vi của mặt đồng hồ đó là (lấy π = 3,14):',
                        svg: `<svg viewBox="0 0 260 165" class="w-full max-w-xs mx-auto" role="img" aria-label="Hình tròn đường kính 6 cm"><circle cx="130" cy="80" r="54" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/><line x1="76" y1="80" x2="184" y2="80" stroke="#059669" stroke-width="2.5" stroke-dasharray="5,4"/><circle cx="130" cy="80" r="3.5" fill="#1e3a8a"/><text x="130" y="70" text-anchor="middle" fill="#047857" font-size="14" font-weight="800">d = 6 cm</text><text x="130" y="154" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">π = 3,14</text></svg>`,
                        options: [
                            { key: 'A', text: '9,42 cm' },
                            { key: 'B', text: '18,84 cm' },
                            { key: 'C', text: '28,26 cm' },
                            { key: 'D', text: '37,68 cm' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (18,84 cm)',
                        guidance: 'Áp dụng công thức tính chu vi hình tròn khi biết đường kính d: C = d × 3,14.',
                        solution: 'Đáp án đúng là B.<br>Chu vi mặt đồng hồ hình tròn là: 6 × 3,14 = 18,84 (cm).'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Làm tròn số thập phân',
                        prompt: 'Bạn Mai cân một giỏ cam được 38,47 kg. Khi làm tròn đến hàng phần mười, cân nặng của giỏ cam đó là:',
                        options: [
                            { key: 'A', text: '38,4 kg' },
                            { key: 'B', text: '38,5 kg' },
                            { key: 'C', text: '38 kg' },
                            { key: 'D', text: '39 kg' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (38,5 kg)',
                        guidance: 'Khi làm tròn đến hàng phần mười, em quan sát chữ số ở hàng phần trăm (chữ số ngay bên phải hàng phần mười) xem lớn hơn hay nhỏ hơn 5.',
                        solution: 'Đáp án đúng là B.<br>Số 38,47 có chữ số hàng phần trăm là 7 (lớn hơn 5) nên khi làm tròn đến hàng phần mười ta làm tròn lên thành 38,5 kg.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Tính nhẩm nhân với 0,5',
                        prompt: 'Số thích hợp điền vào chỗ chấm của phép tính 12,6 × 0,5 = 12,6 : ...... là:',
                        options: [
                            { key: 'A', text: '0,5' },
                            { key: 'B', text: '5' },
                            { key: 'C', text: '2' },
                            { key: 'D', text: '10' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (2)',
                        guidance: 'Hãy đổi 0,5 thành phân số tối giản để biết nhân với 0,5 cũng chính là chia cho số tự nhiên nào.',
                        solution: 'Đáp án đúng là C.<br>Vì 0,5 = 1/2 nên nhân một số với 0,5 cũng chính là chia số đó cho 2.<br>Vậy 12,6 × 0,5 = 12,6 : 2.'
                    },
                    {
                        id: 6,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Bảng thống kê lượng mưa',
                        prompt: 'Cho bảng thống kê lượng mưa tại một trạm khí tượng trong 3 tháng dưới đây. Em hãy điền kết quả thích hợp vào hai ý a và b:',
                        tableHtml: `
                            <table class="w-full text-sm sm:text-base border-collapse">
                                <thead>
                                    <tr class="bg-blue-50 text-blue-900 border-b border-slate-200">
                                        <th class="px-4 py-2.5 text-left font-black border-r border-slate-200">Thời gian</th>
                                        <th class="px-4 py-2.5 text-center font-black border-r border-slate-200">Tháng 7</th>
                                        <th class="px-4 py-2.5 text-center font-black border-r border-slate-200">Tháng 8</th>
                                        <th class="px-4 py-2.5 text-center font-black">Tháng 9</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td class="px-4 py-2.5 font-extrabold text-slate-700 border-r border-slate-200">Lượng mưa (mm)</td>
                                        <td class="px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">248,6</td>
                                        <td class="px-4 py-2.5 text-center font-bold text-slate-800 border-r border-slate-200">315,4</td>
                                        <td class="px-4 py-2.5 text-center font-bold text-slate-800">284,5</td>
                                    </tr>
                                </tbody>
                            </table>
                        `,
                        items: [
                            { label: 'a) Tháng có lượng mưa lớn nhất là:', blank: 0 },
                            { label: 'b) Tổng lượng mưa của cả 3 tháng là:', blank: 1, unit: 'mm' }
                        ],
                        blanks: [
                            { answer: 'Tháng 8', accepted: ['Tháng 8', 'tháng 8', '8', 'thang 8'], inputType: 'text', placeholder: 'VD: Tháng ...' },
                            { answer: 848.5, inputType: 'number', placeholder: 'Số mm...' }
                        ],
                        displayAnswer: 'a) Tháng 8 ; b) 848,5 mm',
                        guidance: 'a) So sánh ba số đo lượng mưa trong bảng để chọn tháng có giá trị lớn nhất.<br>b) Đặt tính cộng ba số thập phân thẳng cột dấu phẩy để tìm tổng lượng mưa cả 3 tháng.',
                        solution: 'a) So sánh: 248,6 < 284,5 < 315,4 nên Tháng 8 có lượng mưa lớn nhất.<br>b) Tổng lượng mưa cả 3 tháng: 248,6 + 315,4 + 284,5 = 564 + 284,5 = 848,5 (mm).'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Tự luận (40đ)',
                title: 'Phần II: Tự luận — Đặt tính & Giải toán (40 điểm)',
                subtitle: 'Thực hiện đặt tính rồi tính, giải toán có lời văn và vận dụng tính thuận tiện, hình học (Câu 7–10).',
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
                            { label: 'a) 58,74 + 19,6 =', blank: 0 },
                            { label: 'b) 90,4 − 27,65 =', blank: 1 },
                            { label: 'c) 24,5 × 2,6 =', blank: 2 },
                            { label: 'd) 52,2 : 3,6 =', blank: 3 }
                        ],
                        blanks: [
                            { answer: 78.34, inputType: 'number', placeholder: '?' },
                            { answer: 62.75, inputType: 'number', placeholder: '?' },
                            { answer: 63.7, inputType: 'number', placeholder: '?' },
                            { answer: 14.5, inputType: 'number', placeholder: '?' }
                        ],
                        displayAnswer: 'a) 78,34 | b) 62,75 | c) 63,7 | d) 14,5',
                        guidance: 'Với phép cộng và trừ, đặt dấu phẩy thẳng cột và viết thêm chữ số 0 vào phần thập phân còn thiếu.<br>Với phép nhân, đếm tổng chữ số ở phần thập phân của cả hai thừa số.<br>Với phép chia, chuyển dấu phẩy sang phải 1 chữ số ở cả số bị chia và số chia trước khi chia.',
                        solution: 'a) 58,74 + 19,60 = 78,34.<br>b) 90,40 − 27,65 = 62,75.<br>c) 24,5 × 2,6 = 63,70 = 63,7.<br>d) 52,2 : 3,6 = 522 : 36 = 14,5.<br>Chúc mừng em!'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Toán có lời văn & Đổi đơn vị diện tích',
                        prompt: 'Một nông trại hình chữ nhật có chiều dài 300 m, chiều rộng 200 m. Người ta dùng 3/5 diện tích nông trại để trồng cây ăn quả, phần còn lại đào ao nuôi cá. Hỏi diện tích ao nuôi cá là bao nhiêu héc-ta, bao nhiêu mét vuông?',
                        items: [
                            { label: 'a) Diện tích ao nuôi cá (ha):', blank: 0, unit: 'ha' },
                            { label: 'b) Diện tích ao nuôi cá (m²):', blank: 1, unit: 'm²' }
                        ],
                        blanks: [
                            { answer: 2.4, inputType: 'number', placeholder: '?' },
                            { answer: 24000, inputType: 'number', placeholder: '?' }
                        ],
                        displayAnswer: '2,4 ha ; 24 000 m²',
                        guidance: 'Bước 1: Tính diện tích nông trại hình chữ nhật (m²) rồi đổi sang héc-ta (1 ha = 10 000 m²).<br>Bước 2: Tìm diện tích trồng cây ăn quả, rồi lấy tổng diện tích trừ đi để ra diện tích ao nuôi cá.',
                        solution: 'Diện tích nông trại: 300 × 200 = 60 000 (m²) = 6 ha.<br>Diện tích trồng cây ăn quả: 6 × 3/5 = 3,6 (ha).<br>Diện tích ao nuôi cá: 6 − 3,6 = 2,4 (ha) = 24 000 (m²).<br>Đáp số: 2,4 ha; 24 000 m².'
                    },
                    {
                        id: 9,
                        type: 'number',
                        layout: 'word',
                        level: 'Mức 3',
                        points: 5,
                        tag: 'Tính bằng cách thuận tiện',
                        prompt: 'Tính bằng cách thuận tiện nhất: 12,5 × 4,8 × 0,8 + 52 =',
                        inputLabel: 'Kết quả:',
                        answer: 100,
                        displayAnswer: '100',
                        guidance: 'Ở phần tích, hãy ghép hai thừa số nào nhân với nhau cho ra số 10 tròn trịa trước rồi nhân với số còn lại, cuối cùng mới cộng với 52.',
                        solution: '12,5 × 4,8 × 0,8 + 52<br>= (12,5 × 0,8) × 4,8 + 52<br>= 10 × 4,8 + 52 = 48 + 52 = 100.<br>Tuyệt vời!'
                    },
                    {
                        id: 10,
                        type: 'number',
                        layout: 'word',
                        level: 'Mức 3',
                        points: 5,
                        tag: 'Diện tích hình tròn',
                        prompt: 'Một tấm bìa hình tròn có đường kính 10 cm. Tính diện tích của tấm bìa đó theo đơn vị xăng-ti-mét vuông (lấy π = 3,14).',
                        svg: `<svg viewBox="0 0 260 165" class="w-full max-w-xs mx-auto" role="img" aria-label="Hình tròn đường kính 10 cm"><circle cx="130" cy="80" r="54" fill="#ecfdf5" stroke="#059669" stroke-width="3"/><line x1="76" y1="80" x2="184" y2="80" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,4"/><circle cx="130" cy="80" r="3.5" fill="#065f46"/><text x="130" y="70" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="800">d = 10 cm</text><text x="130" y="154" text-anchor="middle" fill="#065f46" font-size="13" font-weight="700">π = 3,14</text></svg>`,
                        unit: 'cm²',
                        inputLabel: 'Đáp số:',
                        answer: 78.5,
                        displayAnswer: '78,5',
                        guidance: 'Bước 1: Tìm bán kính hình tròn bằng một nửa đường kính (r = d : 2).<br>Bước 2: Tính diện tích hình tròn theo công thức S = r × r × 3,14.',
                        solution: 'Bán kính tấm bìa hình tròn là: 10 : 2 = 5 (cm).<br>Diện tích tấm bìa hình tròn là: 5 × 5 × 3,14 = 78,5 (cm²).<br>Đáp số: 78,5 cm².'
                    }
                ]
            }
        ]
    });
})();
