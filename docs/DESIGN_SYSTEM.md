# Creative Zen và Flow Arc

Nguồn hình ưu tiên là board Concept A ở trang cuối của tài liệu PDF trong public/brand. Các SVG có path chỉnh sửa, logo ngang và các biến thể dùng wordmark đã chuyển thành đường nét. Bản wordmark chữ chỉnh sửa có trong bộ tệp ZIP.

- Adaptive Spectrum dùng 10 màu gốc, sáu màu mở rộng và cặp màu theo lĩnh vực. Đồng bộ CSS với src/data/brand.ts và bảng màu trong ZIP.
- Kiểu chữ Plus Jakarta Sans và Be Vietnam Pro tự phục vụ từ public/fonts. Mỗi font có tệp OFL và vùng Unicode tiếng Việt.
- FlowArt tạo Flow Lines, Intelligence Orbit, Possibility Grid và Evolution Layers. Scene đi kèm ảnh WebP minh họa có nguồn. Tương tác chuyển động ưu tiên CSS và thiết lập giảm chuyển động.
- Mindful Expressive dùng bố cục biên tập, đường nét mềm, chữ đủ độ tương phản, focus rõ và khoảng cách nhất quán.

Khi điều chỉnh nhận diện, sửa trang /vi/nhan-dien-thuong-hieu/, SVG liên quan, bộ tệp tải xuống và changelog. Đối chiếu hiển thị favicon 16/24/32/48 và nền sáng/tối. Tài liệu PDF tải xuống giữ board mẫu Concept A; bộ SVG phân phối là vector được dựng lại cho website v1.0.0. Mẫu in cần được kiểm tra theo vật liệu và thiết bị in.

## Giao diện web Creative Zen

Living Editorial dùng nền giấy kem và nét xanh rêu trong không gian đọc của Nhật ký. Tím mận hướng dẫn thao tác. Cam đào và vàng ấm xuất hiện trong hình và họa tiết có chủ đích. Lora dùng để nhấn câu ở trang chủ, phối với Plus Jakarta Sans và Be Vietnam Pro. Token tương tác nằm tại `src/styles/creative-zen.css`, còn token đọc dài nằm tại `src/styles/living-editorial.css`.

- Cấp bậc nút và trạng thái có phản hồi dựa trên các nguyên tắc [Material Design 3](https://m3.material.io/styles/motion). Thẻ giá trị dùng HTML `details` với ví dụ, liên kết đọc sâu và hoạt động khi tắt JavaScript.
- Theo nguyên tắc phân lớp trong [hướng dẫn về vật liệu của Apple](https://developer.apple.com/design/human-interface-guidelines/materials), thanh điều hướng nổi và menu di động dùng nền mờ. Nút, thẻ, mục lục và biểu mẫu dùng chuyển sắc nhẹ và viền bắt sáng. Chế độ giảm trong suốt dùng bề mặt nền đặc. Đoạn văn dài giữ nền đọc sáng.
- Chuyển động mở nội dung tôn trọng cài đặt giảm chuyển động và nút dừng hiệu ứng của website. Hover hỗ trợ thiết bị có chuột. Bàn phím có vòng focus và thao tác mở bằng Enter hoặc Space.
- Phần giới thiệu, thẻ tính năng và minh họa chuyển động một lượt khi đi vào vùng nhìn. Nút nhô nhẹ khi rê chuột và thu nhẹ khi nhấn. Kiểu chuyển động nằm trong `src/styles/site-motion.css`. Nội dung hiển thị ngay cả khi trình duyệt tắt JavaScript hoặc bật giảm chuyển động.
- Bộ phát nhạc ở góc trái, nút về đầu trang ở góc phải. Âm lượng được ghi nhớ trên trình duyệt và vị trí nghe được lưu trong phiên của tab. Nút về đầu xuất hiện khi cuộn qua 20% quãng cuộn và dùng thao tác tức thời khi bật giảm chuyển động.
- Menu Khám phá dùng `details` để mở bằng bàn phím và khi tắt JavaScript. Thanh điều hướng trên di động dành chỗ cho tìm kiếm, chuyển ngôn ngữ và menu. Đo Lighthouse trên bản build có header CSP để kiểm tra dịch chuyển bố cục khi tải trang.
- Sơ đồ đội ngũ đưa khách hàng vào vùng giao thoa. Hai vùng trách nhiệm có cùng cấp bậc trình bày. Các vòng chuyển động chỉ chạy trong vùng nhìn và dừng khi chế độ giảm chuyển động được bật.
