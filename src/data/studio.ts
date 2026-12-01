import { translate, type Language } from '../i18n/language';
import { getPaths } from '../i18n/paths';

export function getStudio(lang: Language) {
  const t = translate(lang);
  const paths = getPaths(lang);
  return {
    positioning: t('Studio chiến lược và công nghệ tinh gọn', 'Boutique Strategic & Technology Studio'),
    introduction: t(
      'Chúng mình cùng doanh nghiệp và cộng đồng nhìn rõ vấn đề, chọn hướng đi, thiết kế giải pháp và dùng công nghệ phù hợp với nguồn lực thực tế.',
      'We help businesses and communities understand what’s getting in the way, choose a direction and design a solution their team can put to work.'
    ),
    team: [
      {
        id: 'huong-thien', name: 'Hương Thiền', role: t('Đối nội', 'Internal operations'),
        scope: t('Backend, dữ liệu và hệ thống', 'Backend, data and systems'),
        summary: t('Hương phụ trách phần hệ thống đứng sau trải nghiệm của người dùng và cùng chuẩn bị để người tiếp nhận vận hành được sau bàn giao.', 'Hương looks after the systems behind the user experience and helps the receiving team get ready to run them.'),
        responsibilities: [
          t('Xây backend, tổ chức dữ liệu và tích hợp các hệ thống đã thống nhất.', 'Build the backend, organise data and connect the agreed systems.'),
          t('Phối hợp kiểm thử, bảo trì và chuẩn bị tài liệu, quyền truy cập khi bàn giao.', 'Coordinate testing and maintenance and prepare documentation and access for handover.'),
          t('Cùng đánh giá chi phí duy trì, độ ổn định và khả năng tự vận hành.', 'Review upkeep, reliability and the team’s ability to operate independently.'),
        ],
      },
      {
        id: 'kieu-manh', name: 'Kiều Mạnh', role: t('Đối ngoại', 'Strategy and client relations'),
        scope: t('Chiến lược, frontend và khách hàng', 'Strategy, frontend and client relationships'),
        summary: t('Mạnh là đầu mối trao đổi với khách hàng, phụ trách định hướng, thiết kế giải pháp và trải nghiệm mà người dùng trực tiếp nhìn thấy.', 'Mạnh is the main point of contact and looks after direction, solution design and the experience people use.'),
        responsibilities: [
          t('Nghiên cứu người dùng, hoạch định chiến lược và xác định phần việc ưu tiên.', 'Research user needs, set direction and identify the work to do first.'),
          t('Thiết kế UI/UX, xây frontend và phối hợp phần thương hiệu, nội dung, truyền thông.', 'Design the experience, build the frontend and coordinate brand, content and communications.'),
          t('Theo dõi tiến độ, trao đổi với đối tác và phối hợp nghiệm thu với Hương.', 'Follow progress, work with partners and review acceptance with Hương.'),
        ],
      },
    ],
    values: [
      {
        title: t('Sự rõ ràng', 'Clarity'),
        summary: t('Nhìn lại cách đang làm, tìm nguyên nhân và xác định việc cần ưu tiên.', 'See how the work happens today, find the cause and identify what matters first.'),
        href: paths.clarity, link: t('Tự đánh giá doanh nghiệp', 'Assess your business'),
      },
      {
        title: t('Khả năng ra quyết định', 'Better decisions'),
        summary: t('Đặt các lựa chọn cạnh nhau để biết việc nào nên làm, chờ, bỏ hoặc thử thêm.', 'Compare the options and decide what to do, defer, drop or test further.'),
        href: paths.services + '#thiet-ke', link: t('Xem dịch vụ thiết kế giải pháp', 'Explore solution design'),
      },
      {
        title: t('Khả năng hiện thực hóa', 'Putting ideas to work'),
        summary: t('Thử một quy trình, sản phẩm hoặc công cụ trong công việc thật.', 'Try a process, product or tool in everyday work.'),
        href: paths.projects, link: t('Xem hồ sơ dự án', 'See project evidence'),
      },
      {
        title: t('Khả năng tự chủ', 'Independent operation'),
        summary: t('Người tiếp quản có tài liệu, quyền truy cập, dữ liệu và một lượt thực hành.', 'Give the receiving team documentation, access, their data and a chance to practise.'),
        href: paths.partnership + '#ban-giao', link: t('Xem cách bàn giao', 'See how handover works'),
      },
      {
        title: t('Sự an tâm', 'Support through decisions'),
        summary: t('Có người cùng xem rủi ro, theo dõi kết quả và giúp xử lý việc trong phạm vi đã hẹn.', 'Have a partner to review risk, track results and help with issues within the agreed scope.'),
        href: paths.partnership + '#minh-bach', link: t('Xem nguyên tắc minh bạch', 'Read our working principles'),
      },
    ],
    capabilities: [
      [t('Hoạch định chiến lược', 'Strategic planning'), t('Nghiên cứu người dùng, xác định ưu tiên và kết quả cần kiểm tra.', 'Research user needs, set priorities and define what to check.')],
      [t('Thiết kế giải pháp', 'Solution design'), t('Vẽ lại quy trình, cân nhắc phương án và thử mẫu.', 'Map the workflow, compare approaches and test a prototype.')],
      [t('Frontend', 'Frontend'), t('Thiết kế và xây giao diện người dùng có thể thao tác trên nhiều thiết bị.', 'Design and build interfaces that people can use across devices.')],
      [t('Backend và dữ liệu', 'Backend and data'), t('Tổ chức dữ liệu, quyền truy cập, tích hợp và bàn giao kỹ thuật.', 'Organise data, access, integrations and technical handover.')],
      [t('Thương hiệu và truyền thông', 'Brand and communications'), t('Làm rõ thông điệp, trải nghiệm và cách chăm sóc sau lần gặp đầu.', 'Clarify the message, the experience and what happens after the first contact.')],
      [t('Công nghệ và AI', 'Technology and AI'), t('So công cụ sẵn có với phương án tự xây. Giữ bước kiểm tra của con người khi dùng AI.', 'Compare existing tools with a custom build. Keep human checks in AI-assisted work.')],
      [t('Quản lý sản phẩm', 'Product management'), t('Chốt giả định, mốc thử, phần việc và tiêu chí nghiệm thu.', 'Agree on assumptions, trial milestones, scope and acceptance criteria.')],
    ] as const,
  };
}
