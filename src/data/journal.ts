export interface Article {
  slug: string; title: string; excerpt: string; date: string; category: string;
  image: string; alt: string; readTime: string;
  sections: { heading: string; paragraphs: string[] }[];
}
export const articles: Article[] = [
  {
    slug: 'anh-sang-la-vat-lieu', title: 'Khi ánh sáng trở thành vật liệu',
    excerpt: 'Không chỉ để nhìn rõ. Ánh sáng tạo nên nhịp điệu, cảm xúc và bản sắc cho một không gian.',
    date: '2025-08-18', category: 'Góc nhìn thiết kế', image: 'still-house', alt: 'Ánh sáng tự nhiên đi vào phòng khách qua cửa kính', readTime: '3 phút đọc',
    sections: [
      { heading: 'Bắt đầu từ hướng nắng', paragraphs: ['Trước khi lựa chọn một bề mặt hay món đồ nội thất, hãy quan sát ánh sáng trong ngày. Một căn phòng quay về hướng đông sẽ có nhịp điệu khác với căn phòng đón nắng chiều. Thiết kế tốt bắt đầu bằng việc hiểu sự khác biệt ấy.', 'Không có một tỷ lệ cửa kính phù hợp cho mọi công trình. Hướng nắng, cảnh quan, độ riêng tư và thói quen sử dụng cần được cân nhắc cùng nhau.'] },
      { heading: 'Những khoảng tối cũng cần thiết', paragraphs: ['Một không gian sáng đều chưa chắc đã là một không gian dễ chịu. Vùng chuyển tiếp giữa sáng và tối tạo chiều sâu, làm nổi bật chất liệu và gợi ra các khu vực dành cho những hoạt động khác nhau.', 'Mái hiên, rèm vải và lam che nắng là những công cụ đơn giản để điều chỉnh độ tương phản. Chúng cho phép người ở tham gia vào cách không gian thay đổi.'] },
      { heading: 'Thiết kế cho cả buổi tối', paragraphs: ['Khi ánh sáng tự nhiên nhường chỗ, chiếu sáng nhân tạo nên tiếp nối cảm giác của căn phòng. Thay vì một nguồn sáng duy nhất, hãy tạo nhiều lớp sáng cho đi lại, đọc sách và thư giãn.', 'Ánh sáng không phải lớp hoàn thiện sau cùng. Nó là một phần của kiến trúc ngay từ nét vẽ đầu tiên.'] },
    ],
  },
  {
    slug: 've-dep-vat-lieu-tu-nhien', title: 'Vẻ đẹp của những điều không hoàn hảo',
    excerpt: 'Vân gỗ, bề mặt đá và dấu vết thời gian. Vì sao chúng ta luôn trở về với vật liệu tự nhiên?',
    date: '2025-07-06', category: 'Vật liệu', image: 'timber-room', alt: 'Sự kết hợp của gỗ tự nhiên, đá và vải trong nội thất', readTime: '4 phút đọc',
    sections: [
      { heading: 'Mỗi bề mặt có một câu chuyện', paragraphs: ['Vật liệu tự nhiên không lặp lại hoàn toàn. Vân gỗ, đường gân đá và sắc độ thay đổi tạo nên một sự phong phú khó có thể mô phỏng bằng bề mặt đồng nhất.', 'Sự khác biệt ấy cần được xem là đặc tính, thay vì lỗi cần che giấu. Người thiết kế có thể lựa chọn và sắp xếp để các bề mặt bổ sung cho nhau.'] },
      { heading: 'Lựa chọn cho đời sống thực', paragraphs: ['Một vật liệu đẹp trong ảnh cần tiếp tục hoạt động tốt trong sử dụng. Khả năng chống ẩm, vệ sinh và bảo trì phải phù hợp với vị trí lắp đặt và thói quen của gia đình.', 'Mẫu vật liệu nên được xem dưới ánh sáng thực tế của công trình. Một sắc gỗ có thể thay đổi đáng kể giữa cửa hàng và căn phòng đón nắng.'] },
      { heading: 'Đẹp lên cùng thời gian', paragraphs: ['Một số vật liệu mang vẻ đẹp từ dấu vết sử dụng. Để điều đó trở thành giá trị, cần hiểu cách bảo dưỡng, hoàn thiện đúng và chấp nhận sự thay đổi tự nhiên của bề mặt.'] },
    ],
  },
  {
    slug: 'khoang-trong-trong-kien-truc', title: 'Dành chỗ cho một khoảng trống',
    excerpt: 'Một khoảng sân nhỏ có thể thay đổi cách chúng ta sống trong một ngôi nhà như thế nào?',
    date: '2025-06-12', category: 'Không gian sống', image: 'garden-house', alt: 'Ngôi nhà với các khoảng mở kết nối khu vườn', readTime: '3 phút đọc',
    sections: [
      { heading: 'Không gian không cần được lấp đầy', paragraphs: ['Diện tích sử dụng không phải thước đo duy nhất của chất lượng sống. Một khoảng sân, hàng hiên hay ô thông tầng có thể mang lại ánh sáng và cảm giác rộng rãi cho nhiều phòng cùng lúc.'] },
      { heading: 'Kết nối mà vẫn riêng tư', paragraphs: ['Khoảng trống trung tâm giúp ngôi nhà có thêm một hướng nhìn nội bộ. Người ở có thể mở cửa, nhìn cây xanh và cảm nhận thời tiết mà vẫn giữ được sự riêng tư với bên ngoài.', 'Giá trị ấy đặc biệt rõ ở các khu dân cư đông đúc, nơi khoảng cách giữa các công trình rất hạn chế.'] },
      { heading: 'Chăm sóc khoảng trống', paragraphs: ['Sân trong cần được thiết kế cùng hệ thoát nước, chống thấm và phương án chăm sóc cây. Một khoảng xanh bền vững phải phù hợp với lượng nắng, gió và khả năng bảo trì thực tế.', 'Khi được cân nhắc đầy đủ, phần diện tích tưởng như bỏ trống lại trở thành nơi đáng nhớ nhất của ngôi nhà.'] },
    ],
  },
];
export const formatDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
