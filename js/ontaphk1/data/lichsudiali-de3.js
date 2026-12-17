/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Lịch sử và Địa lý - Đề 3 (Theo cấu trúc Ma trận & Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('lichsudiali', 'de3', {
        subjectId: 'lichsudiali',
        examId: 'de3',
        title: 'Đề 3',
        shortTitle: 'Đề 3',
        subtitle: 'Đề kiểm tra tổng hợp số 3: Thiên nhiên – Dân cư Việt Nam, Văn Lang – Âu Lạc, Bắc thuộc & Triều Lý – Trần.',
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
                        tag: 'Địa lí • Khí hậu Việt Nam',
                        prompt: 'So với miền Nam, khí hậu miền Bắc nước ta có nét đặc trưng nào nổi bật?',
                        options: [
                            { key: 'A', text: 'Nóng quanh năm và chỉ có mùa mưa với mùa khô' },
                            { key: 'B', text: 'Có mùa đông lạnh với gió mùa Đông Bắc thổi về' },
                            { key: 'C', text: 'Quanh năm băng tuyết bao phủ' },
                            { key: 'D', text: 'Không bao giờ có mưa vào mùa hạ' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Nhớ sự khác biệt về mùa giữa miền Bắc (từ dãy Bạch Mã trở ra) và miền Nam.',
                        solution: 'Đáp án đúng là B.<br>Miền Bắc có mùa đông lạnh do ảnh hưởng của gió mùa Đông Bắc, còn miền Nam có hai mùa mưa và khô rõ rệt.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Địa lí • Sông ngòi',
                        prompt: 'Hai đồng bằng châu thổ lớn nhất nước ta được bồi đắp bởi hai hệ thống sông nào?',
                        options: [
                            { key: 'A', text: 'Sông Hồng và sông Mê Kông (sông Cửu Long)' },
                            { key: 'B', text: 'Sông Đà và sông Hương' },
                            { key: 'C', text: 'Sông Mã và sông Thu Bồn' },
                            { key: 'D', text: 'Sông Cầu và sông Đồng Nai' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A',
                        guidance: 'Nhớ tên hai hệ thống sông lớn bồi đắp nên Đồng bằng Bắc Bộ và Đồng bằng Nam Bộ.',
                        solution: 'Đáp án đúng là A.<br>Đồng bằng Bắc Bộ do hệ thống sông Hồng (và sông Thái Bình) bồi đắp; Đồng bằng Nam Bộ do hệ thống sông Mê Kông (sông Tiền, sông Hậu) bồi đắp.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Lịch sử • Văn Lang',
                        prompt: 'Hiện vật nào được xem là biểu tượng tiêu biểu cho trình độ đúc đồng tinh xảo và đời sống văn hóa thời Văn Lang?',
                        options: [
                            { key: 'A', text: 'Trống đồng Đông Sơn' },
                            { key: 'B', text: 'Súng thần công' },
                            { key: 'C', text: 'Chuông đồng nhà Nguyễn' },
                            { key: 'D', text: 'Đồ gốm men ngọc thời Lý' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (Trống đồng Đông Sơn)',
                        guidance: 'Hiện vật nổi tiếng thuộc nền văn hóa Đông Sơn có hình ngôi sao nhiều cánh ở mặt trống.',
                        solution: 'Đáp án đúng là A.<br>Trống đồng Đông Sơn là kiệt tác tiêu biểu của cư dân Văn Lang thời đại các vua Hùng.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Lịch sử • Âu Lạc',
                        prompt: 'Dưới thời Thục Phán (An Dương Vương), kinh đô của nước Âu Lạc được xây dựng tại đâu và có hình xoáy trôn ốc độc đáo?',
                        options: [
                            { key: 'A', text: 'Phong Châu (Phú Thọ)' },
                            { key: 'B', text: 'Cổ Loa (Đông Anh, Hà Nội)' },
                            { key: 'C', text: 'Hoa Lư (Ninh Bình)' },
                            { key: 'D', text: 'Vạn Xuân (Bắc Ninh)' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Cổ Loa)',
                        guidance: 'Tòa thành cổ nổi tiếng gắn liền với truyền thuyết nỏ thần giữ nước.',
                        solution: 'Đáp án đúng là B.<br>Thành Cổ Loa (nay thuộc huyện Đông Anh, Hà Nội) là kinh đô kiên cố của nước Âu Lạc.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Lịch sử • Chiến thắng Bạch Đằng 938',
                        prompt: 'Chiến thắng Bạch Đằng năm 938 do Ngô Quyền lãnh đạo có ý nghĩa lịch sử to lớn nào?',
                        options: [
                            { key: 'A', text: 'Mở đầu thời kì Bắc thuộc kéo dài hơn một nghìn năm' },
                            { key: 'B', text: 'Chấm dứt hơn một nghìn năm Bắc thuộc, mở ra thời kì độc lập tự chủ lâu dài cho dân tộc' },
                            { key: 'C', text: 'Đánh bại quân xâm lược nhà Thanh ở Thăng Long' },
                            { key: 'D', text: 'Dời kinh đô từ Hoa Lư ra Thăng Long' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Trận Bạch Đằng năm 938 đánh tan quân Nam Hán đã kết thúc giai đoạn lịch sử nào của nước ta?',
                        solution: 'Đáp án đúng là B.<br>Chiến thắng Bạch Đằng năm 938 đã kết thúc vĩnh viễn hơn 1 000 năm đô hộ của phong kiến phương Bắc, mở ra kỉ nguyên độc lập lâu dài.'
                    },
                    {
                        id: 6,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Di sản & Địa danh lịch sử',
                        prompt: 'Hãy nối mỗi địa danh/di tích lịch sử ở Cột A với thông tin tương ứng ở Cột B:',
                        leftHeader: 'Cột A (Di tích / Địa danh)',
                        rightHeader: 'Cột B (Thông tin gắn liền)',
                        pairs: [
                            { key: '1', left: 'Khu di tích Đền Hùng (Phú Thọ)', answer: 'c' },
                            { key: '2', left: 'Cố đô Hoa Lư (Ninh Bình)', answer: 'a' },
                            { key: '3', left: 'Thánh địa Mỹ Sơn (Quảng Nam)', answer: 'd' },
                            { key: '4', left: 'Văn Miếu – Quốc Tử Giám (Hà Nội)', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'Kinh đô đầu tiên của nhà nước phong kiến tập quyền thời Đinh – Tiền Lê' },
                            { key: 'b', text: 'Trường đại học đầu tiên của nước ta, xây dựng dưới thời Lý' },
                            { key: 'c', text: 'Nơi thờ tự các vua Hùng có công dựng nước Văn Lang' },
                            { key: 'd', text: 'Quần thể đền tháp nổi tiếng của vương quốc Chăm-pa xưa' }
                        ],
                        displayAnswer: '1-c, 2-a, 3-d, 4-b',
                        guidance: 'Gắn từng di tích với triều đại hoặc nền văn hóa lịch sử tương ứng đã học.',
                        solution: '1-c (Đền Hùng — các vua Hùng).<br>2-a (Hoa Lư — Đinh Tiên Hoàng, Lê Hoàn).<br>3-d (Mỹ Sơn — Chăm-pa).<br>4-b (Văn Miếu – Quốc Tử Giám — thời Lý).'
                    },
                    {
                        id: 7,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Địa lí & Lịch sử • Đúng / Sai',
                        prompt: 'Chọn Đ (Đúng) hoặc S (Sai) trước mỗi nhận định sau:',
                        items: [
                            { key: 'a', text: 'Nước ta có mạng lưới sông ngòi dày đặc với nhiều sông lớn và sông nhỏ.', answer: 'Đ' },
                            { key: 'b', text: 'Khoáng sản than đá ở nước ta tập trung nhiều nhất tại tỉnh Quảng Ninh.', answer: 'Đ' },
                            { key: 'c', text: 'Cư dân vương quốc Chăm-pa xưa sinh sống chủ yếu ở vùng núi cao Tây Bắc.', answer: 'S' },
                            { key: 'd', text: 'Dưới triều Trần, nhân dân ta đã ba lần chiến thắng quân xâm lược Mông – Nguyên.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) Đ, c) S, d) Đ',
                        guidance: 'Kiểm tra lại địa bàn sinh sống của vương quốc Chăm-pa (vùng ven biển miền Trung).',
                        solution: 'a) Đúng.<br>b) Đúng.<br>c) Sai (Vương quốc Chăm-pa hình thành và phát triển ở vùng duyên hải miền Trung nước ta).<br>d) Đúng.'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Trận Bạch Đằng năm 938',
                        prompt: 'Chọn từ gợi ý để hoàn thành đoạn tóm tắt về chiến thắng Bạch Đằng năm 938:',
                        wordBank: ['Ngô Quyền', 'cọc gỗ', 'thủy triều', 'độc lập'],
                        segments: [
                            'Năm 938, ',
                            { blank: 0 },
                            ' đã cho quân đóng bãi ',
                            { blank: 1 },
                            ' đầu bịt sắt nhọn dưới lòng sông Bạch Đằng. Lợi dụng lúc nước ',
                            { blank: 2 },
                            ' rút xuống, quân ta phản công tiêu diệt quân Nam Hán, giành lại nền ',
                            { blank: 3 },
                            ' cho đất nước.'
                        ],
                        blanks: [
                            { answer: 'Ngô Quyền', accepted: ['Ngô Quyền', 'ngô quyền'], placeholder: '...' },
                            { answer: 'cọc gỗ', accepted: ['cọc gỗ', 'cọc'], placeholder: '...' },
                            { answer: 'thủy triều', accepted: ['thủy triều', 'thuỷ triều'], placeholder: '...' },
                            { answer: 'độc lập', accepted: ['độc lập'], placeholder: '...' }
                        ],
                        displayAnswer: 'Ngô Quyền • cọc gỗ • thủy triều • độc lập',
                        guidance: 'Nhớ kế sách đánh giặc độc đáo trên sông Bạch Đằng năm 938.',
                        solution: 'Các từ cần điền lần lượt là: Ngô Quyền, cọc gỗ, thủy triều, độc lập.'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Trục thời gian các thắng lợi tiêu biểu',
                        prompt: 'Hoàn thành trục thời gian 4 chiến công chống ngoại xâm tiêu biểu theo thứ tự từ sớm đến muộn:',
                        wordBank: ['Hai Bà Trưng (40)', 'Bạch Đằng (938)', 'Như Nguyệt (1077)', 'Bạch Đằng (1288)'],
                        blanks: [
                            { stepLabel: 'Thế kỉ I', answer: 'Hai Bà Trưng (40)', accepted: ['Hai Bà Trưng (40)', 'Hai Bà Trưng'], placeholder: '...' },
                            { stepLabel: 'Thế kỉ X', answer: 'Bạch Đằng (938)', accepted: ['Bạch Đằng (938)', 'Bạch Đằng 938'], placeholder: '...' },
                            { stepLabel: 'Thời Lý', answer: 'Như Nguyệt (1077)', accepted: ['Như Nguyệt (1077)', 'Như Nguyệt'], placeholder: '...' },
                            { stepLabel: 'Thời Trần', answer: 'Bạch Đằng (1288)', accepted: ['Bạch Đằng (1288)', 'Bạch Đằng 1288'], placeholder: '...' }
                        ],
                        displayAnswer: 'Hai Bà Trưng (40) → Bạch Đằng (938) → Như Nguyệt (1077) → Bạch Đằng (1288)',
                        guidance: 'Sắp xếp theo mốc năm lịch sử tăng dần: 40 → 938 → 1077 → 1288.',
                        solution: 'Trình tự đúng là:<br>Hai Bà Trưng (40) → Bạch Đằng (938) → Như Nguyệt (1077) → Bạch Đằng (1288).'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Vận dụng (30đ)',
                title: 'Phần II: Vận dụng Địa lí & Lịch sử (30 điểm)',
                subtitle: 'Vận dụng hiểu biết về thiên nhiên, truyền thống giữ nước và kiến thức tổng hợp (Câu 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'multi_select',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Vai trò của rừng và sông ngòi',
                        prompt: 'Rừng và sông ngòi có vai trò quan trọng nào đối với tự nhiên và đời sống con người Việt Nam?',
                        options: [
                            { key: 'A', text: 'Sông ngòi bồi đắp phù sa màu mỡ cho đồng bằng và cung cấp nước tưới tiêu, thủy điện.' },
                            { key: 'B', text: 'Rừng giúp điều hòa khí hậu, giữ đất chống xói mòn và hạn chế lũ lụt.' },
                            { key: 'C', text: 'Rừng là môi trường sống của nhiều loài động vật, thực vật quý hiếm.' },
                            { key: 'D', text: 'Rừng và sông ngòi chỉ làm cản trở giao thông, không mang lại lợi ích nào.' }
                        ],
                        answers: ['A', 'B', 'C'],
                        displayAnswer: 'A, B, C',
                        guidance: 'Nhớ các lợi ích to lớn của rừng phòng hộ và hệ thống sông ngòi đối với nông nghiệp, năng lượng và môi trường.',
                        solution: 'Đáp án đúng là A, B và C.<br>Rừng và sông ngòi mang lại nguồn nước, phù sa, năng lượng sạch, điều hòa khí hậu và bảo vệ đa dạng sinh học.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Trách nhiệm với truyền thống & Tổ quốc',
                        prompt: 'Từ truyền thống đấu tranh dựng nước và giữ nước của cha ông, thế hệ học sinh hôm nay cần làm gì để thể hiện lòng yêu nước?',
                        options: [
                            { key: 'A', text: 'Chăm chỉ học tập, rèn luyện đạo đức và tìm hiểu lịch sử, địa lí quê hương.' },
                            { key: 'B', text: 'Biết giữ gìn, bảo vệ các di tích lịch sử, văn hóa và cảnh quan thiên nhiên.' },
                            { key: 'C', text: 'Thờ ơ với các vấn đề bảo vệ môi trường và biển đảo quê hương.' },
                            { key: 'D', text: 'Đoàn kết, yêu thương bạn bè thuộc mọi dân tộc anh em trên khắp đất nước.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Chọn những hành động cụ thể phù hợp với lứa tuổi học sinh tiểu học trong học tập, bảo tồn di sản và đoàn kết.',
                        solution: 'Đáp án đúng là A, B và D.<br>Học tập tốt, bảo tồn di tích văn hóa và sống đoàn kết chính là cách thể hiện tình yêu Tổ quốc thiết thực nhất.'
                    },
                    {
                        id: 12,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Tổng hợp Địa lí & Lịch sử',
                        prompt: 'Điền tên gọi chính xác vào hai câu hỏi tổng hợp sau:',
                        items: [
                            { label: 'a) Vùng biển rộng lớn bao bọc phía Đông và phía Nam nước ta có tên là gì?', blank: 0 },
                            { label: 'b) Tên bài thơ thần bất hủ gắn với chiến công sông Như Nguyệt (1077) của Lý Thường Kiệt là gì?', blank: 1 }
                        ],
                        blanks: [
                            { answer: 'Biển Đông', accepted: ['Biển Đông', 'biển đông'], placeholder: '...' },
                            { answer: 'Nam quốc sơn hà', accepted: ['Nam quốc sơn hà', 'Sông núi nước Nam'], placeholder: '...' }
                        ],
                        displayAnswer: 'a) Biển Đông ; b) Nam quốc sơn hà',
                        guidance: 'a) Vùng biển nơi có hai quần đảo Hoàng Sa và Trường Sa.<br>b) Bài thơ bắt đầu bằng câu "Sông núi nước Nam vua Nam ở...".',
                        solution: 'a) Vùng biển bao bọc phía Đông và phía Nam nước ta là Biển Đông.<br>b) Bài thơ thần bất hủ của Lý Thường Kiệt có tên là Nam quốc sơn hà (Sông núi nước Nam).'
                    }
                ]
            }
        ]
    });
})();
