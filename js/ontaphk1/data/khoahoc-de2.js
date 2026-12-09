/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Khoa học - Đề 2 (Bám sát cấu trúc Ma trận & Đề kiểm tra Cuối HK1 Đỗ Văn Nại)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    window.OntapHK1ExamStore.register('khoahoc', 'de2', {
        subjectId: 'khoahoc',
        examId: 'de2',
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Đề kiểm tra tổng hợp 3 chủ đề (Chất, Năng lượng, Thực vật & Động vật): Trắc nghiệm, Điền từ, Nối cột, Đ/S, Sơ đồ & Vận dụng.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Phần I: Trắc nghiệm & Tương tác (70đ)',
                title: 'Phần I: Trắc nghiệm, Nối cột, Điền từ & Sơ đồ (70 điểm)',
                subtitle: 'Hoàn thành các câu hỏi kiến thức chuẩn ma trận 3 chủ đề: Chất, Năng lượng, Thực vật và Động vật (Câu 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Chất • Thành phần đất',
                        prompt: 'Thành phần nào sau đây KHÔNG phải là thành phần của đất?',
                        options: [
                            { key: 'A', text: 'Chất khoáng' },
                            { key: 'B', text: 'Ánh sáng' },
                            { key: 'C', text: 'Nước' },
                            { key: 'D', text: 'Mùn' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Ánh sáng)',
                        guidance: 'Nhớ lại 4 thành phần cơ bản cấu tạo nên đất giúp cây trồng sinh trưởng.',
                        solution: 'Đáp án đúng là B.<br>Đất gồm 4 thành phần chính: chất khoáng, mùn, nước và không khí. Ánh sáng là yếu tố môi trường bên ngoài, không phải thành phần của đất.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Chất • Thành phần đất',
                        prompt: 'Thành phần nào chiếm tỉ lệ nhiều nhất trong các thành phần của đất?',
                        options: [
                            { key: 'A', text: 'Chất khoáng' },
                            { key: 'B', text: 'Nước' },
                            { key: 'C', text: 'Không khí' },
                            { key: 'D', text: 'Mùn' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (Chất khoáng)',
                        guidance: 'Hãy nhớ lại biểu đồ thành phần của đất: có một thành phần rắn chiếm khoảng gần một nửa thể tích đất.',
                        solution: 'Đáp án đúng là A.<br>Chất khoáng (các hạt cát, sét, mẩu đá nhỏ...) là thành phần chiếm tỉ lệ nhiều nhất trong đất.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Năng lượng • Vật dẫn điện',
                        prompt: 'Nhóm vật liệu nào sau đây dẫn điện tốt?',
                        options: [
                            { key: 'A', text: 'Nhựa, gỗ khô, xốp' },
                            { key: 'B', text: 'Thiếc, sắt, đồng' },
                            { key: 'C', text: 'Vải len, thủy tinh' },
                            { key: 'D', text: 'Không khí khô, cao su' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Thiếc, sắt, đồng)',
                        guidance: 'Các kim loại thường là vật dẫn điện, còn nhựa, gỗ khô, cao su, thủy tinh thường cách điện.',
                        solution: 'Đáp án đúng là B.<br>Thiếc, sắt, đồng đều là kim loại nên dẫn điện tốt.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Chủ đề Năng lượng • Tiết kiệm điện',
                        prompt: 'Việc làm nào sau đây KHÔNG phải là việc cần làm để tiết kiệm năng lượng điện?',
                        options: [
                            { key: 'A', text: 'Cài đặt nhiệt độ hợp lí cho điều hoà' },
                            { key: 'B', text: 'Sử dụng đèn tiết kiệm điện' },
                            { key: 'C', text: 'Đóng, mở tủ lạnh liên tục nhiều lần' },
                            { key: 'D', text: 'Tắt ti vi và thiết bị điện khi không sử dụng' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C',
                        guidance: 'Việc nào làm thất thoát hơi lạnh khiến máy nén phải chạy liên tục và gây lãng phí điện?',
                        solution: 'Đáp án đúng là C.<br>Đóng, mở tủ lạnh liên tục làm thất thoát khí lạnh, gây tốn nhiều điện năng.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Chủ đề Chất • Dung dịch',
                        prompt: 'Hỗn hợp nào dưới đây là dung dịch?',
                        options: [
                            { key: 'A', text: 'Đậu xanh và đậu đen trộn đều' },
                            { key: 'B', text: 'Xà lách, dưa chuột và cà chua trộn đều' },
                            { key: 'C', text: 'Gạch, đá và xi măng trộn đều' },
                            { key: 'D', text: 'Đường và nước đã khuấy đều cho tan hết' }
                        ],
                        answer: 'D',
                        displayAnswer: 'D',
                        guidance: 'Dung dịch là hỗn hợp chất lỏng với chất rắn (hoặc chất lỏng) bị hoà tan hoàn toàn và phân bố đều.',
                        solution: 'Đáp án đúng là D.<br>Khi đường tan hoàn toàn trong nước, ta thu được một hỗn hợp đồng nhất gọi là dung dịch nước đường.'
                    },
                    {
                        id: 6,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Chủ đề Thực vật & Động vật',
                        prompt: 'Chọn từ thích hợp trong khung gợi ý (hạt; thụ tinh; quả; phôi) để điền vào chỗ chấm hoàn chỉnh quá trình sinh sản của thực vật có hoa:',
                        wordBank: ['thụ tinh', 'phôi', 'hạt', 'quả'],
                        segments: [
                            'Sau khi hoa được thụ phấn, sự ',
                            { blank: 0 },
                            ' xảy ra, hình thành hợp tử. Hợp tử phát triển thành ',
                            { blank: 1 },
                            ', noãn phát triển thành ',
                            { blank: 2 },
                            ' chứa phôi, bầu nhụy phát triển thành ',
                            { blank: 3 },
                            ' chứa hạt.'
                        ],
                        blanks: [
                            { answer: 'thụ tinh', accepted: ['thụ tinh'], placeholder: '...' },
                            { answer: 'phôi', accepted: ['phôi'], placeholder: '...' },
                            { answer: 'hạt', accepted: ['hạt'], placeholder: '...' },
                            { answer: 'quả', accepted: ['quả'], placeholder: '...' }
                        ],
                        displayAnswer: 'thụ tinh → phôi → hạt → quả',
                        guidance: 'Hãy nhớ thứ tự phát triển của hoa sau thụ phấn: sự kết hợp tế bào sinh dục đực và cái -> hợp tử phát triển -> noãn biến đổi -> bầu nhụy biến đổi.',
                        solution: 'Thứ tự điền đúng là:<br>thụ tinh → phôi → hạt → quả.<br>Chúc mừng em đã nắm vững bài!'
                    },
                    {
                        id: 7,
                        type: 'match',
                        level: 'Mức 1',
                        points: 10,
                        tag: 'Chủ đề Năng lượng • Nối cột',
                        prompt: 'Hãy nối mỗi nguồn năng lượng ở Cột A với công dụng phù hợp ở Cột B:',
                        leftHeader: 'Cột A (Nguồn năng lượng)',
                        rightHeader: 'Cột B (Công dụng)',
                        pairs: [
                            { key: '1', left: 'Năng lượng mặt trời', answer: 'c' },
                            { key: '2', left: 'Năng lượng gió', answer: 'd' },
                            { key: '3', left: 'Năng lượng nước chảy', answer: 'a' },
                            { key: '4', left: 'Năng lượng chất đốt', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'Quay bánh xe nước, chạy tua-bin nhà máy thủy điện' },
                            { key: 'b', text: 'Nấu thức ăn, sưởi ấm, chạy động cơ' },
                            { key: 'c', text: 'Chiếu sáng, sưởi ấm, phơi khô và tạo điện mặt trời' },
                            { key: 'd', text: 'Thả diều, căng buồm đẩy thuyền, quay tua-bin gió' }
                        ],
                        displayAnswer: '1-c, 2-d, 3-a, 4-b',
                        guidance: 'Liên hệ thực tế xem mỗi nguồn năng lượng (mặt trời, gió, nước, than/gas) thường được con người sử dụng vào hoạt động nào.',
                        solution: '1-c (Năng lượng mặt trời: chiếu sáng).<br>2-d (Năng lượng gió: thả diều).<br>3-a (Năng lượng nước chảy: quay bánh xe nước).<br>4-b (Năng lượng chất đốt: nấu thức ăn).'
                    },
                    {
                        id: 8,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Chủ đề Thực vật & Động vật • Đúng / Sai',
                        prompt: 'Chọn Đ trước ý kiến đúng, chọn S trước ý kiến sai:',
                        items: [
                            { key: 'a', text: 'Hoa là cơ quan sinh sản của thực vật có hoa.', answer: 'Đ' },
                            { key: 'b', text: 'Cây ngô (cây bắp) có hoa đực mọc ở thân cây.', answer: 'S' },
                            { key: 'c', text: 'Cá voi là loài động vật đẻ trứng.', answer: 'S' },
                            { key: 'd', text: 'Muỗi đực không hút máu mà tự nuôi dưỡng bằng cách chích hút nhựa cây.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) S, d) Đ',
                        guidance: 'Lưu ý: ở cây ngô, hoa đực (bông cờ) mọc ở ngọn còn hoa cái mọc ở nách lá; cá voi thuộc lớp thú sống dưới nước.',
                        solution: 'a) Đúng.<br>b) Sai (Hoa đực cây ngô nằm ở ngọn cây, hoa cái nằm ở thân/nách lá).<br>c) Sai (Cá voi đẻ con và nuôi con bằng sữa).<br>d) Đúng.'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Sơ đồ vòng đời của bướm',
                        prompt: 'Hoàn thành sơ đồ các giai đoạn phát triển chính trong vòng đời của bướm (biến thái hoàn toàn):',
                        wordBank: ['Trứng', 'Sâu bướm', 'Nhộng', 'Bướm'],
                        blanks: [
                            { stepLabel: 'Giai đoạn 1', answer: 'Trứng', accepted: ['Trứng'], placeholder: '...' },
                            { stepLabel: 'Giai đoạn 2', answer: 'Sâu bướm', accepted: ['Sâu bướm', 'Sâu', 'Ấu trùng', 'Ấu trùng (sâu bướm)'], placeholder: '...' },
                            { stepLabel: 'Giai đoạn 3', answer: 'Nhộng', accepted: ['Nhộng'], placeholder: '...' },
                            { stepLabel: 'Giai đoạn 4', answer: 'Bướm', accepted: ['Bướm', 'Bướm trưởng thành'], placeholder: '...' }
                        ],
                        displayAnswer: 'Trứng → Sâu bướm → Nhộng → Bướm',
                        guidance: 'Bướm đẻ ra gì, sau đó nở thành con gì ăn lá cây, rồi đóng kén và cuối cùng thành con trưởng thành?',
                        solution: 'Vòng đời phát triển của bướm theo thứ tự:<br>Trứng → Sâu bướm (Ấu trùng) → Nhộng → Bướm trưởng thành.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Phần II: Vận dụng (30đ)',
                title: 'Phần II: Vận dụng thực tế (30 điểm)',
                subtitle: 'Chọn đầy đủ các phương án xử lí tình huống đúng về an toàn điện và bảo vệ môi trường đất (Câu 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'multi_select',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'An toàn khi sử dụng điện',
                        prompt: 'Để đảm bảo an toàn khi sử dụng điện, em cần ghi nhớ và thực hiện những điều nào dưới đây?',
                        options: [
                            { key: 'A', text: 'Tuân thủ nghiêm túc các biển báo an toàn điện.' },
                            { key: 'B', text: 'Không chơi đùa hoặc thả diều gần đường dây dẫn điện, trạm biến áp.' },
                            { key: 'C', text: 'Có thể dùng tay ướt chạm nhẹ vào phích cắm để rút dây nhanh.' },
                            { key: 'D', text: 'Tuyệt đối không chạm tay vào chỗ hở của đường dây điện hoặc lỗ ổ cắm điện.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Hãy loại bỏ những hành động có nguy cơ gây điện giật (như chạm vào nước, dây hở, ổ cắm).',
                        solution: 'Đáp án đúng là A, B và D.<br>Để an toàn điện, cần tuân thủ biển báo, tránh xa dây điện/trạm biến áp và tuyệt đối không chạm tay vào chỗ hở hoặc ổ cắm điện.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Bảo vệ môi trường đất',
                        prompt: 'Những việc làm nào góp phần bảo vệ môi trường đất, hạn chế ô nhiễm và xói mòn đất?',
                        options: [
                            { key: 'A', text: 'Xử lí chất thải đúng quy định trước khi đưa ra môi trường.' },
                            { key: 'B', text: 'Ưu tiên sử dụng phân bón hữu cơ, hạn chế dùng đồ nhựa dùng một lần.' },
                            { key: 'C', text: 'Chặt phá rừng đầu nguồn để lấy đất trống.' },
                            { key: 'D', text: 'Trồng cây gây rừng và tuyên truyền mọi người cùng tham gia bảo vệ đất.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Hãy chọn các hành động giúp giữ lớp đất màu mỡ và giảm chất độc hại ngấm vào đất.',
                        solution: 'Đáp án đúng là A, B và D.<br>Xử lí chất thải, dùng phân hữu cơ, giảm rác nhựa và trồng cây gây rừng giúp bảo vệ đất khỏi ô nhiễm và xói mòn.'
                    },
                    {
                        id: 12,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Phân loại rác thải sinh hoạt',
                        prompt: 'Vì sao chúng ta cần phải phân loại rác thải sinh hoạt tại nguồn?',
                        options: [
                            { key: 'A', text: 'Giảm thiểu nguy cơ phát tán các tác nhân gây bệnh và các chất độc hại ra môi trường.' },
                            { key: 'B', text: 'Giúp tiết kiệm tài nguyên thiên nhiên nhờ tái chế được giấy, nhựa, kim loại.' },
                            { key: 'C', text: 'Giảm chi phí và công sức cho công tác thu gom, xử lí rác thải.' },
                            { key: 'D', text: 'Để tăng lượng rác thải chôn lấp mỗi ngày.' }
                        ],
                        answers: ['A', 'B', 'C'],
                        displayAnswer: 'A, B, C',
                        guidance: 'Suy nghĩ về lợi ích của phân loại rác đối với sức khỏe, tái chế tài nguyên và công tác xử lí rác.',
                        solution: 'Đáp án đúng là A, B và C.<br>Phân loại rác sinh hoạt góp phần giảm ô nhiễm, tiết kiệm tài nguyên tái chế và giảm chi phí thu gom, xử lí rác thải.'
                    }
                ]
            }
        ]
    });
})();
