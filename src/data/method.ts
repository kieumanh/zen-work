import { translate, type Language } from '../i18n/language';


export function getMethodContent(lang: Language) {
  const t = translate(lang);
  const method = [
    {
      key: 'understand', label: t('Nghe và quan sát', 'Listen and observe'), english: 'Understand', icon: 'eye',
      question: t('Việc thường dừng ở đâu?', 'Where does the work usually stop?'),
      input: t('Một việc thật, điều người dùng kể, số liệu đang có và kết quả nhóm mong muốn.', 'A real task, what people tell us, data we already have and what the team hopes to see.'),
      action: t('Mình nhìn một lượt làm, hỏi người trực tiếp xử lý và ghi bước hay chậm hoặc phải làm lại.', 'I watch one pass, ask the person doing it and note steps that run late or get repeated.'),
      output: t('Một bản ghi việc đang vướng, ai gặp khó và hiện giờ họ làm thế nào.', 'A note on what\'s stuck, who\'s affected and how they handle it today.'),
      acceptance: t('Cả nhóm có thể kể cùng một ví dụ để nói về vấn đề.', 'The team can point to the same example when they describe the problem.'),
    },
    {
      key: 'strategize', label: t('Chọn việc làm trước', 'Pick the first task'), english: 'Strategize', icon: 'compass',
      question: t('Mình muốn sửa điều gì trước và có thể dành bao nhiêu công?', 'What do we want to change first, and how much effort can we spend?'),
      input: t('Việc đang vướng, thời gian, người và khoản tiền có thể dùng.', 'The problem, available time, people and budget.'),
      action: t('Mình cùng bạn chọn việc quan trọng nhất, xem lựa chọn đó lấy thời gian của việc nào khác và chốt một dấu hiệu để theo dõi.', 'We pick the most important task, check what it would take time away from and agree on one signal to watch.'),
      output: t('Một đích trước mắt, phần đem thử và công sức dự kiến.', 'A near-term goal, a trial scope and an estimate of the effort.'),
      acceptance: t('Mọi người biết ai làm, lúc nào xem kết quả, đo gì và vì sao thử trong phạm vi ấy.', 'Everyone knows who\'s doing it, when to review, what to measure and why the trial is that size.'),
    },
    {
      key: 'design', label: t('Vẽ cách làm', 'Sketch an approach'), english: 'Design', icon: 'layers',
      question: t('Người sử dụng sẽ đi qua những bước nào?', 'What steps will the person using it go through?'),
      input: t('Phần đã chốt, các bước đang làm và câu hỏi cần thử.', 'The agreed scope, current steps and the question we want to test.'),
      action: t('Mình vẽ các bước hoặc làm bản mẫu. Mình so cách làm tay, cách nối công cụ và cách xây mới.', 'I sketch the process or make a prototype. I compare manual work, connecting tools and building something new.'),
      output: t('Một bản có thể thử, lý do chọn và cách xem thử có ích không.', 'A prototype people can try, the reasons we chose it and a way to check whether it helps.'),
      acceptance: t('Một người sẽ dùng nó có thể thử việc chính và nói chỗ họ thấy khó.', 'Someone who\'ll use it can do the main task and tell us where they struggle.'),
    },
    {
      key: 'implement', label: t('Đưa vào thử', 'Put it to work'), english: 'Implement', icon: 'network',
      question: t('Cần chuẩn bị gì để người thật có thể thử?', 'What do people need to try it in real work?'),
      input: t('Bản mẫu đã chọn, dữ liệu an toàn để thử và người trực tiếp làm.', 'The chosen prototype, safe test data and someone who does the work.'),
      action: t('Mình cài công cụ, chốt quyền, hẹn lúc kiểm tra và chuẩn bị cách quay về cách cũ nếu cần.', 'I set up the tool, agree on access, schedule checks and prepare a way back if we need it.'),
      output: t('Một bản dùng trong phạm vi nhỏ, cùng hướng dẫn cho người trực tiếp làm.', 'A version to use on a small scale, with instructions for those doing the work.'),
      acceptance: t('Việc chính chạy được, có người để hỏi và có đường quay lại khi gặp lỗi.', 'The main task works, someone can help and there\'s a way back if something breaks.'),
    },
    {
      key: 'validate', label: t('Xem kết quả', 'Review what happened'), english: 'Validate', icon: 'check',
      question: t('Việc nào đã dễ hơn?', 'What got easier?'),
      input: t('Ghi chép trước và sau khi thử, cùng lời người dùng kể.', 'Notes from before and after the trial, plus what users tell us.'),
      action: t('Mình so số liệu, thời gian, công bảo trì và những việc vẫn còn khó.', 'I compare the numbers, time, maintenance effort and the tasks that are still difficult.'),
      output: t('Ghi chép về kết quả và quyết định giữ, sửa hay dừng.', 'A record of the results and a decision to keep, change or stop the work.'),
      acceptance: t('Cả nhóm có căn cứ để nói kết quả đo trong điều kiện nào và nó cho biết gì.', 'The team can explain the conditions under which it measured and what the result tells us.'),
    },
    {
      key: 'evolve', label: t('Bàn giao và học tiếp', 'Hand over and keep learning'), english: 'Evolve', icon: 'leaf',
      question: t('Người nhận có thể tự làm tiếp tới đâu?', 'How much can the next person do on their own?'),
      input: t('Kết quả đã thấy, lời góp ý và người sẽ giữ việc sau bàn giao.', 'Observed results, feedback and who will own the work after handover.'),
      action: t('Mình chuyển quyền, thử vài việc thường gặp cùng người nhận và hẹn việc cần xem tiếp.', 'I transfer access, go through common tasks with the next person and agree what to review later.'),
      output: t('Hướng dẫn theo việc, tên người phụ trách và danh sách cải tiến theo thứ tự.', 'Instructions by task, an owner and a list of improvements in order.'),
      acceptance: t('Người nhận tự làm được việc chính và biết lúc nào cần xem lại.', 'The person taking over can do the main task and knows when to review it.'),
    },
  ] as const;

  const services = [
    {
      id: 'kham-pha', topic: 'Khảo sát & định hướng', title: t('Tìm chỗ đang vướng', 'Find what\'s stuck'), category: t('Khảo sát', 'Discovery'), icon: 'eye',
      who: t('Bạn thấy việc hay dừng hoặc phải làm lại nhưng chưa biết vì sao.', 'A task keeps stopping or getting repeated and you want to understand why.'),
      work: t('Mình nghe người trực tiếp làm, xem một lượt công việc và cùng bạn chọn điều cần thay đổi.', 'I listen to the people doing it, watch one pass and decide with you what to change.'),
      output: t('Một ghi chép về cách làm hiện nay, việc cần gỡ trước và bước tiếp theo.', 'A note on how the work goes today, what to fix first and what to do next.'),
      acceptance: t('Mình và bạn có thể chỉ vào cùng một ví dụ để nói chỗ vướng và cách biết đã gỡ được.', 'We can point to the same example and explain what\'s stuck and how we\'ll know we\'ve helped.'),
    },
    {
      id: 'thiet-ke', topic: 'Thiết kế giải pháp', title: t('Vẽ một cách giải quyết', 'Sketch a way forward'), category: t('Thiết kế giải pháp', 'Solution design'), icon: 'layers',
      who: t('Bạn đã biết mình muốn điều gì thay đổi và cần một cách làm vừa với nhóm.', 'You know what you\'d like to change and need an approach your team can manage.'),
      work: t('Mình vẽ các bước, dữ liệu hoặc bản thử. Cùng bạn so cách làm và công duy trì.', 'I sketch the process, data or prototype, and compare options and maintenance effort with you.'),
      output: t('Một bản thiết kế, một bản thử nếu cần và các mốc để đưa vào dùng.', 'A design, a prototype if useful and milestones for putting it into use.'),
      acceptance: t('Người trong nhóm tự đi qua được việc chính và có căn cứ chung để chọn.', 'Someone on the team can go through the main task and use agreed criteria to choose an option.'),
    },
    {
      id: 'co-van', topic: 'Cố vấn xây dựng & triển khai', title: t('Cùng đưa vào dùng', 'Help put it to work'), category: t('Cố vấn triển khai', 'Implementation advice'), icon: 'network',
      who: t('Nhóm bạn đang triển khai và muốn có người cùng xem tiến độ, góp ý khi cần.', 'Your team is building a solution and could use a second pair of eyes along the way.'),
      work: t('Mình cùng nhóm xem công cụ, chia việc theo mốc, thử từng phần và hỗ trợ phần đã thống nhất.', 'I review the tools with the team, split work into milestones, try each part and help with what we agreed.'),
      output: t('Danh sách cần kiểm tra, ghi chép lựa chọn, hướng dẫn bàn giao và kết quả thử.', 'A checklist, notes on decisions, handover instructions and trial results.'),
      acceptance: t('Việc chính chạy được và người nhận có thể tự tiếp quản.', 'The main tasks work and the next person can take over.'),
    },
    {
      id: 'van-hanh', topic: 'Đồng hành vận hành & cải tiến', title: t('Cùng chăm sau bàn giao', 'Keep improving after handover'), category: t('Đồng hành vận hành', 'Ongoing support'), icon: 'leaf',
      who: t('Bạn đã đưa cách làm vào dùng và muốn cải thiện từ phản hồi thật.', 'You\'ve put the change into use and want to improve it from real feedback.'),
      work: t('Mình cùng nhóm xem lại định kỳ, chọn phần cần sửa và hướng dẫn người trực tiếp dùng.', 'I review it regularly with the team, decide what to improve and show the people using it how.'),
      output: t('Danh sách việc tiếp theo, hướng dẫn đã sửa và ngày cùng xem lại.', 'A list of next tasks, updated instructions and a time to review them together.'),
      acceptance: t('Sau mỗi chặng, mình và bạn cùng xem lại công sức, số liệu và ai giữ việc.', 'After each stage, we review the effort, numbers and who owns the work.'),
    },
  ] as const;
  return { method, services };
}

export function getCostScopes(lang: Language) {
  const t = translate(lang);
  return [
    {
      title: t('Website doanh nghiệp', 'Business website'),
      scope: t('Số trang và ngôn ngữ, phần nhận diện, nội dung bên nào chuẩn bị và ai sẽ cập nhật.', 'Page and language count, visual identity, who prepares the content and who will update it.'),
      ongoing: t('Gia hạn tên miền, hosting và thời hạn bảo trì được ghi riêng trong báo giá.', 'The quote lists domain renewals, hosting and the maintenance term separately.'),
    },
    {
      title: t('Ứng dụng vận hành', 'Business operations app'),
      scope: t('Việc cần làm trên ứng dụng, nhóm người dùng, quyền truy cập và hệ thống cần kết nối.', 'Tasks the app should support, user groups, access rights and systems to connect.'),
      ongoing: t('Dự trù hạ tầng, phần mềm bên thứ ba nếu có và người xử lý khi cần cập nhật.', 'Plan for infrastructure, any third-party software and who will handle updates.'),
    },
    {
      title: t('Truyền thông & chăm sóc khách hàng', 'Communications & customer care'),
      scope: t('Kênh cần chăm, lượng nội dung, công việc của mỗi bên và các mốc xem lại kết quả.', 'Channels, volume of content, responsibilities on each side and when to review the results.'),
      ongoing: t('Thống nhất khoản chi theo tháng và các chi phí công cụ hoặc sản xuất nội dung theo phạm vi.', 'Agree on monthly costs and any tool or content production expenses for the planned work.'),
    },
  ] as const;
}
