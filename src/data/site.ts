export const site = {
  name: 'Zenwork',
  origin: 'https://zenwork.io.vn',
  version: '1.0.0',
  releaseDate: '2026-11-28',
  designation: 'Strategic Innovation & Technology Studio',
  slogan: 'Sáng trong tư duy. Tạo giá trị thực.',
  sloganEnglish: 'Think Clearly. Create Meaningfully.',
  email: 'zenwork@gmail.com',
  phone: '0388000680',
  phoneLink: 'tel:+84388000680',
  zalo: 'https://zalo.me/0388000680',
  parent: 'https://huongthiennature.com/vi/',
} as const;

export const paths = {
  home: '/vi/',
  about: '/vi/ve-zenwork/',
  capabilities: '/vi/nang-luc/',
  services: '/vi/dich-vu/',
  method: '/vi/phuong-phap/',
  projects: '/vi/du-an/',
  partnership: '/vi/dong-hanh/',
  insights: '/vi/insights/',
  labs: '/vi/labs/',
  contact: '/vi/lien-he/',
  privacy: '/vi/quyen-rieng-tu/',
  versions: '/vi/phien-ban/',
  brand: '/vi/nhan-dien-thuong-hieu/',
} as const;

export const navigation = [
  { title: 'Về Zenwork', href: paths.about },
  { title: 'Năng lực', href: paths.capabilities },
  { title: 'Dịch vụ', href: paths.services },
  { title: 'Phương pháp', href: paths.method },
  { title: 'Dự án', href: paths.projects },
  { title: 'Góc nhìn', href: paths.insights },
] as const;

export const footerResources = [
  { title: 'Đồng hành', href: paths.partnership },
  { title: 'Labs', href: paths.labs },
  { title: 'Số phiên bản', href: paths.versions },
  { title: 'Bộ nhận diện thương hiệu', href: paths.brand },
  { title: 'Quyền riêng tư', href: paths.privacy },
] as const;

export const pillars = [
  {
    slug: 'chien-luoc', tag: 'Strategy', icon: 'compass', tone: 'strategy', photo: 'horizon', pattern: 'orbit',
    title: 'Hoạch định chiến lược',
    summary: 'Hiểu người mình phục vụ, chọn mục tiêu và sắp xếp nguồn lực theo thứ tự đáng làm.',
    question: 'Trong những điều có thể làm, điều gì đáng làm trước?',
    problem: 'Khi có nhiều hướng đi cùng lúc, đội ngũ dễ đầu tư vào việc dễ thấy nhất mà chưa thống nhất điều gì cần thay đổi. Zenwork cùng bạn quan sát thực tế, xác định điểm nghẽn và chọn phạm vi đủ nhỏ để học nhanh.',
    work: [
      ['Nghiên cứu bối cảnh', 'Quan sát quy trình, trao đổi với người liên quan và rà soát dữ liệu sẵn có để phân biệt triệu chứng với vấn đề.'],
      ['Định vị & ưu tiên', 'Xác định ai cần được phục vụ, giá trị họ nhận được và tiêu chí chọn việc theo tác động, công sức, rủi ro.'],
      ['Lộ trình & chỉ số', 'Thống nhất mốc thực hiện, người phụ trách và cách ghi nhận tình trạng ban đầu để so sánh sau thử nghiệm.'],
    ],
    output: 'Bản tóm tắt vấn đề, lựa chọn chiến lược, lộ trình ưu tiên và chỉ số đo hiệu quả.',
    example: 'Một homestay có nhiều kênh đặt phòng có thể bắt đầu bằng việc xác định khách nào phù hợp nhất với loại phòng đang có và lúc nào họ cần thêm thông tin để quyết định.',
    service: 'kham-pha',
  },
  {
    slug: 'giai-phap', tag: 'Solution Design', icon: 'layers', tone: 'solution', photo: 'studio', pattern: 'grid',
    title: 'Thiết kế giải pháp',
    summary: 'Chuyển mục tiêu thành trải nghiệm, quy trình hoặc nguyên mẫu đủ rõ để cùng thử nghiệm.',
    question: 'Giải pháp sẽ thay đổi điều gì trong một ngày làm việc thật?',
    problem: 'Một tài liệu chiến lược chỉ phát huy giá trị khi đội ngũ có thể đưa nó vào sử dụng. Zenwork mô tả hành trình, thử các phương án và làm nguyên mẫu để những người trực tiếp thực hiện có thể phản hồi.',
    work: [
      ['Hành trình & trải nghiệm', 'Xác định các điểm chạm từ lúc người dùng biết đến dịch vụ đến khi họ hoàn thành việc cần làm.'],
      ['Thương hiệu & quy trình', 'Tổ chức thông tin, lời nhắn, vai trò và cách phối hợp. Chọn công cụ dựa trên thói quen và khả năng của đội ngũ.'],
      ['Nguyên mẫu & thử nghiệm', 'Dựng bản thử vừa đủ cho giả định quan trọng nhất, quan sát người dùng và chốt điều kiện để tiếp tục.'],
    ],
    output: 'Bản đồ hành trình, thiết kế quy trình hoặc nguyên mẫu, phương án triển khai và tiêu chí nghiệm thu.',
    example: 'Một nông trại có thể thử luồng đăng ký tham quan và xác nhận lịch trên công cụ sẵn có trước khi quyết định xây hệ thống đặt chỗ.',
    service: 'thiet-ke',
  },
  {
    slug: 'cong-nghe', tag: 'Technology Application', icon: 'network', tone: 'technology', photo: 'fern', pattern: 'layers',
    title: 'Ứng dụng công nghệ',
    summary: 'Chọn và tích hợp công nghệ theo hiệu quả, chi phí dài hạn và khả năng tự vận hành.',
    question: 'Sau khi bàn giao, đội ngũ sẽ vận hành giải pháp ra sao?',
    problem: 'Một công cụ phù hợp cần giúp công việc tiến triển và có thể được duy trì khi người xây dựng rời đi. Zenwork so sánh công cụ sẵn có, tích hợp và xây mới theo dữ liệu, chi phí, độ tin cậy và khả năng chuyển giao.',
    work: [
      ['Thẩm định lựa chọn', 'So sánh phương án thủ công, công cụ sẵn có, tích hợp hoặc phát triển mới theo tiêu chí của dự án.'],
      ['Xây dựng & kiểm chứng', 'Triển khai phạm vi thử nghiệm, giữ đầu mối chịu trách nhiệm và đặt điểm kiểm tra dữ liệu, chất lượng và rủi ro.'],
      ['Bàn giao & cải tiến', 'Chuẩn hóa quyền truy cập, tài liệu vận hành, cách khôi phục và dấu hiệu cần xem xét nâng cấp.'],
    ],
    output: 'Giải pháp vận hành được, nhật ký quyết định, hướng dẫn quản trị và số liệu kiểm chứng khi có.',
    example: 'Một nhóm nội dung có thể dùng AI để tóm tắt tài liệu nội bộ, với nguồn trích dẫn và bước duyệt của biên tập viên cho nội dung xuất bản.',
    service: 'co-van',
  },
] as const;

export const values = [
  ['Sáng rõ', 'Ghi lại vấn đề và cách đo trước khi lựa chọn giải pháp.'],
  ['Giản dị', 'Thử bước khả thi nhỏ nhất và cắt công việc thừa.'],
  ['Chính trực', 'Gọi đúng trạng thái của một ý tưởng, bản thử hoặc kết quả.'],
  ['Thấu cảm', 'Lắng nghe người trực tiếp sử dụng và người vận hành sau bàn giao.'],
  ['Trí tuệ', 'Cân nhắc giá trị với chi phí, tác động và giới hạn thực tế.'],
  ['Trách nhiệm', 'Thống nhất người phụ trách, quyền dữ liệu và cách sửa sai.'],
  ['Thích nghi', 'Điều chỉnh lựa chọn khi quan sát mới thay đổi giả định ban đầu.'],
  ['Bền vững', 'Tính cả công bảo trì và thời gian học của đội ngũ khi chọn công cụ.'],
] as const;

export const manifesto = [
  'Không tranh, nhưng không ngừng tiến bước.',
  'Không khoe, nhưng không che giấu giá trị.',
  'Không cầu danh, nhưng có trách nhiệm với uy tín.',
  'Không chạy theo thời đại, nhưng hiểu rõ thời đại.',
  'Không tích lũy quyền lực, mà vun bồi năng lực phụng sự.',
] as const;
