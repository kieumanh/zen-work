# Zenwork v1.6.1

Zenwork là website tiếng Việt của Kiều Mạnh về hoạch định chiến lược, thiết kế giải pháp và ứng dụng công nghệ. Trang chủ dẫn từ hai vấn đề mẫu đến hồ sơ và dịch vụ liên quan. Phạm vi hợp tác mẫu ở `/vi/pham-vi-hop-tac-mau/`.

Góc nhìn có 14 bài trong ba lối đọc, gồm năm nhật ký dự án. Sáu bài mới nhất có ảnh Pixabay và sơ đồ động trong thân bài. Nội dung nằm trong `src/content/insights/`. Hồ sơ và nguồn đối chiếu nằm trong `src/data/projects.ts`. Đường dẫn công khai dùng tiền tố `/vi/`. Góc nhìn và hồ sơ có liên kết hai chiều.

Astro xuất trang tĩnh cho Cloudflare Pages. Worker nhận Liên hệ và bình luận. Cloudflare Turnstile xác minh lượt gửi. Resend chuyển thư yêu cầu, thư xác nhận và thư kiểm duyệt. D1 lưu bình luận, thời điểm duyệt và mã tiếp nhận để giữ lượt gửi nhất quán khi thử lại.

Tên miền production là `https://zenwork.io.vn`. Hướng dẫn phát hành và điểm kiểm tra nằm ở `docs/DEPLOYMENT.md` và `docs/TESTING.md`.
