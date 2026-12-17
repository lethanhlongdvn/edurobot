/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Khoa học - Đề 3 (Theo cấu trúc Ma trận & Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('khoahoc', 'de3', {
        subjectId: 'khoahoc',
        examId: 'de3',
        title: 'Đề 3',
        shortTitle: 'Đề 3',
        subtitle: 'Đề kiểm tra tổng hợp số 3 (Chất, Năng lượng, Thực vật & Động vật): Trắc nghiệm, Nối cột, Điền từ, Đ/S, Sơ đồ & Vận dụng.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm & Tương tác (70đ)',
                title: 'Phần I: Trắc nghiệm, Nối cột, Điền từ & Sơ đồ (70 điểm)',
                subtitle: 'Kiểm tra toàn diện kiến thức 3 chủ đề Học kì 1 (Câu 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Chất • Xói mòn đất',
                        prompt: 'Nguyên nhân chính dẫn đến hiện tượng xói mòn đất ở vùng đồi núi là gì?',
                        options: [
                            { key: 'A', text: 'Trồng nhiều cây xanh phủ kín mặt đất' },
                            { key: 'B', text: 'Chặt phá rừng bừa bãi làm đất trống, kết hợp mưa lớn và gió mạnh' },
                            { key: 'C', text: 'Làm ruộng bậc thang trên sườn dốc' },
                            { key: 'D', text: 'Bón phân hữu cơ và tưới nước vừa đủ cho cây' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Khi không có lớp rễ cây che phủ và giữ đất, mưa lớn từ trên dốc chảy xuống sẽ cuốn trôi lớp đất màu trên bề mặt.',
                        solution: 'Đáp án đúng là B.<br>Việc chặt phá rừng làm đất trống trọc kết hợp với mưa lớn, gió mạnh gây xói mòn và rửa trôi đất.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Chất • Biến đổi hoá học',
                        prompt: 'Hiện tượng nào dưới đây là sự biến đổi hoá học (tạo thành chất mới)?',
                        options: [
                            { key: 'A', text: 'Nước đá tan chảy thành nước lỏng' },
                            { key: 'B', text: 'Xé tờ giấy thành nhiều mảnh nhỏ' },
                            { key: 'C', text: 'Đốt một mẩu giấy biến thành tro và khói' },
                            { key: 'D', text: 'Hoà tan muối ăn vào trong nước' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C',
                        guidance: 'Biến đổi hoá học làm chất ban đầu biến thành chất khác có tính chất mới, không giữ nguyên bản chất cũ.',
                        solution: 'Đáp án đúng là C.<br>Khi đốt giấy, giấy cháy tạo thành tro và khí mới nên đây là biến đổi hoá học.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Năng lượng • Mạch điện',
                        prompt: 'Trong mạch điện thắp sáng đơn giản, bộ phận nào có vai trò đóng hoặc ngắt dòng điện chạy qua bóng đèn?',
                        options: [
                            { key: 'A', text: 'Pin (nguồn điện)' },
                            { key: 'B', text: 'Công tắc' },
                            { key: 'C', text: 'Vỏ nhựa bọc ngoài' },
                            { key: 'D', text: 'Đui đèn' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Công tắc)',
                        guidance: 'Khi em bật hoặc tắt đèn học, em đang tác động vào bộ phận nào của mạch điện?',
                        solution: 'Đáp án đúng là B.<br>Công tắc dùng để đóng mạch (cho dòng điện chạy qua làm đèn sáng) hoặc ngắt mạch (tắt đèn).'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Năng lượng • Năng lượng sạch',
                        prompt: 'Nhóm nào dưới đây gồm toàn các nguồn năng lượng sạch, có thể tái tạo trong tự nhiên?',
                        options: [
                            { key: 'A', text: 'Than đá, dầu mỏ, khí đốt tự nhiên' },
                            { key: 'B', text: 'Năng lượng mặt trời, năng lượng gió, năng lượng nước chảy' },
                            { key: 'C', text: 'Xăng, dầu hỏa, củi khô' },
                            { key: 'D', text: 'Dầu diezen, than bùn, khí ga' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Phân biệt nguồn năng lượng tái tạo sạch từ thiên nhiên với năng lượng chất đốt hóa thạch.',
                        solution: 'Đáp án đúng là B.<br>Mặt trời, gió và nước chảy là các nguồn năng lượng sạch, tái tạo trong tự nhiên.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Chủ đề Chất • Tách chất',
                        prompt: 'Để tách cát sạch ra khỏi hỗn hợp nước và cát một cách nhanh và hiệu quả nhất, em nên dùng cách nào?',
                        options: [
                            { key: 'A', text: 'Dùng nam châm hút cát' },
                            { key: 'B', text: 'Để lắng rồi gạn nước hoặc dùng giấy lọc/phễu lọc' },
                            { key: 'C', text: 'Khuấy đều liên tục bằng thìa' },
                            { key: 'D', text: 'Bỏ thêm đường vào hỗn hợp' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Cát là chất rắn không tan trong nước và có kích thước hạt đủ lớn để giữ lại trên màng lọc.',
                        solution: 'Đáp án đúng là B.<br>Cát không tan trong nước nên ta để lắng gạn hoặc lọc qua phễu có giấy lọc/vải sạch để giữ cát lại.'
                    },
                    {
                        id: 6,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Chủ đề Thực vật • Sự thụ phấn',
                        prompt: 'Chọn từ gợi ý để điền vào chỗ trống mô tả quá trình thụ phấn của thực vật có hoa:',
                        wordBank: ['nhị hoa', 'đầu nhụy', 'côn trùng', 'gió'],
                        segments: [
                            'Thụ phấn là hiện tượng hạt phấn từ ',
                            { blank: 0 },
                            ' tiếp xúc lên ',
                            { blank: 1 },
                            '. Hoa có màu sắc sặc sỡ hoặc hương thơm thường thụ phấn nhờ ',
                            { blank: 2 },
                            ' (như ong, bướm); còn nhiều loài hoa không có màu sắc đẹp thường thụ phấn nhờ ',
                            { blank: 3 },
                            '.'
                        ],
                        blanks: [
                            { answer: 'nhị hoa', accepted: ['nhị hoa', 'nhị'], placeholder: '...' },
                            { answer: 'đầu nhụy', accepted: ['đầu nhụy', 'nhụy hoa', 'nhụy'], placeholder: '...' },
                            { answer: 'côn trùng', accepted: ['côn trùng', 'sâu bọ'], placeholder: '...' },
                            { answer: 'gió', accepted: ['gió'], placeholder: '...' }
                        ],
                        displayAnswer: 'nhị hoa → đầu nhụy → côn trùng → gió',
                        guidance: 'Nhớ bộ phận sinh dục đực tạo ra hạt phấn, bộ phận tiếp nhận hạt phấn và hai tác nhân tự nhiên giúp hoa thụ phấn.',
                        solution: 'Thứ tự điền đúng là: nhị hoa → đầu nhụy → côn trùng → gió.'
                    },
                    {
                        id: 7,
                        type: 'match',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Chủ đề Chất • Tách chất & Biến đổi',
                        prompt: 'Hãy nối mỗi hiện tượng/công việc ở Cột A với giải thích đúng ở Cột B:',
                        leftHeader: 'Cột A (Hiện tượng / Cách làm)',
                        rightHeader: 'Cột B (Giải thích khoa học)',
                        pairs: [
                            { key: '1', left: 'Làm muối từ nước biển dưới nắng gió', answer: 'c' },
                            { key: '2', left: 'Dùng nam châm tách mạt sắt khỏi cát', answer: 'a' },
                            { key: '3', left: 'Đinh sắt để lâu ngoài trời ẩm bị gỉ nâu', answer: 'd' },
                            { key: '4', left: 'Nước lỏng đun sôi bốc hơi thành hơi nước', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'Tách chất bằng tính chất bị nam châm hút của sắt' },
                            { key: 'b', text: 'Biến đổi trạng thái từ thể lỏng sang thể khí' },
                            { key: 'c', text: 'Làm bay hơi nước để thu lại muối kết tinh' },
                            { key: 'd', text: 'Biến đổi hoá học tạo thành gỉ sắt mới' }
                        ],
                        displayAnswer: '1-c, 2-a, 3-d, 4-b',
                        guidance: 'Phân biệt phương pháp tách chất (làm bay hơi, dùng nam châm) với biến đổi trạng thái và biến đổi hoá học.',
                        solution: '1-c (làm muối: bay hơi nước).<br>2-a (nam châm hút mạt sắt).<br>3-d (gỉ sắt: biến đổi hoá học).<br>4-b (sôi bốc hơi: biến đổi trạng thái).'
                    },
                    {
                        id: 8,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Năng lượng & Sinh vật • Đúng / Sai',
                        prompt: 'Chọn Đ (Đúng) hoặc S (Sai) trước mỗi nhận định sau:',
                        items: [
                            { key: 'a', text: 'Mạch điện kín có nguồn điện và dây dẫn liền mạch sẽ làm bóng đèn phát sáng.', answer: 'Đ' },
                            { key: 'b', text: 'Các nguồn năng lượng chất đốt như than đá, dầu mỏ là vô tận, không bao giờ cạn kiệt.', answer: 'S' },
                            { key: 'c', text: 'Gà, vịt, rùa, cá chép là những loài động vật sinh sản bằng cách đẻ trứng.', answer: 'Đ' },
                            { key: 'd', text: 'Hợp tử ở thực vật có hoa phát triển bên ngoài hạt và không cần nước để nảy mầm.', answer: 'S' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) Đ, d) S',
                        guidance: 'Chú ý trữ lượng của nhiên liệu hóa thạch và điều kiện cần thiết (nước, nhiệt độ, không khí) để hạt nảy mầm.',
                        solution: 'a) Đúng.<br>b) Sai (Than đá, dầu mỏ là nguồn năng lượng có hạn, có thể cạn kiệt).<br>c) Đúng.<br>d) Sai (Hạt nảy mầm cần đủ độ ẩm/nước, không khí và nhiệt độ thích hợp).'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Vòng đời phát triển của ếch',
                        prompt: 'Hoàn thành sơ đồ 4 giai đoạn chính trong vòng đời phát triển của ếch:',
                        wordBank: ['Trứng', 'Nòng nọc', 'Nòng nọc mọc chân', 'Ếch trưởng thành'],
                        blanks: [
                            { stepLabel: 'Giai đoạn 1', answer: 'Trứng', accepted: ['Trứng'], placeholder: '...' },
                            { stepLabel: 'Giai đoạn 2', answer: 'Nòng nọc', accepted: ['Nòng nọc'], placeholder: '...' },
                            { stepLabel: 'Giai đoạn 3', answer: 'Nòng nọc mọc chân', accepted: ['Nòng nọc mọc chân', 'Nòng nọc có chân'], placeholder: '...' },
                            { stepLabel: 'Giai đoạn 4', answer: 'Ếch trưởng thành', accepted: ['Ếch trưởng thành', 'Ếch'], placeholder: '...' }
                        ],
                        displayAnswer: 'Trứng → Nòng nọc → Nòng nọc mọc chân → Ếch trưởng thành',
                        guidance: 'Ếch đẻ trứng dưới nước, trứng nở thành con vật bơi bằng đuôi, sau đó mọc dần chân và rụng đuôi thành ếch.',
                        solution: 'Vòng đời phát triển của ếch gồm:<br>Trứng → Nòng nọc → Nòng nọc mọc chân → Ếch trưởng thành.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Vận dụng (30đ)',
                title: 'Phần II: Vận dụng thực tế (30 điểm)',
                subtitle: 'Giải quyết tình huống về sử dụng chất đốt an toàn, chống xói mòn đất và bảo vệ đa dạng sinh vật (Câu 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'multi_select',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'An toàn khi dùng chất đốt',
                        prompt: 'Để phòng tránh cháy nổ và ngộ độc khí khi sử dụng năng lượng chất đốt (bếp ga, bếp than, củi), cần thực hiện những việc nào?',
                        options: [
                            { key: 'A', text: 'Khóa van bình ga ngay sau khi đun nấu xong và kiểm tra dây dẫn ga định kì.' },
                            { key: 'B', text: 'Không đặt các vật dễ cháy (giấy, vải, bình xịt) gần bếp đang đun.' },
                            { key: 'C', text: 'Đốt bếp than tổ ong trong phòng ngủ đóng kín cửa vào mùa đông.' },
                            { key: 'D', text: 'Giữ khu vực đun nấu thông thoáng, có sự giám sát của người lớn.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Đốt than trong phòng kín dễ sinh khí độc gây ngạt thở rất nguy hiểm. Hãy chọn các biện pháp đảm bảo thông thoáng và phòng cháy.',
                        solution: 'Đáp án đúng là A, B và D.<br>Khóa van ga sau khi dùng, để xa vật dễ cháy và đảm bảo thông thoáng giúp phòng tránh cháy nổ và ngộ độc khí.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Chống xói mòn đất dốc',
                        prompt: 'Ở các vùng đồi núi, đất dốc, những biện pháp nào giúp hạn chế hiệu quả tình trạng xói mòn đất?',
                        options: [
                            { key: 'A', text: 'Trồng cây gây rừng, phủ xanh đất trống đồi trọc.' },
                            { key: 'B', text: 'Làm ruộng bậc thang để giữ nước và giảm dòng chảy xói mòn.' },
                            { key: 'C', text: 'Phá bỏ thảm thực vật tự nhiên để mưa cuốn trôi lớp đất mặt.' },
                            { key: 'D', text: 'Trồng cây theo đường đồng mức kết hợp xen canh cây che phủ đất.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Chọn các phương pháp canh tác và trồng rừng giúp giữ nước và giữ chặt lớp đất màu trên sườn dốc.',
                        solution: 'Đáp án đúng là A, B và D.<br>Trồng rừng, làm ruộng bậc thang và trồng cây theo đường đồng mức giúp giữ đất và giảm tốc độ dòng chảy nước mưa.'
                    },
                    {
                        id: 12,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Bảo vệ thực vật & động vật',
                        prompt: 'Học sinh lớp 5 có thể làm những việc thiết thực nào để góp phần bảo vệ thực vật và động vật xung quanh mình?',
                        options: [
                            { key: 'A', text: 'Trồng và chăm sóc cây xanh ở sân trường, vườn nhà.' },
                            { key: 'B', text: 'Không bẻ cành, ngắt hoa bừa bãi và không săn bắt, trêu chọc động vật hoang dã.' },
                            { key: 'C', text: 'Xả rác nhựa ra sông hồ nơi cá và sinh vật thủy sinh sinh sống.' },
                            { key: 'D', text: 'Giữ gìn vệ sinh môi trường sống và nhắc nhở mọi người cùng bảo vệ thiên nhiên.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Chọn những hành động thân thiện với cây xanh, vật nuôi và môi trường sống tự nhiên.',
                        solution: 'Đáp án đúng là A, B và D.<br>Chăm sóc cây xanh, bảo vệ động vật và giữ sạch môi trường giúp duy trì sự sống phong phú của tự nhiên.'
                    }
                ]
            }
        ]
    });
})();
