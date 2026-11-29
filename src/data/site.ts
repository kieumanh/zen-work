export const site = {
  name: 'Zenwork',
  origin: 'https://zenwork.io.vn',
  version: '1.7.0',
  releaseDate: '2026-11-29',
  designation: 'Strategic Innovation & Technology Studio',
  slogan: 'Sáng trong tư duy. Tạo giá trị thực.',
  sloganEnglish: 'Think Clearly. Create Meaningfully.',
  email: 'support@zenwork.io.vn',
  phone: '0388000680',
  phoneLink: 'tel:+84388000680',
  zalo: 'https://zalo.me/0388000680',
  parent: 'https://huongthiennature.com/vi/',
} as const;

export const paths = {
  home: '/vi/',
  about: '/vi/ve-zenwork/',
  capabilities: '/vi/nang-luc/',
  solutions: '/vi/giai-phap/',
  sectors: '/vi/linh-vuc/',
  clarity: '/vi/tu-danh-gia/',
  faq: '/vi/cau-hoi/',
  templates: '/vi/tai-lieu-mau/',
  search: '/vi/tim-kiem/',
  services: '/vi/dich-vu/',
  method: '/vi/phuong-phap/',
  projects: '/vi/du-an/',
  partnership: '/vi/dong-hanh/',
  scopeExample: '/vi/pham-vi-hop-tac-mau/',
  insights: '/vi/insights/',
  labs: '/vi/labs/',
  contact: '/vi/lien-he/',
  privacy: '/vi/quyen-rieng-tu/',
  versions: '/vi/phien-ban/',
  brand: '/vi/nhan-dien-thuong-hieu/',
} as const;

export const ecosystemHref = paths.about + '#he-sinh-thai';
export const contactForService = (id: string) => paths.contact + '?dich-vu=' + encodeURIComponent(id) + '#contact-form-section';

export const contactLabel = 'Trao đổi về vấn đề của bạn';

export const navigation = [
  { title: 'Giải pháp', href: paths.solutions },
  { title: 'Năng lực', href: paths.capabilities },
  { title: 'Dự án', href: paths.projects },
  { title: 'Dịch vụ', href: paths.services },
  { title: 'Đồng hành', href: paths.partnership },
  { title: 'Góc nhìn', href: paths.insights },
  { title: 'Về Zenwork', href: paths.about },
] as const;

export const footerResources = [
  { title: 'Tự đánh giá doanh nghiệp', href: paths.clarity },
  { title: 'Câu hỏi thường gặp', href: paths.faq },
  { title: 'Tài liệu mẫu', href: paths.templates },
  { title: 'Công cụ thử nghiệm', href: paths.labs },
  { title: 'Số phiên bản', href: paths.versions },
  { title: 'Bộ nhận diện thương hiệu', href: paths.brand },
  { title: 'Quyền riêng tư', href: paths.privacy },
] as const;

export const pillars = [
  {
    slug: 'chien-luoc', tag: 'Chọn hướng đi', icon: 'compass', tone: 'strategy', photo: 'horizon', pattern: 'orbit',
    title: 'Chọn hướng đi',
    summary: 'Hiểu người mình phục vụ, chọn mục tiêu và sắp xếp nguồn lực theo thứ tự đáng làm.',
    question: 'Trong những điều có thể làm, điều gì đáng làm trước?',
    problem: 'Khi có nhiều hướng cùng lúc, dễ chọn việc thấy rõ nhất. Chúng mình đi theo người trực tiếp làm, xem vướng ở đâu và chọn một việc đủ nhỏ để thử.',
    work: [
      ['Nghiên cứu bối cảnh', 'Quan sát quy trình, trao đổi với người liên quan và rà soát dữ liệu sẵn có để phân biệt triệu chứng với vấn đề.'],
      ['Định vị & ưu tiên', 'Xác định ai cần được phục vụ, giá trị họ nhận được và tiêu chí chọn việc theo tác động, công sức, rủi ro.'],
      ['Chốt việc và cách xem lại', 'Thống nhất mốc thực hiện, người phụ trách và cách ghi nhận tình trạng ban đầu để so sánh sau thử nghiệm.'],
    ],
    output: 'Bản tóm tắt vấn đề, lựa chọn chiến lược, lộ trình ưu tiên và chỉ số đo hiệu quả.',
    example: 'Một homestay có nhiều kênh đặt phòng có thể bắt đầu bằng việc xác định khách nào phù hợp nhất với loại phòng đang có và lúc nào họ cần thêm thông tin để quyết định.',
    service: 'kham-pha',
  },
  {
    slug: 'giai-phap', tag: 'Thử cách làm', icon: 'layers', tone: 'solution', photo: 'studio', pattern: 'grid',
    title: 'Thiết kế giải pháp',
    summary: 'Từ điều muốn đạt, phác một cách làm đủ rõ để mọi người dùng thử.',
    question: 'Giải pháp sẽ thay đổi điều gì trong một ngày làm việc thật?',
    problem: 'Một kế hoạch có ích khi đội ngũ dùng được. Chúng mình vẽ các bước, chuẩn bị bản thử và nghe người trực tiếp làm để sửa.',
    work: [
      ['Đi theo người dùng', 'Xác định các điểm chạm từ lúc người dùng biết đến dịch vụ đến khi họ hoàn thành việc cần làm.'],
      ['Thương hiệu & quy trình', 'Tổ chức thông tin, lời nhắn, vai trò và cách phối hợp. Chọn công cụ dựa trên thói quen và khả năng của đội ngũ.'],
      ['Làm bản thử', 'Dựng bản thử vừa đủ cho giả định quan trọng nhất, quan sát người dùng và chốt điều kiện để tiếp tục.'],
    ],
    output: 'Bản đồ hành trình, thiết kế quy trình hoặc nguyên mẫu, phương án triển khai và tiêu chí nghiệm thu.',
    example: 'Một nông trại có thể thử luồng đăng ký tham quan và xác nhận lịch trên công cụ sẵn có trước khi quyết định xây hệ thống đặt chỗ.',
    service: 'thiet-ke',
  },
  {
    slug: 'cong-nghe', tag: 'Chọn công cụ', icon: 'network', tone: 'technology', photo: 'fern', pattern: 'layers',
    title: 'Ứng dụng công nghệ',
    summary: 'Chọn công cụ dễ dùng, đáng tiền và có thể tự chăm sau này.',
    question: 'Sau khi bàn giao, đội ngũ sẽ vận hành giải pháp ra sao?',
    problem: 'Một công cụ phù hợp cần giúp công việc tiến triển và có thể được duy trì khi người xây dựng rời đi. Zenwork so sánh công cụ sẵn có, tích hợp và xây mới theo dữ liệu, chi phí, độ tin cậy và khả năng chuyển giao.',
    work: [
      ['So các cách làm', 'So sánh phương án thủ công, công cụ sẵn có, tích hợp hoặc phát triển mới theo tiêu chí của dự án.'],
      ['Làm và thử trong việc thật', 'Triển khai phạm vi thử nghiệm, giữ đầu mối chịu trách nhiệm và đặt điểm kiểm tra dữ liệu, chất lượng và rủi ro.'],
      ['Bàn giao & cải tiến', 'Chuẩn hóa quyền truy cập, tài liệu vận hành, cách khôi phục và dấu hiệu cần xem xét nâng cấp.'],
    ],
    output: 'Giải pháp vận hành được, nhật ký quyết định, hướng dẫn quản trị và số liệu kiểm chứng khi có.',
    example: 'Một nhóm nội dung có thể dùng AI để tóm tắt tài liệu nội bộ, với nguồn trích dẫn và bước duyệt của biên tập viên cho nội dung xuất bản.',
    service: 'co-van',
  },
] as const;

export const manifesto = [
  'Không tranh, nhưng không ngừng tiến bước.',
  'Không khoe, nhưng không che giấu giá trị.',
  'Không cầu danh, nhưng có trách nhiệm với uy tín.',
  'Không chạy theo thời đại, nhưng hiểu rõ thời đại.',
  'Không tích lũy quyền lực, mà vun bồi năng lực phụng sự.',
] as const;
