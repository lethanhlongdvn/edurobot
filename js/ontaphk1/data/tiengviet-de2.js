/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Tiếng Việt - Đề 2 (Theo cấu trúc Đề kiểm tra Đọc hiểu & Luyện từ và câu + Tập làm văn Cuối HK1)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    const READING_PASSAGE = `NHÀ SÁNG CHẾ NHỎ BÊN ĐÈN DẦU

Hồi nhỏ, cậu bé Minh sống ở một vùng quê ven biển thường mất điện vào những đêm gió lớn. Trong khi bạn bè mau chóng chìm vào giấc ngủ, Minh lại thích ngồi bên ngọn đèn dầu leo lét để đọc những cuốn sách cũ về máy móc và điện năng. Cậu cẩn thận ghi chép từng câu hỏi vào cuốn sổ tay sờn gáy, ước mơ một ngày nào đó có thể tự tay chế tạo ra chiếc đèn chạy bằng sức gió cho cả xóm nghèo.

Thấy con say mê nhưng thiếu dụng cụ, bố Minh tìm những đoạn dây đồng, bánh răng cũ ở xưởng sửa xe mang về cho cậu tập lắp ráp. Không ít lần cánh quạt gỗ bị gãy hoặc mô-tơ nhỏ không quay, Minh buồn nhưng không bỏ cuộc. Cậu kiên trì thử lại, điều chỉnh từng góc cánh quạt và ghi chú cẩn thận những điều rút ra sau mỗi lần thất bại.

Sau nhiều tháng miệt mài, mô hình tua-bin gió mini của Minh đã làm sáng bừng bóng đèn nhỏ trên bàn học. Ánh sáng ấy tuy dịu nhẹ nhưng thắp lên niềm vui rạng rỡ trong mắt cả gia đình. Nhiều người dân trong xóm kéo đến xem, ai cũng khen cậu bé có trí tưởng tượng phong phú và nghị lực bền bỉ. Từ thành công đầu tiên đó, Minh càng thêm tin rằng mọi ước mơ lớn đều bắt đầu từ những nỗ lực lặng thầm mỗi ngày.`;

    window.OntapHK1ExamStore.register('tiengviet', 'de2', {
        subjectId: 'tiengviet',
        examId: 'de2',
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Đề kiểm tra tổng hợp: Đọc hiểu văn bản, Luyện từ và câu (Kết từ, Từ đa nghĩa, Đồng nghĩa, Điệp ngữ) & Viết đoạn văn.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Đọc hiểu (40đ)',
                title: 'Phần I: Đọc hiểu văn bản (40 điểm)',
                subtitle: 'Đọc thầm bài "Nhà sáng chế nhỏ bên đèn dầu" và trả lời các câu hỏi từ Câu 1 đến Câu 5.',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đọc hiểu chi tiết',
                        passage: READING_PASSAGE,
                        prompt: 'Vào những đêm mất điện, cậu bé Minh thường làm gì bên ngọn đèn dầu?',
                        options: [
                            { key: 'A', text: 'Ngủ sớm cùng bạn bè trong xóm' },
                            { key: 'B', text: 'Đọc sách về máy móc, điện năng và ghi chép vào sổ tay' },
                            { key: 'C', text: 'Ra bờ biển ngắm sóng và thả diều' },
                            { key: 'D', text: 'Đi sửa xe cùng bố ở xưởng' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Em đọc kĩ đoạn 1 của bài đọc để tìm hành động quen thuộc của Minh bên ngọn đèn dầu.',
                        solution: 'Đáp án đúng là B.<br>Trong đoạn 1 nêu rõ: Minh thích ngồi bên ngọn đèn dầu để đọc những cuốn sách cũ về máy móc, điện năng và ghi chép vào cuốn sổ tay.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Đọc hiểu chi tiết',
                        prompt: 'Khi còn nhỏ, cậu bé Minh ấp ủ ước mơ gì cho xóm nghèo của mình?',
                        options: [
                            { key: 'A', text: 'Trở thành nhà văn viết sách cho thiếu nhi' },
                            { key: 'B', text: 'Xây dựng một thư viện thật lớn ở ven biển' },
                            { key: 'C', text: 'Chế tạo ra chiếc đèn chạy bằng sức gió' },
                            { key: 'D', text: 'Mở một xưởng sửa xe ô tô hiện đại' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C',
                        guidance: 'Hãy tìm câu văn nói về ước mơ của Minh ở cuối đoạn thứ nhất.',
                        solution: 'Đáp án đúng là C.<br>Minh ước mơ tự tay chế tạo ra chiếc đèn chạy bằng sức gió cho cả xóm nghèo.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Đọc hiểu sự việc',
                        prompt: 'Khi cánh quạt gỗ bị gãy hoặc mô-tơ không quay, Minh đã có thái độ như thế nào?',
                        options: [
                            { key: 'A', text: 'Cậu nản lòng và cất hết dụng cụ đi' },
                            { key: 'B', text: 'Cậu buồn nhưng không bỏ cuộc, kiên trì điều chỉnh và thử lại' },
                            { key: 'C', text: 'Cậu nhờ bố làm hộ toàn bộ mô hình' },
                            { key: 'D', text: 'Cậu chuyển sang làm mô hình tàu thủy' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Em hãy xem lại đoạn 2 để biết phản ứng của Minh trước những lần thất bại.',
                        solution: 'Đáp án đúng là B.<br>Dù có lúc buồn khi thất bại, Minh vẫn kiên trì thử lại, điều chỉnh góc cánh quạt và ghi chú cẩn thận.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Ý nghĩa bài đọc',
                        prompt: 'Câu chuyện trên muốn khuyên chúng ta điều gì?',
                        options: [
                            { key: 'A', text: 'Chỉ những người có điều kiện giàu có mới sáng chế được' },
                            { key: 'B', text: 'Không nên đọc sách vào buổi tối khi trời có gió lớn' },
                            { key: 'C', text: 'Cần có ước mơ, lòng kiên trì và nỗ lực bền bỉ mỗi ngày để thành công' },
                            { key: 'D', text: 'Trẻ em không nên tự lắp ráp các mô hình khoa học' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C',
                        guidance: 'Em hãy đọc lại câu kết của bài văn để rút ra thông điệp chính của câu chuyện.',
                        solution: 'Đáp án đúng là C.<br>Bài đọc ca ngợi trí tưởng tượng, sự say mê và nghị lực bền bỉ: mọi ước mơ lớn đều bắt đầu từ nỗ lực mỗi ngày.'
                    },
                    {
                        id: 5,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Đọc hiểu Đúng / Sai',
                        prompt: 'Dựa vào bài đọc trên, hãy chọn Đ (Đúng) hoặc S (Sai) cho mỗi nhận định sau:',
                        items: [
                            { key: 'a', text: 'Bố Minh đã tìm dây đồng, bánh răng cũ để ủng hộ đam mê của con.', answer: 'Đ' },
                            { key: 'b', text: 'Minh thành công ngay trong lần lắp ráp mô hình đầu tiên.', answer: 'S' },
                            { key: 'c', text: 'Mô hình tua-bin gió mini của Minh đã làm sáng bóng đèn nhỏ trên bàn học.', answer: 'Đ' },
                            { key: 'd', text: 'Hàng xóm đến xem đều chê ánh sáng của bóng đèn quá yếu.', answer: 'S' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) Đ, d) S',
                        guidance: 'Đối chiếu từng chi tiết trong câu với nội dung đoạn 2 và đoạn 3 của bài đọc.',
                        solution: 'a) Đúng.<br>b) Sai (Minh từng nhiều lần thất bại, gãy cánh quạt trước khi thành công).<br>c) Đúng.<br>d) Sai (Mọi người đều khen ngợi trí tưởng tượng và nghị lực của Minh).'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Luyện từ & câu (40đ)',
                title: 'Phần II: Kiến thức Tiếng Việt (40 điểm)',
                subtitle: 'Luyện tập về kết từ, từ đa nghĩa, từ đồng nghĩa, dấu gạch ngang và điệp từ, điệp ngữ (Câu 6–10).',
                exercises: [
                    {
                        id: 6,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Cặp kết từ',
                        prompt: 'Chọn cặp kết từ thích hợp từ gợi ý để điền vào chỗ trống trong hai câu sau:',
                        wordBank: ['Nếu', 'thì', 'Mặc dù', 'nhưng', 'Vì', 'nên'],
                        segments: [
                            'a) ',
                            { blank: 0 },
                            ' trời mưa to kéo dài ',
                            { blank: 1 },
                            ' lớp chúng em sẽ hoãn buổi lao động sân trường.  b) ',
                            { blank: 2 },
                            ' đường xa và nhiều dốc cao ',
                            { blank: 3 },
                            ' các bạn nhỏ vẫn đến lớp rất đúng giờ.'
                        ],
                        blanks: [
                            { answer: 'Nếu', accepted: ['Nếu', 'nếu'], placeholder: '...' },
                            { answer: 'thì', accepted: ['thì'], placeholder: '...' },
                            { answer: 'Mặc dù', accepted: ['Mặc dù', 'Tuy', 'Dù'], placeholder: '...' },
                            { answer: 'nhưng', accepted: ['nhưng'], placeholder: '...' }
                        ],
                        displayAnswer: 'a) Nếu ... thì ... ; b) Mặc dù ... nhưng ...',
                        guidance: 'Câu a nêu giả thiết – kết quả (chỉ điều kiện).<br>Câu b nêu hai vế có ý nghĩa tương phản nhau.',
                        solution: 'a) Nếu trời mưa to kéo dài thì lớp chúng em sẽ hoãn buổi lao động sân trường.<br>b) Mặc dù đường xa và nhiều dốc cao nhưng các bạn nhỏ vẫn đến lớp rất đúng giờ.'
                    },
                    {
                        id: 7,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Từ đa nghĩa',
                        prompt: 'Trong mỗi câu ở Cột A, từ "chạy" mang nghĩa nào ở Cột B? Hãy nối mỗi câu với chữ cái thích hợp:',
                        leftHeader: 'Cột A (Câu văn chứa từ "chạy")',
                        rightHeader: 'Cột B (Nghĩa của từ "chạy")',
                        pairs: [
                            { key: '1', left: 'Mỗi sáng, Việt đều chạy bộ hai vòng quanh công viên.', answer: 'b' },
                            { key: '2', left: 'Chiếc đồng hồ treo tường vẫn chạy rất đúng giờ.', answer: 'a' },
                            { key: '3', left: 'Con tàu chạy dọc theo bờ biển miền Trung.', answer: 'd' },
                            { key: '4', left: 'Đám mây trắng chạy ngang qua đỉnh núi.', answer: 'c' }
                        ],
                        options: [
                            { key: 'a', text: 'Hoạt động bình thường của máy móc, đồng hồ.' },
                            { key: 'b', text: 'Di chuyển nhanh bằng chân với tốc độ cao.' },
                            { key: 'c', text: 'Di chuyển, trôi nhanh qua một khoảng không gian.' },
                            { key: 'd', text: 'Di chuyển nhanh của phương tiện giao thông.' }
                        ],
                        displayAnswer: '1-b, 2-a, 3-d, 4-c',
                        guidance: 'Hãy phân biệt nghĩa gốc (di chuyển bằng chân) với các nghĩa chuyển (máy móc hoạt động, tàu xe di chuyển, mây gió trôi qua).',
                        solution: '1-b (di chuyển bằng chân).<br>2-a (máy móc/đồng hồ hoạt động).<br>3-d (phương tiện giao thông di chuyển).<br>4-c (mây di chuyển ngang qua).'
                    },
                    {
                        id: 8,
                        type: 'text',
                        level: 'Mức 3',
                        points: 5,
                        tag: 'Từ đồng nghĩa',
                        prompt: 'Cho câu văn: "Người chiến sĩ ấy đã dũng cảm vượt qua mọi thử thách để bảo vệ biên cương." Em hãy tìm một từ đồng nghĩa phù hợp để thay thế cho từ "dũng cảm" trong câu trên.',
                        inputLabel: 'Từ thay thế:',
                        placeholder: 'VD: gan dạ...',
                        answer: 'gan dạ',
                        acceptedAnswers: ['gan dạ', 'anh dũng', 'can đảm', 'quả cảm', 'bất khuất', 'kiên cường'],
                        displayAnswer: 'gan dạ (hoặc: can đảm, anh dũng, quả cảm)',
                        guidance: 'Em hãy nhớ lại các từ cùng chỉ phẩm chất không sợ nguy hiểm, khó khăn của con người.',
                        solution: 'Các từ đồng nghĩa phù hợp để thay cho "dũng cảm" là: gan dạ, can đảm, anh dũng, quả cảm.'
                    },
                    {
                        id: 9,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 5,
                        tag: 'Dấu gạch ngang',
                        prompt: 'Trong câu: "Lúa gạo – nguồn lương thực quý giá của người Việt – đã gắn bó với nền văn minh lúa nước từ ngàn đời.", hai dấu gạch ngang có tác dụng gì?',
                        options: [
                            { key: 'A', text: 'Đánh dấu chỗ bắt đầu lời nói của nhân vật' },
                            { key: 'B', text: 'Đánh dấu bộ phận chú thích, giải thích trong câu' },
                            { key: 'C', text: 'Liệt kê các loại nông sản chính của Việt Nam' },
                            { key: 'D', text: 'Nối các từ nằm trong một liên danh' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Hãy quan sát cụm từ nằm giữa hai dấu gạch ngang: nó giải thích thêm cho cụm từ đứng ngay trước đó.',
                        solution: 'Đáp án đúng là B.<br>Hai dấu gạch ngang dùng để đánh dấu bộ phận chú thích, giải thích rõ thêm cho "Lúa gạo".'
                    },
                    {
                        id: 10,
                        type: 'mcq',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Điệp từ, điệp ngữ',
                        prompt: 'Đọc đoạn thơ: "Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín." (Thép Mới). Việc lặp lại nhiều lần từ "giữ" có tác dụng gì?',
                        options: [
                            { key: 'A', text: 'Kể tên các loại cây trồng ở nông thôn Việt Nam' },
                            { key: 'B', text: 'Nhấn mạnh vai trò bền bỉ, gắn bó thiêng liêng của cây tre trong việc bảo vệ quê hương' },
                            { key: 'C', text: 'Cho thấy cây tre mọc rất nhiều ở vùng núi cao' },
                            { key: 'D', text: 'Thể hiện sự thay đổi thời tiết qua bốn mùa' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B',
                        guidance: 'Điệp từ thường được dùng để nhấn mạnh ý nghĩa, tăng nhịp điệu và sức biểu cảm cho câu văn.',
                        solution: 'Đáp án đúng là B.<br>Điệp từ "giữ" được lặp lại 4 lần nhằm nhấn mạnh vai trò gắn bó, che chở và bảo vệ quê hương đất nước của cây tre.'
                    }
                ]
            },
            {
                id: 3,
                shortTitle: 'Phần III: Luyện viết đoạn văn (20đ)',
                title: 'Phần III: Viết đoạn văn giới thiệu nhân vật (20 điểm)',
                subtitle: 'Củng cố dàn ý và tiêu chí viết đoạn văn giới thiệu một nhân vật trong sách hoặc phim hoạt hình (Câu 11–12).',
                exercises: [
                    {
                        id: 11,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Dàn ý đoạn văn giới thiệu nhân vật',
                        prompt: 'Hoàn thành sơ đồ 4 ý chính khi viết đoạn văn giới thiệu một nhân vật trong sách hoặc phim hoạt hình:',
                        wordBank: ['Tên nhân vật', 'Ngoại hình, tính cách', 'Hành động, vai trò', 'Lý do yêu thích'],
                        blanks: [
                            { stepLabel: 'Ý 1 (Mở đầu)', answer: 'Tên nhân vật', accepted: ['Tên nhân vật', 'Giới thiệu tên nhân vật', 'Nêu tên nhân vật'], placeholder: 'Ý 1...' },
                            { stepLabel: 'Ý 2 (Đặc điểm)', answer: 'Ngoại hình, tính cách', accepted: ['Ngoại hình, tính cách', 'Ngoại hình và tính cách', 'Đặc điểm ngoại hình, tính cách'], placeholder: 'Ý 2...' },
                            { stepLabel: 'Ý 3 (Diễn biến)', answer: 'Hành động, vai trò', accepted: ['Hành động, vai trò', 'Hành động và vai trò', 'Vai trò trong truyện'], placeholder: 'Ý 3...' },
                            { stepLabel: 'Ý 4 (Kết đoạn)', answer: 'Lý do yêu thích', accepted: ['Lý do yêu thích', 'Tình cảm, lý do yêu thích', 'Cảm nghĩ'], placeholder: 'Ý 4...' }
                        ],
                        displayAnswer: 'Tên nhân vật → Ngoại hình, tính cách → Hành động, vai trò → Lý do yêu thích',
                        guidance: 'Bắt đầu bằng việc nêu tên nhân vật và tên truyện/phim, tiếp theo là đặc điểm và việc làm nổi bật, cuối cùng nêu tình cảm của em.',
                        solution: 'Sơ đồ dàn ý chuẩn gồm 4 ý:<br>Tên nhân vật → Ngoại hình, tính cách → Hành động, vai trò → Lý do yêu thích.'
                    },
                    {
                        id: 12,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Tiêu chí đánh giá đoạn văn',
                        prompt: 'Để đoạn văn giới thiệu một nhân vật trong sách hoặc phim hoạt hình đạt mức điểm cao nhất (9–10 điểm), bài viết cần đảm bảo những yêu cầu nào?',
                        options: [
                            { key: 'A', text: 'Trình bày đúng hình thức một đoạn văn (khoảng 8–10 câu), mạch lạc, không mắc lỗi chính tả, ngữ pháp.' },
                            { key: 'B', text: 'Nêu rõ tên nhân vật và tác phẩm sách hoặc bộ phim hoạt hình có nhân vật đó.' },
                            { key: 'C', text: 'Kể lại toàn bộ cốt truyện dài dòng nhưng không nhắc gì đến đặc điểm tính cách nhân vật.' },
                            { key: 'D', text: 'Nêu được đặc điểm nổi bật về ngoại hình, tính cách, hành động và lý do chân thực vì sao yêu thích nhân vật.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Hãy đối chiếu với yêu cầu viết đoạn văn: đảm bảo độ dài, nêu tên nhân vật, đặc điểm nổi bật và lý do yêu thích hợp lý.',
                        solution: 'Đáp án đúng là A, B và D.<br>Một đoạn văn đạt điểm cao cần đủ 8–10 câu mạch lạc, đúng chính tả, nêu rõ tên nhân vật, đặc điểm nổi bật và lý do yêu thích chân thực.'
                    }
                ]
            }
        ]
    });
})();
