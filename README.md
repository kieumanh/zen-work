# Zenwork.io.vn

Zenwork là studio hoạch định chiến lược, thiết kế giải pháp và triển khai công nghệ trong hệ sinh thái Hương Thiền Nature. Website tiếng Việt dùng nhận diện Creative Zen và biểu tượng Flow Arc.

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
| Tên, thông điệp, liên hệ và điều hướng | `src/data/site.ts` |
| Cách làm, giá và đồng hành | `src/data/method.ts`, `src/data/offers.ts`, `src/data/partnership.ts` |
| Giải pháp, FAQ, công cụ tự đánh giá | `src/data/solutions.ts`, `src/data/faq.ts`, `src/data/clarity.ts` |
| Hồ sơ dự án | `src/data/projects.ts` |
| Góc nhìn | `src/content/insights/` |
| Labs | `src/data/editorial.ts` |
| Cẩm nang Living Zen | `src/content/brand/living-zen.md` |
| Logo, màu, kiểu chữ, họa tiết | `src/data/brand.ts`, `src/styles/global.css`, `public/brand/` |
| Mốc phát triển website | `src/pages/vi/phien-ban.astro`, `CHANGELOG.md` |
| Nguồn ảnh, triển khai, bàn giao | `docs/` |

Trang nhận diện công khai nằm tại `/vi/nhan-dien-thuong-hieu/`. Xem `docs/DESIGN_SYSTEM.md` để cập nhật đồng bộ tài sản và timeline. Mẫu liên hệ gửi yêu cầu qua Pages Functions và Resend. Cấu hình các khóa ở Cloudflare Pages theo hướng dẫn triển khai.
