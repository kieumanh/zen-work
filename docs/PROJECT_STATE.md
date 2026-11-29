# Zenwork v1.6.0

Zenwork là website tiếng Việt của Kiều Mạnh về hoạch định chiến lược, thiết kế giải pháp và ứng dụng công nghệ. Trang chủ dẫn từ hai vấn đề mẫu đến hồ sơ và dịch vụ liên quan. Phạm vi hợp tác mẫu ở `/vi/pham-vi-hop-tac-mau/`.

Góc nhìn có ba lối đọc và năm bài nhật ký dự án. Nội dung nằm trong `src/content/insights/`. Hồ sơ và nguồn đối chiếu nằm trong `src/data/projects.ts`. Đường dẫn công khai dùng tiền tố `/vi/`. Góc nhìn và hồ sơ có liên kết hai chiều.

Astro xuất trang tĩnh cho Cloudflare Pages. Worker nhận Liên hệ và bình luận. Cloudflare Turnstile xác minh lượt gửi. Resend chuyển thư yêu cầu, thư xác nhận và thư kiểm duyệt. D1 lưu bình luận, thời điểm duyệt và mã tiếp nhận để giữ lượt gửi nhất quán khi thử lại.

Tên miền production là `https://zenwork.io.vn`. Hướng dẫn phát hành và điểm kiểm tra nằm ở `docs/DEPLOYMENT.md` và `docs/TESTING.md`.
