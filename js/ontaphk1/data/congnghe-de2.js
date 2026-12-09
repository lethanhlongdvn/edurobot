/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Công nghệ - Đề 2 (Theo cấu trúc Ma trận & Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('congnghe', 'de2', {
        subjectId: 'congnghe',
        examId: 'de2',
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Đề kiểm tra tổng hợp Công nghệ 5 HK1: Vai trò công nghệ, Nhà sáng chế, Thiết kế sản phẩm, Điện thoại & Tủ lạnh.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm & Tương tác (70đ)',
                title: 'Phần I: Trắc nghiệm, Nối cột, Đúng/Sai & Quy trình (70 điểm)',
                subtitle: 'Kiểm tra kiến thức cốt lõi về công nghệ, sáng chế, thiết kế và thiết bị gia đình (Câu 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Sản phẩm công nghệ',
                        prompt: 'Nhóm nào dưới đây gồm toàn những sản phẩm công nghệ?',
                        options: [
                            { key: 'A', text: 'Quả táo, con sông, đá cuội' },
                            { key: 'B', text: 'Đèn học, tủ lạnh, điện thoại di động' },
                            { key: 'C', text: 'Cơn mưa, cầu vồng, đám mây' },
                            { key: 'D', text: 'Cây cổ thụ, ngọn núi, ánh nắng' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Sản phẩm công nghệ là những đồ vật, thiết bị do con người sáng tạo và chế tạo ra để phục vụ đời sống.',
                        solution: 'Đáp án đúng là B.<br>Đèn học, tủ lạnh và điện thoại di động đều là các sản phẩm công nghệ do con người tạo ra.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Mặt trái của công nghệ',
                        prompt: 'Việc sử dụng điện thoại hoặc máy tính bảng quá nhiều giờ liên tục trong ngày có thể gây ra tác hại nào?',
                        options: [
                            { key: 'A', text: 'Giúp mắt sáng hơn và ngủ ngon hơn' },
                            { key: 'B', text: 'Gây mỏi mắt, cận thị, giảm vận động thể chất' },
                            { key: 'C', text: 'Tăng cường sức bền cơ bắp nhanh chóng' },
                            { key: 'D', text: 'Giúp tiết kiệm hoàn toàn điện năng trong nhà' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Hãy nhớ lại ảnh hưởng đến thị lực và thói quen vận động khi lạm dụng thiết bị màn hình.',
                        solution: 'Đáp án đúng là B.<br>Lạm dụng thiết bị điện tử gây mỏi mắt, cận thị, đau cổ vai gáy và hạn chế vận động.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Thiết kế sản phẩm',
                        prompt: 'Trước khi tiến hành làm sản phẩm thật, bước vẽ hình dạng, kích thước và ghi chú vật liệu được gọi là bước gì?',
                        options: [
                            { key: 'A', text: 'Quảng cáo sản phẩm' },
                            { key: 'B', text: 'Phác thảo bản thiết kế' },
                            { key: 'C', text: 'Đóng gói sản phẩm' },
                            { key: 'D', text: 'Thanh lí vật liệu' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Phác thảo bản thiết kế)',
                        guidance: 'Bước hình thành ý tưởng trên giấy trước khi làm thử nghiệm gọi là gì?',
                        solution: 'Đáp án đúng là B.<br>Phác thảo bản thiết kế giúp hình dung rõ hình dạng, kích thước và vật liệu trước khi chế tạo.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Sử dụng tủ lạnh',
                        prompt: 'Ngăn đá của tủ lạnh gia đình thường có tác dụng chính là gì?',
                        options: [
                            { key: 'A', text: 'Làm đá viên và bảo quản thịt, cá đông lạnh dài ngày' },
                            { key: 'B', text: 'Giữ ấm cơm canh vừa nấu xong' },
                            { key: 'C', text: 'Rửa sạch rau xanh và trái cây' },
                            { key: 'D', text: 'Sấy khô bát đĩa sau khi rửa' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A',
                        guidance: 'Nhiệt độ ở ngăn đá dưới 0 °C dùng để làm đông hoặc giữ thực phẩm tươi sống lâu ngày.',
                        solution: 'Đáp án đúng là A.<br>Ngăn đá có nhiệt độ thấp (dưới 0 °C) dùng để làm đá và bảo quản thực phẩm đông lạnh.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Số điện thoại khẩn cấp',
                        prompt: 'Khi phát hiện có đám cháy xảy ra và cần báo lực lượng Cảnh sát phòng cháy, chữa cháy, em cần gọi số khẩn cấp nào?',
                        options: [
                            { key: 'A', text: '113' },
                            { key: 'B', text: '114' },
                            { key: 'C', text: '115' },
                            { key: 'D', text: '111' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (114)',
                        guidance: 'Phân biệt các đầu số khẩn cấp ở Việt Nam: Công an (113), Cứu hỏa (114), Cấp cứu y tế (115), Bảo vệ trẻ em (111).',
                        solution: 'Đáp án đúng là B.<br>114 là số điện thoại gọi lực lượng Cảnh sát phòng cháy, chữa cháy và cứu nạn cứu hộ.'
                    },
                    {
                        id: 6,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Nhà sáng chế & Phát minh',
                        prompt: 'Hãy nối tên nhà sáng chế ở Cột A với phát minh nổi tiếng ở Cột B:',
                        leftHeader: 'Cột A (Nhà sáng chế)',
                        rightHeader: 'Cột B (Phát minh tiêu biểu)',
                        pairs: [
                            { key: '1', left: 'Giêm Oát (James Watt)', answer: 'c' },
                            { key: '2', left: 'Tô-mát Ê-đi-xơn (Thomas Edison)', answer: 'a' },
                            { key: '3', left: 'A-lếch-xan-đơ Gra-ham Beo', answer: 'd' },
                            { key: '4', left: 'Anh em nhà Rai (Wright)', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'Hoàn thiện bóng đèn sợi đốt sử dụng lâu dài' },
                            { key: 'b', text: 'Chế tạo chiếc máy bay có động cơ bay thành công' },
                            { key: 'c', text: 'Cải tiến động cơ hơi nước, mở ra thời đại công nghiệp' },
                            { key: 'd', text: 'Phát minh ra chiếc điện thoại đầu tiên' }
                        ],
                        displayAnswer: '1-c, 2-a, 3-d, 4-b',
                        guidance: 'Nhớ lại 4 nhà sáng chế tiêu biểu đã học trong Bài 2 môn Công nghệ 5.',
                        solution: '1-c (Giêm Oát — động cơ hơi nước).<br>2-a (Ê-đi-xơn — bóng đèn sợi đốt).<br>3-d (Gra-ham Beo — điện thoại).<br>4-b (Anh em nhà Rai — máy bay).'
                    },
                    {
                        id: 7,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Điện thoại & Tủ lạnh • Đúng / Sai',
                        prompt: 'Chọn Đ (Đúng) hoặc S (Sai) trước mỗi ý kiến sau:',
                        items: [
                            { key: 'a', text: 'Khi sử dụng điện thoại ở nơi công cộng (bệnh viện, rạp chiếu phim), nên nói nhỏ nhẹ hoặc chuyển sang chế độ rung.', answer: 'Đ' },
                            { key: 'b', text: 'Có thể gọi trêu đùa vào các số điện thoại khẩn cấp 113, 114, 115 để thử máy.', answer: 'S' },
                            { key: 'c', text: 'Nên để thức ăn đang còn nóng hổi cho ngay vào tủ lạnh để giữ được hương vị.', answer: 'S' },
                            { key: 'd', text: 'Cần sắp xếp thực phẩm trong tủ lạnh gọn gàng, có khoảng hở để khí lạnh lưu thông đều.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) S, d) Đ',
                        guidance: 'Chú ý quy tắc an toàn và tiết kiệm điện: không gọi quấy rối số khẩn cấp và phải để thức ăn nguội trước khi cho vào tủ lạnh.',
                        solution: 'a) Đúng.<br>b) Sai (Tuyệt đối không gọi trêu đùa các số khẩn cấp).<br>c) Sai (Cần để thức ăn nguội hẳn rồi đậy kín mới cho vào tủ lạnh).<br>d) Đúng.'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Cấu tạo & Sử dụng tủ lạnh',
                        prompt: 'Chọn từ gợi ý để điền vào đoạn thông tin hướng dẫn bảo quản thực phẩm bằng tủ lạnh:',
                        wordBank: ['ngăn mát', 'ngăn đá', 'đậy kín', 'lãng phí điện'],
                        segments: [
                            'Rau củ quả tươi và thức ăn đã nấu chín dùng trong ngày nên bảo quản ở ',
                            { blank: 0 },
                            ' và cần ',
                            { blank: 1 },
                            ' để tránh lẫn mùi. Thịt cá muốn giữ nhiều ngày cần đặt ở ',
                            { blank: 2 },
                            '. Không mở cửa tủ lạnh quá lâu để tránh ',
                            { blank: 3 },
                            '.'
                        ],
                        blanks: [
                            { answer: 'ngăn mát', accepted: ['ngăn mát'], placeholder: '...' },
                            { answer: 'đậy kín', accepted: ['đậy kín'], placeholder: '...' },
                            { answer: 'ngăn đá', accepted: ['ngăn đá'], placeholder: '...' },
                            { answer: 'lãng phí điện', accepted: ['lãng phí điện'], placeholder: '...' }
                        ],
                        displayAnswer: 'ngăn mát • đậy kín • ngăn đá • lãng phí điện',
                        guidance: 'Phân biệt thực phẩm dùng ngắn ngày (rau củ, đồ chín) với thực phẩm cấp đông dài ngày.',
                        solution: 'Thứ tự điền đúng là: ngăn mát → đậy kín → ngăn đá → lãng phí điện.'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Quy trình thiết kế sản phẩm công nghệ',
                        prompt: 'Hoàn thành sơ đồ 4 bước cơ bản trong quy trình thiết kế một sản phẩm công nghệ:',
                        wordBank: ['Tìm hiểu sản phẩm', 'Vẽ phác thảo', 'Làm sản phẩm mẫu', 'Đánh giá, hoàn thiện'],
                        blanks: [
                            { stepLabel: 'Bước 1', answer: 'Tìm hiểu sản phẩm', accepted: ['Tìm hiểu sản phẩm', 'Hình thành ý tưởng'], placeholder: '...' },
                            { stepLabel: 'Bước 2', answer: 'Vẽ phác thảo', accepted: ['Vẽ phác thảo', 'Phác thảo bản thiết kế'], placeholder: '...' },
                            { stepLabel: 'Bước 3', answer: 'Làm sản phẩm mẫu', accepted: ['Làm sản phẩm mẫu', 'Chế tạo sản phẩm mẫu'], placeholder: '...' },
                            { stepLabel: 'Bước 4', answer: 'Đánh giá, hoàn thiện', accepted: ['Đánh giá, hoàn thiện', 'Thử nghiệm và đánh giá'], placeholder: '...' }
                        ],
                        displayAnswer: 'Tìm hiểu sản phẩm → Vẽ phác thảo → Làm sản phẩm mẫu → Đánh giá, hoàn thiện',
                        guidance: 'Từ bước xác định nhu cầu ban đầu → vẽ thiết kế → chế tạo thử → kiểm tra và chỉnh sửa.',
                        solution: 'Quy trình thiết kế sản phẩm gồm 4 bước:<br>Tìm hiểu sản phẩm → Vẽ phác thảo → Làm sản phẩm mẫu → Đánh giá, hoàn thiện.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Vận dụng (30đ)',
                title: 'Phần II: Vận dụng thực tế (30 điểm)',
                subtitle: 'Xử lí các tình huống sử dụng thiết bị công nghệ an toàn, tiết kiệm và rèn luyện phẩm chất sáng chế (Câu 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'multi_select',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Sử dụng điện thoại an toàn & lịch sự',
                        prompt: 'Những việc nào em NÊN làm khi sử dụng điện thoại trong đời sống hằng ngày?',
                        options: [
                            { key: 'A', text: 'Ghi nhớ số điện thoại người thân và các đầu số khẩn cấp 113, 114, 115.' },
                            { key: 'B', text: 'Nói chuyện lễ phép, rõ ràng, ngắn gọn khi gọi điện cho người khác.' },
                            { key: 'C', text: 'Vừa cắm sạc pin điện thoại vừa chơi trò chơi liên tục nhiều giờ.' },
                            { key: 'D', text: 'Xin phép người lớn trước khi sử dụng điện thoại và không nghe theo lời người lạ trên mạng.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Loại trừ thói quen gây nguy hiểm cháy nổ hoặc mất an toàn khi sạc pin.',
                        solution: 'Đáp án đúng là A, B và D.<br>Tuyệt đối không vừa sạc pin vừa sử dụng điện thoại vì dễ gây nóng máy, chai pin hoặc nguy hiểm cháy nổ.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Tiết kiệm điện & An toàn với tủ lạnh',
                        prompt: 'Khi gia đình sử dụng tủ lạnh, những cách làm nào giúp bảo quản thực phẩm an toàn và tiết kiệm điện năng?',
                        options: [
                            { key: 'A', text: 'Đặt tủ lạnh ở nơi thoáng mát, cách tường một khoảng nhất định, tránh ánh nắng trực tiếp.' },
                            { key: 'B', text: 'Kiểm tra giăng cao su cửa tủ để đảm bảo cửa luôn đóng khít.' },
                            { key: 'C', text: 'Chất kín thực phẩm sát vách tủ lạnh không chừa khe hở nào.' },
                            { key: 'D', text: 'Thường xuyên kiểm tra hạn sử dụng và vệ sinh tủ lạnh sạch sẽ.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Nếu chất quá đầy kín không còn khe hở thì luồng khí lạnh có lưu thông được không? Hãy chọn các giải pháp hợp lí.',
                        solution: 'Đáp án đúng là A, B và D.<br>Đặt tủ nơi thoáng, giữ cửa kín và vệ sinh định kì giúp tủ lạnh làm lạnh hiệu quả, an toàn và tiết kiệm điện.'
                    },
                    {
                        id: 12,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Phẩm chất nhà sáng chế',
                        prompt: 'Qua câu chuyện về các nhà sáng chế nổi tiếng, em học được những phẩm chất quý báu nào cần có để sáng tạo ra sản phẩm có ích?',
                        options: [
                            { key: 'A', text: 'Ham học hỏi, giàu trí tò mò khoa học và chịu khó quan sát thực tế.' },
                            { key: 'B', text: 'Kiên trì, không nản lòng trước những lần thất bại khi thử nghiệm.' },
                            { key: 'C', text: 'Bỏ cuộc ngay nếu lần thử đầu tiên chưa thành công.' },
                            { key: 'D', text: 'Cẩn thận ghi chép, sẵn sàng cải tiến để sản phẩm ngày càng tốt hơn.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Nhớ lại hành trình kiên trì hàng nghìn lần thử nghiệm của Ê-đi-xơn hay anh em nhà Rai.',
                        solution: 'Đáp án đúng là A, B và D.<br>Sự tò mò khoa học, lòng kiên trì vượt qua thất bại và tinh thần luôn cải tiến là chìa khóa thành công của mọi nhà sáng chế.'
                    }
                ]
            }
        ]
    });
})();
