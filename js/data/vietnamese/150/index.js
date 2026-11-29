export const lesson150 = {
    "title": "Đánh giá, chỉnh sửa bài văn tả người",
    "week": 22,
    "subject": "Viết",
    "theme": "Vẻ đẹp cuộc sống",
    
    "content": `<div class="glass-card rounded-[24px] p-6 md:p-8 shadow-lg mb-8 border-l-8 border-orange-400">
                            <h3 class="font-black text-xl text-gray-800 mb-6 flex items-center">
                                <span class="bg-orange-100 text-orange-600 rounded-lg px-3 py-1 text-sm mr-3">2. Tự đánh giá</span>
                                Đọc lại và tự đánh giá bài làm
                            </h3>
                            <p class="text-gray-600 mb-4 italic">Em hãy đọc lại bài văn của mình và tự đánh giá theo các tiêu chí dưới đây nhé (Bấm vào sao để chọn):</p>
                            
                            <div class="space-y-4">
                                <!-- Tiêu chí 1 -->
                                <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white/50 rounded-xl star-group" data-row="1">
                                    <div class="font-bold text-gray-700">1. Nội dung (Miêu tả ngoại hình, hoạt động nổi bật đặc điểm riêng):</div>
                                    <div class="flex gap-1">
                                        <button onclick="rateViet(this, 1)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 2)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 3)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 4)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 5)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                    </div>
                                </div>
                                <!-- Tiêu chí 2 -->
                                <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white/50 rounded-xl star-group" data-row="2">
                                    <div class="font-bold text-gray-700">2. Cấu trúc (Đủ 3 phần: Mở bài, Thân bài, Kết bài):</div>
                                    <div class="flex gap-1">
                                        <button onclick="rateViet(this, 1)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 2)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 3)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 4)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 5)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                    </div>
                                </div>
                                <!-- Tiêu chí 3 -->
                                <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white/50 rounded-xl star-group" data-row="3">
                                    <div class="font-bold text-gray-700">3. Tình cảm (Thể hiện rõ tình cảm với người được tả):</div>
                                    <div class="flex gap-1">
                                        <button onclick="rateViet(this, 1)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 2)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 3)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 4)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 5)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                    </div>
                                </div>
                                <!-- Tiêu chí 4 -->
                                <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white/50 rounded-xl star-group" data-row="4">
                                    <div class="font-bold text-gray-700">4. Trình bày (Sạch đẹp, đúng chính tả, không lỗi diễn đạt):</div>
                                    <div class="flex gap-1">
                                        <button onclick="rateViet(this, 1)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 2)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 3)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 4)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                        <button onclick="rateViet(this, 5)" class="star-btn text-lg md:text-2xl text-gray-300 hover:scale-125 transition-transform">☆</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="glass-card rounded-[24px] p-6 md:p-8 shadow-lg mb-8 border-l-8 border-blue-500">
                            <h3 class="font-black text-xl text-gray-800 mb-6 flex items-center">
                                <span class="bg-blue-100 text-blue-600 rounded-lg px-3 py-1 text-sm mr-3">3. Chỉnh sửa bài văn</span>
                                Viết lại câu văn hay hơn
                            </h3>
                            
                            <!-- Câu a -->
                            <div class="mb-6 p-4 bg-white/60 rounded-2xl">
                                <p class="font-bold text-gray-700 mb-2">a. Sử dụng từ ngữ giàu sức gợi tả hoặc hình ảnh so sánh gây ấn tượng:</p>
                                <div class="flex gap-2 mb-3">
                                    <input type="text" id="viet-inputA" placeholder="Ví dụ: Giọng nói của bà trầm bổng như tiếng chuông..." class="flex-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                    <button onclick="checkVietAI('a')" class="bg-blue-600 text-white font-bold px-5 py-2 rounded-xl hover:bg-blue-700 transition-all flex items-center gap-2 shadow-md active:scale-95">
                                        <div class="w-5 h-5 bg-white rounded flex items-center justify-center text-blue-600 font-black text-[10px] shadow-sm">E</div>
                                        <span>Xem nhận xét</span>
                                    </button>
                                </div>
                                <div id="feedback-viet-inputA" class="hidden p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm"></div>
                            </div>

                            <!-- Câu b -->
                            <div class="mb-6 p-4 bg-white/60 rounded-2xl">
                                <p class="font-bold text-gray-700 mb-2">b. Bộc lộ suy nghĩ, cảm xúc với người được tả:</p>
                                <div class="flex gap-2 mb-3">
                                    <input type="text" id="viet-inputB" placeholder="Ví dụ: Em sẽ không bao giờ quên..." class="flex-1 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none">
                                    <button onclick="checkVietAI('b')" class="px-8 py-3 bg-rose-600 text-white text-lg font-black rounded-2xl shadow-lg hover:bg-rose-700 active:scale-95 flex items-center gap-2">
                                        <div class="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-rose-600 font-black text-xs shadow-sm">E</div>
                                        CHẤM BÀI
                                    </button>
                                </div>
                                <div id="feedback-viet-inputB" class="hidden p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm"></div>
                            </div>
                        </div>

                        <!-- Image Upload for Mobile Students -->
                        <div class="glass-card rounded-[24px] p-6 md:p-8 shadow-lg mb-8 border-l-8 border-blue-500 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div class="flex-1">
                                <label class="block text-blue-600 font-bold text-base mb-1">📷 Nộp ảnh chụp bài làm (nếu không nhập máy)</label>
                                <p class="text-sm text-blue-600">Em có thể viết ra giấy rồi chụp ảnh nộp cho thầy nhé!</p>
                            </div>
                            <div class="relative">
                                <input type="file" id="viet221-file" accept="image/*" capture="environment" class="hidden" 
                                    onchange="const s = document.getElementById('file-status-221'); if(s) { s.innerText = '✅ Đã chọn ảnh: ' + this.files[0].name; s.classList.remove('hidden'); }">
                                <label for="viet221-file" class="cursor-pointer bg-white text-blue-600 font-bold py-3 px-6 rounded-xl border-2 border-blue-300 hover:bg-blue-50 transition-all flex items-center gap-2 shadow-sm">
                                    <div class="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-black text-[10px] shadow-sm">E</div>
                                    <span>Chọn / Chụp Ảnh</span>
                                </label>
                            </div>
                        </div>
                        <div id="file-status-221" class="hidden text-center text-green-600 font-bold bg-green-50 p-2 rounded-lg border border-green-200 mb-6"></div>

                        <!-- Submit Button Container -->
                        <div class="text-center mt-8">
                            <button onclick="startSubmitLesson221Viet()" class="bg-gradient-to-r from-teal-500 to-teal-700 text-white font-black text-lg py-4 px-10 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 mx-auto">
                                <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-teal-600 font-black text-sm shadow-sm">E</div>
                                <span>NỘP BÀI TỰ ĐÁNH GIÁ & SỬA LỖI</span>
                            </button>
                        </div>`,
    
    "quizPool": [
        { "question": "Một bài văn tả người hoàn chỉnh cần có cấu trúc gồm mấy phần?", "options": ["2 phần", "3 phần (Mở bài, Thân bài, Kết bài)", "4 phần", "Chỉ cần 1 đoạn văn"], "answer": 1 },
        { "question": "Trong phần Thân bài của bài văn tả người, nội dung chính cần làm nổi bật là gì?", "options": ["Chỉ kể năm sinh của người đó", "Miêu tả ngoại hình tiêu biểu và hoạt động, tính cách nổi bật", "Tả phong cảnh xung quanh là chính", "Chép lại một bài thơ"], "answer": 1 },
        { "question": "Khi tả ngoại hình của một người, em nên chọn chi tiết như thế nào?", "options": ["Tả lần lượt từng sợi tóc, từng móng tay", "Chọn những nét tiêu biểu, gây ấn tượng riêng của người đó", "Không cần tả ngoại hình", "Chỉ tả quần áo đang mặc"], "answer": 1 },
        { "question": "Câu văn nào sử dụng hình ảnh so sánh gợi tả khi miêu tả người?", "options": ["Bà em năm nay đã ngoài bảy mươi tuổi.", "Mái tóc bà bạc trắng như cước, bồng bềnh như mây.", "Hằng ngày bà nấu cơm cho cả nhà.", "Em rất yêu quý bà của em."], "answer": 1 },
        { "question": "Để bài văn tả người có chiều sâu và sinh động, bên cạnh tả ngoại hình em cần kết hợp tả gì?", "options": ["Hoạt động, cử chỉ, lời nói và tính cách", "Giá tiền đồ vật", "Lịch sử địa lí địa phương", "Công thức tính toán"], "answer": 0 },
        { "question": "Phần Mở bài của bài văn tả người có nhiệm vụ gì?", "options": ["Giới thiệu người được tả và nêu ấn tượng ban đầu", "Nêu kết quả công việc của người đó", "Sửa lỗi chính tả cho bài văn", "Tóm tắt tính cách cả gia đình"], "answer": 0 },
        { "question": "Phần Kết bài của bài văn tả người thường thể hiện điều gì?", "options": ["Tả lại chiều cao, cân nặng", "Tình cảm, suy nghĩ, sự gắn bó của em đối với người được tả", "Giới thiệu lại nghề nghiệp", "Bắt đầu tả một người khác"], "answer": 1 },
        { "question": "Khi tự đánh giá bài văn tả người, tiêu chí 'Trình bày' kiểm tra điều gì?", "options": ["Độ dài bài văn", "Chữ viết sạch đẹp, đúng chính tả, đặt dấu câu đúng và diễn đạt rõ ràng", "Số lượng nhân vật phụ", "Màu sắc bìa vở"], "answer": 1 },
        { "question": "Từ ngữ nào sau đây thích hợp để tả giọng nói dịu dàng của cô giáo hoặc mẹ?", "options": ["Ồm ồm, gay gắt", "Êm ái, truyền cảm, ấm áp", "Vang dội như sấm", "Nhát gừng, khó nghe"], "answer": 1 },
        { "question": "Nếu bài làm của em chưa bộc lộ rõ tình cảm với người được tả, em nên chỉnh sửa thế nào?", "options": [
            "Viết thêm chi tiết về tuổi tác",
            "Bổ sung câu văn bộc lộ cảm xúc chân thành xen kẽ khi tả hoặc ở Kết bài",
            "Xóa bỏ phần Mở bài",
            "Thay bằng các con số"
        ], "answer": 1 },
        { "question": "Từ ngữ nào gợi tả đôi mắt hiền từ, đầy yêu thương?", "options": ["Sắc lạnh", "Lấp lánh niềm vui, ánh lên vẻ hiền hậu", "Nhắm nghiền", "Lơ đãng"], "answer": 1 },
        { "question": "Khi miêu tả hoạt động của người lao động (ví dụ: bác nông dân, chú công nhân), em nên chú ý từ loại nào?", "options": ["Các động từ và tính từ gợi tả động tác nhanh nhẹn, khéo léo", "Chỉ dùng đại từ xưng hô", "Chỉ dùng số từ", "Chỉ dùng quan hệ từ"], "answer": 0 },
        { "question": "Lỗi lặp từ trong bài văn tả người (ví dụ lặp lại từ 'rất đẹp' nhiều lần) nên khắc phục bằng cách nào?", "options": [
            "Giữ nguyên để nhấn mạnh",
            "Thay thế bằng các từ đồng nghĩa hoặc hình ảnh so sánh giàu sức gợi",
            "Xóa hết cả đoạn văn",
            "Viết hoa tất cả các từ"
        ], "answer": 1 },
        { "question": "Cách mở bài nào giúp bài văn tả người tự nhiên và cuốn hút hơn?", "options": [
            "Mở bài gián tiếp (dẫn dắt từ một kỉ niệm, hình ảnh hoặc câu hát gần gũi)",
            "Chỉ viết 3 chữ tên người được tả",
            "Không cần viết Mở bài",
            "Chép nguyên đề bài"
        ], "answer": 0 },
        { "question": "Sau khi nghe thầy cô và bạn góp ý, bước tiếp theo quan trọng nhất để nâng cao năng lực viết là gì?", "options": [
            "Gấp vở lại ngay",
            "Tự đọc lại và viết sửa những câu, đoạn chưa đạt cho hay hơn",
            "Chép lại bài của bạn",
            "Chỉ đọc lướt qua tiêu đề"
        ], "answer": 1 }
    ]
};
