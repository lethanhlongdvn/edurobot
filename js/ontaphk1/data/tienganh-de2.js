/**
 * EduRobot - Ôn tập Học kì 1 Lớp 5
 * Môn Tiếng Anh - Đề 2 (Global Success Grade 5 Units 1–10)
 * Tổng điểm: 100 điểm (tương đương 10,0 điểm)
 */
(function () {
    'use strict';
    if (!window.OntapHK1ExamStore) return;

    const READING_TEXT = `A WONDERFUL SCHOOL TRIP TO BA VI

Last Sunday, Mai and her classmates in Class 5A had a school trip to Ba Vi National Park. They went there by school bus early in the morning. The weather was cool and sunny.

First, they visited the flower garden and took many beautiful photos. Next, they walked along a small forest path and watched colourful birds in the trees. At noon, they had lunch together under the big green trees. In the afternoon, they played team games and planted small trees with their teacher. Everyone felt very happy and learned a lot about protecting nature.`;

    window.OntapHK1ExamStore.register('tienganh', 'de2', {
        subjectId: 'tienganh',
        examId: 'de2',
        title: 'Đề 2',
        shortTitle: 'Đề 2',
        subtitle: 'Comprehensive Semester 1 Test (Global Success Units 1–10): Vocabulary, Grammar, Matching, Reading & Writing.',
        variablePoints: true,
        parts: [
            {
                id: 1,
                shortTitle: 'Part I: Vocabulary, Grammar & Reading (70đ)',
                title: 'Part I: Multiple Choice, Matching, Fill in the Blanks & Reading (70 điểm)',
                subtitle: 'Units 1–10 Global Success: All about me, Our homes, Foreign friends, Jobs, School & Past Simple (Questions 1–9).',
                exercises: [
                    {
                        id: 1,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 3 • Foreign friends',
                        prompt: 'Choose the best answer: My new friend Akiko comes from Japan. She is ________.',
                        options: [
                            { key: 'A', text: 'Australian' },
                            { key: 'B', text: 'Malaysian' },
                            { key: 'C', text: 'Japanese' },
                            { key: 'D', text: 'American' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (Japanese)',
                        guidance: 'Hãy nhớ tính từ chỉ quốc tịch tương ứng với tên quốc gia Japan.',
                        solution: 'Đáp án đúng là C.<br>Japan (Nhật Bản) → Japanese (người Nhật Bản).'
                    },
                    {
                        id: 2,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 5 • Future job',
                        prompt: 'Choose the best answer: "What would you like to be in the future?" — "I’d like to be a ________ because I want to grow flowers and vegetables."',
                        options: [
                            { key: 'A', text: 'gardener' },
                            { key: 'B', text: 'firefighter' },
                            { key: 'C', text: 'reporter' },
                            { key: 'D', text: 'writer' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (gardener)',
                        guidance: 'Đọc vế sau "grow flowers and vegetables" (trồng hoa và rau) để chọn nghề nghiệp phù hợp.',
                        solution: 'Đáp án đúng là A.<br>gardener = người làm vườn (trồng hoa và rau củ).'
                    },
                    {
                        id: 3,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 2 • Our homes',
                        prompt: 'Choose the best answer: "________ do you live?" — "I live at 25 Nguyen Trai Street."',
                        options: [
                            { key: 'A', text: 'What' },
                            { key: 'B', text: 'Where' },
                            { key: 'C', text: 'When' },
                            { key: 'D', text: 'Who' }
                        ],
                        answer: 'B',
                        displayAnswer: 'B (Where)',
                        guidance: 'Câu trả lời có địa chỉ nhà ("at 25 Nguyen Trai Street") nên câu hỏi cần từ để hỏi về nơi chốn.',
                        solution: 'Đáp án đúng là B.<br>"Where do you live?" dùng để hỏi nơi sinh sống / địa chỉ.'
                    },
                    {
                        id: 4,
                        type: 'mcq',
                        level: 'Mức 1',
                        points: 5,
                        tag: 'Unit 9 • Past Simple',
                        prompt: 'Choose the correct verb form: Yesterday afternoon, Nam and Viet ________ badminton in the schoolyard.',
                        options: [
                            { key: 'A', text: 'play' },
                            { key: 'B', text: 'plays' },
                            { key: 'C', text: 'played' },
                            { key: 'D', text: 'playing' }
                        ],
                        answer: 'C',
                        displayAnswer: 'C (played)',
                        guidance: 'Từ chỉ thời gian "Yesterday afternoon" cho biết sự việc đã xảy ra trong quá khứ.',
                        solution: 'Đáp án đúng là C.<br>Với mốc thời gian quá khứ "Yesterday", động từ chia ở thì quá khứ đơn: play → played.'
                    },
                    {
                        id: 5,
                        type: 'mcq',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Unit 6 • Our school rooms',
                        prompt: 'Look at the dialogue and choose the best answer: "Excuse me, where’s the computer room?" — "Go past the library and ________ left. It’s on the second floor."',
                        options: [
                            { key: 'A', text: 'turn' },
                            { key: 'B', text: 'walk' },
                            { key: 'C', text: 'go' },
                            { key: 'D', text: 'stay' }
                        ],
                        answer: 'A',
                        displayAnswer: 'A (turn)',
                        guidance: 'Cụm từ chỉ hướng "rẽ trái" trong tiếng Anh đi cùng với "left" là động từ nào?',
                        solution: 'Đáp án đúng là A.<br>"turn left" nghĩa là rẽ trái.'
                    },
                    {
                        id: 6,
                        type: 'match',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Dialogue Matching',
                        prompt: 'Match each question in Column A with the correct answer in Column B:',
                        leftHeader: 'Column A (Questions)',
                        rightHeader: 'Column B (Answers)',
                        pairs: [
                            { key: '1', left: 'What’s your favourite colour?', answer: 'c' },
                            { key: '2', left: 'What’s your friend like?', answer: 'a' },
                            { key: '3', left: 'Why do you like English?', answer: 'd' },
                            { key: '4', left: 'Where were you last weekend?', answer: 'b' }
                        ],
                        options: [
                            { key: 'a', text: 'He’s friendly and helpful.' },
                            { key: 'b', text: 'I was at Hoan Kiem Lake with my family.' },
                            { key: 'c', text: 'It’s sky blue.' },
                            { key: 'd', text: 'Because I want to talk with foreign friends.' }
                        ],
                        displayAnswer: '1-c, 2-a, 3-d, 4-b',
                        guidance: 'Chú ý từ khóa câu hỏi: "favourite colour" (màu sắc), "like" trong "What’s ... like?" (tính cách), "Why" (Because...), "Where were you" (I was...).',
                        solution: '1-c (màu yêu thích).<br>2-a (hỏi tính cách).<br>3-d (Why → Because).<br>4-b (Where were → I was...).'
                    },
                    {
                        id: 7,
                        type: 'fill_blanks',
                        layoutMode: 'inline',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Unit 9–10 • Past Simple Paragraph',
                        prompt: 'Choose the right words from the word bank to complete the paragraph about Mai’s weekend:',
                        wordBank: ['visited', 'watched', 'took', 'played', 'went'],
                        segments: [
                            'Last Saturday, Mai ',
                            { blank: 0 },
                            ' to the countryside with her parents. In the morning, she ',
                            { blank: 1 },
                            ' her grandparents and helped them water the garden. In the afternoon, she ',
                            { blank: 2 },
                            ' many photos of the rice fields and ',
                            { blank: 3 },
                            ' chess with her grandfather.'
                        ],
                        blanks: [
                            { answer: 'went', accepted: ['went'], placeholder: '...' },
                            { answer: 'visited', accepted: ['visited'], placeholder: '...' },
                            { answer: 'took', accepted: ['took'], placeholder: '...' },
                            { answer: 'played', accepted: ['played'], placeholder: '...' }
                        ],
                        displayAnswer: 'went • visited • took • played',
                        guidance: 'Chú ý các cụm động từ quá khứ đơn cố định: went to..., visited grandparents, took photos, played chess.',
                        solution: 'Thứ tự điền đúng là: went → visited → took → played.'
                    },
                    {
                        id: 8,
                        type: 'truefalse',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Reading Comprehension (Đ/S)',
                        passage: READING_TEXT,
                        prompt: 'Read the passage "A WONDERFUL SCHOOL TRIP TO BA VI" and choose Đ (True) or S (False):',
                        items: [
                            { key: 'a', text: 'Class 5A went to Ba Vi National Park by school bus.', answer: 'Đ' },
                            { key: 'b', text: 'The weather was rainy and cold all day.', answer: 'S' },
                            { key: 'c', text: 'In the morning, the pupils visited the flower garden and watched birds.', answer: 'Đ' },
                            { key: 'd', text: 'In the afternoon, they went home early without planting any trees.', answer: 'S' }
                        ],
                        displayAnswer: 'a) Đ, b) S, c) Đ, d) S',
                        guidance: 'Đối chiếu từng câu với thông tin về thời tiết và các hoạt động buổi sáng, buổi chiều trong bài đọc.',
                        solution: 'a) Đ (by school bus).<br>b) S (cool and sunny, không phải rainy and cold).<br>c) Đ (visited the flower garden, watched colourful birds).<br>d) S (they played team games and planted small trees).'
                    },
                    {
                        id: 9,
                        type: 'fill_blanks',
                        layoutMode: 'diagram',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Sequence of Events',
                        prompt: 'Complete the timeline of Class 5A’s school trip according to the passage:',
                        wordBank: ['visited flower garden', 'watched birds', 'had lunch', 'planted trees'],
                        blanks: [
                            { stepLabel: 'First', answer: 'visited flower garden', accepted: ['visited flower garden', 'visited the flower garden'], placeholder: '...' },
                            { stepLabel: 'Next', answer: 'watched birds', accepted: ['watched birds', 'watched colourful birds'], placeholder: '...' },
                            { stepLabel: 'At noon', answer: 'had lunch', accepted: ['had lunch'], placeholder: '...' },
                            { stepLabel: 'In the afternoon', answer: 'planted trees', accepted: ['planted trees', 'planted small trees'], placeholder: '...' }
                        ],
                        displayAnswer: 'visited flower garden → watched birds → had lunch → planted trees',
                        guidance: 'Đọc đoạn 2 của bài đọc và chú ý các từ nối trình tự: First, Next, At noon, In the afternoon.',
                        solution: 'Trình tự hoạt động đúng là:<br>visited flower garden → watched birds → had lunch → planted trees.'
                    }
                ]
            },
            {
                id: 2,
                shortTitle: 'Part II: Writing & Application (30đ)',
                title: 'Part II: Sentence Completion & Writing (30 điểm)',
                subtitle: 'Complete sentences accurately, recognize correct grammar and reorder words (Questions 10–12).',
                exercises: [
                    {
                        id: 10,
                        type: 'fill_blanks',
                        layoutMode: 'list',
                        level: 'Mức 2',
                        points: 10,
                        tag: 'Sentence Completion',
                        prompt: 'Fill in one suitable word in each blank to complete the sentences:',
                        items: [
                            { label: 'a) What ________ you do at the campsite yesterday? — I sang and danced.', blank: 0 },
                            { label: 'b) Where did Mai go last Sunday? — She ________ to Ba Vi National Park.', blank: 1 }
                        ],
                        blanks: [
                            { answer: 'did', accepted: ['did'], placeholder: '...' },
                            { answer: 'went', accepted: ['went'], placeholder: '...' }
                        ],
                        displayAnswer: 'a) did ; b) went',
                        guidance: 'a) Trợ động từ dùng trong câu hỏi thì quá khứ đơn là gì?<br>b) Dạng quá khứ bất quy tắc của động từ "go" là gì?',
                        solution: 'a) What did you do at the campsite yesterday?<br>b) She went to Ba Vi National Park.'
                    },
                    {
                        id: 11,
                        type: 'multi_select',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Grammar Accuracy Check',
                        prompt: 'Which sentences are grammatically CORRECT? Select ALL correct sentences:',
                        options: [
                            { key: 'A', text: 'She usually waters the flowers in her free time.' },
                            { key: 'B', text: 'Where did you go last Sunday?' },
                            { key: 'C', text: 'They was at the campsite yesterday.' },
                            { key: 'D', text: 'Go upstairs and turn right. The art room is on your left.' }
                        ],
                        answers: ['A', 'B', 'D'],
                        displayAnswer: 'A, B, D',
                        guidance: 'Kiểm tra sự hòa hợp chủ ngữ - động từ ở thì hiện tại đơn, câu hỏi quá khứ đơn và cách dùng "was/were" với chủ ngữ "They".',
                        solution: 'Đáp án đúng là A, B và D.<br>Câu C sai vì chủ ngữ số nhiều "They" phải đi với "were" (They were...), không dùng "was".'
                    },
                    {
                        id: 12,
                        type: 'text',
                        level: 'Mức 3',
                        points: 10,
                        tag: 'Word Reordering',
                        prompt: 'Reorder the words to make a complete question:  did / yesterday / What / you / do / ?',
                        inputLabel: 'Question:',
                        placeholder: 'Write the full question...',
                        answer: 'What did you do yesterday?',
                        acceptedAnswers: ['What did you do yesterday?', 'What did you do yesterday'],
                        displayAnswer: 'What did you do yesterday?',
                        guidance: 'Cấu trúc câu hỏi thì quá khứ đơn với từ để hỏi: Từ để hỏi (What) + trợ động từ (did) + chủ ngữ (you) + động từ nguyên mẫu (do) + thời gian?',
                        solution: 'Câu hỏi đúng là:<br>What did you do yesterday?'
                    }
                ]
            }
        ]
    });
})();
