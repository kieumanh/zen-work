import { translate, type Language } from '../i18n/language';
import type { Kind } from './assessment-rules';

export function getAssessment(lang: Language, kind: Kind) {
  const t = translate(lang);
  const choices: [string, string][] = kind === 'clarity' ? [
    ['1', t('1 · Chưa có cách làm rõ', '1 · No clear approach yet')],
    ['2', t('2 · Có thử, còn tùy từng người', '2 · Some attempts, varies by person')],
    ['3', t('3 · Có cách chung, dùng chưa đều', '3 · Shared approach, used inconsistently')],
    ['4', t('4 · Làm đều, đã có cách kiểm tra', '4 · Used regularly, with checks')],
    ['5', t('5 · Có bằng chứng và xem lại định kỳ', '5 · Evidence and regular review')],
  ] : [
    ['yes', t('Đã có', 'In place')],
    ['no', t('Chưa có', 'Not in place yet')],
  ];
  const clarityItems = [
    ['strategy', t('Chiến lược', 'Strategy'), t('Đội ngũ có nói được nhóm khách hàng chính, điều cần thay đổi và ưu tiên trong quý tới không?', 'Can the team name its main customers, what needs to change and the priority for the next quarter?'), t('Viết một mục tiêu và xác nhận với những người trực tiếp làm.', 'Write one goal and check it with the people doing the work.')],
    ['brand', t('Thương hiệu', 'Brand'), t('Khách hàng có thể giải thích điểm khác biệt của bạn bằng lời của họ không?', 'Can customers explain what stands out about your offer in their own words?'), t('Hỏi vài khách vì sao họ chọn bạn rồi so với lời giới thiệu hiện tại.', 'Ask a few customers why they chose you and compare their answers with your current message.')],
    ['customers', t('Khách hàng', 'Customers'), t('Đội ngũ biết nơi khách thường hỏi lại, chờ lâu hoặc bỏ cuộc không?', 'Does the team know where customers ask again, wait too long or drop out?'), t('Theo một lượt phục vụ từ đầu đến cuối và ghi chỗ khách cần thêm hỗ trợ.', 'Follow one customer journey and note where someone needs more help.')],
    ['operations', t('Vận hành', 'Operations'), t('Việc lặp lại có người phụ trách, cách bàn giao và tiêu chí hoàn thành chung không?', 'Do recurring tasks have a named owner, a handoff and a shared definition of done?'), t('Thử một mẫu bàn giao có người nhận, thời hạn và thông tin bắt buộc.', 'Try a handoff template with a receiver, due date and required information.')],
    ['technology', t('Công nghệ', 'Technology'), t('Mỗi công cụ đang dùng có mục đích, người chăm và chi phí duy trì rõ ràng không?', 'Does every tool have a clear purpose, maintainer and ongoing cost?'), t('Liệt kê công cụ và chọn một chỗ có thể bớt nhập tay hoặc bớt trùng chức năng.', 'List the tools and choose one place to reduce manual entry or duplication.')],
    ['data', t('Dữ liệu', 'Data'), t('Đội ngũ biết nguồn nào đáng tin, ai sửa được và cách lấy dữ liệu ra không?', 'Does the team know which source to trust, who can edit it and how to export it?'), t('Chọn một loại dữ liệu, chốt nguồn gốc, người giữ quyền và thử xuất bản sao.', 'Choose one data type, name the source and access owner, and try exporting a copy.')],
    ['adaptation', t('Khả năng thích ứng', 'Adaptability'), t('Sau một lượt thử, đội ngũ có thể nói điều gì đã đổi và điều gì cần dừng hoặc sửa không?', 'After a trial, can the team describe what changed and what to stop or adjust?'), t('Chốt một giả định, một thử nghiệm nhỏ và ngày xem lại.', 'Agree on one assumption, a small trial and a review date.')],
  ];
  const fitItems = [
    ['problem', t('Vấn đề hoặc mục tiêu', 'Problem or goal'), t('Có thể kể một việc thật hoặc mục tiêu cần làm rõ không?', 'Can you describe a real situation or goal to work through?'), t('Ghi một ví dụ cụ thể và người đang gặp khó.', 'Write down one concrete example and who it affects.')],
    ['owner', t('Đầu mối', 'Point of contact'), t('Có người chịu trách nhiệm phối hợp ở phía bạn không?', 'Is someone on your side responsible for coordination?'), t('Chọn một người có thể tập hợp thông tin và phản hồi đúng mốc.', 'Name someone who can gather information and respond at agreed milestones.')],
    ['time', t('Thời gian khảo sát', 'Time for discovery'), t('Nhóm có thể dành thời gian cho một buổi xem việc đang diễn ra không?', 'Can the team make time to review how the work happens today?'), t('Chọn khung thời gian có thể quan sát hoặc trao đổi với người làm thực tế.', 'Set aside time to observe the work or speak with the people doing it.')],
    ['trial', t('Sẵn sàng thử', 'Willingness to try'), t('Hai bên có thể thử trong phạm vi nhỏ trước khi triển khai rộng không?', 'Can we try a small change before rolling it out more widely?'), t('Chọn một tác vụ hoặc nhóm nhỏ để thử trong thời gian có giới hạn.', 'Pick a task or small group for a time-boxed trial.')],
    ['resources', t('Nguồn lực', 'Resources'), t('Bạn có nguồn lực hoặc kế hoạch huy động thời gian và ngân sách không?', 'Do you have time and budget available or a plan to secure them?'), t('Ghi thời gian, ngân sách và người có thể tham gia trong giai đoạn đầu.', 'List the time, budget and people available for a first stage.')],
    ['scope', t('Phạm vi và trách nhiệm', 'Scope and ownership'), t('Có thể chốt phần việc, trách nhiệm và cách xử lý phát sinh rõ ràng không?', 'Can both sides agree on scope, responsibilities and how to handle changes?'), t('Đọc một mẫu phạm vi rồi ghi phần nào còn chưa rõ.', 'Read an example scope and note what is still unclear.')],
    ['evidence', t('Kiểm chứng', 'Evidence'), t('Hai bên có thể thống nhất cách xem tác vụ đã dễ hơn chưa không?', 'Can both sides agree how to tell if the task got easier?'), t('Chọn một dấu hiệu quan sát được và hẹn ngày cùng xem.', 'Choose an observable change and set a review date.')],
    ['learning', t('Học và điều chỉnh', 'Learning and adjustment'), t('Nhóm có thể thay đổi cách làm sau khi có phản hồi mới không?', 'Can the team change course when new feedback arrives?'), t('Thống nhất điều kiện để giữ, chỉnh hoặc dừng lượt thử.', 'Agree on the conditions for keeping, adjusting or stopping a trial.')],
    ['ethics', t('Đạo đức và pháp luật', 'Ethics and legal conditions'), t('Mục đích, quyền dùng dữ liệu và điều kiện pháp lý cần thiết đã rõ chưa?', 'Are the purpose, data permissions and relevant legal conditions clear?'), t('Làm rõ quyền dữ liệu và hỏi chuyên gia nếu có yêu cầu vượt phạm vi.', 'Clarify data rights and consult a specialist if the need goes beyond the scope.')],
    ['continuity', t('Phát triển bền vững', 'Long-term continuity'), t('Bạn đã nghĩ tới người vận hành, chi phí duy trì và lúc bàn giao chưa?', 'Have you considered the future operator, ongoing costs and handover?'), t('Ghi tên người tiếp quản và những việc họ cần tự làm được.', 'Name the receiving owner and the tasks they need to handle independently.')],
  ];
  choices.push(['unknown', t('Chưa rõ', 'Unsure')], ['na', t('Không áp dụng', 'Not applicable')]);
  return {
    title: kind === 'clarity' ? 'Business Clarity' : 'Project Fit',
    heading: kind === 'clarity' ? t('Đội ngũ cần làm rõ điều gì trước?', 'What does your team need to clarify first?') : t('Chúng mình có phù hợp để đồng hành cùng nhau không?', 'Are we ready to work together?'),
    intro: kind === 'clarity'
      ? t('Xem lại bảy mặt của doanh nghiệp. Chọn câu sát với cách làm hiện tại và đánh dấu phần bạn đã có căn cứ.', 'Review seven areas of your business. Choose what best describes current practice and mark the parts you have checked.')
      : t('Xem các điều kiện để hai bên cùng bắt đầu. Kết quả gợi ý việc cần chuẩn bị hoặc câu hỏi nên trao đổi thêm.', 'Check the conditions for a useful first step. The result suggests what to prepare or discuss together.'),
    choices,
    items: (kind === 'clarity' ? clarityItems : fitItems).map(([id, title, question, action]) => ({ id, title, question, action })),
    directions: {
      ready: t('Có nhiều điều kiện thuận lợi để bắt đầu', 'Many conditions are in place to start'),
      discuss: t('Nên trao đổi thêm để làm rõ phạm vi', 'A conversation could help clarify the scope'),
      prepare: t('Nên chuẩn bị thêm nguồn lực hoặc xác định lại nhu cầu', 'Prepare more resources or revisit the need'),
    },
  };
}
