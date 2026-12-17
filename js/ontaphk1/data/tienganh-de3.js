/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Tiếng Anh - Đề 3 (Global Success Grade 5 Units 1–10)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    const READING_TEXT = `NAM'S FAVOURITE SCHOOL DAY

Friday is Nam's favourite school day. In the morning, he has Maths and English. He likes solving maths problems and practising speaking English with his friends.

At ten o'clock, his class goes to the computer room on the second floor to learn Information Technology. During break time, Nam and Viet often play football in the schoolyard. In the afternoon, Nam reads comic books and short stories in the school library before going home at four thirty. He always feels excited every Friday!`;

    window.OntapHK1ExamStore.register('tienganh', 'de3', {
        subjectId: 'tienganh',
        examId: 'de3',
        title: 'Đề 3',
        shortTitle: 'Đề 3',
        subtitle: 'Comprehensive Semester 1 Test 3 (Global Success Units 1–10): Vocabulary, Grammar, Matching, Reading Đ/S & Writing.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Part I: Vocabulary, Grammar & Reading (70đ)',
                title: 'Part I: Multiple Choice, Matching, Fill in the Blanks & Reading (70 điểm)',
                subtitle: 'Global Success Units 1–10: Hobbies, Free Time, School Activities, Classroom & School Trip (Questions 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 1 • All about me',
                        prompt: 'Choose the best answer: "What’s your favourite ________?" — "It’s the dolphin. It’s very clever!"',
                        options: [
                            { key: 'A', text: 'colour' },
                            { key: 'B', text: 'sport' },
                            { key: 'C', text: 'animal' },
                            { key: 'D', text: 'food' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (animal)',
                        guidance: 'Từ "dolphin" (cá heo) trong câu trả lời là tên của một loài vật.',
                        solution: 'Đáp án đúng là C.<br>"What’s your favourite animal?" hỏi về loài vật yêu thích.'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 4 • Free-time activities',
                        prompt: 'Choose the best answer: "What do you do at the weekend?" — "I often ________ for a walk in the park with my family."',
                        options: [
                            { key: 'A', text: 'go' },
                            { key: 'B', text: 'play' },
                            { key: 'C', text: 'surf' },
                            { key: 'D', text: 'water' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (go)',
                        guidance: 'Cụm động từ chỉ hoạt động "đi dạo" đi kèm với "... for a walk" là động từ nào?',
                        solution: 'Đáp án đúng là A.<br>"go for a walk" nghĩa là đi dạo.'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 7 • School activities',
                        prompt: 'Choose the best answer: "Why does Mai like Maths?" — "Because she thinks it’s good for ________ maths problems."',
                        options: [
                            { key: 'A', text: 'solving' },
                            { key: 'B', text: 'planting' },
                            { key: 'C', text: 'singing' },
                            { key: 'D', text: 'drawing' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (solving)',
                        guidance: 'Cụm từ vựng Unit 7 chỉ hoạt động "giải các bài toán": ________ maths problems.',
                        solution: 'Đáp án đúng là A.<br>"solving maths problems" = giải các bài toán.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 8 • In our classroom',
                        prompt: 'Choose the best answer: "________ glue stick is this?" — "It’s Mi’s. Look, her name is on it."',
                        options: [
                            { key: 'A', text: 'Who' },
                            { key: 'B', text: 'Whose' },
                            { key: 'C', text: 'Where' },
                            { key: 'D', text: 'When' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Whose)',
                        guidance: 'Câu trả lời chỉ sở hữu ("It’s Mi’s" — Của bạn Mi). Vậy từ để hỏi "Của ai" là gì?',
                        solution: 'Đáp án đúng là B.<br>"Whose" dùng để hỏi đồ vật thuộc về ai (Whose glue stick is this?).'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Unit 10 • Our school trip',
                        prompt: 'Choose the correct answer: "Did you and your classmates visit Ba Na Hills last month?" — "________"',
                        options: [
                            { key: 'A', text: 'Yes, I do.' },
                            { key: 'B', text: 'Yes, we did.' },
                            { key: 'C', text: 'No, we aren’t.' },
                            { key: 'D', text: 'Yes, we are.' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Yes, we did.)',
                        guidance: 'Câu hỏi bắt đầu bằng trợ động từ quá khứ "Did" và chủ ngữ số nhiều "you and your classmates".',
                        solution: 'Đáp án đúng là B.<br>Câu hỏi "Did you ...?" trả lời tương ứng ở thì quá khứ đơn là "Yes, we did." (hoặc "No, we didn’t.").'
                    },
                    {
                        id: 6,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Dialogue Matching',
                        prompt: 'Match each question in Column A with the suitable answer in Column B:',
                        leftHeader: 'Column A (Questions)',
                        rightHeader: 'Column B (Answers)',
                        pairs: [
                            { key: '1', left: 'Do you live in a house or a flat?', answer: 'c' },
                            { key: '2', left: 'Why would you like to be a teacher?', answer: 'd' },
                            { key: '3', left: 'Could you tell me the way to the music room?', answer: 'a' },
                            { key: '4', left: 'Where are the set squares?', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'Go upstairs and turn right.' },
                            { key: 'b', text: 'They’re beside the pencil sharpener.' },
                            { key: 'c', text: 'I live in a flat on the fifth floor.' },
                            { key: 'd', text: 'Because I’d like to teach children.' }
                        ],
                        displayAnswer: '1-c, 2-d, 3-a, 4-b',
                        guidance: 'Chú ý loại câu hỏi lựa chọn ("a house or a flat"), câu hỏi lý do ("Why"), hỏi đường ("way to...") và hỏi vị trí số nhiều ("Where are...").',
                        solution: '1-c (house/flat).<br>2-d (Why → Because).<br>3-a (chỉ đường).<br>4-b (Where are → They’re...).'
                    },
                    {
                        id: 7,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Hobbies & Future Job',
                        prompt: 'Choose the right words from the word bank to complete the paragraph about Viet:',
                        wordBank: ['free time', 'reads', 'stories', 'writer', 'gardener'],
                        segments: [
                            'In his ',
                            { blank: 0 },
                            ', Viet often goes to the library near his house. He usually ',
                            { blank: 1 },
                            ' comic books and short ',
                            { blank: 2 },
                            ' in Vietnamese and English. He hopes to become a famous ',
                            { blank: 3 },
                            ' for children in the future.'
                        ],
                        blanks: [
                            { answer: 'free time', accepted: ['free time'], placeholder: '...' },
                            { answer: 'reads', accepted: ['reads'], placeholder: '...' },
                            { answer: 'stories', accepted: ['stories'], placeholder: '...' },
                            { answer: 'writer', accepted: ['writer'], placeholder: '...' }
                        ],
                        displayAnswer: 'free time • reads • stories • writer',
                        guidance: 'Chú ý thì hiện tại đơn với chủ ngữ số ít "He" (động từ thêm s) và nghề nghiệp gắn với viết truyện cho thiếu nhi.',
                        solution: 'Thứ tự điền đúng là: free time → reads → stories → writer.'
                    },
                    {
                        id: 8,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Reading Comprehension (Đ/S)',
                        passage: READING_TEXT,
                        prompt: 'Read the passage "NAM\'S FAVOURITE SCHOOL DAY" and choose Đ (True) or S (False):',
                        items: [
                            { key: 'a', text: 'Friday is Nam’s favourite day at school.', answer: 'Đ' },
                            { key: 'b', text: 'The computer room is on the third floor.', answer: 'S' },
                            { key: 'c', text: 'During break time, Nam and Viet often play football.', answer: 'Đ' },
                            { key: 'd', text: 'In the afternoon, Nam goes to the library before going home at 4:30.', answer: 'Đ' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) Đ, d) Đ',
                        guidance: 'Kiểm tra kỹ số tầng của phòng Tin học ("on the second floor" hay "third floor") và thời gian Nam đi thư viện.',
                        solution: 'a) Đ (Friday is Nam’s favourite school day).<br>b) S (on the second floor, không phải third floor).<br>c) Đ (play football in the schoolyard).<br>d) Đ (reads ... in the school library before going home at four thirty).'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Daily Schedule Sequence',
                        prompt: 'Complete the sequence of Nam’s activities on Friday according to the reading text:',
                        wordBank: ['had Maths', 'went to computer room', 'played football', 'read in library'],
                        blanks: [
                            { stepLabel: 'In the morning', answer: 'had Maths', accepted: ['had Maths', 'Maths and English'], placeholder: '...' },
                            { stepLabel: 'At 10:00', answer: 'went to computer room', accepted: ['went to computer room', 'went to the computer room'], placeholder: '...' },
                            { stepLabel: 'Break time', answer: 'played football', accepted: ['played football'], placeholder: '...' },
                            { stepLabel: 'In the afternoon', answer: 'read in library', accepted: ['read in library', 'read in the library', 'read books'], placeholder: '...' }
                        ],
                        displayAnswer: 'had Maths → went to computer room → played football → read in library',
                        guidance: 'Đọc theo các mốc thời gian trong bài: In the morning → At ten o’clock → During break time → In the afternoon.',
                        solution: 'Trình tự hoạt động đúng:<br>had Maths → went to computer room → played football → read in library.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Part II: Writing & Application (30đ)',
                title: 'Part II: Sentence Completion & Writing (30 điểm)',
                subtitle: 'Complete dialogues, recognize accurate English sentences and reorder words (Questions 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Sentence Completion',
                        prompt: 'Fill in ONE suitable word in each blank to complete the dialogues:',
                        items: [
                            { label: 'a) "What would you like to ________ in the future?" — "I’d like to be a doctor."', blank: 0 },
                            { label: 'b) "Where were you yesterday?" — "We ________ at the beach and swam in the sea."', blank: 1 }
                        ],
                        blanks: [
                            { answer: 'be', accepted: ['be'], placeholder: '...' },
                            { answer: 'were', accepted: ['were'], placeholder: '...' }
                        ],
                        displayAnswer: 'a) be ; b) were',
                        guidance: 'a) Sau "would you like to" là động từ nguyên mẫu chỉ nghề nghiệp ("trở thành").<br>b) Động từ to be ở quá khứ đơn đi với chủ ngữ số nhiều "We".',
                        solution: 'a) What would you like to be in the future?<br>b) We were at the beach and swam in the sea.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Grammar Accuracy Check',
                        prompt: 'Which sentences are grammatically CORRECT? Select ALL correct sentences:',
                        options: [
                            { key: 'A', text: 'What nationality is your new friend? — He’s Malaysian.' },
                            { key: 'B', text: 'My brother always rides his bike in the park on Sundays.' },
                            { key: 'C', text: 'Whose ruler are this? — It’s Linh’s.' },
                            { key: 'D', text: 'Did you plant trees at the campsite? — Yes, we did.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Kiểm tra sự hòa hợp giữa danh từ số ít "ruler" và động từ to be ("is" hay "are").',
                        solution: 'Đáp án đúng là A, B và D.<br>Câu C sai vì "ruler" là danh từ số ít nên phải viết "Whose ruler is this?".'
                    },
                    {
                        id: 12,
                        type: 'text',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Word Reordering',
                        prompt: 'Reorder the words to make a complete question:  Where / the / is / library / ?',
                        inputLabel: 'Question:',
                        placeholder: 'Write the full question...',
                        answer: 'Where is the library?',
                        acceptedAnswers: ['Where is the library?', 'Where is the library'],
                        displayAnswer: 'Where is the library?',
                        guidance: 'Cấu trúc hỏi vị trí một phòng ở trường: Where + is + the + tên phòng + ?',
                        solution: 'Câu hỏi đúng là:<br>Where is the library?'
                    }
                ]
            }
        ]
    });
})();
