/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Lịch sử và Địa lý - Đề 2 (Theo cấu trúc Ma trận & Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('lichsudiali', 'de2', {
        subjectId: 'lichsudiali',
        examId: 'de2',
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Đề kiểm tra tổng hợp Địa lí Việt Nam & Lịch sử từ Văn Lang – Âu Lạc đến Triều Lý – Trần: Trắc nghiệm, Nối cột, Đ/S, Điền từ & Vận dụng.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm & Tương tác (70đ)',
                title: 'Phần I: Trắc nghiệm, Nối cột, Đúng/Sai & Trục thời gian (70 điểm)',
                subtitle: 'Ôn tập kiến thức Địa lí và Lịch sử Việt Nam Học kì 1 (Câu 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Vị trí địa lí & Lãnh thổ',
                        prompt: 'Phần đất liền của nước Việt Nam tiếp giáp với những quốc gia nào?',
                        options: [
                            { key: 'A', text: 'Trung Quốc, Lào, Cam-pu-chia' },
                            { key: 'B', text: 'Trung Quốc, Thái Lan, Lào' },
                            { key: 'C', text: 'Lào, Cam-pu-chia, Mi-an-ma' },
                            { key: 'D', text: 'Thái Lan, Ma-lai-xi-a, Trung Quốc' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (Trung Quốc, Lào, Cam-pu-chia)',
                        guidance: 'Quan sát bản đồ hành chính Việt Nam để nhớ 3 quốc gia có chung đường biên giới trên đất liền với nước ta ở phía Bắc và phía Tây.',
                        solution: 'Đáp án đúng là A.<br>Phần đất liền nước ta giáp với Trung Quốc (phía Bắc), Lào và Cam-pu-chia (phía Tây).'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Địa hình & Thiên nhiên',
                        prompt: 'Trên phần đất liền nước ta, bộ phận địa hình nào chiếm khoảng 3/4 diện tích?',
                        options: [
                            { key: 'A', text: 'Đồng bằng châu thổ' },
                            { key: 'B', text: 'Đồi núi' },
                            { key: 'C', text: 'Đầm phá ven biển' },
                            { key: 'D', text: 'Quần đảo ngoài khơi' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Đồi núi)',
                        guidance: 'So sánh tỉ lệ diện tích đồi núi và đồng bằng trên lãnh thổ đất liền Việt Nam.',
                        solution: 'Đáp án đúng là B.<br>Đồi núi chiếm khoảng 3/4 diện tích phần đất liền, còn đồng bằng chỉ chiếm khoảng 1/4 diện tích.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Dân cư Việt Nam',
                        prompt: 'Dân tộc nào có số dân đông nhất trong đại gia đình 54 dân tộc Việt Nam?',
                        options: [
                            { key: 'A', text: 'Dân tộc Tày' },
                            { key: 'B', text: 'Dân tộc Thái' },
                            { key: 'C', text: 'Dân tộc Kinh' },
                            { key: 'D', text: 'Dân tộc Mường' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (Dân tộc Kinh)',
                        guidance: 'Nước ta có 54 dân tộc anh em, trong đó một dân tộc chiếm hơn 85% dân số cả nước.',
                        solution: 'Đáp án đúng là C.<br>Việt Nam có 54 dân tộc, trong đó dân tộc Kinh có số dân đông nhất.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Lịch sử • Thời Hùng Vương',
                        prompt: 'Nhà nước đầu tiên trong lịch sử dân tộc ta có tên là gì và kinh đô đặt ở đâu?',
                        options: [
                            { key: 'A', text: 'Âu Lạc — Cổ Loa (Hà Nội)' },
                            { key: 'B', text: 'Văn Lang — Phong Châu (Phú Thọ)' },
                            { key: 'C', text: 'Đại Cồ Việt — Hoa Lư (Ninh Bình)' },
                            { key: 'D', text: 'Đại Việt — Thăng Long (Hà Nội)' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Văn Lang — Phong Châu)',
                        guidance: 'Hãy nhớ lại tên nước và kinh đô thời các vua Hùng dựng nước.',
                        solution: 'Đáp án đúng là B.<br>Nhà nước Văn Lang là nhà nước đầu tiên của nước ta do các vua Hùng đứng đầu, đóng đô ở Phong Châu (Phú Thọ).'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Biển đảo Việt Nam',
                        prompt: 'Hai quần đảo xa bờ lớn và có vị trí chiến lược thiêng liêng của Việt Nam trên Biển Đông là:',
                        options: [
                            { key: 'A', text: 'Côn Đảo và Phú Quốc' },
                            { key: 'B', text: 'Cát Bà và Lý Sơn' },
                            { key: 'C', text: 'Hoàng Sa và Trường Sa' },
                            { key: 'D', text: 'Bạch Long Vĩ và Thổ Chu' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (Hoàng Sa và Trường Sa)',
                        guidance: 'Hai quần đảo này thuộc thành phố Đà Nẵng và tỉnh Khánh Hòa, nằm giữa Biển Đông.',
                        solution: 'Đáp án đúng là C.<br>Quần đảo Hoàng Sa (thuộc TP. Đà Nẵng) và quần đảo Trường Sa (thuộc tỉnh Khánh Hòa) là hai quần đảo thiêng liêng của Tổ quốc.'
                    },
                    {
                        id: 6,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Nhân vật & Sự kiện lịch sử',
                        prompt: 'Hãy nối mỗi nhân vật lịch sử ở Cột A với sự kiện tiêu biểu tương ứng ở Cột B:',
                        leftHeader: 'Cột A (Nhân vật lịch sử)',
                        rightHeader: 'Cột B (Sự kiện tiêu biểu)',
                        pairs: [
                            { key: '1', left: 'Hai Bà Trưng', answer: 'c' },
                            { key: '2', left: 'Ngô Quyền', answer: 'a' },
                            { key: '3', left: 'Lý Thái Tổ (Lý Công Uẩn)', answer: 'd' },
                            { key: '4', left: 'Trần Hưng Đạo (Trần Quốc Tuấn)', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'Chỉ huy trận Bạch Đằng năm 938, chấm dứt hơn 1 000 năm Bắc thuộc' },
                            { key: 'b', text: 'Tổng chỉ huy quân dân nhà Trần ba lần đánh thắng quân Mông – Nguyên' },
                            { key: 'c', text: 'Phất cờ khởi nghĩa năm 40 chống quân Đông Hán, giành độc lập' },
                            { key: 'd', text: 'Ban Chiếu dời đô năm 1010, dời đô từ Hoa Lư ra thành Đại La (Thăng Long)' }
                        ],
                        displayAnswer: '1-c, 2-a, 3-d, 4-b',
                        guidance: 'Gắn mỗi vị anh hùng với mốc lịch sử đặc trưng từ thời Bắc thuộc, Ngô Quyền, nhà Lý đến nhà Trần.',
                        solution: '1-c (Hai Bà Trưng: khởi nghĩa năm 40).<br>2-a (Ngô Quyền: chiến thắng Bạch Đằng 938).<br>3-d (Lý Thái Tổ: dời đô ra Thăng Long 1010).<br>4-b (Trần Hưng Đạo: kháng chiến chống Mông – Nguyên).'
                    },
                    {
                        id: 7,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Địa lí & Lịch sử • Đúng / Sai',
                        prompt: 'Chọn Đ (Đúng) hoặc S (Sai) trước mỗi nhận định sau:',
                        items: [
                            { key: 'a', text: 'Việt Nam có khí hậu nhiệt đới ẩm gió mùa với lượng mưa dồi dào.', answer: 'Đ' },
                            { key: 'b', text: 'Chủ nhân của vương quốc Phù Nam xưa sinh sống chủ yếu ở vùng Đồng bằng sông Hồng.', answer: 'S' },
                            { key: 'c', text: 'Thánh địa Mỹ Sơn và các tháp Chăm cổ là di sản văn hoá đặc sắc của vương quốc Chăm-pa.', answer: 'Đ' },
                            { key: 'd', text: 'Quốc kì nước Cộng hoà xã hội chủ nghĩa Việt Nam hình chữ nhật, nền đỏ, ở giữa có ngôi sao vàng năm cánh.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) Đ, d) Đ',
                        guidance: 'Chú ý vùng địa lí hình thành nền văn hóa Óc Eo – Phù Nam ở miền Nam nước ta.',
                        solution: 'a) Đúng.<br>b) Sai (Vương quốc Phù Nam hình thành và phát triển ở vùng Nam Bộ nước ta).<br>c) Đúng.<br>d) Đúng.'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Chiếu dời đô & Triều Lý',
                        prompt: 'Chọn từ trong gợi ý để hoàn thành đoạn thông tin về sự kiện dời đô của vua Lý Thái Tổ:',
                        wordBank: ['1010', 'Hoa Lư', 'Thăng Long', 'Văn Miếu'],
                        segments: [
                            'Năm ',
                            { blank: 0 },
                            ', vua Lý Thái Tổ quyết định dời kinh đô từ ',
                            { blank: 1 },
                            ' (Ninh Bình) ra thành Đại La và đổi tên thành là ',
                            { blank: 2 },
                            '. Dưới thời Lý, ',
                            { blank: 3 },
                            ' – Quốc Tử Giám được xây dựng, trở thành trường đại học đầu tiên của nước ta.'
                        ],
                        blanks: [
                            { answer: '1010', accepted: ['1010'], inputType: 'number', placeholder: 'Năm...' },
                            { answer: 'Hoa Lư', accepted: ['Hoa Lư', 'hoa lu'], placeholder: '...' },
                            { answer: 'Thăng Long', accepted: ['Thăng Long', 'thang long'], placeholder: '...' },
                            { answer: 'Văn Miếu', accepted: ['Văn Miếu', 'van mieu'], placeholder: '...' }
                        ],
                        displayAnswer: '1010 • Hoa Lư • Thăng Long • Văn Miếu',
                        guidance: 'Nhớ lại năm ban Chiếu dời đô, kinh đô cũ thời Đinh – Tiền Lê và tên kinh đô mới có hình tượng rồng bay lên.',
                        solution: 'Các từ cần điền lần lượt là: 1010, Hoa Lư, Thăng Long, Văn Miếu.'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Trục thời gian lịch sử',
                        prompt: 'Hoàn thành trục thời gian nối tiếp 4 giai đoạn lịch sử tiêu biểu đã học ở Học kì 1:',
                        wordBank: ['Văn Lang', 'Âu Lạc', 'Nhà Lý', 'Nhà Trần'],
                        blanks: [
                            { stepLabel: 'Thời Hùng Vương', answer: 'Văn Lang', accepted: ['Văn Lang'], placeholder: '...' },
                            { stepLabel: 'Thục Phán An Dương Vương', answer: 'Âu Lạc', accepted: ['Âu Lạc'], placeholder: '...' },
                            { stepLabel: 'Thế kỉ XI – XIII', answer: 'Nhà Lý', accepted: ['Nhà Lý', 'Triều Lý'], placeholder: '...' },
                            { stepLabel: 'Thế kỉ XIII – XIV', answer: 'Nhà Trần', accepted: ['Nhà Trần', 'Triều Trần'], placeholder: '...' }
                        ],
                        displayAnswer: 'Văn Lang → Âu Lạc → Nhà Lý → Nhà Trần',
                        guidance: 'Sắp xếp tên nước/triều đại theo đúng trình tự lịch sử từ thời dựng nước đến triều đại đánh thắng quân Mông – Nguyên.',
                        solution: 'Trình tự đúng trên trục thời gian:<br>Văn Lang → Âu Lạc → Nhà Lý → Nhà Trần.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Vận dụng (30đ)',
                title: 'Phần II: Vận dụng Địa lí & Lịch sử (30 điểm)',
                subtitle: 'Vận dụng kiến thức về vai trò của biển đảo, truyền thống dân tộc và đặc điểm tự nhiên Việt Nam (Câu 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'multi_select',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Vai trò của Biển Đông & Biển đảo',
                        prompt: 'Vùng biển đảo Việt Nam có vai trò quan trọng như thế nào đối với đời sống và sự phát triển của đất nước?',
                        options: [
                            { key: 'A', text: 'Cung cấp nguồn hải sản phong phú, khoáng sản (dầu mỏ, khí đốt) và muối biển.' },
                            { key: 'B', text: 'Phát triển giao thông vận tải biển và các ngành du lịch biển hấp dẫn.' },
                            { key: 'C', text: 'Có vị trí chiến lược quan trọng trong bảo vệ quốc phòng, an ninh Tổ quốc.' },
                            { key: 'D', text: 'Làm cho khí hậu nước ta trở nên khô hạn quanh năm như sa mạc.' }
                        ],
                        answers: ['A', 'B', 'C'],
                        displayAnswer: 'A, B, C',
                        guidance: 'Nhớ lại lợi ích về kinh tế (hải sản, khoáng sản, giao thông, du lịch) và an ninh quốc phòng của biển đảo; biển giúp điều hòa khí hậu chứ không gây khô hạn.',
                        solution: 'Đáp án đúng là A, B và C.<br>Biển Đông mang lại nguồn tài nguyên quý giá, phát triển kinh tế biển và giữ vai trò trọng yếu về quốc phòng, an ninh.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Truyền thống yêu nước thời Lý – Trần',
                        prompt: 'Những biểu hiện nào thể hiện tinh thần đoàn kết, quyết tâm bảo vệ Tổ quốc của quân dân Đại Việt thời Lý và thời Trần?',
                        options: [
                            { key: 'A', text: 'Lý Thường Kiệt chủ động lập phòng tuyến sông Như Nguyệt và đọc bài thơ "Nam quốc sơn hà".' },
                            { key: 'B', text: 'Vua tôi nhà Trần mở Hội nghị Diên Hồng hỏi ý kiến các bô lão trước giặc ngoại xâm.' },
                            { key: 'C', text: 'Các chiến sĩ nhà Trần thích hai chữ "Sát Thát" lên cánh tay thể hiện quyết tâm đánh giặc.' },
                            { key: 'D', text: 'Nhân dân thực hiện chủ trương đầu hàng ngay khi giặc tiến vào Thăng Long.' }
                        ],
                        answers: ['A', 'B', 'C'],
                        displayAnswer: 'A, B, C',
                        guidance: 'Chọn các sự kiện lịch sử có thật gắn với Lý Thường Kiệt (sông Như Nguyệt) và Hội nghị Diên Hồng, ý chí chống quân Mông – Nguyên thời Trần.',
                        solution: 'Đáp án đúng là A, B và C.<br>Nhân dân thời Lý – Trần luôn đồng lòng thực hiện kế sách thông minh (như "vườn không nhà trống", phòng tuyến Như Nguyệt) để bảo vệ nền độc lập.'
                    },
                    {
                        id: 12,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Tổng hợp Địa lí & Lịch sử',
                        prompt: 'Điền các thông tin ngắn gọn chính xác vào hai câu hỏi tổng hợp sau:',
                        items: [
                            { label: 'a) Đất phù sa màu mỡ phân bố chủ yếu ở vùng nào (đồi núi hay đồng bằng)?', blank: 0 },
                            { label: 'b) Dãy núi được ví như "nóc nhà của Đông Dương" nằm ở Tây Bắc tên là gì?', blank: 1 }
                        ],
                        blanks: [
                            { answer: 'đồng bằng', accepted: ['đồng bằng', 'vùng đồng bằng', 'dong bang'], placeholder: '...' },
                            { answer: 'Hoàng Liên Sơn', accepted: ['Hoàng Liên Sơn', 'dãy Hoàng Liên Sơn', 'hoang lien son'], placeholder: '...' }
                        ],
                        displayAnswer: 'a) đồng bằng ; b) Hoàng Liên Sơn',
                        guidance: 'a) Đất phù sa do sông ngòi bồi đắp tạo nên những vùng đất bằng phẳng, màu mỡ.<br>b) Dãy núi cao và đồ sộ nhất nước ta có đỉnh Phan-xi-păng.',
                        solution: 'a) Đất phù sa tập trung chủ yếu ở các vùng đồng bằng (như Đồng bằng Bắc Bộ và Đồng bằng Nam Bộ).<br>b) Dãy núi cao và đồ sộ nhất nước ta là dãy Hoàng Liên Sơn.'
                    }
                ]
            }
        ]
    });
})();
