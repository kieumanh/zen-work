# Zenwork v1.6.8

Zenwork là nhật ký thiết kế giải pháp của Kiều Mạnh. Trang chủ viết từ những việc khách hàng và đối tác thường gặp. Các trang khác ghi cách mình nghe, thử một thay đổi, xem kết quả và bàn giao. Trang tiếng Anh dùng cùng bố cục và tài sản Creative Zen với bản tiếng Việt.

Sáu tình huống trên trang chủ dẫn tới hồ sơ công khai. Trang Dịch vụ dẫn vào bảng giá, ba combo và phạm vi hỗ trợ từ phần giới thiệu. Mức giá và cách tính tổng nằm ở `src/data/pricing.ts`. Kiều Mạnh tiếp nhận và thiết kế giải pháp. Hương Thiền phụ trách dữ liệu, tích hợp và kỹ thuật bàn giao. Cả hai vai trò được giới thiệu cạnh biểu mẫu.

Nhật ký có 14 bài ở mỗi ngôn ngữ, gồm năm bài kể về dự án. Mỗi bài dùng một định danh chung trong hai bản. `/vi/insights/` và `/en/journal/` có liên kết về đúng hồ sơ theo ngôn ngữ. Cẩm nang Living Zen có bản đọc tiếng Anh. Tài liệu tải về thuộc bộ nhận diện gốc.

Astro xuất trang tĩnh cho Cloudflare Pages. Worker nhận Liên hệ và bình luận. Cloudflare Turnstile xác minh lượt gửi. Resend chuyển thư yêu cầu, thư xác nhận và thư kiểm duyệt. D1 lưu bình luận, thời điểm duyệt và mã tiếp nhận để giữ lượt gửi nhất quán khi thử lại.

“Mặt hồ lắng” là bản nhạc không lời phối riêng cho Zenwork, dùng âm chuông, hợp âm nền và tiếng nước tổng hợp. Tệp stereo MP3 nằm ở `public/audio/mat-ho-lang.mp3`. Cả hai ngôn ngữ dùng chung bản thu.

Tên miền production là `https://zenwork.io.vn`. Hướng dẫn phát hành và điểm kiểm tra nằm ở `docs/DEPLOYMENT.md` và `docs/TESTING.md`.
