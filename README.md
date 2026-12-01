# Zenwork.io.vn

Zenwork là studio chiến lược và công nghệ do Hương Thiền và Kiều Mạnh cùng vận hành. Nhật ký của Kiều Mạnh ghi lại cách tìm giải pháp cùng khách hàng, đối tác và cộng đồng. Bản tiếng Việt ở `/vi/` và bản tiếng Anh ở `/en/` dùng chung Creative Zen và Flow Arc.

## Chạy trong môi trường phát triển

Dùng Node theo `.node-version` và cài từ lockfile.

```sh
npm ci
npm run dev
npm run check
npm run build
npm test
```

Astro xuất trang tĩnh vào `dist/`. `npm run preview` phục vụ bản đã build. Bản production lấy từ `main`, chạy `npm run build` và tải `dist/` lên dự án Cloudflare Pages bằng Direct Upload. Xem `docs/DEPLOYMENT.md`.

## Vị trí cập nhật

| Nội dung | Nơi lưu |
| --- | --- |
| Đường dẫn và cặp ngôn ngữ | `src/i18n/paths.ts` |
| Tên, thông điệp, liên hệ và điều hướng | `src/data/site.ts` |
| Phương pháp và dịch vụ | `src/data/method.ts` |
| Hồ sơ dự án | `src/data/projects.ts` |
| Vai trò và năm tầng giá trị | `src/data/studio.ts` |
| Giải pháp, mô phỏng, tự đánh giá | `src/data/solutions.ts`, `src/data/simulations.ts`, `src/data/assessments.ts` |
| Cách hợp tác, tài liệu và quyết định | `src/data/partnership.ts`, `src/data/templates.ts`, `src/data/decisions.ts` |
| Nhật ký | `src/content/insights/` và `src/content/insights/en/` |
| Cẩm nang Living Zen | `src/content/brand/living-zen.md` và `living-zen.en.md` cùng thư mục |
| Logo, màu, kiểu chữ, họa tiết | `src/data/brand.ts`, `src/styles/global.css`, `public/brand/` |
| Mốc phát triển website | `src/views/site/phien-ban.astro`, `CHANGELOG.md` |
| Nguồn ảnh, triển khai, bàn giao | `docs/` |

Hai bản dùng chung mẫu trang trong `src/views/site/`. Khi thêm bài nhật ký, tạo hai tệp Markdown cùng tên. Tên tệp là định danh chung của bình luận.

Trang nhận diện công khai nằm tại `/vi/nhan-dien-thuong-hieu/`. Xem `docs/DESIGN_SYSTEM.md` để cập nhật đồng bộ tài sản và timeline. Mẫu liên hệ gửi yêu cầu qua Pages Functions và Resend. Cấu hình các khóa ở Cloudflare Pages theo hướng dẫn triển khai.
