import { translate, type Language } from '../i18n/language';

export function getPartnership(lang: Language) {
  const t = translate(lang);
  return {
    steps: [
      [t('Trao đổi và xem mức độ phù hợp', 'Talk and check the fit'), t('Kiều Mạnh nghe một tình huống thật và hỏi ai đang phụ trách. Hai bên có thể dùng Project Fit để nhận ra việc cần chuẩn bị.', 'Kiều Mạnh listens to a real example and asks who owns the work. Both sides can use Project Fit to see what needs preparing.')],
      [t('Khảo sát và thống nhất phần việc', 'Understand the work and agree on scope'), t('Chúng mình ghi lại cách làm hiện tại, giả định, đầu ra, chi phí, người chịu trách nhiệm và mốc có thể dừng.', 'We record the current workflow, assumptions, deliverables, costs, owners and points when either side can stop.')],
      [t('Thiết kế và thử phạm vi nhỏ', 'Design and run a small trial'), t('Chọn việc đủ nhỏ để thử với người sẽ dùng. Ghi điều kiện thử và tiêu chí nghiệm thu trước khi mở rộng.', 'Choose a task small enough to try with the people who will use it. Record trial conditions and acceptance criteria before expanding.')],
      [t('Triển khai và cùng xem tiến độ', 'Build and review progress together'), t('Mạnh trao đổi tiến độ và lựa chọn. Hương phụ trách backend, tích hợp, dữ liệu và kiểm thử kỹ thuật theo phần đã chốt.', 'Mạnh discusses progress and choices. Hương looks after the agreed backend, integrations, data and technical checks.')],
      [t('Nghiệm thu, bàn giao và xem lại', 'Accept, hand over and review'), t('Người tiếp quản thử tác vụ chính. Hai bên bàn giao quyền, tài liệu, bản sao và hẹn ngày xem lại nếu hợp tác tiếp.', 'The receiving team tries the main task. Both sides hand over access, documentation and backups, then schedule a review if the work continues.')],
    ],
    conditions: [
      t('Hai bên có một vấn đề thực tế và một đầu mối đủ thời gian phối hợp.', 'Both sides have a real problem to work on and a point of contact with time to help.'),
      t('Đội ngũ sẵn sàng cho xem cách làm hiện tại và thử một thay đổi nhỏ.', 'The team is willing to show how work happens today and try a small change.'),
      t('Tiến độ, chi phí ngoài dự kiến và trách nhiệm được trao đổi rõ.', 'Progress, unexpected costs and responsibilities are discussed openly.'),
      t('Phạm vi vừa với nguồn lực, phù hợp pháp luật và tôn trọng người bị ảnh hưởng.', 'The work fits the resources available, follows applicable law and respects the people it affects.'),
    ],
    principles: [
      [t('Năng lực và quy mô', 'Capacity and responsibility'), t('Hai người trực tiếp phụ trách chiến lược, thiết kế, frontend, backend và vận hành trong phạm vi đã chốt. Nếu cần chuyên gia riêng, chúng mình làm rõ vai trò, chi phí và phạm vi trước.', 'Two people cover strategy, design, frontend, backend and operations within the agreed scope. When a specialist is needed, we first agree on their role, cost and scope.')],
      [t('AI và cách chọn công nghệ', 'AI and technology choices'), t('AI có thể hỗ trợ nghiên cứu, viết, lập trình, kiểm thử và tổng hợp. Người phụ trách kiểm tra đầu ra trước khi sử dụng. Công nghệ được so theo nhu cầu, chi phí dài hạn, bảo mật, độ ổn định và cách bàn giao.', 'AI can assist with research, writing, code, testing and synthesis. A responsible person reviews the output. We compare tools on need, long-term cost, security, reliability and ease of handover.')],
      [t('Quyền dữ liệu và tài sản', 'Data and asset ownership'), t('Trước khi làm, hai bên ghi quyền sở hữu, phạm vi truy cập, cách xuất dữ liệu và quyền sử dụng mã nguồn. Chúng mình dùng dữ liệu đúng mục đích đã thống nhất.', 'Before we start, both sides record ownership, access, data exports and source-code rights. We use the data for the agreed purpose.')],
      [t('Bảo trì và việc phát sinh', 'Maintenance and additional work'), t('Bản thỏa thuận ghi rõ việc sửa lỗi, cập nhật bảo mật, hỗ trợ vận hành và mốc phản hồi. Yêu cầu đổi phạm vi hoặc thêm tính năng được xem riêng, với chi phí và lịch mới nếu cần.', 'The agreement covers bug fixes, security updates, operational support and response times. Changes to scope or new features are considered separately, with revised costs and dates where needed.')],
    ],
    questions: [
      [t('Có thể hợp tác ở phạm vi nhỏ không?', 'Can we start with a small engagement?'), t('Có. Bạn có thể bắt đầu bằng một buổi khảo sát, bản thiết kế hoặc lượt thử trong một quy trình, rồi cùng xem có nên làm tiếp.', 'Yes. Start with a discovery session, a design or one workflow trial, then review whether to continue.')],
      [t('Ai là đầu mối của dự án?', 'Who is the point of contact?'), t('Kiều Mạnh tiếp nhận trao đổi và theo dõi phần việc. Hương Thiền phụ trách hậu trường kỹ thuật. Trách nhiệm cụ thể được ghi vào phạm vi từng dự án.', 'Kiều Mạnh is your point of contact and follows the work. Hương Thiền covers technical operations. The scope names the responsibilities on each project.')],
      [t('Chi phí được tính như thế nào?', 'How are costs worked out?'), t('Đề xuất ghi riêng tiền khảo sát, công xây, dịch vụ bên thứ ba, chi phí định kỳ, số vòng chỉnh sửa và điều kiện bàn giao. Các khoản phát sinh được trao đổi trước khi thực hiện.', 'The proposal separates discovery, build effort, third-party costs, recurring charges, review rounds and handover. We discuss any extra work before doing it.')],
      [t('Nếu thử nghiệm chưa hiệu quả thì sao?', 'What if the trial does not help?'), t('Hai bên xem lại dữ liệu và điều kiện thử theo tiêu chí đã hẹn. Từ đó quyết định sửa giả định, thu nhỏ phạm vi, thử phương án khác hoặc dừng ở mốc đã chốt.', 'Both sides review the evidence and trial conditions against the agreed criteria, then revise the assumption, narrow the scope, try another option or stop at the agreed point.')],
      [t('Mất bao lâu để đồng hành và xem kết quả?', 'How long does a partnership take?'), t('Nếu cần triển khai và theo dõi qua nhiều đợt, 3–6 tháng là khung để trao đổi. Mốc xem lại sau 1, 2 hoặc 3 năm chỉ áp dụng khi phù hợp và được hai bên thống nhất.', 'For a staged rollout and review, three to six months is a useful planning range. Reviews after one, two or three years depend on the work and a shared agreement.')],
      [t('Nếu Zenwork không thể tiếp tục thì sao?', 'What happens if Zenwork cannot continue?'), t('Phạm vi bàn giao có người nhận quyền quản trị, hướng dẫn vận hành, danh sách dịch vụ phụ thuộc, cách sao lưu, phục hồi và điều kiện sử dụng mã nguồn.', 'The handover names the access owner and covers operating instructions, dependencies, backup, recovery and source-code rights.')],
      [t('Mình có thể đọc và tự tìm hiểu trước không?', 'Can I learn about this before getting in touch?'), t('Bạn có thể đọc Nhật ký, làm tự đánh giá hoặc tải mẫu và tự dùng với nhóm của mình.', 'Read the journal, use the assessments or download a template to work through with your team.')],
    ],
    roadmap: [
      { year: 2027, title: t('Xây nền', 'Set the foundation'), detail: t('Chuẩn hóa cách hợp tác, kiểm chứng mô hình kinh doanh và chọn dự án vừa sức. Ghi kết quả thật và củng cố dòng tiền.', 'Standardise how we work together, test the business model, choose manageable engagements, record evidence and strengthen cash flow.') },
      { year: 2028, title: t('Trưởng thành', 'Make the work repeatable'), detail: t('Tổ chức lại tri thức, chuẩn hóa phần có thể dùng lại và cải thiện bàn giao để đối tác tự chủ hơn.', 'Organise what we have learned, standardise reusable parts and improve handover so partners can do more on their own.') },
      { year: 2029, title: t('Phát triển hệ sinh thái', 'Develop the ecosystem'), detail: t('Phát triển sản phẩm đã qua kiểm chứng, chia sẻ công cụ hữu ích và kết nối đối tác có chọn lọc ở quy mô hai người duy trì được.', 'Develop tested products, share useful tools and connect with partners at a scale two people can sustain.') },
    ],
  };
}
