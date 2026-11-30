# NEO Arch — hệ thiết kế

Hướng được chọn: portfolio studio kiến trúc cao cấp, nền tối. Ngôn ngữ chính: tiếng Việt.

Logo sử dụng tệp màu gốc NEO Arch từ bộ nhận diện đã được người dùng tạo: đỏ burgundy, vàng kim, nền tối. Logo được giữ nguyên ảnh gốc; bảng màu giao diện tối vẫn giữ tinh thần đã duyệt. Trang quản trị dùng Sveltia CMS, có logo này và liên kết trở lại website/hướng dẫn, tách tải JavaScript khỏi các trang công khai.

## Màu và chữ

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| Canvas | `#171a1b` | Nền xám than |
| Surface | `#202425` | Mảng nội dung thứ cấp |
| Ink | `#efeee9` | Chữ chính |
| Muted | `#a9aeac` | Chữ phụ trên nền tối |
| Accent | `#c6b294` | Đồng nhạt, nhãn và focus |
| Line | `#3c4140` | Phân chia nội dung |

Font Manrope Variable, có bộ ký tự tiếng Việt, lưu nội bộ. Tiêu đề trọng lượng 400, tracking âm vừa phải; nội dung 16px, line-height 1.7. Metadata 12–14px. Font caption trong logo chỉ mang tính bổ trợ.

## Bố cục

Hero đặt ảnh lớn phía phải, tiêu đề và mô tả phía trái. Các dự án được trình bày theo lưới ảnh có nhịp lệch để giống một tuyển tập kiến trúc hơn là bảng sản phẩm. Ở màn hình nhỏ, toàn bộ trở về một cột, với menu thu gọn.

```text
Logo                         Dự án / Studio / Góc nhìn / Liên hệ
Tiêu đề lớn               | Ảnh kiến trúc tràn khung
Mô tả + CTA               | Chú thích dự án
Triết lý                  | Tuyên ngôn thiết kế
Ảnh dự án lớn             | Ảnh dự án thấp hơn một nhịp
Ảnh không gian studio     | Câu chuyện về NEO
Dịch vụ                     Dịch vụ                  Dịch vụ
Bài viết                    Bài viết                 Bài viết
Lời mời trò chuyện                            CTA
Footer / Liên hệ / Ghi nhận nguồn
```

Đã rà soát hướng thiết kế với brief: giữ bảng màu tối theo lựa chọn của người dùng; ưu tiên công trình hơn hiệu ứng; không dùng số liệu thành tích hoặc khách hàng hư cấu. Không đánh số trang trí trên gallery. Chỉ dùng số thứ tự cho quy trình thực sự có thứ tự.

## Tương tác và chất lượng

- Hover ảnh zoom nhẹ, không chạy hiệu ứng cuộn liên tục.
- Bộ lọc và tìm kiếm kết hợp, bỏ dấu tiếng Việt khi tìm, lưu trạng thái vào URL.
- Không có JavaScript vẫn đọc được dự án, bài viết và menu điều hướng.
- Phóng ảnh bằng dialog native, đóng bằng Escape, trả focus lại ảnh vừa mở.
- Focus bàn phím rõ; tôn trọng `prefers-reduced-motion`; thành phần chạm chính ít nhất 44px.
- Nội dung mẫu được ghi rõ ở các trang liên quan và footer.

Đã tham khảo bản ghi Architecture / Interior trong dữ liệu ui-ux-pro-max: monochrome, gold accent, ảnh lớn. Python không khả dụng trên máy nên không tạo kết quả tự động từ script tìm kiếm; các token trên được chọn thủ công theo brief và bản ghi đã đọc.
