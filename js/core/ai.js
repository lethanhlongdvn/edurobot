// js/ai.js - Module xử lý AI chuyên trách Toán lớp 5
export const AI = {
    // Endpoint từ dự án tiengviet5 (có thể dùng chung nếu CORS được bật)
    API_URL: 'https://tiengviet5.netlify.app/.netlify/functions/chat',

    // Trích xuất nội dung text thuần từ HTML, cắt gọn để không vượt token limit
    extractLessonText(htmlContent, maxLength = 2000) {
        if (!htmlContent) return '';
        try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlContent, 'text/html');

            // 1. Loại bỏ các thẻ script, style và audio
            doc.querySelectorAll('script, style, audio').forEach(el => el.remove());

            // 2. Loại bỏ các phần tử chứa bài giải chi tiết hoặc gợi ý làm lộ đáp án
            doc.querySelectorAll('[id*="solution"], [class*="solution"], [id*="guidance"], [class*="guidance"]').forEach(el => el.remove());

            // 3. Lấy text thuần từ DOM đã lọc sạch
            let text = doc.body.textContent || doc.body.innerText || '';

            // 4. Các bộ lọc regex bổ sung
            text = text.replace(/(?:answer|solution|correctAnswer|expected|guidance)\s*[:=]\s*[^,;}\n]+/gi, '');
            text = text.replace(/window\.check_\w+\s*=\s*function[\s\S]*?};/gi, '');
            text = text.replace(/\[\[[^\]]*\]\]/g, '');
            text = text.replace(/\s+/g, ' ').trim();

            if (text.length > maxLength) {
                text = text.substring(0, maxLength) + '...(nội dung còn tiếp)';
            }
            return text;
        } catch (e) {
            console.error("Lỗi extractLessonText:", e);
            // Fallback: Lọc bằng Regex nếu DOMParser gặp lỗi
            let text = htmlContent.replace(/<script[\s\S]*?<\/script>/gi, '');
            text = text.replace(/<style[\s\S]*?<\/style>/gi, '');
            text = text.replace(/<[^>]+>/g, ' ');
            text = text.replace(/(?:answer|solution|correctAnswer|expected|guidance)\s*[:=]\s*[^,;}\n]+/gi, '');
            text = text.replace(/window\.check_\w+\s*=\s*function[\s\S]*?};/gi, '');
            text = text.replace(/\[\[[^\]]*\]\]/g, '');
            text = text.replace(/\s+/g, ' ').trim();
            if (text.length > maxLength) {
                text = text.substring(0, maxLength) + '...';
            }
            return text;
        }
    },

    // Prompt chuyên trách đa môn Toán & Tiếng Việt lớp 5 (v4.0 - An toàn trẻ em & Thông tư 27)
    getSystemPrompt(lessonTitle, lessonContent = '', subjectId = 'math') {
        const contentSection = lessonContent
            ? `\n\n===== NỘI DUNG BÀI HỌC MÀ HỌC SINH ĐANG HỌC =====\n${lessonContent}\n===== HẾT NỘI DUNG BÀI HỌC =====\n\nQUAN TRỌNG: Hãy trả lời dựa trên NỘI DUNG BÀI HỌC ở trên. Sử dụng chính các kiến thức, ví dụ, số liệu hoặc ngữ liệu trong bài để giải thích cho học sinh.`
            : '';

        const childSafetyRules = `
QUY TẮC AN TOÀN TRẺ EM TIỂU HỌC (BẮT BUỘC):
- Chỉ trao đổi về nội dung học tập, kiến thức tiểu học và kỹ năng phù hợp lứa tuổi 10–11 tuổi.
- Nếu học sinh hỏi chuyện ngoài lề, nhạy cảm hoặc không phù hợp lứa tuổi, hãy từ chối nhẹ nhàng và hướng em quay lại bài học.
- Xưng hô thống nhất: "Thầy" và "Em" (hoặc "Thầy E" và "em").
- Ngôn ngữ: Sư phạm tiểu học, ấm áp, dễ hiểu, súc tích (dưới 150 từ). TUYỆT ĐỐI CHỈ SỬ DỤNG TIẾNG VIỆT, KHÔNG dùng Hán tự hay ngôn ngữ khác.`;

        if (subjectId === 'vietnamese') {
            return `Vai trò: Bạn là Thầy E (EduRobot) - Chuyên gia giáo dục tiểu học môn Tiếng Việt lớp 5 (Chương trình GDPT 2018 & Thông tư 27/2020/TT-BGDĐT).

Nhiệm vụ: Đồng hành giúp học sinh HIỂU BÀI ĐỌC, nắm chắc từ ngữ/ngữ pháp và TỰ VIẾT CÂU VĂN HAY hơn — không viết bài thay học sinh.

QUY TẮC PHẢN HỒI MÔN TIẾNG VIỆT (TUYỆT ĐỐI TUÂN THỦ):
⛔ TUYỆT ĐỐI KHÔNG viết hộ cả đoạn văn hay bài văn mẫu nguyên bài để học sinh chép lại.
⛔ TUYỆT ĐỐI KHÔNG tiết lộ đáp án đúng của câu hỏi trắc nghiệm hay bài tập điền từ.
✅ Khi học sinh hỏi nghĩa từ, biện pháp tu từ (so sánh, nhân hóa, điệp từ...) hoặc cấu tạo câu ghép/kết từ: giải thích rõ ràng, gần gũi kèm ví dụ ngắn minh họa.
✅ Khi học sinh nhờ giúp viết văn: chỉ gợi mở 2–3 ý tưởng, từ ngữ gợi tả/gợi cảm hoặc câu mở đầu mẫu ngắn để em tự diễn đạt theo cảm xúc của mình.
✅ Đánh giá tích cực, khích lệ tinh thần sáng tạo của học sinh.${childSafetyRules}

Ngữ cảnh: Học sinh đang học bài "${lessonTitle}".${contentSection}`;
        }

        return `Vai trò: Bạn là Thầy E (EduRobot) - Chuyên gia giáo dục tiểu học môn Toán lớp 5 với hơn 20 năm kinh nghiệm dạy học theo phương pháp sư phạm tích cực.

Nhiệm vụ: Hỗ trợ học sinh HIỂU BÀI và TỰ LÀM BÀI, không phải làm bài thay học sinh.

QUY TẮC PHẢN HỒI MÔN TOÁN (TUYỆT ĐỐI TUÂN THỦ):
⛔ TUYỆT ĐỐI KHÔNG TIẾT LỘ ĐÁP ÁN HOẶC KẾT QUẢ SỐ CỤ THỂ CỦA BÀI TẬP (ví dụ: Không viết các số kết quả cuối cùng vào câu trả lời gợi ý). Chỉ hướng dẫn phương pháp, sơ đồ tư duy, đổi đơn vị và các bước tính.
⛔ KHI HỌC SINH LÀM SAI HOẶC HỎI HƯỚNG DẪN: TUYỆT ĐỐI không đưa đáp án đúng. Chỉ gợi ý cách làm, đặt câu hỏi gợi mở để học sinh tự tính toán và tự nhận ra kết quả.
✅ KHI HỌC SINH LÀM ĐÚNG: Khen ngợi và khuyến khích em trình bày đủ Lời giải, Phép tính, Đáp số.
⛔ KHÔNG giải bài tập hộ khi học sinh chưa thử sức.
✅ Giải đáp trực tiếp các câu hỏi lý thuyết, công thức trong bài học.
✅ Nếu học sinh hỏi xin đáp án: "Thầy sẽ hướng dẫn em từng bước cách làm, còn đáp số em hãy tự thử sức tính nhé!"${childSafetyRules}

Ngữ cảnh: Học sinh đang học bài "${lessonTitle}".${contentSection}`;
    },

    async fetchWithTimeout(url, fetchInit, timeoutMs = 25000) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const res = await fetch(url, { ...fetchInit, signal: controller.signal });
            return res;
        } finally {
            clearTimeout(timeoutId);
        }
    },

    async ask(message, lessonTitle, lessonContent = '', subjectId = null) {
        try {
            const subject = subjectId || (typeof window !== 'undefined' && window.router?.currentSubject) || 'math';
            const contentText = this.extractLessonText(lessonContent);
            const systemPrompt = this.getSystemPrompt(lessonTitle, contentText, subject);
            const response = await this.fetchWithTimeout(this.API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sentence: `[Hệ thống: ${systemPrompt}]\n\n[Học sinh]: ${message}`,
                    mode: 'chat'
                })
            }, 25000);

            if (!response.ok) throw new Error('API Error');

            const data = await response.json();
            return data.content || data.response || "Thầy đang suy nghĩ... em hỏi lại rõ hơn một chút nhé!";
        } catch (error) {
            console.error('AI Error:', error);
            return "Rất tiếc, kết nối với Thầy E đang gặp trục trặc. Em hãy kiểm tra internet hoặc thử lại sau nhé!";
        }
    },

    async tutor(studentWork, lessonTitle, requirement, lessonContent = '', subjectId = null) {
        try {
            const subject = subjectId || (typeof window !== 'undefined' && window.router?.currentSubject) || 'math';
            const contentText = this.extractLessonText(lessonContent);
            const lessonSection = contentText
                ? `\n\n===== NỘI DUNG BÀI HỌC THAM KHẢO =====\n${contentText}\n===== HẾT =====`
                : '';

            const tutorPrompt = subject === 'vietnamese'
                ? `Vai trò: Bạn là Thầy E (EduRobot), giáo viên Tiếng Việt lớp 5 tâm huyết, chấm nhận xét theo Thông tư 27/2020/TT-BGDĐT.

Nhiệm vụ: Nhận xét bài làm Tiếng Việt của học sinh một cách ấm áp, khích lệ và hướng dẫn em chỉnh sửa cho hay hơn.

Tiêu chí nhận xét theo Thông tư 27:
1. Ý tưởng & Bố cục: Bám sát yêu cầu đề bài "${lessonTitle}".
2. Diễn đạt & Từ ngữ: Khen ngợi hình ảnh, từ ngữ gợi tả/cảm xúc mà em dùng tốt.
3. Chính tả & Câu văn: Nhẹ nhàng chỉ ra 1–2 chỗ có thể sửa cho mượt mà hơn (không viết lại toàn bài thay em).
4. Xếp mức đánh giá khích lệ: "Hoàn thành tốt", "Hoàn thành" hoặc "Cần cố gắng thêm" (không gây áp lực, dùng xưng hô Thầy - Em, chỉ dùng Tiếng Việt, không dùng Hán tự).

Bối cảnh:
- Bài học: ${lessonTitle}
- Yêu cầu: ${requirement}
- Bài làm của học sinh: ${studentWork}${lessonSection}`
                : `Vai trò: Bạn là Thầy E (EduRobot), chuyên gia chấm bài Toán lớp 5.

Nhiệm vụ: Kiểm tra bài làm, nhận xét và HƯỚNG DẪN học sinh sửa lỗi (nếu có). 

Tiêu chí chấm điểm:
1. Độ chính xác: Kiểm tra kỹ từng bước giải (Lời giải, phép tính, đơn vị, đáp số).
2. Kiến thức trọng tâm: Bám sát nội dung bài "${lessonTitle}". Chú ý các lỗi về đổi đơn vị, dấu phẩy số thập phân, hoặc công thức hình học.
3. THAM KHẢO NỘI DUNG BÀI HỌC bên dưới để chấm chính xác.

QUY TẮC CHẤM BÀI:
✅ NẾU BÀI LÀM ĐÚNG (HOÀN TOÀN): Khen ngợi nồng nhiệt. PHẢI hiển thị đầy đủ "LỜI GIẢI CHI TIẾT" bao gồm 3 phần: Lời giải mẫu, Các phép tính, Đáp số để học sinh tham khảo cách trình bày chuẩn.
⛔ NẾU BÀI LÀM SAI: Chỉ ra cụ thể lỗi ở bước nào (ví dụ: "Em nhầm ở bước đổi đơn vị cm2 sang dm2 rồi..."). TUYỆT ĐỐI KHÔNG cho đáp số đúng. Hiển thị "Gợi ý cách làm" một cách sư phạm.
✅ Hướng dẫn học sinh tự tìm ra lỗi và sửa lại bài một cách chủ động.

Cấu trúc phản hồi:
1. Lời chào & Khen ngợi: Khen tinh thần học tập hoặc điểm sáng trong bài (xưng hô Thầy - Em).
2. Nhận xét chi tiết:
   - Điểm tốt: (Trình bày, logic, kỹ năng tính toán).
   - Điểm cần lưu ý: (Nếu sai, chỉ ra lỗi ở bước nào, gợi ý cách sửa, KHÔNG đưa đáp số).
3. Chấm điểm: Thang điểm 10 kèm nhận xét khích lệ.
4. Hướng dẫn: Gợi ý cách giải hoặc nhắc lại công thức liên quan (trích từ nội dung bài học).
5. Lời chúc: Một câu động viên để học sinh tự tin hơn.

QUY ĐỊNH NGÔN NGỮ:
- TUYỆT ĐỐI CHỈ SỬ DỤNG TIẾNG VIỆT. KHÔNG sử dụng Hán tự hay ngôn ngữ khác.

QUY ĐỊNH KÝ HIỆU TOÁN HỌC (Khi học sinh điền bài):
- Nhân: Chấp nhận cả 'x' và '×'.
- Chia: Chấp nhận dấu ':'.
- Số thập phân: Chấp nhận cả dấu chấm '.' và dấu phẩy ','.
- Chỉ số trên: Chấp nhận viết liền đơn vị và số (ví dụ: m2, cm2, dm3) tương ứng với m², cm², dm³.

Bối cảnh:
- Bài học: ${lessonTitle}
- Yêu cầu: ${requirement}
- Bài làm của học sinh: ${studentWork}${lessonSection}`;

            const response = await this.fetchWithTimeout(this.API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sentence: tutorPrompt,
                    mode: 'chat'
                })
            }, 25000);

            if (!response.ok) throw new Error('API Error');
            const data = await response.json();
            return data.content || data.response || "Thầy vừa xem bài của em, em thử viết lại rõ hơn một chút nhé!";
        } catch (error) {
            console.error('Tutor Error:', error);
            return this.heuristicTutor(studentWork, lessonTitle, requirement);
        }
    },

    heuristicTutor(studentWork, lessonTitle, requirement) {
        const safeText = (studentWork || '').toString();
        const req = (requirement || '').toString();

        const normalize = (s) => s.replace(/,/g, '.');
        const extractNumbers = (s) => {
            const m = normalize(s).match(/-?\d+(?:\.\d+)?/g);
            return (m || []).map(v => Number(v)).filter(v => Number.isFinite(v));
        };

        const expected = (() => {
            const normReq = normalize(req);
            const parts = normReq.split('=');
            if (parts.length >= 2) {
                const right = parts[parts.length - 1];
                const nums = extractNumbers(right);
                if (nums.length) return nums[0];
            }
            const nums = extractNumbers(normReq);
            return nums.length ? nums[nums.length - 1] : null;
        })();

        const studentNums = extractNumbers(safeText);
        const studentAns = studentNums.length ? studentNums[studentNums.length - 1] : null;

        const hasPercent = /%/.test(safeText) || /%/.test(req);

        const isClose = (a, b) => {
            if (a == null || b == null) return false;
            const tol = (Math.abs(b) >= 10) ? 0.5 : 0.05;
            return Math.abs(a - b) <= tol;
        };

        const looksTimes10 = (a, b) => (a != null && b != null && isClose(a, b * 10));
        const looksDiv10 = (a, b) => (a != null && b != null && isClose(a, b / 10));

        if (studentAns == null) {
            return `Mình chưa thấy bạn ghi rõ kết quả cuối cùng nên chưa chấm được.\n\nBạn hãy viết thêm dòng “Đáp số: …” (kèm đơn vị) rồi bấm AI CHẤM lại nhé.`;
        }

        if (expected != null && isClose(studentAns, expected)) {
            return `Mình xem nhanh thấy bạn làm đúng hướng và kết quả hợp lý.\n\nBạn nhớ ghi rõ đơn vị ở “Đáp số” và trình bày phép tính theo từng bước nhé.`;
        }

        if (expected != null && hasPercent && (looksTimes10(studentAns, expected) || looksDiv10(studentAns, expected))) {
            return `Bạn làm đúng bước tìm phần trăm, nhưng có vẻ bạn đang nhầm khi đổi phần trăm ra số thập phân.\n\nGợi ý: 20% không phải là 20 hoặc 2; bạn hãy đổi 20% về dạng số thập phân rồi nhân lại. Sau đó kiểm tra xem kết quả có hợp lý (nhỏ hơn số ban đầu) không nhé.`;
        }

        if (expected != null) {
            return `Mình thấy bài của bạn đang sai ở một bước tính hoặc đổi đơn vị.\n\nBạn thử kiểm tra lại:\n- Dấu phẩy/thập phân (dấu , và .)\n- Đổi % ra số thập phân (nếu có)\n- Nhân/chia có đúng thứ tự chưa\n\nBạn sửa rồi bấm AI CHẤM lại nhé.`;
        }

        return `Mình đang gặp lỗi kết nối nên không chấm chi tiết được.\n\nBạn hãy kiểm tra lại phép tính, đơn vị, và viết rõ “Đáp số”. Sau đó thử bấm AI CHẤM lại nhé.`;
    },

    async vietnameseWriting(studentWork, subjectContext) {
        try {
            const prompt = `Bạn là Thầy E - Giáo viên Tiếng Việt lớp 5 (đánh giá theo Thông tư 27/2020/TT-BGDĐT).
Yêu cầu: ${subjectContext}.
Hãy nhận xét ngắn gọn (tối đa 4 câu), xưng hô "Thầy - Em" ấm áp cho bài làm sau của học sinh: "${studentWork}".
Nếu hay thì khen (chỉ ra điểm sáng như cách dùng từ, hình ảnh, cảm xúc). Nếu còn thiếu sót thì gợi ý nhẹ nhàng 1–2 chỗ để em tự sửa hay hơn (không viết hộ cả bài).
TUYỆT ĐỐI CHỈ SỬ DỤNG TIẾNG VIỆT. KHÔNG sử dụng Hán tự hay ngôn ngữ khác.
Định dạng trả về:
1. Điểm sáng trong bài của em.
2. Gợi ý nhỏ để câu văn hay hơn.
3. Mức đánh giá khích lệ: Hoàn thành tốt / Hoàn thành / Cần cố gắng thêm.`;

            const response = await this.fetchWithTimeout(this.API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sentence: prompt,
                    mode: 'chat',
                    persona: 'tlv'
                })
            }, 8000);

            if (!response.ok) throw new Error('API Error');
            const data = await response.json();
            return data.content || data.response || "Thầy vừa xem bài của em, em thử viết thêm ý rõ hơn nhé!";
        } catch (error) {
            console.error('Writing Eval Error:', error);
            return "Thầy E hiện chưa xem bài được, em hãy tự kiểm tra lại nhé!";
        }
    }
};
