# Zenwork · Nhật ký của Kiều Mạnh

Bản thiết kế v2.0.0 lấy v1.6.1 làm nền. Trang chủ mở vào ba câu chuyện thực tế. Trang Mạnh và Hương Thiền giới thiệu người viết và đời sống tinh thần của dự án.

Góc nhìn có 14 bài trong ba lối đọc, gồm năm nhật ký dự án. Sáu bài mới nhất có ảnh Pixabay và sơ đồ động trong thân bài. Nội dung nằm trong `src/content/insights/`. Hồ sơ và nguồn đối chiếu nằm trong `src/data/projects.ts`. Đường dẫn công khai dùng tiền tố `/vi/`. Góc nhìn và hồ sơ có liên kết hai chiều.

Astro xuất trang tĩnh cho Cloudflare Pages. Worker nhận Liên hệ và bình luận. Cloudflare Turnstile xác minh lượt gửi. Resend chuyển thư yêu cầu, thư xác nhận và thư kiểm duyệt. D1 lưu bình luận, thời điểm duyệt và mã tiếp nhận để giữ lượt gửi nhất quán khi thử lại.

Tên miền production là `https://zenwork.io.vn`. Hướng dẫn phát hành và điểm kiểm tra nằm ở `docs/DEPLOYMENT.md` và `docs/TESTING.md`.
