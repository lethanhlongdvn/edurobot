# EduRobot 5 — Remotion Video Studio

Thư mục độc lập dùng **Remotion (React + TypeScript)** để dựng và xuất video minh họa `.mp4` cho các bài học trong **EduRobot 5** mà không làm nặng ứng dụng web chính của học sinh.

## Yêu cầu
- Node.js >= 18 (dự án đang dùng Node 24).
- Cài đặt dependencies một lần trong thư mục `video-studio/`:
  ```bash
  cd video-studio
  npm install
  ```

## Xem trước & chỉnh sửa trực quan (Remotion Studio)
```bash
npm run studio
```
Trình duyệt sẽ mở Remotion Studio với timeline để xem từng khung hình, sửa props trực tiếp và debug chuyển động.

## Render video `.mp4`
- Render bài **Toán 5 — Tiết 58 (Diện tích hình tam giác)**:
  ```bash
  npm run render:math58
  ```
  Xuất ra: `../assets/videos/toan/58-dien-tich-tam-giac.mp4`

- Render bài **Toán 5 — Tiết 60 (Hình thang & Hình thang vuông)**:
  ```bash
  npm run render:math60
  ```
  Xuất ra: `../assets/videos/toan/60-hinh-thang.mp4`

- Render bài **Toán 5 — Tiết 61 (Vẽ hình thang trên lưới ô vuông)**:
  ```bash
  npm run render:math61
  ```
  Xuất ra: `../assets/videos/toan/61-ve-hinh-thang.mp4`

- Render bài **Toán 5 — Tiết 62 (Diện tích hình thang)**:
  ```bash
  npm run render:math62
  ```
  Xuất ra: `../assets/videos/toan/62-dien-tich-hinh-thang.mp4`

- Render bài **Toán 5 — Tiết 64 (Đường tròn & Vẽ bằng com-pa)**:
  ```bash
  npm run render:math64
  ```
  Xuất ra: `../assets/videos/toan/64-duong-tron-compa.mp4`

- Render bài **Toán 5 — Tiết 65 (Chu vi hình tròn)**:
  ```bash
  npm run render:math65
  ```
  Xuất ra: `../assets/videos/toan/65-chu-vi-hinh-tron.mp4`

- Render bài **Toán 5 — Tiết 67 (Diện tích hình tròn)**:
  ```bash
  npm run render:math67
  ```
  Xuất ra: `../assets/videos/toan/67-dien-tich-hinh-tron.mp4`

- Render bài **Toán 5 — Tiết 136 (Vận tốc chuyển động đều)**:
  ```bash
  npm run render:math136
  ```
  Xuất ra: `../assets/videos/toan/136-van-toc-chuyen-dong.mp4`

- Tùy biến số liệu (ví dụ đổi đáy `a = 10`, chiều cao `h = 8`) bằng `--props`:
  ```bash
  npx remotion render src/index.ts Math58-TriangleArea out/custom-triangle.mp4 --props='{"exampleBase":10,"exampleHeight":8,"unit":"cm"}'
  ```

## Thêm thuyết minh (TTS / Giọng giáo viên)
Đặt file `.mp3` hoặc `.wav` vào `video-studio/public/` và dùng `<Audio src={staticFile('voice.mp3')} />` từ package `remotion` bên trong composition.

## Lưu ý lưu trữ khi mở rộng nhiều video
Khi làm nhiều bài học (hàng chục/trăm video), nên upload file `.mp4` lên **Firebase Storage** (hoặc YouTube/CDN) và gắn URL vào thuộc tính `video.src` trong file dữ liệu bài học (`js/data/...`) thay vì commit nhiều video dung lượng lớn vào Git.
