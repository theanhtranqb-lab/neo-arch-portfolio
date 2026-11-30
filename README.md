# NEO Arch Portfolio

Portfolio studio kiến trúc nền tối, viết bằng **Astro 7 + TypeScript + Tailwind CSS 4**. Render tĩnh, phù hợp GitHub Pages. Nội dung chính bằng tiếng Việt, ảnh và font nằm trong project.

**Website:** [NEO Arch trực tuyến](https://theanhtranqb-lab.github.io/neo-arch-portfolio/) · **Mã nguồn:** [theanhtranqb-lab/neo-arch-portfolio](https://github.com/theanhtranqb-lab/neo-arch-portfolio).

GitHub Pages đã được bật qua GitHub Actions. Đẩy thay đổi lên nhánh `main` để tự kiểm tra, build và cập nhật website.

## Chạy tại máy

Cài Node.js **24.14 trở lên** (khuyến nghị bản trong `.nvmrc`). Giải nén gói source, mở thư mục `neo-arch-portfolio` trong Codex hoặc terminal:

```sh
npm ci
npm run dev
```

Mở địa chỉ Local mà Astro in ra, thông thường `http://127.0.0.1:4321/`.

```sh
npm run check        # kiểm tra Astro / TypeScript
npm test             # kiểm thử cấu hình triển khai
npm run build        # xuất website vào dist/
npm run verify:dist  # kiểm tra links, ảnh, canonical, sitemap
npm run preview      # xem bản build
npm run package      # đóng ZIP source + static vào releases/
```

Nếu npm báo `UNABLE_TO_VERIFY_LEAF_SIGNATURE` trên máy Windows có chứng chỉ hệ thống của tổ chức, Node 24 hỗ trợ dùng kho chứng chỉ hệ thống. Trong PowerShell, chạy `$env:NODE_OPTIONS='--use-system-ca'` rồi thử lại `npm ci`. Không cần tắt kiểm tra TLS hoặc sửa cấu hình npm toàn cục.

## Nội dung hiện có

- Trang chủ: hero, dự án chọn lọc, giới thiệu, dịch vụ, bài viết, liên hệ.
- Danh mục 6 dự án: bộ lọc 3 loại, tìm kiếm không phân biệt dấu, trạng thái qua URL, thông báo khi không có kết quả.
- 6 trang chi tiết dự án: thông số, ý tưởng, vật liệu, gallery phóng ảnh, dự án tiếp theo.
- Studio: triết lý, giá trị, quy trình, phạm vi dịch vụ.
- Góc nhìn: danh sách và 3 bài viết đầy đủ.
- Liên hệ: kiểm tra dữ liệu, tạo bản nháp email trên thiết bị; sao chép email; FAQ.
- 404, trang nguồn ảnh, favicon, SEO/Open Graph, JSON-LD bài viết, sitemap và robots.txt.
- Menu mobile, thao tác bàn phím, skip link và reduced motion.

Tổng cộng **16 trang HTML**, bao gồm trang 404. Các dự án, địa điểm, diện tích, bài viết và thông tin studio đều là **dữ liệu mẫu**. Ảnh Unsplash chỉ minh họa, không phải công trình do NEO thực hiện.

## Đổi nội dung ở đâu?

| Nội dung | Tệp |
| --- | --- |
| Thương hiệu, email, địa điểm, dịch vụ | `src/data/site.ts` |
| Dự án, danh mục và gallery | `src/data/projects.ts` |
| Bài viết | `src/data/journal.ts` |
| Nguồn ảnh | `src/data/images.ts` |
| Ảnh cục bộ WebP | `public/images/` |
| Token, responsive và kiểu giao diện | `src/styles/global.css` |
| SEO và khung trang | `src/layouts/Layout.astro` |
| Triển khai GitHub Pages | `astro.config.mjs`, `scripts/deployment.mjs` |
| CI / deploy | `.github/workflows/deploy.yml` |

Ảnh có hai kích thước: `<name>.webp` (1800 × 1200) và `<name>-800.webp` (800 × 533). `Picture.astro` tạo `srcset`. Có thể đổi ảnh bằng các tệp cùng tên hoặc cập nhật khóa `image` trong dữ liệu. Nếu dùng kích thước khác, cập nhật `width`, `height` và `srcset` tương ứng. Tải lại ảnh tham khảo nếu cần: `node scripts/download-images.mjs` (cần mạng; build thông thường không tải ảnh).

Email mặc định là `hello@neo-arch.example`, **không nhận thư**. Với địa chỉ `.example`, biểu mẫu hiển thị bản nháp nhưng không tạo liên kết gửi. Thay email thật trong `site.ts` để bật liên kết mở ứng dụng email. Không có backend, cơ sở dữ liệu, gửi thư tự động hay lưu thông tin khách hàng.

## Đưa lên GitHub Pages

1. Tạo repository GitHub, ví dụ `neo-arch-portfolio`.
2. Đưa **nội dung bên trong** thư mục source lên repository, bao gồm `.github/`, `.gitignore`, `.nvmrc` và `package-lock.json`. Không đưa `node_modules/`, `dist/` hay `releases/` lên Git.
3. Đẩy mã lên nhánh `main` hoặc `master`.
4. Trong **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
5. Workflow `Deploy NEO Arch to GitHub Pages` kiểm tra, build và deploy. Xem URL được trả về ở job `deploy`.

Workflow tự suy ra:

- Repository `YOUR-NAME/neo-arch-portfolio` → `https://YOUR-NAME.github.io/neo-arch-portfolio/`.
- Repository `YOUR-NAME/YOUR-NAME.github.io` → `https://YOUR-NAME.github.io/`.

Mọi đường dẫn nội bộ và ảnh phải đi qua `pathFor()` để chạy đúng với đường dẫn repository. Sitemap, canonical, Open Graph và robots dùng cùng cấu hình.

Tham khảo chính thức: [Astro / GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) và [Tailwind / Astro](https://tailwindcss.com/docs/installation/framework-guides/astro/).

### Tên miền riêng

Trong **Settings → Secrets and variables → Actions → Variables**, thêm:

```text
SITE_URL=https://your-domain.com
BASE_PATH=/
```

Sau đó cấu hình tên miền và DNS trong GitHub Pages, thêm `public/CNAME` chứa tên miền nếu cần. Chạy lại workflow. `SITE_URL` chỉ chứa origin, không có đường dẫn con; đường dẫn con thuộc `BASE_PATH`.

### Build thử đường dẫn repository trên PowerShell

```powershell
$env:GITHUB_REPOSITORY='your-name/neo-arch-portfolio'
npm run build
npm run verify:dist
Remove-Item Env:GITHUB_REPOSITORY
```

Build ở máy khi không có biến môi trường dùng origin minh họa `https://neo-arch.example` và base `/`. GitHub Actions thay origin bằng tài khoản thật. Với hosting khác, đặt `SITE_URL` và `BASE_PATH` trước khi build. `.env.example` là hướng dẫn; cấu hình Astro đọc biến môi trường của tiến trình, không tự nạp tệp `.env`.

## Gói bàn giao

Sau khi kiểm tra và build, `npm run package` tạo:

```text
releases/
  neo-arch-portfolio-source.zip  # mở trong Codex, có lockfile, tài liệu, test, assets
  neo-arch-portfolio-static.zip  # dist build ở base hiện tại, để host tĩnh
  SHA256SUMS.txt                 # checksum ZIP
```

ZIP source không có `.git`, `node_modules`, `.env` riêng, log hoặc dữ liệu phiên làm việc. ZIP static không thay thế source: muốn deploy vào đường dẫn repository khác, hãy build lại với cấu hình tương ứng. Chạy website static qua HTTP; không mở `index.html` trực tiếp bằng `file://`.

Đọc `CODEX_HANDOFF.md` khi chuyển sang một phiên Codex khác. Hệ thiết kế ở `docs/DESIGN_SYSTEM.md`; bằng chứng kiểm tra ở `docs/QA.md`.

## Giấy phép

Mã nguồn: MIT (tệp `LICENSE`). Ảnh và font giữ giấy phép riêng, xem `THIRD_PARTY_NOTICES.md`. Trước khi dùng làm portfolio thật, thay dự án, thông số, bài viết, thông tin liên hệ và ảnh bằng nội dung của bạn.
