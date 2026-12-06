# Zenwork v2.0.0-rc.1

Zenwork là studio chiến lược và công nghệ do Kiều Mạnh và Hương Thiền cùng vận hành. Trang chủ nối những vướng mắc hằng ngày đến giải pháp, hồ sơ, bảng giá và buổi trao đổi. Nhật ký ghi lại cách lắng nghe, thử thay đổi, xem kết quả và bàn giao. Tiếng Việt là ngôn ngữ mặc định. Tiếng Anh dùng cùng cấu trúc với cặp URL tương ứng.

Kiều Mạnh phụ trách chiến lược, trải nghiệm, frontend và quan hệ khách hàng. Hương Thiền phụ trách backend, kiến trúc dữ liệu, tích hợp và vận hành. Cả hai cùng xác nhận tiêu chí kiểm chứng và đầu ra. Xem ba dịch vụ có giá công khai, tư vấn theo phạm vi và ba combo trong `src/data/pricing.ts`.

Nhật ký có 20 bài ở mỗi ngôn ngữ, gồm năm bài về dự án. Mỗi cặp bài dùng chung định danh bình luận. Tám giải pháp, bảy hồ sơ dự án và năm trang lĩnh vực dẫn đến các ví dụ liên quan. Thư viện có 13 mẫu đọc và tải được. Business Clarity, Project Fit, Solution Simulator và hai công cụ tính chạy trên trình duyệt.

Astro xuất trang tĩnh cho Cloudflare Pages. Worker phục vụ Liên hệ, bình luận và thống kê. Cloudflare Turnstile xác minh lượt gửi. Resend chuyển thư yêu cầu, thư xác nhận và thư kiểm duyệt. D1 lưu bình luận, mã tiếp nhận chống trùng cho bình luận và số đếm tổng hợp. Business Clarity lưu kết quả trên thiết bị. Biểu mẫu đính kèm điểm tóm tắt sau khi khách chọn đồng ý và chủ động gửi.

“Mặt hồ lắng” là bản nhạc không lời phối riêng cho Zenwork, dùng âm chuông, hợp âm nền và tiếng nước tổng hợp. Tệp stereo MP3 nằm ở `public/audio/mat-ho-lang.mp3`. Cả hai ngôn ngữ dùng chung bản thu.

Nhánh nghiệm thu `codex/journal-2-0` nằm trong [PR #5](https://github.com/kieumanh/zen-work/pull/5). Production được xác minh ngày 06/12/2026 đang dùng v1.6.8. Các mốc mã nguồn v1.6.1, v1.7.0 và v1.8.0 được giữ trong `CHANGELOG.md`. Xem [báo cáo nghiệm thu](RELEASE-2.0.0.md), [triển khai](DEPLOYMENT.md) và [kiểm thử](TESTING.md).
