# Zenwork v1.8.0

Zenwork là studio chiến lược và công nghệ do Hương Thiền phụ trách đối nội và Kiều Mạnh phụ trách đối ngoại. Nhật ký thiết kế giải pháp giữ giọng kể của Kiều Mạnh. Hai bản dùng chung mẫu trang và tài sản Creative Zen.

Nhật ký có 17 bài ở mỗi ngôn ngữ và bốn bản ghi quyết định có nguồn. Hai bản mỗi bài dùng chung định danh bình luận. Business Clarity, Project Fit, mô phỏng và chức năng đọc hoạt động trong trình duyệt. Ba mẫu tài liệu có bản tải .txt cho từng ngôn ngữ.

Astro xuất trang tĩnh cho Cloudflare Pages. Worker nhận Liên hệ, bình luận và lượt sử dụng tổng hợp nếu khách bật chia sẻ. Turnstile xác minh lượt gửi thư và bình luận. Resend gửi thư. D1 lưu bình luận và bộ đếm theo ngày, loại sự kiện. Biểu mẫu chỉ nhận bản nháp trong cùng tab khi chuyển ngôn ngữ hoặc nhận tóm tắt theo lựa chọn của khách.

Tên miền production là `https://zenwork.io.vn`. Hướng dẫn phát hành và điểm kiểm tra nằm ở `docs/DEPLOYMENT.md` và `docs/TESTING.md`.
