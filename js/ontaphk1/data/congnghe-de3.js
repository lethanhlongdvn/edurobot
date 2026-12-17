/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Công nghệ - Đề 3 (Theo cấu trúc Ma trận & Đề kiểm tra Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('congnghe', 'de3', {
        subjectId: 'congnghe',
        examId: 'de3',
        title: 'Đề 3',
        shortTitle: 'Đề 3',
        subtitle: 'Đề kiểm tra tổng hợp số 3: Công nghệ & Đời sống, Thiết kế sản phẩm, Đầu số khẩn cấp, Điện thoại & Tủ lạnh.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm & Tương tác (70đ)',
                title: 'Phần I: Trắc nghiệm, Nối cột, Đúng/Sai & Quy trình (70 điểm)',
                subtitle: 'Ôn tập kiến thức trọng tâm môn Công nghệ lớp 5 Học kì 1 (Câu 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Vai trò của công nghệ',
                        prompt: 'Sản phẩm công nghệ nào dưới đây giúp ích trực tiếp cho việc học tập trực tuyến và tìm kiếm tài liệu của học sinh?',
                        options: [
                            { key: 'A', text: 'Bình tưới cây tự động' },
                            { key: 'B', text: 'Máy tính có kết nối internet' },
                            { key: 'C', text: 'Nồi cơm điện' },
                            { key: 'D', text: 'Máy hút bụi' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Chọn thiết bị dùng để học trực tuyến, xem bài giảng và tra cứu thông tin.',
                        solution: 'Đáp án đúng là B.<br>Máy tính có kết nối internet là công cụ công nghệ hỗ trợ học tập và tìm kiếm tài liệu hiệu quả.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Sử dụng điện thoại',
                        prompt: 'Khi muốn thực hiện cuộc gọi bằng điện thoại di động, bước đầu tiên em cần làm là gì?',
                        options: [
                            { key: 'A', text: 'Tắt nguồn điện thoại ngay lập tức' },
                            { key: 'B', text: 'Mở khóa màn hình và mở ứng dụng Điện thoại (biểu tượng ống nghe)' },
                            { key: 'C', text: 'Cắm dây sạc vào ổ điện trước khi nói chuyện' },
                            { key: 'D', text: 'Tháo sim ra khỏi khay máy' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Nhớ thao tác cơ bản để mở màn hình và chọn biểu tượng gọi điện trên điện thoại.',
                        solution: 'Đáp án đúng là B.<br>Trước tiên cần mở khóa màn hình, chọn biểu tượng Điện thoại, rồi nhập số hoặc chọn tên trong danh bạ.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Sử dụng tủ lạnh',
                        prompt: 'Núm vặn hoặc bảng điều khiển nhiệt độ bên trong tủ lạnh dùng để làm gì?',
                        options: [
                            { key: 'A', text: 'Hâm nóng thức ăn trong tủ lạnh' },
                            { key: 'B', text: 'Điều chỉnh mức độ làm lạnh phù hợp với lượng thực phẩm' },
                            { key: 'C', text: 'Phát nhạc khi mở cửa tủ' },
                            { key: 'D', text: 'Tự động nấu chín rau củ' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Tên gọi "bảng điều chỉnh nhiệt độ" nói lên đúng chức năng tăng hoặc giảm độ lạnh của tủ.',
                        solution: 'Đáp án đúng là B.<br>Bộ phận điều chỉnh nhiệt độ giúp cài đặt độ lạnh phù hợp với lượng thực phẩm bảo quản và giúp tiết kiệm điện.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Thiết kế sản phẩm thủ công',
                        prompt: 'Khi tự thiết kế một sản phẩm đơn giản như giá đỡ điện thoại hoặc nhà đồ chơi cho trẻ em, nên ưu tiên vật liệu nào sau đây?',
                        options: [
                            { key: 'A', text: 'Vật liệu dễ tìm, an toàn, có thể tái chế như bìa cứng, que kem gỗ' },
                            { key: 'B', text: 'Thủy tinh sắc nhọn dễ vỡ' },
                            { key: 'C', text: 'Hóa chất độc hại khó bảo quản' },
                            { key: 'D', text: 'Các thanh sắt nặng không cắt ghép được' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A',
                        guidance: 'Chọn vật liệu vừa an toàn với học sinh, vừa thân thiện môi trường và dễ cắt dán.',
                        solution: 'Đáp án đúng là A.<br>Bìa các-tông, que gỗ, chai nhựa sạch... vừa an toàn, dễ gia công vừa giúp tái chế bảo vệ môi trường.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Số điện thoại khẩn cấp',
                        prompt: 'Khi gặp người bị tai nạn giao thông hoặc đột ngột ốm nặng cần xe cấp cứu y tế, em hãy gọi đến số điện thoại khẩn cấp nào?',
                        options: [
                            { key: 'A', text: '113' },
                            { key: 'B', text: '114' },
                            { key: 'C', text: '115' },
                            { key: 'D', text: '111' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (115)',
                        guidance: 'Phân biệt với số Công an (113), Cứu hỏa (114) và Tổng đài Bảo vệ trẻ em (111).',
                        solution: 'Đáp án đúng là C.<br>115 là số điện thoại gọi lực lượng cấp cứu y tế khẩn cấp trên toàn quốc.'
                    },
                    {
                        id: 6,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Các đầu số khẩn cấp Việt Nam',
                        prompt: 'Hãy nối mỗi đầu số điện thoại khẩn cấp ở Cột A với lực lượng hỗ trợ tương ứng ở Cột B:',
                        leftHeader: 'Cột A (Đầu số khẩn cấp)',
                        rightHeader: 'Cột B (Chức năng hỗ trợ)',
                        pairs: [
                            { key: '1', left: 'Số 111', answer: 'd' },
                            { key: '2', left: 'Số 113', answer: 'a' },
                            { key: '3', left: 'Số 114', answer: 'b' },
                            { key: '4', left: 'Số 115', answer: 'c' }
                        ],
                        options: [
                            { key: 'a', text: 'Công an — phản ứng nhanh về an ninh trật tự' },
                            { key: 'b', text: 'Cảnh sát phòng cháy, chữa cháy và cứu nạn cứu hộ' },
                            { key: 'c', text: 'Cấp cứu y tế khẩn cấp' },
                            { key: 'd', text: 'Tổng đài quốc gia bảo vệ trẻ em' }
                        ],
                        displayAnswer: '1-d, 2-a, 3-b, 4-c',
                        guidance: 'Ghi nhớ chính xác 4 đầu số khẩn cấp miễn phí 24/7 tại Việt Nam: 111, 113, 114, 115.',
                        solution: '1-d (111: Bảo vệ trẻ em).<br>2-a (113: Công an).<br>3-b (114: Cứu hỏa).<br>4-c (115: Cấp cứu y tế).'
                    },
                    {
                        id: 7,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Kiến thức Công nghệ • Đúng / Sai',
                        prompt: 'Chọn Đ (Đúng) hoặc S (Sai) trước mỗi phát biểu sau:',
                        items: [
                            { key: 'a', text: 'Bản thiết kế giúp người chế tạo ước lượng được vật liệu, dụng cụ và kích thước sản phẩm.', answer: 'Đ' },
                            { key: 'b', text: 'Trong quá trình sử dụng công nghệ, mặt trái là có thể gây lệ thuộc thiết bị và giảm giao tiếp trực tiếp.', answer: 'Đ' },
                            { key: 'c', text: 'Có thể dùng dao nhọn cạy mạnh lớp tuyết bám trên dàn lạnh của tủ lạnh đang cắm điện.', answer: 'S' },
                            { key: 'd', text: 'Các sản phẩm công nghệ luôn cần được con người cải tiến để tiện ích và an toàn hơn.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) Đ, c) S, d) Đ',
                        guidance: 'Lưu ý quy tắc an toàn khi xả tuyết hoặc vệ sinh tủ lạnh: phải rút phích cắm điện và không dùng vật sắc nhọn chọc vào dàn lạnh.',
                        solution: 'a) Đúng.<br>b) Đúng.<br>c) Sai (Không dùng vật sắc nhọn cạy tuyết vì dễ làm thủng ống dẫn khí làm lạnh và gây nguy hiểm về điện).<br>d) Đúng.'
                    },
                    {
                        id: 8,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'An toàn sử dụng điện thoại',
                        prompt: 'Chọn từ gợi ý để điền vào đoạn hướng dẫn sử dụng điện thoại thông minh an toàn và bảo vệ sức khỏe:',
                        wordBank: ['mật khẩu', 'người lạ', 'thời gian', 'khoảng cách'],
                        segments: [
                            'Khi dùng điện thoại thông minh, cần đặt ',
                            { blank: 0 },
                            ' để bảo vệ thông tin cá nhân và không chia sẻ ảnh riêng tư cho ',
                            { blank: 1 },
                            '. Học sinh cần giới hạn ',
                            { blank: 2 },
                            ' sử dụng mỗi ngày và giữ đúng ',
                            { blank: 3 },
                            ' từ mắt tới màn hình để tránh cận thị.'
                        ],
                        blanks: [
                            { answer: 'mật khẩu', accepted: ['mật khẩu'], placeholder: '...' },
                            { answer: 'người lạ', accepted: ['người lạ'], placeholder: '...' },
                            { answer: 'thời gian', accepted: ['thời gian'], placeholder: '...' },
                            { answer: 'khoảng cách', accepted: ['khoảng cách'], placeholder: '...' }
                        ],
                        displayAnswer: 'mật khẩu • người lạ • thời gian • khoảng cách',
                        guidance: 'Đọc kĩ ngữ cảnh bảo mật thông tin và bảo vệ thị lực khi xem màn hình.',
                        solution: 'Thứ tự điền đúng là: mật khẩu → người lạ → thời gian → khoảng cách.'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Quy trình gọi báo khẩn cấp',
                        prompt: 'Hoàn thành sơ đồ 4 bước thực hiện cuộc gọi báo khẩn cấp (113, 114, 115) khi có tình huống nguy hiểm:',
                        wordBank: ['Bấm số khẩn cấp', 'Nói rõ sự việc', 'Cung cấp địa chỉ', 'Làm theo hướng dẫn'],
                        blanks: [
                            { stepLabel: 'Bước 1', answer: 'Bấm số khẩn cấp', accepted: ['Bấm số khẩn cấp', 'Gọi số khẩn cấp'], placeholder: '...' },
                            { stepLabel: 'Bước 2', answer: 'Nói rõ sự việc', accepted: ['Nói rõ sự việc', 'Nói rõ tình huống'], placeholder: '...' },
                            { stepLabel: 'Bước 3', answer: 'Cung cấp địa chỉ', accepted: ['Cung cấp địa chỉ', 'Báo địa điểm'], placeholder: '...' },
                            { stepLabel: 'Bước 4', answer: 'Làm theo hướng dẫn', accepted: ['Làm theo hướng dẫn', 'Nghe hướng dẫn'], placeholder: '...' }
                        ],
                        displayAnswer: 'Bấm số khẩn cấp → Nói rõ sự việc → Cung cấp địa chỉ → Làm theo hướng dẫn',
                        guidance: 'Khi báo tin khẩn cấp: trước hết bấm đúng số → báo rõ chuyện gì đang xảy ra → báo nơi xảy ra → lắng nghe và làm theo chỉ dẫn của tổng đài viên.',
                        solution: 'Quy trình 4 bước đúng:<br>Bấm số khẩn cấp → Nói rõ sự việc → Cung cấp địa chỉ → Làm theo hướng dẫn.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Vận dụng (30đ)',
                title: 'Phần II: Vận dụng thực tế (30 điểm)',
                subtitle: 'Xử lí tình huống sử dụng điện thoại, đánh giá sản phẩm thiết kế và xử lí sự cố tủ lạnh (Câu 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'multi_select',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Ứng xử văn minh khi dùng điện thoại',
                        prompt: 'Những hành vi nào thể hiện sự văn minh, an toàn khi sử dụng điện thoại và mạng internet?',
                        options: [
                            { key: 'A', text: 'Tắt chuông hoặc chuyển sang chế độ im lặng khi vào lớp học, thư viện, rạp chiếu phim.' },
                            { key: 'B', text: 'Nói lời cảm ơn, xin lỗi lịch sự; không nhắn tin trêu chọc hay nói xấu người khác.' },
                            { key: 'C', text: 'Chụp ảnh hoặc quay video người khác khi chưa được đồng ý rồi đăng lên mạng.' },
                            { key: 'D', text: 'Báo ngay cho bố mẹ hoặc thầy cô khi gặp tin nhắn đe dọa, lừa đảo từ số lạ.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Chọn các hành vi tôn trọng không gian chung, tôn trọng quyền riêng tư của người khác và giữ an toàn cho bản thân.',
                        solution: 'Đáp án đúng là A, B và D.<br>Không được tự ý quay chụp người khác khi chưa được phép; luôn giữ thái độ lịch sự và nhờ người lớn hỗ trợ khi gặp tin nhắn lạ.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Đánh giá sản phẩm tự thiết kế',
                        prompt: 'Khi hoàn thành sản phẩm mẫu (ví dụ: chiếc giá đỡ điện thoại bằng bìa cứng), em dựa vào những tiêu chí nào để đánh giá sản phẩm đạt yêu cầu?',
                        options: [
                            { key: 'A', text: 'Sản phẩm chắc chắn, đứng vững và đỡ được điện thoại đúng như mục tiêu thiết kế.' },
                            { key: 'B', text: 'Hình dáng cân đối, bề mặt sạch đẹp, không có cạnh sắc gây nguy hiểm khi sử dụng.' },
                            { key: 'C', text: 'Dễ sử dụng, tiết kiệm vật liệu và đúng với bản phác thảo ban đầu.' },
                            { key: 'D', text: 'Làm càng tốn nhiều vật liệu đắt tiền càng tốt, không cần giữ được điện thoại.' }
                        ],
                        answers: ['A', 'B', 'C'],
                        displayAnswer: 'A, B, C',
                        guidance: 'Đánh giá sản phẩm công nghệ cần xét đến tính năng sử dụng, độ chắc chắn, thẩm mỹ, an toàn và tiết kiệm.',
                        solution: 'Đáp án đúng là A, B và C.<br>Một sản phẩm thiết kế tốt cần hoạt động đúng công dụng, chắc chắn, an toàn, đẹp mắt và tiết kiệm.'
                    },
                    {
                        id: 12,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Xử lí tình huống sử dụng tủ lạnh',
                        prompt: 'Nếu phát hiện tủ lạnh gia đình bỗng dưng bị mất điện hoặc cửa tủ khép không kín, em nên làm những việc nào?',
                        options: [
                            { key: 'A', text: 'Kiểm tra xem có thực phẩm hay hộp đồ nào kẹt làm cửa tủ không đóng khít được không.' },
                            { key: 'B', text: 'Hạn chế mở cửa tủ lạnh khi đang mất điện để giữ hơi lạnh bên trong được lâu hơn.' },
                            { key: 'C', text: 'Mở toang cửa tủ lạnh ra cho thoáng khi mất điện.' },
                            { key: 'D', text: 'Báo cho người lớn kiểm tra ổ cắm, nguồn điện hoặc giăng cao su cửa tủ.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Khi mất điện, nếu đóng kín cửa thì tủ lạnh vẫn giữ được độ lạnh trong nhiều giờ giúp thực phẩm không bị hỏng.',
                        solution: 'Đáp án đúng là A, B và D.<br>Kiểm tra vật cản ở cửa tủ, hạn chế mở cửa khi mất điện và báo người lớn kiểm tra giúp bảo vệ tủ và thực phẩm.'
                    }
                ]
            }
        ]
    });
})();
