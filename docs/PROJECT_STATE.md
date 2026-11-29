# Zenwork v1.7.0

Zenwork giúp doanh nghiệp nhìn ra việc đang vướng, chọn cách thử và bàn giao để đội ngũ tự làm được. Hương Thiền phụ trách dữ liệu, công cụ và việc bên trong. Kiều Mạnh trao đổi với khách, định hướng và chăm phần người dùng nhìn thấy.

Trang chủ dẫn đến tám giải pháp theo vấn đề, năm lĩnh vực, hồ sơ dự án, bảng giá và cách đồng hành. Dữ liệu gói ở `src/data/offers.ts`, hướng giải quyết ở `src/data/solutions.ts`, dữ liệu hồ sơ ở `src/data/projects.ts` và `src/data/cases.ts`. Hình ảnh và nhận diện vẫn theo Creative Zen và Flow Arc.

Góc nhìn có 20 bài, trong đó có năm nhật ký dự án và sáu bài mới của lần nâng cấp này. Các bài lưu tại `src/content/insights/`. Trang `/vi/tai-lieu-mau/` có mười mô tả và bản chữ tải về. Tìm kiếm dùng chỉ mục tĩnh, tải khi có nhu cầu.

Business Clarity tính theo quy tắc tại trình duyệt. Câu trả lời và kết quả nằm trên thiết bị. Khi người dùng chọn gửi kèm, chỉ tóm tắt điểm đi qua biểu mẫu Liên hệ. Tùy chọn thống kê website mặc định tắt. Xem `docs/DEPLOYMENT.md` để biết cách đặt nguồn đếm lượt.

Website tĩnh dùng Astro và Cloudflare Pages. Worker nhận lời nhắn và bình luận, dùng Turnstile, Resend và D1 theo cấu hình hiện có. Bản này dùng nguyên schema bình luận và dùng một bảng riêng để đếm lượt theo ngày. Hướng dẫn vận hành tại `docs/DEPLOYMENT.md`, tiêu chí kiểm thử tại `docs/TESTING.md`. [Cổng đối tác](PARTNER_SPACE.md) đang ở dạng mẫu và đặc tả.
