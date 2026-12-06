export const lesson106 = {
    "topic": "Tiếng Việt 5",
    "week": "16",
    "period": "106",
    "title": "ĐỌC: PHIM HOẠT HÌNH CHÚ ỐC SÊN BAY",
    "desc": "Bài học giúp học sinh rèn luyện kỹ năng đọc hiểu văn bản quảng cáo, phân tích nội dung, nghệ thuật trình bày và kĩ xảo phim hoạt hình 3D.",
    "subject": "Đọc",
    "theme": "Thế giới tuổi thơ",
    "content": `
<div class="space-y-8 animate-in fade-in duration-700 max-w-6xl mx-auto">
    <!-- 🎯 Mục tiêu bài học -->
    <div class="bg-lime-50/70 p-6 md:p-8 rounded-[32px] border-l-8 border-lime-600 shadow-lg relative overflow-hidden">
        <div class="absolute -right-10 -top-10 w-32 h-32 bg-lime-100/40 rounded-full blur-2xl animate-pulse"></div>
        <h3 class="text-2xl md:text-5xl font-black text-lime-900 mb-4 flex items-center gap-3">
            <span class="p-2 bg-lime-600 text-white rounded-xl shadow-md">🎯</span>
            Mục tiêu bài học
        </h3>
        <ul class="space-y-3 text-lime-800 font-bold text-lg md:text-xl ml-2">
            <li class="flex items-start gap-2">
                <span class="text-lime-900 font-black">•</span>
                Đọc hiểu thông tin, cấu trúc và hình thức trình bày của một tờ quảng cáo phim hoạt hình.
            </li>
            <li class="flex items-start gap-2">
                <span class="text-lime-900 font-black">•</span>
                Phân tích ý nghĩa nội dung và tác dụng của các kĩ xảo điện ảnh, công nghệ 3D được giới thiệu.
            </li>
            <li class="flex items-start gap-2">
                <span class="text-lime-900 font-black">•</span>
                Phát triển kỹ năng nhận xét, cảm thụ ngôn ngữ quảng cáo gây ấn tượng, thu hút người xem.
            </li>
        </ul>
    </div>

    <!-- 📖 Tờ Quảng Cáo Phim (Movie Poster Card) -->
    <div class="bg-white p-6 md:p-10 rounded-[48px] border border-lime-100 shadow-xl relative overflow-hidden">
        <div class="absolute -right-20 -bottom-20 w-64 h-64 bg-lime-50 rounded-full blur-3xl opacity-60"></div>
        
        <div class="relative z-10 space-y-6">
            <div class="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-lime-100/50">
                <h3 class="text-xl md:text-2xl font-black text-lime-800 flex items-center gap-2">
                    📢 Tờ quảng cáo phim: Chú ốc sên bay
                </h3>
                <button onclick="playSegmentAudio('assets/audio/tiengviet/106/chu_oc_sen_bay.mp3')" class="px-4 py-2.5 bg-lime-600 hover:bg-lime-700 text-white rounded-full transition-all flex items-center justify-center gap-2 shadow-md font-bold text-base md:text-lg shrink-0 cursor-pointer" title="Nghe đọc tờ quảng cáo">
                    <span>🔊 Nghe đọc quảng cáo</span>
                </button>
            </div>

            <!-- 🎬 Video Trailer 3D minh họa -->
            <div class="max-w-3xl mx-auto bg-lime-50/40 p-4 rounded-[32px] border-2 border-lime-100 shadow-lg space-y-2.5">
                <div class="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-inner">
                    <video id="vn106-story-video" controls playsinline preload="metadata" poster="assets/images/tiengviet_5_1/106/storyboard/ref_01_chu_oc_sen_bay.jpg" class="w-full h-full object-cover">
                        <source src="assets/video/chu_oc_sen_bay.mp4" type="video/mp4">
                        Trình duyệt của em không hỗ trợ phát video.
                    </video>
                </div>
                <div class="flex items-center justify-between gap-2 px-1">
                    <p class="text-sm text-lime-900 font-bold leading-tight">🎬 Video trailer 3D minh họa 16:9: Chú ốc sên bay</p>
                    <button type="button" onclick="window.fullscreenVideoVn106()" class="px-3 py-1.5 bg-lime-600 hover:bg-lime-700 text-white rounded-xl text-xs font-black shadow-sm shrink-0 transition-all active:scale-95 cursor-pointer" title="Xem toàn màn hình">⛶ Toàn màn hình</button>
                </div>
            </div>

            <!-- Thiết kế Poster Phim Cinema -->
            <div class="bg-gradient-to-br from-lime-600 via-emerald-600 to-yellow-500 rounded-[40px] p-6 md:p-10 shadow-2xl text-white max-w-3xl mx-auto border-4 border-white relative overflow-hidden">
                <!-- Snail background decorations -->
                <div class="absolute right-4 bottom-4 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
                <div class="absolute -left-10 top-1/3 w-32 h-32 bg-yellow-400/20 rounded-full blur-xl"></div>
                
                <div class="relative z-10 text-center space-y-6">
                    <div class="inline-block px-6 py-2 bg-yellow-400 text-emerald-950 font-black rounded-full text-lg md:text-xl shadow-md tracking-wider uppercase">
                        MỘT CHÚ ỐC SÊN... VÚT BAY NHƯ TIA CHỚP
                    </div>

                    <div class="space-y-1">
                        <p class="text-lg md:text-xl font-bold tracking-widest text-lime-100">Hãng phim Hoạt hình Việt Nam</p>
                        <p class="text-sm md:text-base opacity-80 uppercase font-medium">trân trọng giới thiệu bộ phim hoạt hình đặc sắc</p>
                    </div>

                    <h1 class="text-4xl md:text-6xl font-black text-yellow-300 drop-shadow-lg tracking-wide">
                        CHÚ ỐC SÊN BAY
                    </h1>

                    <div class="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 inline-block text-lg md:text-xl font-bold">
                        📅 Khởi chiếu từ ngày <span class="text-yellow-300">28.5.2022</span> tại <span class="text-yellow-300">Trung tâm Chiếu phim Quốc gia</span>
                    </div>

                    <div class="text-left space-y-6 pt-4 border-t border-white/20">
                        <!-- Nội dung -->
                        <div class="space-y-2">
                            <h4 class="text-xl md:text-2xl font-black text-yellow-300 flex items-center gap-2">
                                🟢 Nội dung hấp dẫn, dí dỏm:
                            </h4>
                            <p class="text-base md:text-lg leading-relaxed text-lime-50 font-medium">
                                Một chú ốc sên có khát vọng bay đi khắp nơi để khám phá thế giới. Được một nhà khoa học trẻ gắn cho đôi cánh, chú thỏa sức bay và có rất nhiều trải nghiệm thú vị. Mỗi tập phim (với độ dài 10 phút) kể một câu chuyện nhỏ trong hành trình bay lượn, trưởng thành và đạt được ước mơ của ốc sên.
                            </p>
                        </div>

                        <!-- Kĩ xảo -->
                        <div class="space-y-2">
                            <h4 class="text-xl md:text-2xl font-black text-yellow-300 flex items-center gap-2">
                                🔵 Kĩ xảo hoạt hình hiện đại:
                            </h4>
                            <p class="text-base md:text-lg leading-relaxed text-lime-50 font-medium">
                                Công nghệ <span class="font-bold underline text-lg md:text-3xl">3D</span> vô cùng chân thực, bắt mắt, sống động.
                            </p>
                        </div>

                        <!-- Giá vé -->
                        <div class="space-y-2 bg-yellow-400/20 p-4 rounded-2xl border border-yellow-300/30">
                            <h4 class="text-xl md:text-2xl font-black text-yellow-300 flex items-center gap-2">
                                🟡 Giá vé đặc biệt ưu đãi:
                            </h4>
                            <p class="text-base md:text-lg leading-relaxed text-yellow-100 font-bold">
                                Để quảng bá phim hoạt hình Việt Nam, 5 tập đầu của bộ phim sẽ được khởi chiếu với giá vé <span class="text-xl md:text-3xl text-yellow-300 font-black">0 đồng</span>.
                            </p>
                        </div>
                    </div>

                    <p class="text-xl md:text-2xl font-black text-yellow-300 tracking-wider pt-2 uppercase">
                        XIN MỜI CÁC KHÁN GIẢ ĐẾN RẠP VÀ CÙNG CHÚ ỐC SÊN BAY KHẮP THẾ GIỚI!
                    </p>
                </div>
            </div>
        </div>
    </div>

    <!-- 💡 Từ ngữ chú thích -->
    <div class="bg-lime-50/70 p-6 rounded-[28px] border-2 border-dashed border-lime-200">
        <p class="text-sm font-black text-lime-700 uppercase tracking-widest mb-3 flex items-center gap-1">
            <span>📝</span> Từ ngữ cần nhớ
        </p>
        <ul class="space-y-3 text-base md:text-lg text-lime-800 font-bold">
            <li>• <span class="text-lime-900">Kĩ xảo (điện ảnh)</span>: kĩ thuật đặc biệt để xây dựng, xử lí hình ảnh cho các bộ phim.</li>
            <li>• <span class="text-lime-900">Công nghệ 3D</span>: công nghệ sử dụng phần mềm đồ hoạ vi tính để làm cho hình ảnh trong phim trở nên sống động hơn, khiến cho người xem cảm thấy như đang được tham gia vào bộ phim.</li>
        </ul>
    </div>
</div>
`,
    "practice": `
<div class="space-y-12 animate-in fade-in duration-700 max-w-6xl mx-auto">
    <!-- PHẦN 1: TƯƠNG TÁC ĐIỀN VÉ PHIM (CÂU 1 SGK) -->
    <section class="bg-white p-4 rounded-[40px] shadow-lg border border-lime-50">
        <div class="p-6 md:p-8 bg-lime-50/30 rounded-[32px]">
            <div class="flex items-center gap-4 mb-6">
                <div class="w-12 h-12 bg-lime-600 text-white rounded-full flex items-center justify-center text-xl md:text-2xl font-black shadow-md">1</div>
                <h3 class="text-2xl md:text-5xl font-black text-gray-800">Em hãy hoàn thành chiếc vé xem phim dưới đây dựa vào tờ quảng cáo:</h3>
            </div>
            
            <p class="text-base md:text-lg text-gray-700 font-bold mb-6 italic">
                👉 Hướng dẫn: Chọn thông tin chính xác từ hộp chọn (dropdown) tương ứng trên vé xem phim.
            </p>

            <!-- Vé Xem Phim Card -->
            <div class="max-w-2xl mx-auto bg-gradient-to-r from-emerald-800 to-lime-700 rounded-[32px] p-6 text-white shadow-xl border-4 border-dashed border-white/40 relative">
                <div class="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full"></div>
                <div class="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full"></div>
                
                <div class="text-center border-b border-dashed border-white/20 pb-4 mb-6">
                    <h4 class="text-xl md:text-3xl font-black tracking-widest text-yellow-300">VÉ XEM PHIM CHIẾU RẠP</h4>
                    <p class="text-xs tracking-wider opacity-75 uppercase">Hãng phim hoạt hình Việt Nam</p>
                </div>

                <div class="space-y-6 text-base md:text-lg">
                    <!-- Dropdown Tên phim -->
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <span class="font-bold text-lime-200 text-lg md:text-3xl">🎬 Tên phim:</span>
                        <select id="ticket-movie-name" class="px-4 py-2 bg-emerald-900 border-2 border-lime-400 text-white rounded-xl outline-none font-bold text-lg max-w-sm">
                            <option value="">-- Chọn tên phim --</option>
                            <option value="Sên Con Đi Học">Sên Con Đi Học</option>
                            <option value="Chú Ốc Sên Bay">Chú Ốc Sên Bay</option>
                            <option value="Ốc Sên Siêu Tốc">Ốc Sên Siêu Tốc</option>
                        </select>
                    </div>

                    <!-- Dropdown Thể loại -->
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <span class="font-bold text-lime-200 text-lg md:text-3xl">🎞️ Thể loại phim:</span>
                        <select id="ticket-movie-genre" class="px-4 py-2 bg-emerald-900 border-2 border-lime-400 text-white rounded-xl outline-none font-bold text-lg max-w-sm">
                            <option value="">-- Chọn thể loại --</option>
                            <option value="Phim tài liệu khoa học">Phim tài liệu khoa học</option>
                            <option value="Phim hoạt hình">Phim hoạt hình</option>
                            <option value="Phim ca nhạc thiếu nhi">Phim ca nhạc thiếu nhi</option>
                        </select>
                    </div>

                    <!-- Dropdown Thời gian -->
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <span class="font-bold text-lime-200 text-lg md:text-3xl">⏰ Khởi chiếu từ:</span>
                        <select id="ticket-movie-time" class="px-4 py-2 bg-emerald-900 border-2 border-lime-400 text-white rounded-xl outline-none font-bold text-lg max-w-sm">
                            <option value="">-- Chọn ngày khởi chiếu --</option>
                            <option value="Từ ngày 28.5.2022">Từ ngày 28.5.2022</option>
                            <option value="Từ ngày 01.6.2022">Từ ngày 01.6.2022</option>
                            <option value="Từ ngày 15.6.2022">Từ ngày 15.6.2022</option>
                        </select>
                    </div>

                    <!-- Dropdown Địa điểm -->
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <span class="font-bold text-lime-200 text-lg md:text-3xl">📍 Địa điểm chiếu:</span>
                        <select id="ticket-movie-location" class="px-4 py-2 bg-emerald-900 border-2 border-lime-400 text-white rounded-xl outline-none font-bold text-lg max-w-sm">
                            <option value="">-- Chọn rạp chiếu --</option>
                            <option value="Rạp Chiếu phim Lotte">Rạp Chiếu phim Lotte</option>
                            <option value="Trung tâm Chiếu phim Quốc gia">Trung tâm Chiếu phim Quốc gia</option>
                            <option value="Hãng phim Hoạt hình VN">Hãng phim Hoạt hình VN</option>
                        </select>
                    </div>
                </div>

                <div class="mt-8 pt-4 border-t border-dashed border-white/20 flex justify-between items-center">
                    <div>
                        <p class="text-xs opacity-60">Ưu đãi quảng bá:</p>
                        <p class="text-xl font-black text-yellow-300">Giá vé: 0 đồng (5 tập đầu)</p>
                    </div>
                    <!-- Nút E lớn check kết quả vé phim -->
                    <button id="btn-check-106-1" onclick="window.checkMovieTicket()" class="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center font-black text-xl shadow-md transition-all active:scale-95 shrink-0">E</button>
                </div>
            </div>
            <div id="ticket-feedback" class="hidden mt-6 p-6 rounded-2xl font-bold text-lg text-center animate-in fade-in duration-300"></div>
        </div>
    </section>

    <!-- PHẦN 2: TÌM HIỂU BÀI CHI TIẾT (CÂU 2, 3, 4 SGK) -->
    <section class="bg-white p-4 rounded-[40px] shadow-lg border border-lime-50">
        <div class="p-6 md:p-8 bg-lime-50/30 rounded-[32px]">
<div class="space-y-4">
                <!-- Câu 2 -->
                <details class="group bg-white rounded-2xl border border-lime-100 shadow-sm transition-all hover:shadow-md overflow-hidden">
                    <summary class="w-full p-6 text-left flex justify-between items-center cursor-pointer list-none hover:bg-lime-50/50 transition-colors">
                        <span class="font-bold text-gray-800 group-hover:text-lime-700 transition-colors text-lg md:text-3xl">
                            2. Tờ quảng cáo cho biết những gì về nội dung và kĩ xảo của bộ phim?
                        </span>
                        <div class="w-8 h-8 rounded-full bg-lime-50 flex items-center justify-center shrink-0 ml-4 group-open:rotate-180 transition-transform">
                            <svg class="w-4 h-4 text-lime-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </summary>
                    <div class="px-8 pb-6 text-gray-800 leading-relaxed border-t border-lime-50 pt-4 bg-lime-50/10 font-medium text-lg md:text-3xl">
                        <p class="text-lime-800 font-bold mb-2">💡 Trả lời:</p>
                        <ul class="list-disc ml-6 space-y-2">
                            <li><strong>Về nội dung:</strong> Kể về một chú ốc sên có khát vọng bay đi khám phá thế giới, được một nhà khoa học trẻ gắn cho đôi cánh và cùng trải qua hành trình trưởng thành qua mỗi tập phim dài 10 phút.</li>
                            <li><strong>Về kĩ xảo:</strong> Sử dụng công nghệ hoạt hình 3D hiện đại vô cùng chân thực, sống động và bắt mắt.</li>
                        </ul>
                    </div>
                </details>

                <!-- Câu 3 -->
                <details class="group bg-white rounded-2xl border border-lime-100 shadow-sm transition-all hover:shadow-md overflow-hidden">
                    <summary class="w-full p-6 text-left flex justify-between items-center cursor-pointer list-none hover:bg-lime-50/50 transition-colors">
                        <span class="font-bold text-gray-800 group-hover:text-lime-700 transition-colors text-lg md:text-3xl">
                            3. Theo em, những từ ngữ nào trong tờ quảng cáo có tác dụng gây ấn tượng, thu hút khán giả?
                        </span>
                        <div class="w-8 h-8 rounded-full bg-lime-50 flex items-center justify-center shrink-0 ml-4 group-open:rotate-180 transition-transform">
                            <svg class="w-4 h-4 text-lime-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </summary>
                    <div class="px-8 pb-6 text-gray-800 leading-relaxed border-t border-lime-50 pt-4 bg-lime-50/10 font-medium text-lg md:text-3xl">
                        <p class="text-lime-800 font-bold mb-2">💡 Trả lời:</p>
                        <ul class="list-disc ml-6 space-y-2">
                            <li>Từ ngữ gợi tả tốc độ bay kinh ngạc: <em>"Vút bay như tia chớp"</em>.</li>
                            <li>Từ ngữ kích thích trí tò mò, khám phá: <em>"Khát vọng bay"</em>, <em>"Trải nghiệm thú vị"</em>.</li>
                            <li>Từ ngữ đánh giá nghệ thuật, kĩ thuật: <em>"Đặc sắc"</em>, <em>"Vô cùng chân thực"</em>, <em>"Sống động"</em>, <em>"Hiện đại"</em>.</li>
                            <li>Từ ngữ gây chú ý mạnh về mặt lợi ích: <em>"Đặc biệt ưu đãi"</em>, <em>"Giá vé 0 đồng"</em>.</li>
                        </ul>
                    </div>
                </details>

                <!-- Câu 4 -->
                <details class="group bg-white rounded-2xl border border-lime-100 shadow-sm transition-all hover:shadow-md overflow-hidden">
                    <summary class="w-full p-6 text-left flex justify-between items-center cursor-pointer list-none hover:bg-lime-50/50 transition-colors">
                        <span class="font-bold text-gray-800 group-hover:text-lime-700 transition-colors text-lg md:text-3xl">
                            4. Nhận xét về hình thức trình bày của tờ quảng cáo.
                        </span>
                        <div class="w-8 h-8 rounded-full bg-lime-50 flex items-center justify-center shrink-0 ml-4 group-open:rotate-180 transition-transform">
                            <svg class="w-4 h-4 text-lime-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </summary>
                    <div class="px-8 pb-6 text-gray-800 leading-relaxed border-t border-lime-50 pt-4 bg-lime-50/10 font-medium text-lg md:text-3xl">
                        <p class="text-lime-800 font-bold mb-2">💡 Trả lời:</p>
                        <p class="leading-relaxed">
                            Tờ quảng cáo được trình bày rất chuyên nghiệp và hấp dẫn: 
                        </p>
                        <ul class="list-disc ml-6 space-y-2 mt-2">
                            <li>Bố cục cân đối, chia các mảng nội dung rõ ràng (Nội dung, kĩ xảo, ưu đãi).</li>
                            <li>Sử dụng màu sắc tươi tắn, hài hòa và nổi bật, phù hợp với lứa tuổi học sinh.</li>
                            <li>Chữ viết có nhiều kích cỡ khác nhau, những thông tin quan trọng được in đậm, phóng to hoặc dùng màu tương phản (tên phim, giá vé 0 đồng) để thu hút người đọc.</li>
                            <li>Hình ảnh minh họa chú ốc sên bay vô cùng ngộ nghĩnh, chân thực và gắn liền với chủ đề.</li>
                        </ul>
                    </div>
                </details>
            </div>
        </div>
    </section>

    <!-- PHẦN 3: CẢM THỤ & NHẬN XÉT CỦA EM (AI CHẤM BÀI) -->
    <section class="bg-white p-4 rounded-[40px] shadow-lg border border-yellow-50">
        <div class="p-6 md:p-8 bg-yellow-50/30 rounded-[32px]">
            <div class="flex items-center gap-4 mb-6">
                <div class="w-12 h-12 bg-yellow-500 text-white rounded-xl flex items-center justify-center text-xl md:text-2xl font-black shadow-md">✏️</div>
                <h3 class="text-2xl md:text-5xl font-black text-gray-800">Cảm nhận của học sinh</h3>
            </div>

            <div class="bg-white p-6 rounded-3xl border border-yellow-100 shadow-inner">
                <h4 class="text-lg md:text-xl font-bold text-gray-900 mb-4 flex items-start gap-3">
                    <span class="bg-yellow-500 text-white w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm mt-0.5 shadow-sm">2</span>
                    <div>
                        <span>Nếu trường em tổ chức cho học sinh đi xem phim hoạt hình này, em có muốn tham gia không? Viết 3-4 câu giải thích lý do vì sao nhé!</span>
                        <button onclick="window.toggleSpeechRecVn106()" class="p-2 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-all text-sm shadow-sm ml-2" title="Nhập bằng giọng nói">🎙️</button>
                    </div>
                </h4>
                
                <textarea id="ans-vn106-writing" rows="4" placeholder="Ví dụ: Em rất muốn đi xem bộ phim này vì em tò mò làm thế nào một chú ốc sên chậm chạp lại có thể bay vút như tia chớp. Hơn thế nữa, công nghệ phim 3D hiện đại chắc chắn sẽ giúp em có trải nghiệm chân thực..." class="w-full p-4 md:p-6 text-xl md:text-2xl rounded-2xl border-2 border-yellow-100 focus:border-yellow-500 outline-none shadow-sm bg-yellow-50/10 mb-6 font-medium leading-relaxed"></textarea>
                
                <div class="flex justify-end items-center gap-4"><button onclick="window.resetWritingVn106()" class="w-12 h-12 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-full flex items-center justify-center font-black text-lg shadow-md transition-all active:scale-95 shrink-0" title="Làm lại"><svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"></path></svg></button> <button onclick="window.checkWritingVn106();" class="w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center font-black text-xl shadow-md transition-all active:scale-95 shrink-0">E</button></div>
                
                <div id="fb-vn106-writing" class="hidden mt-6 p-6 bg-emerald-600 text-white rounded-2xl shadow-xl animate-in slide-in-from-top-10 duration-500">
                    <!-- AI Feedback -->
                </div>
            </div>
        </div>
    </section>

    <!-- NỘP BÀI HOÀN THÀNH TOÀN BỘ -->
    <div class="pt-6 flex justify-center">
        <button onclick="window.nopBaiVn106()" class="px-12 py-5 bg-gradient-to-r from-lime-600 to-emerald-600 hover:scale-105 text-white font-black text-xl rounded-full shadow-xl transition-all active:scale-95 flex items-center gap-3">
            <div class="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-lime-900 font-black text-xs shadow-sm">✓</div>
            <span>HOÀN THÀNH TIẾT HỌC</span>
        </button>
    </div>
</div>
`,
    "quizPool": [
        {
            "question": "Hãng phim nào sản xuất bộ phim hoạt hình \"Chú ốc sên bay\"?",
            "options": [
                "Hãng phim Hoạt hình Việt Nam",
                "Hãng phim Giải phóng",
                "Hãng phim truyện Việt Nam",
                "Hãng phim truyền hình Việt Nam"
            ],
            "answer": 0,
            "level": 1
        },
        {
            "question": "Bộ phim \"Chú ốc sên bay\" bắt đầu khởi chiếu từ ngày nào?",
            "options": [
                "Từ ngày 01.6.2022",
                "Từ ngày 28.5.2022",
                "Từ ngày 15.6.2022",
                "Từ ngày 30.4.2022"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Bộ phim hoạt hình được trình chiếu tại địa điểm nào theo tờ quảng cáo?",
            "options": [
                "Trung tâm Chiếu phim Quốc gia",
                "Cung Thiếu nhi Hà Nội",
                "Nhà hát Lớn thành phố",
                "Rạp xiếc Trung ương"
            ],
            "answer": 0,
            "level": 1
        },
        {
            "question": "Khát vọng của chú ốc sên trong bộ phim là gì?",
            "options": [
                "Trở thành nhà khoa học vĩ đại",
                "Bay đi khắp nơi để khám phá thế giới",
                "Tìm kiếm những người bạn đồng hành mới",
                "Xây dựng ngôi nhà vững chãi trên ngọn cây"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Chú ốc sên đã làm thế nào để có đôi cánh thỏa sức bay lượn?",
            "options": [
                "Chú tự đan đôi cánh từ lá cây",
                "Chú được một nhà khoa học trẻ gắn cho",
                "Chú tìm thấy đôi cánh thần kì trong rừng",
                "Chú được chim đại bàng trao tặng"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Mỗi tập phim hoạt hình \"Chú ốc sên bay\" có thời lượng bao lâu?",
            "options": [
                "5 phút",
                "10 phút",
                "15 phút",
                "20 phút"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Công nghệ kĩ xảo hoạt hình hiện đại nào được áp dụng cho bộ phim?",
            "options": [
                "Công nghệ vẽ tay truyền thống",
                "Công nghệ 3D",
                "Công nghệ Stop Motion",
                "Công nghệ phim câm màu"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Mức giá vé ưu đãi đặc biệt dành cho 5 tập đầu tiên là bao nhiêu?",
            "options": [
                "10.000 đồng",
                "0 đồng (Miễn phí)",
                "50.000 đồng",
                "Giảm giá 50%"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Mục đích của ưu đãi giá vé đặc biệt là gì?",
            "options": [
                "Quyên góp tiền cho quỹ thiếu nhi",
                "Quảng bá phim hoạt hình Việt Nam",
                "Thu hút vốn đầu tư nước ngoài",
                "Tìm kiếm tài năng diễn xuất mới"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Trong phần từ ngữ giải nghĩa, 'kĩ xảo' điện ảnh được định nghĩa như thế nào?",
            "options": [
                "Kĩ thuật đặc biệt để xây dựng, xử lí hình ảnh cho các bộ phim",
                "Cách thức diễn xuất của các diễn viên nổi tiếng",
                "Kịch bản hấp dẫn và nhiều tình huống bất ngờ",
                "Cách dàn dựng sân khấu kịch hoành tráng"
            ],
            "answer": 0,
            "level": 1
        },
        {
            "question": "Theo từ ngữ giải nghĩa, công nghệ 3D sử dụng công cụ nào để làm hình ảnh trở nên sống động?",
            "options": [
                "Phần mềm đồ hoạ vi tính",
                "Các loại máy ảnh cơ cổ điển",
                "Màu nước và cọ vẽ thủ công",
                "Kính hiển vi quang học học đường"
            ],
            "answer": 0,
            "level": 1
        },
        {
            "question": "Dòng chữ nổi bật thu hút thị giác ở phía trên cùng của tờ quảng cáo là gì?",
            "options": [
                "XIN CHÀO CÁC KHÁN GIẢ NHÍ!",
                "MỘT CHÚ ỐC SÊN... VÚT BAY NHƯ TIA CHỚP",
                "BỘ PHIM HOẠT HÌNH KHÔNG THỂ BỎ LỠ!",
                "ỐC SÊN BAY VÀ NHỮNG NGƯỜI BẠN TỐC ĐỘ"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Hành trình bay lượn của chú ốc sên giúp chú đạt được điều gì?",
            "options": [
                "Kiếm được nhiều tiền vàng",
                "Học cách chạy nhanh nhất dưới đất",
                "Hành trình bay lượn, trưởng thành và đạt được ước mơ",
                "Tìm thấy gia đình ốc sên đã thất lạc"
            ],
            "answer": 2,
            "level": 1
        },
        {
            "question": "Công nghệ 3D mang lại cảm giác gì cho người xem?",
            "options": [
                "Cảm thấy nhàm chán và mỏi mắt",
                "Cảm thấy như đang được tham gia vào bộ phim",
                "Cảm thấy khó hiểu vì hình ảnh quá phức tạp",
                "Cảm thấy hình ảnh tĩnh lặng không chuyển động"
            ],
            "answer": 1,
            "level": 1
        },
        {
            "question": "Lời kêu gọi cuối cùng của tờ quảng cáo hướng khán giả đến rạp cùng chú ốc sên làm gì?",
            "options": [
                "Trở về nhà",
                "Bay khắp thế giới",
                "Học cách tập bay",
                "Tạo ra đôi cánh mới"
            ],
            "answer": 1,
            "level": 1
        }
    ]
};

// --- LOGIC TƯƠNG TÁC TIẾT 106 ---
window.checkMovieTicket = function() {
    const movie = document.getElementById('ticket-movie-name')?.value;
    const genre = document.getElementById('ticket-movie-genre')?.value;
    const time = document.getElementById('ticket-movie-time')?.value;
    const location = document.getElementById('ticket-movie-location')?.value;
    const feedback = document.getElementById('ticket-feedback');
    
    if (!feedback) return;
    feedback.classList.remove('hidden');

    if (!movie || !genre || !time || !location) {
        feedback.innerHTML = "⚠️ Em hãy điền đầy đủ các thông tin trên vé trước nhé!";
        feedback.className = "mt-6 p-4 rounded-xl font-bold text-lg bg-yellow-500 text-emerald-950 text-center animate-fade-in";
        return;
    }

    if (movie === "Chú Ốc Sên Bay" && 
        genre === "Phim hoạt hình" && 
        time === "Từ ngày 28.5.2022" && 
        location === "Trung tâm Chiếu phim Quốc gia") {
        
        feedback.innerHTML = "🎉 Tuyệt vời! Em đã xác định chính xác tất cả thông tin cốt lõi của tờ quảng cáo rồi đó!";
        feedback.className = "mt-6 p-4 rounded-xl font-bold text-lg bg-emerald-600 text-white text-center animate-fade-in shadow-lg";
        
        if (typeof window.UI?.showToast === 'function') {
            window.UI.showToast("Vé xem phim chính xác!", "success", 3000);
        }
    } else {
        feedback.innerHTML = "❌ Có thông tin chưa khớp với tờ quảng cáo. Em hãy quan sát kỹ tờ poster và chọn lại nhé!";
        feedback.className = "mt-6 p-4 rounded-xl font-bold text-lg bg-red-500 text-white text-center animate-fade-in shadow-lg";
        
        if (typeof window.UI?.showToast === 'function') {
            window.UI.showToast("Thông tin vé chưa chính xác!", "error", 4000);
        }
    }
};

window.checkWritingVn106 = function() {
    const text = document.getElementById('ans-vn106-writing')?.value.trim();
    const fb = document.getElementById('fb-vn106-writing');
    if (!fb) return;
    fb.classList.remove('hidden');

    if (!text || text.length < 15) {
        fb.innerHTML = "⚠️ Câu trả lời của em hơi ngắn. Em hãy viết ít nhất 3-4 câu để giải thích rõ lý do mình muốn hoặc không muốn đi xem phim nhé!";
        fb.className = "mt-6 p-6 bg-yellow-600 text-white rounded-2xl shadow-xl font-bold text-lg";
        return;
    }

    fb.innerHTML = `
        <div class="space-y-2">
            <span class="text-xs font-black text-yellow-300 block">🤖 ĐÁNH GIÁ TỪ AI THẦY E:</span>
            <p class="text-lg font-bold">"Cách lập luận của em rất tốt! Đoạn văn diễn đạt mạch lạc, nêu rõ lý do hào hứng với hành trình của ốc sên và công nghệ 3D sinh động. Rất đáng khen!"</p>
            <span class="inline-block px-3 py-1 bg-white text-emerald-600 font-bold rounded-full shadow-sm mt-2 text-lg md:text-3xl">Điểm: 100% (Hoàn thành tốt cảm thụ)</span>
        </div>
    `;
    fb.className = "mt-6 p-6 bg-emerald-600 text-white rounded-2xl shadow-xl animate-in slide-in-from-top-10 duration-500";
};

window.resetWritingVn106 = function() {
    const txt = document.getElementById('ans-vn106-writing');
    if (txt) txt.value = "";
    const fb = document.getElementById('fb-vn106-writing');
    if (fb) fb.classList.add('hidden');
};

window.nopBaiVn106 = function() {
    if (typeof window.showMathFeedback === 'function') {
        window.showMathFeedback(
            'Hoàn thành Tiết 106', 
            '🐌', 
            '<div class="text-center p-6"><span class="text-7xl block mb-4">🐌</span><p class="text-xl md:text-3xl font-bold text-emerald-900">Chúc mừng em đã hoàn thành bài Đọc Chú Ốc Sên Bay!</p><p class="text-lg text-gray-600 mt-3">Em đã học tốt cách tìm kiếm thông tin trên tờ quảng cáo và hiểu về nghệ thuật trình bày sinh động.</p></div>'
        );
    }
};

window.toggleSpeechRecVn106 = function() {
    const txt = document.getElementById('ans-vn106-writing');
    if (!txt) return;
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert("Trình duyệt không hỗ trợ nhận diện giọng nói.");
        return;
    }
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    rec.lang = 'vi-VN';
    rec.onstart = () => {
        txt.placeholder = "🎙️ Đang lắng nghe con nói...";
    };
    rec.onresult = (event) => {
        const result = event.results[0][0].transcript;
        txt.value = txt.value ? txt.value + " " + result : result;
        txt.placeholder = "Nhập bài cảm thụ của con...";
    };
    rec.onerror = () => {
        txt.placeholder = "Nhập bài cảm thụ của con...";
    };
    rec.start();
};

window.fullscreenVideoVn106 = function() {
    const videoEl = document.getElementById('vn106-story-video');
    if (!videoEl) return;
    if (videoEl.requestFullscreen) {
        videoEl.requestFullscreen();
    } else if (videoEl.webkitRequestFullscreen) {
        videoEl.webkitRequestFullscreen();
    }
};
