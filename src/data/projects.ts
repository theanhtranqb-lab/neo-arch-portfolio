export const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'residential', label: 'Nhà ở' },
  { id: 'interior', label: 'Nội thất' },
  { id: 'hospitality', label: 'Nghỉ dưỡng' },
] as const;
export type Category = Exclude<(typeof categories)[number]['id'], 'all'>;
export interface Project {
  slug: string; title: string; subtitle: string; category: Category; location: string;
  year: number; area: string; image: string; alt: string; featured: boolean;
  materials: string[]; summary: string; concept: string; approach: string;
  gallery: { image: string; alt: string; caption: string }[];
}
export const projects: Project[] = [
  {
    slug: 'the-still-house', title: 'The Still House', subtitle: 'Một khoảng lặng giữa thành phố',
    category: 'residential', location: 'Thảo Điền, TP. Hồ Chí Minh', year: 2025, area: '320 m²',
    image: 'still-house', alt: 'Không gian nhà ở với cửa kính lớn, gỗ tự nhiên và ánh sáng dịu', featured: true,
    materials: ['Bê tông trần', 'Gỗ sồi', 'Đá tự nhiên'],
    summary: 'Một ngôi nhà dành chỗ cho sự tĩnh tại. Các khoảng mở kết nối đời sống thường ngày với cây xanh và ánh sáng tự nhiên.',
    concept: 'Thay vì lấp đầy khu đất, ý tưởng bắt đầu bằng những khoảng trống. Sân trong trở thành trung tâm của ngôi nhà, đưa ánh sáng vào sâu bên trong và tạo nên những góc nhìn thay đổi theo thời gian.',
    approach: 'Bảng vật liệu tiết chế giữ lại cảm giác chân thực của bề mặt. Gỗ làm ấm không gian, đá tạo sự vững chãi, còn những khung cửa lớn mở cuộc đối thoại với khu vườn.',
    gallery: [
      { image: 'still-house', alt: 'Phòng khách thoáng với cửa kính và vật liệu gỗ', caption: 'Không gian sinh hoạt mở về phía ánh sáng.' },
      { image: 'timber-room', alt: 'Nội thất với ghế sofa sáng màu và chi tiết gỗ', caption: 'Chất liệu tự nhiên tạo nên chiều sâu cho không gian.' },
      { image: 'quiet-corner', alt: 'Góc sinh hoạt tối giản với bảng màu trung tính', caption: 'Một góc nhỏ dành cho nhịp sống chậm.' },
    ],
  },
  {
    slug: 'a-khoang-troi', title: 'Một khoảng trời', subtitle: 'Sống cùng ánh sáng',
    category: 'interior', location: 'Quận 7, TP. Hồ Chí Minh', year: 2025, area: '145 m²',
    image: 'timber-room', alt: 'Phòng khách đương đại với sofa sáng màu và bàn gỗ', featured: true,
    materials: ['Gỗ óc chó', 'Vải linen', 'Đá travertine'],
    summary: 'Căn hộ được tổ chức như một dòng chảy liên tục. Những ngăn cách lùi lại để ánh sáng và các sinh hoạt gia đình gặp nhau.',
    concept: 'Một không gian linh hoạt cho gia đình trẻ, nơi bữa ăn, cuộc trò chuyện và thời gian riêng cùng tồn tại. Đường đi được rút gọn để nhường diện tích cho trải nghiệm sống.',
    approach: 'Sắc gỗ trầm kết hợp bề mặt vải mềm và đá sáng. Tủ âm tường giúp giữ sự gọn gàng, trong khi hệ chiếu sáng nhiều lớp tạo bầu không khí ấm vào buổi tối.',
    gallery: [
      { image: 'timber-room', alt: 'Nội thất phòng khách với điểm nhấn gỗ', caption: 'Không gian chung với bảng vật liệu ấm.' },
      { image: 'quiet-corner', alt: 'Một góc phòng khách yên tĩnh', caption: 'Những chi tiết vừa đủ cho đời sống hàng ngày.' },
    ],
  },
  {
    slug: 'between-the-pines', title: 'Between the Pines', subtitle: 'Ở lại giữa thiên nhiên',
    category: 'hospitality', location: 'Đà Lạt, Lâm Đồng', year: 2024, area: '680 m²',
    image: 'pine-retreat', alt: 'Ngôi nhà hiện đại giữa cây xanh với những khung kính rộng', featured: true,
    materials: ['Gỗ thông', 'Đá bazan', 'Kính'],
    summary: 'Một ý tưởng nghỉ dưỡng đưa trải nghiệm thiên nhiên trở thành trung tâm. Công trình giữ dáng vẻ lặng lẽ và nhường chỗ cho cảnh quan.',
    concept: 'Các khối nhà nhỏ phân tán theo địa hình, tạo ra những khoảng riêng tư mà vẫn kết nối qua lối đi chung. Mỗi khung cửa là một cách nhìn khác về khu vườn.',
    approach: 'Vật liệu bền, dễ bảo trì và phù hợp với khí hậu được ưu tiên. Mái đua tạo vùng chuyển tiếp giữa trong và ngoài, cho phép tận hưởng thiên nhiên cả khi trời mưa.',
    gallery: [
      { image: 'pine-retreat', alt: 'Nhà nghỉ có sân vườn và cửa kính lớn', caption: 'Ranh giới trong và ngoài được mở rộng.' },
      { image: 'garden-house', alt: 'Công trình nằm giữa cây xanh', caption: 'Cảnh quan là một phần của trải nghiệm.' },
    ],
  },
  {
    slug: 'the-courtyard', title: 'The Courtyard', subtitle: 'Ngôi nhà ôm một khu vườn',
    category: 'residential', location: 'Biên Hòa, Đồng Nai', year: 2024, area: '285 m²',
    image: 'garden-house', alt: 'Nhà đương đại với khu vườn, mặt kính và mảng tường sáng', featured: true,
    materials: ['Gạch nung', 'Bê tông', 'Gỗ tự nhiên'],
    summary: 'Sân vườn kết nối những không gian riêng. Một ý tưởng nhà ở hướng vào bên trong để tìm sự bình yên giữa khu dân cư.',
    concept: 'Không gian được sắp xếp quanh khoảng sân trung tâm, giúp các thành viên dễ dàng nhìn thấy nhau nhưng vẫn có nơi ở riêng. Mỗi phòng đều tiếp cận gió và ánh sáng.',
    approach: 'Hàng hiên sâu giảm nắng gắt, đồng thời tạo một nơi ngồi ngắm mưa. Gạch và bê tông được sử dụng với bề mặt tự nhiên để công trình đẹp hơn cùng thời gian.',
    gallery: [
      { image: 'garden-house', alt: 'Mặt ngoài ngôi nhà mở ra khu vườn', caption: 'Khoảng xanh gắn kết các không gian.' },
      { image: 'still-house', alt: 'Không gian sống với ánh sáng tự nhiên', caption: 'Ánh sáng đi sâu vào đời sống.' },
    ],
  },
  {
    slug: 'soft-geometry', title: 'Soft Geometry', subtitle: 'Hình khối và sự mềm mại',
    category: 'interior', location: 'Bình Thạnh, TP. Hồ Chí Minh', year: 2024, area: '96 m²',
    image: 'quiet-corner', alt: 'Nội thất tối giản với sofa và hình khối mềm', featured: false,
    materials: ['Vữa hiệu ứng', 'Gỗ sồi', 'Vải bouclé'],
    summary: 'Căn hộ nhỏ với những đường nét mềm, bảng màu trung tính và đồ nội thất được lựa chọn cho nhiều cách sử dụng.',
    concept: 'Giải phóng tầm nhìn và giảm đồ đạc để không gian nhỏ có thể thở. Một bàn lớn phục vụ cả công việc lẫn những bữa ăn cùng bạn bè.',
    approach: 'Các bề mặt nhám dịu phản chiếu ánh sáng nhẹ nhàng. Đồ gỗ tích hợp bổ sung lưu trữ mà vẫn duy trì sự thông thoáng của mặt bằng.',
    gallery: [{ image: 'quiet-corner', alt: 'Phòng khách có bảng màu trung tính', caption: 'Sự mềm mại đến từ vật liệu và ánh sáng.' }, { image: 'timber-room', alt: 'Nội thất gỗ và vải sáng màu', caption: 'Đồ nội thất được lựa chọn để sử dụng lâu dài.' }],
  },
  {
    slug: 'stone-and-sky', title: 'Stone & Sky', subtitle: 'Chạm vào đường chân trời',
    category: 'hospitality', location: 'Cam Ranh, Khánh Hòa', year: 2023, area: '520 m²',
    image: 'stone-villa', alt: 'Biệt thự nghỉ dưỡng hiện đại với hồ bơi và sân ngoài trời', featured: false,
    materials: ['Đá địa phương', 'Gỗ ngoài trời', 'Bê tông'],
    summary: 'Một ý tưởng biệt thự nghỉ dưỡng đề cao nhịp sống ngoài trời, với hiên rộng và không gian sinh hoạt mở.',
    concept: 'Hướng nhìn và gió tự nhiên quyết định cách tổ chức mặt bằng. Các khu vực sinh hoạt được kết nối với mặt nước và khoảng trời thoáng.',
    approach: 'Vật liệu có sắc độ gần cảnh quan giúp công trình hòa vào bối cảnh. Các lớp mái, hiên và lam tạo bóng râm cho sinh hoạt vào ban ngày.',
    gallery: [{ image: 'stone-villa', alt: 'Hồ bơi phía trước ngôi nhà hiện đại', caption: 'Không gian nghỉ ngơi mở ra ngoài trời.' }, { image: 'pine-retreat', alt: 'Kiến trúc nhà nghỉ với kính và cây xanh', caption: 'Những lớp không gian nối tiếp.' }],
  },
];

export function categoryLabel(id: Category): string {
  return categories.find((category) => category.id === id)?.label ?? id;
}
