# Góc học tập · Adobe Photoshop, Claude AI, Front-end, DSA, PHP 8/MySQL & Node.js

Trang web học tập cá nhân đa khóa học, thiết kế chuẩn **Bento Design System** (hỗ trợ giao diện sáng / tối) với **Phòng học IDE 3 cột kiểu F8** và trình chấm bài tập tự động ngay trên trình duyệt.

## Các khóa học tích hợp sẵn
1. **Adobe Photoshop Từ A–Z (Thiết kế, Tách nền & Retouch thực chiến)** — 6 chặng · 18 buổi song ngữ chọn lọc từ các kênh uy tín nhất (Thùy Uyên Training, Hoàng Phúc Photo, Tự Học Đồ Họa, Design AZ, Huy Quần Hoa, PiXimperfect, Envato Tuts+ Daniel Walter Scott, Gareth David Studio, PHLEARN) kèm 24 câu trắc nghiệm và **10 bài tập thiết kế trực tiếp trên Adobe Photoshop** (tải ảnh mẫu `.PNG` 1-click, làm trên Photoshop rồi kéo-thả file `.PSD` / `.PNG` / `.JPG` vào trình duyệt để soi cây Layer & chấm tự động).
2. **Claude AI & Cowork Automation (Dũng Lại Lập Trình)** — 4 chặng · 4 buổi video thực chiến + tài liệu hướng dẫn trên Google Drive (Chat vs Cowork vs Code, tổ chức Projects & Memory như phòng ban AI, tự động hóa file hàng loạt / Scheduled Tasks / Gmail & Calendar, xử lý Excel công thức sống / PDF / nghiên cứu đa tab) kèm 17 câu trắc nghiệm và 7 bài tập thiết kế Prompt XML & quy trình tự động hóa an toàn.
3. **Lập trình Front-end (28Tech)** — 8 chặng · 44 bài học (toàn bộ 52 video `.mp4` + 44 slide `Bai-1..Bai-44.pptx` từ HTML5, CSS3, Flexbox, Bootstrap 4/5, Git, JavaScript ES6+/DOM/Fetch, BEM/SCSS đến ReactJS, Hooks, Redux, React Router, Ant Design) kèm 40 câu trắc nghiệm và 16 bài tập thực hành chấm tự động.
4. **Cấu trúc dữ liệu & Giải thuật (28Tech)** — 8 chặng · 26 buổi (gộp đủ 54 video Bài giảng + Trợ giảng chữa bài trên Google Drive), đính kèm trực tiếp toàn bộ Slide PDF, File bài tập PDF/Word, sách CPH/E-Maxx cùng 40 câu trắc nghiệm và 16 bài tập cài đặt thuật toán chấm tự động.
5. **PHP 8, MySQL & Laravel (Chuẩn hiện đại 2026)** — 7 chặng · 27 buổi video chọn lọc từ YouTube (Nguyễn Đức Hoàng, Hoàng An Unicode, Trần Quốc Huy Wecommit, Laracasts *PHP For Beginners* & *30 Days to Learn Laravel*, Program With Gio, Bro Code) kèm liên kết thực hành trên SQLBolt, PlanetScale, PHP The Right Way, W3Schools, Toidicode.
6. **Backend Node.js (Khóa 2025)** — 10 chặng · 53 buổi video trên Google Drive + 2 dự án thực tế.

## Tính năng nổi bật
- **Chuyển đổi đa khóa học** ngay ở thanh bên, trang Tổng quan hoặc trong Phòng học (tiến độ từng khóa độc lập, chuỗi ngày học và Pomodoro tính chung).
- **Phòng học toàn màn hình**:
  - **Xưởng chấm file gốc Adobe Photoshop (`.PSD` / `.PNG` / `.JPG`)**: giải mã nhị phân trực tiếp file `.PSD` ngay trên trình duyệt để hiển thị ảnh Preview, kiểm tra kích thước, hệ màu `RGB`/`CMYK`, mật độ `300 PPI`, cây Layers (`Smart Object`, `Type Layer`, `Group`, `Curves`, `Layer Mask`, `Clipping Mask`, `Blend Modes`) và kênh Alpha trong suốt.
  - **Kiểm tra Prompt & Quy trình Claude Cowork**: đánh giá cấu trúc Prompt XML, ranh giới Instructions/Memory/Folder Data, phạm vi lọc dữ liệu tiết kiệm Token và các chốt chặn an toàn (Preview, tạo bản nháp, công thức sống Excel, bảo mật PII).
  - **Chấm tự động MySQL**: chạy câu lệnh `SELECT`, `JOIN`, `GROUP BY`, `ORDER BY` trực tiếp trên CSDL mẫu 4 bảng và hiển thị bảng dữ liệu kết quả.
  - **Kiểm tra chuẩn PHP 8 & Bảo mật**: phân tích cú pháp PHP 8 (`strict_types`, `match`, `fn()`, Constructor Promotion), PDO Prepared Statements chống SQL Injection, `htmlspecialchars` chống XSS, `password_hash` / `password_verify` và Laravel Validation.
  - **Chấm tự động JavaScript & HTML/DOM**: chạy trong sandbox iframe cô lập kèm tab xem trước Trình duyệt.
  - **Trắc nghiệm ôn tập** cuối mỗi chặng có giải thích chi tiết từng câu.
- **Học tuần tự** mở khóa từng bài (có thể bật/tắt trong *Tài nguyên*).
- **Ghi chú theo từng bài** xuất được ra Markdown; **Sao lưu / Khôi phục** toàn bộ tiến độ (`.json`).

## Cách chạy
Mở trực tiếp file `index.html` bằng trình duyệt — không cần cài đặt.

## Cấu trúc thư mục
| File | Nội dung |
|---|---|
| `index.html` | Khung trang ứng dụng |
| `css/style.css` | Giao diện sáng / tối & bố cục Phòng học |
| `js/photoshop-course.js` | Lộ trình 18 buổi song ngữ, tài nguyên, trắc nghiệm & bài tập Photoshop / ExtendScript |
| `js/claude-course.js` | Lộ trình 4 buổi, tài liệu, trắc nghiệm & bài tập Prompt/Workflow khóa Claude AI & Cowork |
| `js/fe-course.js` | Lộ trình 44 bài, 44 slide, trắc nghiệm & bài tập thực hành khóa Front-end 28Tech |
| `js/dsa-course.js` | Lộ trình, video, slide, đề bài & bài tập thuật toán khóa DSA 28Tech |
| `js/php-course.js` | Lộ trình, tài nguyên, CSDL mẫu & bài tập khóa PHP 8, MySQL & Laravel |
| `js/data.js` | Lộ trình & video khóa Backend Node.js |
| `js/exercises.js` | Bài tập & trắc nghiệm khóa Backend Node.js |
| `js/app.js` | Logic đa khóa học, bộ chạy Mini-MySQL, PHP 8 Inspector & sandbox JS/HTML |
