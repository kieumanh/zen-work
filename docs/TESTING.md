# Kiểm tra website v1.0.0

- TypeScript và Astro: npm run check.
- Build và liên kết: npm run build rồi npm test. Bộ kiểm tra xác minh 22 đường dẫn sitemap, một H1 mỗi trang, canonical, ảnh, họa tiết, tài sản tĩnh, liên kết và mốc trong trang. Mã JavaScript chạy từ tệp riêng theo chính sách CSP của production.
- Trình duyệt Chromium: thử 22 trang ở 320, 375, 768, 1024 và 1440 px. Kiểm tra bàn phím, menu, các bước phương pháp, chuyển động, liên hệ, sao chép bản nháp và truy cập khi tắt JavaScript.
- Tài sản nhận diện: kiểm tra ICO ở 16/24/32/48 px, đọc ZIP và giải mã WebP. PDF hướng dẫn có 11 trang.
- Lighthouse mobile chạy trang chủ bản build trên máy phát triển: Performance 98, Accessibility 100, Best Practices 100, SEO 100. LCP 2,3 giây và CLS 0 trong phép đo này. Các chỉ số từ một lượt đo mô phỏng trong phòng thử nghiệm.

Sau mỗi lần triển khai, kiểm tra HTTPS, redirect trang gốc, 404, tải tài sản và kênh liên hệ trên tên miền chính.
