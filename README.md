# Góc học tập · Backend Node.js

Trang web học tập cá nhân cho khóa **Backend Node.js – Khóa 2025** (53 buổi video + 2 dự án).

## Tính năng
- **Phòng học** toàn màn hình kiểu F8: video, bài tập code có chấm tự động, trắc nghiệm ôn tập
- Học tuần tự: bài sau mở khi hoàn thành bài trước (tắt được trong *Tài nguyên*)
- Theo dõi tiến độ, chuỗi ngày học, bản đồ nhịp học, Pomodoro
- Ghi chú theo từng bài, xuất Markdown; sao lưu / khôi phục dữ liệu (.json)
- Giao diện sáng / tối, dùng được trên điện thoại

## Chạy
Mở trực tiếp file `index.html` bằng trình duyệt — không cần cài đặt.
Video được nhúng từ Google Drive, cần đăng nhập tài khoản Google có quyền xem thư mục khóa học.

## Cấu trúc
| File | Nội dung |
|---|---|
| `index.html` | Khung trang |
| `css/style.css` | Giao diện |
| `js/data.js` | Danh sách chặng, buổi học, video |
| `js/exercises.js` | Trắc nghiệm & bài tập thực hành |
| `js/app.js` | Logic ứng dụng |

Dữ liệu học tập được lưu trong `localStorage` của trình duyệt.
