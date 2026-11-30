import type { CmsConfig, Field } from '@sveltia/cms';

const string = (name: string, label: string, hint?: string): Field => ({ name, label, widget: 'string', required: true, ...(hint ? { hint } : {}) });
const text = (name: string, label: string): Field => ({ name, label, widget: 'text', required: true });
const image = (name: string, label: string): Field => ({ name, label, widget: 'image', required: true, choose_url: false, hint: 'Chọn ảnh trong thư viện hoặc tải ảnh JPG, PNG, WebP, AVIF lên. Ảnh được lưu cùng nội dung trong GitHub.' });
const object = (name: string, label: string, fields: Field[]): Field => ({ name, label, widget: 'object', fields });
const list = (name: string, label: string, fields: Field[]): Field => ({ name, label, widget: 'list', fields, min: 1, summary: '{{fields.title}}{{fields.heading}}{{fields.question}}{{fields.caption}}' });
const strings = (name: string, label: string, multiline = false): Field => ({ name, label, widget: 'list', min: 1, field: { name: 'value', label: multiline ? 'Đoạn văn' : 'Giá trị', widget: multiline ? 'text' : 'string' } });
const slug: Field = { ...string('slug', 'Đường dẫn', 'Ví dụ: nha-vuon-thao-dien. Giữ đường dẫn cũ để các liên kết đã chia sẻ tiếp tục hoạt động.'), pattern: ['^[a-z0-9]+(?:-[a-z0-9]+)*$', 'Chỉ dùng chữ thường không dấu, số và dấu gạch ngang.'] };
const order: Field = { name: 'order', label: 'Thứ tự hiển thị', widget: 'number', value_type: 'int', min: 0, default: 100, hint: 'Số nhỏ hiển thị trước.' };
const titleAndText = () => [string('title', 'Tiêu đề'), text('text', 'Nội dung')];
const intro = () => [string('eyebrow', 'Nhãn mở đầu'), text('heading', 'Tiêu đề (Enter để xuống dòng)'), text('intro', 'Đoạn giới thiệu')];

export function createCMSConfig(siteURL: string, logoURL: string, oauthURL?: string): CmsConfig {
  return {
    load_config_file: false,
    app_title: 'NEO Arch · Quản trị nội dung',
    site_url: siteURL,
    display_url: siteURL,
    logo: { src: logoURL, show_in_header: true },
    backend: {
      name: 'github', repo: 'theanhtranqb-lab/neo-arch-portfolio', branch: 'main',
      auth_methods: oauthURL ? ['oauth', 'token'] : ['token'],
      ...(oauthURL ? { base_url: oauthURL } : {}),
    },
    publish_mode: 'simple',
    media_folder: 'public/uploads',
    public_folder: '/uploads',
    media_libraries: { default: { config: { max_file_size: 8000000, slugify_filename: true } } },
    slug: { encoding: 'ascii', clean_accents: true, sanitize_replacement: '-' },
    asset_collections: [
      { name: 'uploads', label: 'Ảnh tải lên', media_folder: 'public/uploads', public_folder: '/uploads' },
      { name: 'sample-images', label: 'Ảnh mẫu hiện có', media_folder: 'public/images', public_folder: '/images' },
      { name: 'brand', label: 'Logo NEO Arch', media_folder: 'public/brand', public_folder: '/brand' },
    ],
    collections: [
      {
        name: 'website', label: 'Nội dung website', files: [
          {
            name: 'site', label: 'Thương hiệu & Liên hệ', file: 'src/content/settings/site.json', format: 'json',
            fields: [string('name', 'Tên thương hiệu'), string('title', 'Tiêu đề SEO mặc định'), text('description', 'Mô tả SEO'), image('logo', 'Logo website'), { ...string('email', 'Email nhận liên hệ'), pattern: ['^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$', 'Nhập email hợp lệ.'] }, string('location', 'Địa điểm'), string('availability', 'Lời mời liên hệ'), { name: 'demo', label: 'Hiển thị nhãn nội dung mẫu', widget: 'boolean', default: true, hint: 'Chỉ tắt sau khi đã thay toàn bộ dự án và thông tin mẫu bằng nội dung thật.' }],
          },
          {
            name: 'home', label: 'Trang chủ', file: 'src/content/settings/home.json', format: 'json',
            fields: [string('kicker', 'Dòng mở đầu'), text('heading', 'Tiêu đề lớn (Enter để xuống dòng)'), text('description', 'Mô tả mở đầu'), image('heroImage', 'Ảnh mở đầu'), string('heroAlt', 'Mô tả ảnh mở đầu'), string('heroButton', 'Tên nút xem dự án'), string('heroCaption', 'Chú thích dự án mở đầu'), string('heroProject', 'Đường dẫn dự án mở đầu'), string('scrollText', 'Chú thích cuộn'), string('introLabel', 'Nhãn triết lý'), text('introText', 'Triết lý thiết kế'), string('projectsLabel', 'Nhãn dự án'), string('projectsHeading', 'Tiêu đề dự án'), string('studioLabel', 'Nhãn giới thiệu studio'), text('studioHeading', 'Tiêu đề giới thiệu studio'), text('studioText', 'Giới thiệu studio'), image('studioImage', 'Ảnh giới thiệu studio'), string('studioAlt', 'Mô tả ảnh studio'), string('servicesLabel', 'Nhãn dịch vụ'), string('servicesHeading', 'Tiêu đề dịch vụ'), string('journalLabel', 'Nhãn bài viết'), string('journalHeading', 'Tiêu đề bài viết')],
          },
          {
            name: 'studio', label: 'Trang Studio', file: 'src/content/settings/studio.json', format: 'json',
            fields: [...intro(), image('image', 'Ảnh studio'), string('alt', 'Mô tả ảnh'), string('valuesHeading', 'Tiêu đề giá trị'), text('valuesIntro', 'Mô tả giá trị'), list('values', 'Các giá trị', titleAndText()), string('processHeading', 'Tiêu đề quy trình'), list('steps', 'Các bước làm việc', titleAndText())],
          },
          {
            name: 'shared', label: 'Dịch vụ & Chân trang', file: 'src/content/settings/shared.json', format: 'json',
            fields: [list('services', 'Dịch vụ', [...titleAndText(), string('detail', 'Phạm vi ngắn gọn')]), text('footerThought', 'Thông điệp chân trang'), string('ctaLabel', 'Nhãn mời liên hệ'), text('ctaHeading', 'Tiêu đề mời liên hệ'), string('ctaButton', 'Tên nút liên hệ')],
          },
          {
            name: 'pages', label: 'Mở đầu Dự án & Góc nhìn', file: 'src/content/settings/pages.json', format: 'json',
            fields: [object('projects', 'Trang Dự án', intro()), object('journal', 'Trang Góc nhìn', intro())],
          },
          {
            name: 'contact', label: 'Trang Liên hệ & FAQ', file: 'src/content/settings/contact.json', format: 'json',
            fields: [...intro(), text('asideText', 'Thông điệp bên cạnh biểu mẫu'), string('faqHeading', 'Tiêu đề câu hỏi thường gặp'), list('faq', 'Câu hỏi thường gặp', [string('question', 'Câu hỏi'), text('answer', 'Trả lời')])],
          },
        ],
      },
      {
        name: 'projects', label: 'Dự án', label_singular: 'Dự án', folder: 'src/content/projects', format: 'json', extension: 'json',
        create: true, slug: '{{fields.slug}}', identifier_field: 'title', preview_path: 'du-an/{{fields.slug}}/',
        summary: '{{title}} · {{year}}', sortable_fields: ['order', 'title', 'year'],
        fields: [slug, string('title', 'Tên dự án'), string('subtitle', 'Thông điệp ngắn'), { name: 'category', label: 'Loại dự án', widget: 'select', options: [{ label: 'Nhà ở', value: 'residential' }, { label: 'Nội thất', value: 'interior' }, { label: 'Nghỉ dưỡng', value: 'hospitality' }] }, string('location', 'Địa điểm'), { name: 'year', label: 'Năm', widget: 'number', value_type: 'int', min: 1900, max: 2200, default: 2026 }, string('area', 'Diện tích'), image('image', 'Ảnh đại diện'), string('alt', 'Mô tả ảnh đại diện'), { name: 'featured', label: 'Hiển thị ở trang chủ', widget: 'boolean', default: false }, order, strings('materials', 'Vật liệu'), text('summary', 'Tóm tắt'), text('concept', 'Ý tưởng thiết kế'), text('approach', 'Cách tiếp cận'), list('gallery', 'Thư viện ảnh', [image('image', 'Ảnh'), string('alt', 'Mô tả ảnh'), string('caption', 'Chú thích')])],
      },
      {
        name: 'journal', label: 'Góc nhìn / Bài viết', label_singular: 'Bài viết', folder: 'src/content/journal', format: 'json', extension: 'json',
        create: true, slug: '{{fields.slug}}', identifier_field: 'title', preview_path: 'goc-nhin/{{fields.slug}}/',
        summary: '{{title}}', sortable_fields: ['order', 'title', 'date'],
        fields: [slug, string('title', 'Tiêu đề'), text('excerpt', 'Tóm tắt'), { name: 'date', label: 'Ngày đăng', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', date_format: 'DD/MM/YYYY', time_format: false }, string('category', 'Chuyên mục'), image('image', 'Ảnh đại diện'), string('alt', 'Mô tả ảnh'), string('readTime', 'Thời gian đọc (ví dụ: 3 phút đọc)'), order, list('sections', 'Nội dung bài viết', [string('heading', 'Tiêu đề phần'), strings('paragraphs', 'Các đoạn văn', true)])],
      },
    ],
  };
}
