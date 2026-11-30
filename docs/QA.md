# Kiểm tra bàn giao

Ngày kiểm tra: 30/11/2026 (Asia/Saigon). Môi trường Windows, Node 24.22.1.

## Kiểm tra tự động

| Kiểm tra | Kết quả |
| --- | --- |
| Astro / TypeScript strict (`npm run check`) | 0 lỗi, 0 cảnh báo, 0 gợi ý |
| Cấu hình triển khai (`npm test`) | 7/7 đạt: local, repository, user site, biến CI rỗng, domain riêng, chuẩn hóa path, giá trị không hợp lệ |
| Build tĩnh | 16 trang HTML cùng sitemap và robots |
| Nội bộ website | 437 tham chiếu tới trang, ảnh, CSS/JS và nguồn ảnh responsive đã hợp lệ ở bản root |
| GitHub repository base path | 16 trang và 437 tham chiếu hợp lệ với `/neo-arch-portfolio/` |
| Gói source ZIP | Giải nén ra thư mục độc lập ngoài workspace; `npm ci`, `check`, `build`, `verify:dist` đều đạt. Có đủ `.github/workflows/deploy.yml`, `.gitignore`, lockfile và assets |

## Đã kiểm tra trực tiếp trong trình duyệt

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

## Kiểm tra trước khi dùng thật

Thay nội dung mẫu, cấu hình email thật và domain, chạy bộ kiểm tra, triển khai, kiểm tra URL thực tế và đường dẫn trang con. Nếu đổi ảnh, kiểm tra quyền sử dụng và cập nhật nguồn ảnh.
