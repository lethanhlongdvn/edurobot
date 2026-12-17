/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Tiếng Việt - Đề 3 (Đọc hiểu, Luyện từ và câu & Tập làm văn Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    const READING_PASSAGE = `MÙA THU TRÊN CÁNH ĐỒNG LÀNG EM

Mùa thu về, bầu trời quê em như được nâng cao thêm, xanh trong và dịu mát lạ thường. Từng làn gió heo may nhẹ nhàng thổi qua cánh đồng lúa đang thì ngậm sữa, tạo nên những đợt sóng lúa xanh rì dập dờn nối đuôi nhau chạy tít tắp tới chân đê.

Buổi sáng sớm, sương thu còn vương trên ngọn cỏ may ven đường. Mặt trời nhô lên sau lũy tre làng, rải những tia nắng vàng ươm như mật ong xuống mặt ruộng. Đàn cò trắng sải cánh bay lượn trên nền trời cao rồi nhẹ nhàng sà xuống bờ mương tìm mồi. Xa xa, tiếng nói cười rộn rã của các bác nông dân đi thăm đồng hòa cùng tiếng sáo diều vi vu của lũ trẻ mục đồng làm cả không gian trở nên bình yên mà rộn ràng sức sống.

Đứng trên triền đê ngắm cánh đồng mùa thu, em nghe lòng mình dâng lên niềm yêu mến thiết tha. Quê hương thật giản dị, gần gũi nhưng lại đẹp tựa một bức tranh mà em muốn lưu giữ mãi trong kí ức tuổi thơ.`;

    window.OntapHK1ExamStore.register('tiengviet', 'de3', {
        subjectId: 'tiengviet',
        examId: 'de3',
        title: 'Đề 3',
        shortTitle: 'Đề 3',
        subtitle: 'Đề kiểm tra tổng hợp số 3: Đọc hiểu văn bản, Luyện từ và câu (Kết từ, Đa nghĩa, Đồng nghĩa, Đại từ) & Văn tả phong cảnh.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Đọc hiểu (40đ)',
                title: 'Phần I: Đọc hiểu văn bản (40 điểm)',
                subtitle: 'Đọc thầm bài "Mùa thu trên cánh đồng làng em" và hoàn thành từ Câu 1 đến Câu 5.',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đọc hiểu chi tiết',
                        passage: READING_PASSAGE,
                        prompt: 'Vào mùa thu, bầu trời quê hương bạn nhỏ được miêu tả như thế nào?',
                        options: [
                            { key: 'A', text: 'Âm u, nhiều mây xám và gió bão' },
                            { key: 'B', text: 'Nâng cao thêm, xanh trong và dịu mát lạ thường' },
                            { key: 'C', text: 'Nắng chói chang và oi bức suốt cả ngày' },
                            { key: 'D', text: 'Phủ đầy sương mù dày đặc suốt buổi trưa' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Em hãy đọc câu mở đầu đoạn 1 của bài đọc để tìm từ ngữ miêu tả bầu trời mùa thu.',
                        solution: 'Đáp án đúng là B.<br>Đoạn 1 viết: "Mùa thu về, bầu trời quê em như được nâng cao thêm, xanh trong và dịu mát lạ thường."'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đọc hiểu hình ảnh',
                        prompt: 'Ánh nắng buổi sáng mùa thu được tác giả so sánh với hình ảnh nào?',
                        options: [
                            { key: 'A', text: 'Vàng ươm như mật ong' },
                            { key: 'B', text: 'Trắng muốt như bông gòn' },
                            { key: 'C', text: 'Rực đỏ như ngọn lửa hồng' },
                            { key: 'D', text: 'Lấp lánh như những vì sao' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A',
                        guidance: 'Tìm câu văn tả mặt trời nhô lên sau lũy tre làng ở đoạn thứ hai.',
                        solution: 'Đáp án đúng là A.<br>Tác giả viết mặt trời "rải những tia nắng vàng ươm như mật ong xuống mặt ruộng".'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Đọc hiểu âm thanh',
                        prompt: 'Những âm thanh nào làm cho không gian cánh đồng buổi sáng trở nên rộn ràng sức sống?',
                        options: [
                            { key: 'A', text: 'Tiếng còi tàu hỏa và tiếng ô tô trên đường cái' },
                            { key: 'B', text: 'Tiếng sấm rền vang trước cơn mưa rào' },
                            { key: 'C', text: 'Tiếng nói cười của các bác nông dân hòa cùng tiếng sáo diều vi vu' },
                            { key: 'D', text: 'Tiếng sóng biển vỗ ầm ầm vào bờ đá' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C',
                        guidance: 'Đọc câu cuối đoạn 2 để tìm những âm thanh đặc trưng trên cánh đồng.',
                        solution: 'Đáp án đúng là C.<br>Đó là tiếng nói cười rộn rã của các bác nông dân đi thăm đồng hòa cùng tiếng sáo diều vi vu của lũ trẻ mục đồng.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Nội dung chính',
                        prompt: 'Tình cảm của bạn nhỏ đối với quê hương được thể hiện qua đoạn cuối là gì?',
                        options: [
                            { key: 'A', text: 'Ngỡ ngàng vì cảnh vật thay đổi quá nhanh' },
                            { key: 'B', text: 'Yêu mến thiết tha và muốn lưu giữ vẻ đẹp quê hương trong kí ức tuổi thơ' },
                            { key: 'C', text: 'Lo lắng vì mùa thu qua đi rất chóng' },
                            { key: 'D', text: 'Háo hức chờ đợi ngày thu hoạch lúa chín' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Em hãy đọc kĩ hai câu văn ở đoạn cuối bài đọc.',
                        solution: 'Đáp án đúng là B.<br>Bạn nhỏ nghe lòng dâng lên niềm yêu mến thiết tha và muốn lưu giữ mãi vẻ đẹp quê hương trong kí ức tuổi thơ.'
                    },
                    {
                        id: 5,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Đọc hiểu Đúng / Sai',
                        prompt: 'Dựa vào bài đọc trên, hãy chọn Đ (Đúng) hoặc S (Sai) trước mỗi nhận định sau:',
                        items: [
                            { key: 'a', text: 'Gió heo may thổi qua tạo nên những đợt sóng lúa xanh rì dập dờn.', answer: 'Đ' },
                            { key: 'b', text: 'Buổi sáng sớm trên cánh đồng hoàn toàn không có sương thu.', answer: 'S' },
                            { key: 'c', text: 'Đàn cò trắng sải cánh bay lượn rồi sà xuống bờ mương tìm mồi.', answer: 'Đ' },
                            { key: 'd', text: 'Bạn nhỏ đứng từ trên triền đê để ngắm nhìn cánh đồng mùa thu.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) Đ, d) Đ',
                        guidance: 'Đối chiếu từng chi tiết trong nhận định với nội dung đoạn 1, 2 và 3.',
                        solution: 'a) Đúng.<br>b) Sai (Buổi sáng sớm, sương thu còn vương trên ngọn cỏ may ven đường).<br>c) Đúng.<br>d) Đúng.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Luyện từ & câu (40đ)',
                title: 'Phần II: Kiến thức Tiếng Việt (40 điểm)',
                subtitle: 'Ôn tập kết từ, từ đa nghĩa, từ đồng nghĩa, đại từ và nghĩa chuyển của từ (Câu 6–10).',
                exercises: [
                    {
                        id: 6,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Cặp kết từ',
                        prompt: 'Chọn cặp kết từ thích hợp từ gợi ý để điền vào chỗ trống trong hai câu văn sau:',
                        wordBank: ['Vì', 'nên', 'Không những', 'mà', 'Tuy', 'nhưng'],
                        segments: [
                            'a) ',
                            { blank: 0 },
                            ' bạn Nam chăm chỉ đọc sách mỗi ngày ',
                            { blank: 1 },
                            ' vốn từ ngữ của bạn ấy ngày càng phong phú.  b) Khu vườn nhà bà ',
                            { blank: 2 },
                            ' xanh mát bóng cây ',
                            { blank: 3 },
                            ' còn rộn rã tiếng chim hót.'
                        ],
                        blanks: [
                            { answer: 'Vì', accepted: ['Vì', 'Do', 'Nhờ'], placeholder: '...' },
                            { answer: 'nên', accepted: ['nên'], placeholder: '...' },
                            { answer: 'Không những', accepted: ['Không những', 'không những', 'Không chỉ'], placeholder: '...' },
                            { answer: 'mà', accepted: ['mà'], placeholder: '...' }
                        ],
                        displayAnswer: 'a) Vì ... nên ... ; b) Không những ... mà ...',
                        guidance: 'Câu a biểu thị quan hệ nguyên nhân – kết quả.<br>Câu b biểu thị quan hệ tăng tiến (vừa có đặc điểm này, lại vừa có thêm đặc điểm khác).',
                        solution: 'a) Vì bạn Nam chăm chỉ đọc sách mỗi ngày nên vốn từ ngữ của bạn ấy ngày càng phong phú.<br>b) Khu vườn nhà bà không những xanh mát bóng cây mà còn rộn rã tiếng chim hót.'
                    },
                    {
                        id: 7,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Từ đa nghĩa ("ăn")',
                        prompt: 'Hãy nối mỗi câu chứa từ "ăn" ở Cột A với nghĩa phù hợp ở Cột B:',
                        leftHeader: 'Cột A (Câu văn chứa từ "ăn")',
                        rightHeader: 'Cột B (Nghĩa của từ "ăn")',
                        pairs: [
                            { key: '1', left: 'Cả nhà em ăn cơm tối lúc 6 giờ 30 phút.', answer: 'b' },
                            { key: '2', left: 'Chiếc tàu thủy đang từ từ ăn hàng tại cảng.', answer: 'd' },
                            { key: '3', left: 'Đoạn đường này xe ô tô ăn rất nhiều xăng.', answer: 'a' },
                            { key: '4', left: 'Nước lũ dâng cao ăn sâu vào tận chân đê.', answer: 'c' }
                        ],
                        options: [
                            { key: 'a', text: 'Tiêu tốn, hấp thụ nhiên liệu hoặc năng lượng.' },
                            { key: 'b', text: 'Đưa thức ăn vào cơ thể để nuôi sống.' },
                            { key: 'c', text: 'Lan rộng, lấn sâu sang phần diện tích khác.' },
                            { key: 'd', text: 'Tiếp nhận hàng hóa vào khoang tàu, xe.' }
                        ],
                        displayAnswer: '1-b, 2-d, 3-a, 4-c',
                        guidance: 'Phân biệt nghĩa gốc của từ "ăn" (đưa thức ăn vào cơ thể) với các nghĩa chuyển (nhận hàng, tiêu hao xăng, lan rộng).',
                        solution: '1-b (ăn cơm tối).<br>2-d (tàu ăn hàng).<br>3-a (xe ăn xăng).<br>4-c (nước ăn sâu vào chân đê).'
                    },
                    {
                        id: 8,
                        type: 'text',
                        level: 'Mức 3',
                        points: 5,
                        tag: 'Từ đồng nghĩa',
                        prompt: 'Trong câu "Không gian cánh đồng buổi sáng trở nên bình yên lạ thường.", em hãy tìm một từ đồng nghĩa phù hợp để thay thế cho từ "bình yên".',
                        inputLabel: 'Từ thay thế:',
                        placeholder: 'VD: yên bình...',
                        answer: 'yên bình',
                        acceptedAnswers: ['yên bình', 'thanh bình', 'êm đềm', 'yên ả', 'yên tĩnh', 'thanh tĩnh'],
                        displayAnswer: 'yên bình (hoặc: thanh bình, êm đềm, yên ả)',
                        guidance: 'Hãy tìm từ có cùng nghĩa chỉ trạng thái nhẹ nhàng, không có biến động, ồn ào.',
                        solution: 'Các từ đồng nghĩa thay thế tốt cho "bình yên" trong ngữ cảnh này gồm: yên bình, thanh bình, êm đềm, yên ả.'
                    },
                    {
                        id: 9,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 5,
                        tag: 'Đại từ thay thế',
                        prompt: 'Cho hai câu: "Cô giáo khen ngợi bài văn của Mi. Điều đó làm em rất vui." Từ "Điều đó" là đại từ thay thế cho nội dung nào?',
                        options: [
                            { key: 'A', text: 'Cô giáo của lớp 5' },
                            { key: 'B', text: 'Bài văn của Mi' },
                            { key: 'C', text: 'Việc cô giáo khen ngợi bài văn của Mi' },
                            { key: 'D', text: 'Niềm vui của bạn Mi' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C',
                        guidance: 'Đọc lại câu thứ nhất để xem cụm từ "Điều đó" ở câu sau nhắc lại toàn bộ sự việc gì.',
                        solution: 'Đáp án đúng là C.<br>Đại từ "Điều đó" thay thế cho cả sự việc "Cô giáo khen ngợi bài văn của Mi", giúp liên kết hai câu mạch lạc.'
                    },
                    {
                        id: 10,
                        type: 'mcq',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Nghĩa gốc & Nghĩa chuyển',
                        prompt: 'Trong các cụm từ sau, cụm từ nào sử dụng từ "mũi" theo NGHĨA GỐC?',
                        options: [
                            { key: 'A', text: 'Mũi thuyền rẽ sóng ra khơi' },
                            { key: 'B', text: 'Mũi Cà Mau ở cực Nam Tổ quốc' },
                            { key: 'C', text: 'Chiếc mũi nhỏ xinh của em bé' },
                            { key: 'D', text: 'Mũi dao sắc bén' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (Chiếc mũi nhỏ xinh của em bé)',
                        guidance: 'Nghĩa gốc là nghĩa đầu tiên, chỉ bộ phận cơ quan khứu giác trên khuôn mặt người hoặc động vật.',
                        solution: 'Đáp án đúng là C.<br>"Chiếc mũi nhỏ xinh của em bé" dùng từ "mũi" theo nghĩa gốc; các trường hợp A, B, D đều là nghĩa chuyển.'
                    }
                ]
            },
            {
                id: 3,
                shortTitle: 'Phần III: Văn tả phong cảnh (20đ)',
                title: 'Phần III: Luyện viết bài văn tả phong cảnh (20 điểm)',
                subtitle: 'Nắm vững cấu tạo 4 bước lập dàn ý và nghệ thuật miêu tả phong cảnh (Câu 11–12).',
                exercises: [
                    {
                        id: 11,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Cấu tạo bài văn tả phong cảnh',
                        prompt: 'Hoàn thành sơ đồ dàn ý chuẩn 4 phần của một bài văn tả phong cảnh (cánh đồng, dòng sông, công viên...):',
                        wordBank: ['Mở bài', 'Tả bao quát', 'Tả từng bộ phận', 'Kết bài'],
                        blanks: [
                            { stepLabel: 'Phần 1', answer: 'Mở bài', accepted: ['Mở bài'], placeholder: '...' },
                            { stepLabel: 'Phần 2 (Thân bài)', answer: 'Tả bao quát', accepted: ['Tả bao quát', 'Miêu tả bao quát'], placeholder: '...' },
                            { stepLabel: 'Phần 3 (Thân bài)', answer: 'Tả từng bộ phận', accepted: ['Tả từng bộ phận', 'Tả chi tiết từng bộ phận', 'Tả chi tiết'], placeholder: '...' },
                            { stepLabel: 'Phần 4', answer: 'Kết bài', accepted: ['Kết bài'], placeholder: '...' }
                        ],
                        displayAnswer: 'Mở bài → Tả bao quát → Tả từng bộ phận → Kết bài',
                        guidance: 'Thân bài văn tả phong cảnh đi từ cái nhìn chung toàn cảnh trước, rồi mới tả chi tiết từng cảnh vật theo trình tự không gian hoặc thời gian.',
                        solution: 'Trình tự chuẩn gồm:<br>Mở bài → Tả bao quát → Tả từng bộ phận → Kết bài.'
                    },
                    {
                        id: 12,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Biện pháp giúp bài văn sinh động',
                        prompt: 'Để bài văn tả phong cảnh quê hương sinh động và giàu cảm xúc, người viết nên áp dụng những cách nào dưới đây?',
                        options: [
                            { key: 'A', text: 'Quan sát bằng nhiều giác quan (thị giác, thính giác, khứu giác...) để chọn chi tiết tiêu biểu.' },
                            { key: 'B', text: 'Sử dụng từ ngữ gợi tả màu sắc, âm thanh kết hợp các biện pháp so sánh, nhân hóa.' },
                            { key: 'C', text: 'Chỉ liệt kê tên các đồ vật khô khan, không bày tỏ bất kì cảm xúc nào.' },
                            { key: 'D', text: 'Sắp xếp ý theo trình tự hợp lí (từ xa đến gần hoặc theo sự chuyển biến thời gian).' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Chọn các phương pháp quan sát, sử dụng nghệ thuật tu từ và sắp xếp bố cục hợp lí khi viết văn miêu tả.',
                        solution: 'Đáp án đúng là A, B và D.<br>Kết hợp nhiều giác quan, dùng từ gợi tả cùng phép so sánh, nhân hóa và sắp xếp ý theo trình tự sẽ giúp bài văn miêu tả cuốn hút hơn.'
                    }
                ]
            }
        ]
    });
})();
