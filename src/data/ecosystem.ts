import { translate, type Language } from '../i18n/language';
import { getPaths } from '../i18n/paths';

export function getEcosystem(lang: Language) {
  const t = translate(lang);
  const paths = getPaths(lang);
  const ecosystemPillars = [
    {
      id: 'thuong-hieu', label: t('Thương hiệu', 'Brand'), title: t('Thương hiệu & website', 'Brand and website'), icon: 'spark',
      purpose: t('Mình muốn người mới hiểu mình giúp được việc gì và có thể tìm mình ở đâu.', 'I want new visitors to know what I can help with and where to find me.'),
      priority: t('Mình viết rõ phần việc, cập nhật ví dụ đã làm và giữ một đường liên hệ dễ thấy từ mỗi trang.', 'I explain the work, keep past examples up to date and make it easy to reach me from any page.'),
      href: paths.brand, link: t('Xem nhận diện Zenwork', 'See Zenwork\'s identity'),
    },
    {
      id: 'tiep-nhan', label: t('Lời nhắn', 'Inquiries'), title: t('Nghe lời nhắn đầu tiên', 'The first message'), icon: 'message',
      purpose: t('Mình đọc lời nhắn để hiểu việc đã xảy ra và hỏi điều người gửi muốn thay đổi.', 'I read the first message to understand what\'s happening and ask what the person would like to change.'),
      priority: t('Mình hỏi ngắn về chỗ đang vướng, ai phải xử lý và kết quả mong muốn. Rồi hai bên cùng chọn cần xem thêm việc gì.', 'I ask a few questions about what\'s stuck, who deals with it and what they hope to see. Then we decide what to look at next.'),
      href: paths.contact, link: t('Kể mình nghe', 'Get in touch'),
    },
    {
      id: 'phuong-phap', label: t('Phương pháp', 'Method'), title: t('Cách mình thử một việc', 'How I try a change'), icon: 'compass',
      purpose: t('Mình muốn cả nhóm có chung một cách nhìn việc đang vướng, thử, đo và bàn giao.', 'I want the team to share a way of finding what\'s stuck, testing a change, measuring it and handing it over.'),
      priority: t('Mình giữ lại mẫu ghi chép, cách chọn công cụ, kế hoạch thử và hướng dẫn tiếp quản để có thể dùng lại qua nhiều việc.', 'I keep notes, a way to choose tools, trial plans and handover instructions that we can reuse.'),
      href: paths.method, link: t('Xem sáu bước', 'See the six steps'),
    },
    {
      id: 'du-an', label: t('Dự án', 'Projects'), title: t('Dự án và điều đã thấy', 'Projects and what I observed'), icon: 'check',
      purpose: t('Mình kể cách làm ra đời trong điều kiện nào và đội ngũ đã học được gì.', 'I describe the conditions a solution came out of and what the team learned.'),
      priority: t('Mình ghi chỗ bắt đầu, điều đã chọn, phần đã thử, kết quả quan sát được và câu hỏi còn mở.', 'I record where we started, what we chose, what we tried, what we saw and which questions are still open.'),
      href: paths.projects, link: t('Xem các dự án', 'See the projects'),
    },
    {
      id: 'tri-thuc', label: t('Ghi chép', 'Notes'), title: t('Ghi và chia sẻ điều học được', 'Record and share what I learn'), icon: 'leaf',
      purpose: t('Mình viết lại bài học để một đội khác có thể hiểu, tự thử và sửa cho hợp với họ.', 'I write down lessons so another team can understand, test and adapt them.'),
      priority: t('Mình đưa ví dụ vào nhật ký hoặc cẩm nang, chia sẻ ở nơi người cần sẽ thấy và để đường dẫn tới mẫu hoặc dự án có liên quan.', 'I put examples into the journal or a guide, share them where people will find them and link to relevant templates or projects.'),
      href: paths.insights, link: t('Đọc nhật ký', 'Read the journal'),
    },
    {
      id: 'dong-hanh', label: t('Cùng làm', 'Support'), title: t('Cùng chăm sau bàn giao', 'Support after handover'), icon: 'waves',
      purpose: t('Mình muốn người tiếp quản có thể tự làm tiếp sau ngày bàn giao.', 'I want the people taking over to be able to carry on once the work is handed over.'),
      priority: t('Mình cùng nhóm chọn người phụ trách, thử cách sửa vài lỗi thường gặp và hẹn lịch xem lại sau một thời gian dùng.', 'We name an owner, try fixing common problems and schedule a review after the team has used the solution for a while.'),
      href: paths.partnership, link: t('Xem cách mình làm cùng bạn', 'See how we\'d work together'),
    },
    {
      id: 'doi-tac', label: t('Đối tác', 'Partners'), title: t('Những người mình làm cùng', 'People I work with'), icon: 'network',
      purpose: t('Khi việc cần thêm người xây, người vận hành hoặc hiểu ngành, mình tìm người phù hợp để cùng làm.', 'When the work calls for additional builders, operators or industry knowledge, I find the right people to help.'),
      priority: t('Mình bắt đầu từ những lần làm chung có phần việc và trách nhiệm rõ ràng. Điều gì dùng chung được, mình ghi lại và chia sẻ.', 'I start with collaborations that spell out what each person does. When there\'s a lesson others can use, I write it down and share it.'),
      href: paths.partnership + '#hoi-dap', link: t('Đọc câu hỏi về hợp tác', 'Read questions about collaboration'),
    },
  ] as const;

  const ecosystemPriorities = [
    [t('Làm cho chỗ bắt đầu rõ ràng', 'Make it easy to start'), t('Chuẩn bị website, cách nhận lời nhắn và cách làm việc chung.', 'Set up the website, contact path and shared way of working.')],
    [t('Ghi lại việc đã thử', 'Keep a record of what we tried'), t('Dùng dự án thật để viết lại cách làm và điều người khác có thể thử.', 'Write up the work from real projects and include something others can try.')],
    [t('Chăm sau bàn giao', 'Keep looking after the work'), t('Hẹn ngày xem lại. Mở rộng khi người dùng thật sự cần.', 'Set a date to review. Expand when people need it.')],
  ] as const;
  return { ecosystemPillars, ecosystemPriorities };
}
