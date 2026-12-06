# Zenwork.io.vn

Zenwork là studio chiến lược và công nghệ do Kiều Mạnh và Hương Thiền cùng vận hành. Nhật ký của Kiều Mạnh ghi lại cách đội ngũ tìm vấn đề, chọn giải pháp và kiểm chứng khi đưa vào dùng. Bản tiếng Việt ở `/vi/` và bản tiếng Anh ở `/en/` cùng dùng nhận diện Creative Zen và biểu tượng Flow Arc.

`v2.0.0` kế thừa nội dung và chức năng đã nghiệm thu trong [PR #5](https://github.com/kieumanh/zen-work/pull/5). Kết quả kiểm thử và phương án quay lại bản ổn định nằm trong [báo cáo nghiệm thu](docs/RELEASE-2.0.0.md). Xem [lịch sử phiên bản](CHANGELOG.md) để đối chiếu mã nguồn và ngày production.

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
| Phương pháp, dịch vụ và chi phí | `src/data/method.ts`, `src/data/pricing.ts` |
| Giải pháp, đối tác và tài liệu mẫu | `src/data/guides.ts`, `src/data/partnership.ts`, `src/data/template-library.ts` |
| Hồ sơ dự án | `src/data/projects.ts`, `src/data/cases.ts` |
| Business Clarity và chỉ mục tìm kiếm | `src/data/clarity.ts`, `src/data/search-index.ts` |
| Nhật ký | `src/content/insights/` và `src/content/insights/en/` |
| Cẩm nang Living Zen | `src/content/brand/living-zen.md` và `living-zen.en.md` cùng thư mục |
| Logo, màu, kiểu chữ, họa tiết | `src/data/brand.ts`, `src/styles/global.css`, `public/brand/` |
| Mốc phát triển website | `src/views/site/phien-ban.astro`, `CHANGELOG.md` |
| Nguồn ảnh, triển khai, bàn giao | `docs/` |

Hai bản dùng chung mẫu trang trong `src/views/site/`. Khi thêm bài nhật ký, tạo hai tệp Markdown cùng tên. Tên tệp là định danh chung của bình luận.

Trang nhận diện công khai nằm tại `/vi/nhan-dien-thuong-hieu/`. Xem `docs/DESIGN_SYSTEM.md` để cập nhật tài sản và timeline. Worker trong `public/_worker.js` xử lý các API liên hệ, bình luận và thống kê. Chỉ mục tìm kiếm và công cụ tự đánh giá chạy trên trình duyệt. Xem [cấu hình triển khai](docs/DEPLOYMENT.md) và [hướng dẫn kiểm thử](docs/TESTING.md).
