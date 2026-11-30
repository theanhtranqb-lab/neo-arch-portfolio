# Kiểm tra bàn giao

Ngày kiểm tra: 30/11/2026 (Asia/Saigon). Môi trường Windows, Node 24.22.1.

## Kiểm tra tự động

| Kiểm tra | Kết quả |
| --- | --- |
| Astro / TypeScript strict (`npm run check`) | 0 lỗi, 0 cảnh báo, 0 gợi ý |
| Cấu hình và nội dung (`npm test`) | 11/11 đạt: cấu hình triển khai, JSON/schema, trường CMS, tham chiếu ảnh, chặn dữ liệu lỗi trước khi lưu |
| Build tĩnh | 18 trang HTML cùng sitemap và robots, gồm quản trị và hướng dẫn |
| Nội bộ website | 527 tham chiếu tới trang, ảnh, CSS/JS và nguồn ảnh responsive hợp lệ |
| GitHub repository base path | 18 trang và 527 tham chiếu hợp lệ với `/neo-arch-portfolio/`; admin không nằm trong sitemap |
| Gói source ZIP | Giải nén ra thư mục độc lập ngoài workspace; `npm ci`, `check`, `build`, `verify:dist` đều đạt. Có đủ `.github/workflows/deploy.yml`, `.gitignore`, lockfile và assets |

## Đã kiểm tra trực tiếp trong trình duyệt

- Bản bổ sung CMS: đăng nhập hiển thị đúng phương thức GitHub token; logo gốc tải được ở header, footer và màn hình đăng nhập. Logo sao chép nguyên tệp từ bộ nhận diện đã tạo trước đây.
- Môi trường thử nghiệm CMS chỉ bật trong DEV: đã điền các trường thương hiệu/liên hệ, tải PNG logo lên thư viện, chèn vào nội dung, bấm Save và mở lại. Chữ và đường dẫn `/uploads/neo-arch-original.png` được giữ đúng; không có console error trong phiên thử. Dữ liệu thử nằm trong repository mô phỏng của trình duyệt, không ghi vào project hoặc GitHub thật.
- Trang hướng dẫn quản trị đã kiểm tra trên viewport mobile 390 × 844. Logo đăng nhập được giới hạn chiều rộng mobile; trang quản trị giữ khả năng zoom.
- Bản bổ sung CMS đã triển khai thành công qua [workflow 46350958931](https://github.com/theanhtranqb-lab/neo-arch-portfolio/actions/runs/46350958931). Đã mở `/admin/` thật trên GitHub Pages, xác nhận chỉ có phương thức đăng nhập token, logo tải được và không có console error. Trang chủ công khai đã tải lại, xác nhận cả hai logo header/footer và liên kết Quản trị dùng đúng base của repository.
- Gói source bổ sung CMS (91 tệp) đã được giải nén độc lập ngoài workspace, cài mới bằng `npm ci`, kiểm tra TypeScript, build 18 trang và kiểm tra 527 tham chiếu thành công. Các ZIP cuối được đối chiếu nội dung với workspace và có checksum SHA-256.

- Trang chủ desktop: ảnh hero, typography, vùng điều hướng và bố cục hiển thị đúng; đã xem screenshot.
- Danh mục dự án: lọc Nội thất hiển thị 2/6; tìm `binh thanh` còn Soft Geometry; URL lưu đúng `loai` và `q`.
- Tìm không có kết quả: thông báo 0 dự án và nút xóa bộ lọc; nút khôi phục đủ 6 dự án và focus ô tìm kiếm.
- Chi tiết The Still House: nội dung, thông số và gallery hiển thị; mở ảnh, focus vào nút đóng; Escape đóng và trả focus đúng ảnh gốc.
- Liên hệ: dùng tên và email giả lập để tạo bản nháp; `.example` hiển thị thông báo cấu hình và không hiện nút gửi. Không gửi email thật.
- Mobile 390 × 844: đã xem screenshot trang chủ và bài viết; không có tràn ngang; menu mở và điều hướng sang Góc nhìn thành công.
- Ảnh đang tải trong các trang đã xem không có lỗi tải; kiểm tra tự động xác nhận toàn bộ tệp ảnh tham chiếu có mặt.
- Bản production trên đường dẫn `/neo-arch-portfolio/`: trang chi tiết, ảnh, điều hướng và bộ lọc Nghỉ dưỡng hoạt động; cửa sổ ảnh căn giữa theo cả hai trục; không có console error trong phiên kiểm tra.
- Đã triển khai GitHub Pages công khai ngày 30/11/2026: https://theanhtranqb-lab.github.io/neo-arch-portfolio/. [Workflow triển khai đầu tiên](https://github.com/theanhtranqb-lab/neo-arch-portfolio/actions/runs/46348576301) hoàn tất thành công cả job build và deploy; Linux CI đã chạy `npm ci`, kiểm tra TypeScript, 7 tests, build và kiểm tra đường dẫn.
- Website thật trả HTTP 200. Đã mở trong trình duyệt, xác nhận ảnh hero tải được, canonical dùng đúng URL GitHub Pages, điều hướng đến Dự án thành công, bộ lọc Nội thất trả 2/6 dự án và không có console error trong phiên kiểm tra.

## Giới hạn

- GitHub Pages đang phục vụ nội dung demo; tên miền riêng chưa được cấu hình.
- Không có backend gửi thư; email, thông tin studio và dự án là minh họa.
- Kiểm tra trình duyệt trên Chromium desktop và viewport mobile mô phỏng; chưa kiểm tra thiết bị iOS/Android thật, Safari hoặc Firefox.
- Chưa đo Lighthouse/Core Web Vitals trên một hosting production. Không coi build thành công là chứng nhận WCAG hoặc hiệu năng thực tế.
- Chưa đăng nhập CMS bằng token GitHub thật của chủ website. Bản quản trị dùng PAT giới hạn repository; OAuth một nút chưa được cấu hình. GitHub thực thi quyền ghi, và sau Publish cần chờ workflow triển khai xong.

## Kiểm tra trước khi dùng thật

Thay nội dung mẫu, cấu hình email thật và domain, chạy bộ kiểm tra, triển khai, kiểm tra URL thực tế và đường dẫn trang con. Nếu đổi ảnh, kiểm tra quyền sử dụng và cập nhật nguồn ảnh.
