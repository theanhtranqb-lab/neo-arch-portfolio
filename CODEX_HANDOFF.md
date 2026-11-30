# Bàn giao NEO Arch Portfolio cho Codex

## Điểm bắt đầu

Giải nén `neo-arch-portfolio-source.zip`, chọn thư mục `neo-arch-portfolio` làm workspace trong Codex. Đọc `AGENTS.md` và `README.md`, chạy `npm ci`, sau đó `npm run dev`.

## Brief đã chốt

- Tên project: NEO Arch Portfolio.
- Stack: Astro, TypeScript, Tailwind CSS.
- Người dùng chọn **nền tối, phong cách studio cao cấp**.
- Gallery ảnh kiến trúc lớn, xám than, trắng ngà, đồng nhạt, typography Manrope.
- Dữ liệu mẫu đầy đủ, hỗ trợ GitHub Pages, mã nguồn dễ tiếp tục phát triển.
- Nội dung của “phương án trên” không có trong ngữ cảnh ban đầu; cấu trúc trang hiện tại được hoàn thiện theo brief và lựa chọn nền tối của người dùng.

## Đã triển khai

Trang chủ, gallery dự án có tìm kiếm/bộ lọc, 6 trang dự án, studio, danh sách + 3 bài viết, liên hệ, credits và 404. Có local WebP, font tự lưu trữ, responsive, lightbox, SEO, sitemap, robots và workflow GitHub Pages. Bộ lọc giữ trạng thái bằng URL và tìm tiếng Việt không dấu.

Nội dung được lưu ở `src/content/settings/*.json`, `src/content/projects/*.json` và `src/content/journal/*.json`; `src/data/` đọc và kiểm tra dữ liệu bằng Zod. Sveltia CMS ở `/admin/` quản lý các JSON này cùng ảnh trong `public/uploads/`. Cấu hình trường ở `src/cms/config.ts`, validation trước khi lưu ở `src/cms/validate.ts`. Source được đặt trong nhánh `codex/neo-arch-portfolio` tại workspace gốc, theo dõi `origin/main`; ZIP không mang lịch sử Git.

Người dùng đã yêu cầu thêm quản trị trực tuyến bằng GitHub và dùng logo NEO Arch đã tạo trước đây. Logo gốc đã được tìm thấy trong bộ nhận diện trên máy và sao chép nguyên tệp vào `public/brand/neo-arch-original.png`; dùng ở header, footer và CMS. CMS đăng nhập bằng fine-grained GitHub PAT giới hạn repository, Contents: Read and write. OAuth một nút chưa cấu hình; điểm nối là `PUBLIC_CMS_AUTH_URL`, cần GitHub App và authenticator riêng. Trang hướng dẫn đăng nhập ở `/admin/huong-dan/`.

Repository công khai: https://github.com/theanhtranqb-lab/neo-arch-portfolio (nhánh mặc định `main`). Website đã triển khai: https://theanhtranqb-lab.github.io/neo-arch-portfolio/. GitHub Actions tự cập nhật website sau khi push lên `main`.

## Cần thông tin thật trước khi công bố

- Email và thông tin thương hiệu thật; địa chỉ hiện tại là `.example`.
- Ảnh, tên, địa điểm, diện tích, năm và mô tả công trình thật.
- Cách tiếp nhận yêu cầu: hiện là tạo bản nháp email. Nếu cần gửi trực tiếp, phải chọn dịch vụ/backend phù hợp và cập nhật thông báo quyền riêng tư.
- Tên miền riêng nếu cần địa chỉ khác. Bản hiện tại đã chạy trên GitHub Pages của tài khoản `theanhtranqb-lab`.

## Prompt có thể dùng để tiếp tục

> Đọc AGENTS.md, README.md, CODEX_HANDOFF.md và docs/QA.md. Tiếp tục phát triển NEO Arch Portfolio hiện có, giữ Astro static, TypeScript strict, Tailwind CSS 4 và phong cách nền tối studio cao cấp. Mọi URL nội bộ phải hỗ trợ GitHub Pages qua pathFor(). Bắt đầu bằng cách chạy project, rồi thực hiện yêu cầu mới của tôi. Giữ nguyên nội dung demo cho đến khi tôi cung cấp nội dung thật.

## Kiểm tra và đóng gói lại

```sh
npm run check
npm test
npm run build
npm run verify:dist
npm run package
```

Xem kết quả kiểm tra thực tế trong `docs/QA.md`. Không suy diễn việc build thành công thành việc GitHub Pages đã được triển khai.
