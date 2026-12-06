export const templates = [
  { id: 'khao-sat', title: 'Bản khảo sát hiện trạng', purpose: 'Ghi một công việc vừa xảy ra, bằng lời của người trực tiếp làm.',
    fields: [['Tình huống', 'Ca tối nhận một yêu cầu đổi giờ đến.'], ['Người liên quan', 'Người trực ca tối và người nhận ca sáng.'], ['Công cụ hiện tại', 'Tin nhắn và sổ bàn giao.'], ['Điều cần kiểm tra', 'Ca sau thấy thông tin lúc nào và mất công tìm ở đâu?']] },
  { id: 'diem-vuong', title: 'Báo cáo chỗ đang vướng', purpose: 'Tách điều đã quan sát, cách hiểu và câu hỏi còn mở.',
    fields: [['Điều quan sát', 'Ca sau phải mở nhiều tin để tìm giờ đến mới.'], ['Nguyên nhân dự kiến', 'Chưa có một nơi ghi lần cập nhật gần nhất.'], ['Cách xem lại', 'So một ca thường với một ca có thay đổi sát giờ.'], ['Việc làm trước', 'Chỉ định chỗ ghi và người xác nhận.']] },
  { id: 'huong-di', title: 'Bản chọn hướng đi', purpose: 'Đặt mục tiêu, chọn phương án và biết thế nào là đáng thử.',
    fields: [['Mục tiêu', 'Người nhận ca tìm được việc chưa xong trong một lần mở.'], ['Lựa chọn', 'Sửa cách ghi sổ, dùng một bảng chung hoặc nối với hệ thống đang có.'], ['Ưu tiên', 'Thử bảng chung trên một loại phòng.'], ['Điểm chốt', 'Xem công nhập, số lần hỏi lại và trường hợp dễ sai.']] },
  { id: 'pham-vi', title: 'Phạm vi hợp tác', purpose: 'Cùng chốt việc sẽ làm, phần giao và điều kiện kết thúc chặng.',
    fields: [['Trong chặng đầu', 'Bảng bàn giao cho một nhóm phòng và hai ca.'], ['Người duyệt', 'Người phụ trách cơ sở.'], ['Cách kiểm tra', 'Ca sau nhận đủ việc, biết người xử lý và cách hỏi lại.'], ['Khi có thay đổi', 'Hai bên ghi tác động tới thời gian, chi phí và phạm vi trước khi làm.']] },
  { id: 'lo-trinh', title: 'Lộ trình theo mốc', purpose: 'Gắn từng chặng với kết quả có thể dùng thử hoặc bàn giao.',
    fields: [['Tuần đầu', 'Xem ca làm, ghi mốc ban đầu.'], ['Tuần tiếp', 'Cho hai ca dùng thử bảng chung.'], ['Cuối chặng', 'Cùng đọc kết quả rồi chọn tiếp, sửa hoặc dừng.'], ['Người giữ lịch', 'Người phụ trách dự án và người duyệt của cơ sở.']] },
  { id: 'phan-cong', title: 'Bảng ai làm việc gì', purpose: 'Biết ai làm, ai quyết định và ai cần nhận tin.',
    fields: [['Ghi thay đổi', 'Người trực khi có thông tin mới.'], ['Nhận việc', 'Người trực ca sau mở và đánh dấu đã xem.'], ['Quyết định khi lệch', 'Người phụ trách cơ sở.'], ['Hướng dẫn và thử', 'Zenwork cùng người được giao tiếp quản.']] },
  { id: 'tien-do', title: 'Cập nhật tiến độ', purpose: 'Ghi điều đã xong, điều đang chờ và quyết định cần đến.',
    fields: [['Đã thử', 'Luồng đổi giờ đến trong một ca.'], ['Còn chờ', 'Người quản lý xác nhận trường nào cần giữ.'], ['Chọn trước buổi sau', 'Ai xem trạng thái chưa chốt?'], ['Việc tiếp', 'Thử thêm ca bận và ghi số lần phải hỏi lại.']] },
  { id: 'nghiem-thu', title: 'Biên bản cùng kiểm tra', purpose: 'Để người dùng thực hiện và xác nhận phần có thể nhận.',
    fields: [['Tình huống thử', 'Khách đổi giờ, người nhận ca tra lại và biết việc tiếp theo.'], ['Tiêu chí', 'Tìm được nội dung, giờ cập nhật và người phụ trách.'], ['Kết quả', 'Để trống cho ngày hai bên dùng thử.'], ['Phần còn lại', 'Ghi ai xử lý, khi nào thử lại và quyết định tiếp.']] },
  { id: 'ban-giao', title: 'Hướng dẫn bàn giao', purpose: 'Cho người nhận biết cách dùng, cập nhật và quay lại nếu có lỗi.',
    fields: [['Tài khoản', 'Ghi vai trò, chủ tài khoản và cách cấp quyền.'], ['Thao tác chính', 'Mở bảng, cập nhật hoặc tra trạng thái.'], ['Dữ liệu', 'Thử xuất bản sao và mở lại bằng công cụ đã chốt.'], ['Khi có lỗi', 'Ghi đầu mối hỗ trợ, cách tạm quay lại và lịch xem lại.']] },
  { id: 'xem-lai', title: 'Báo cáo xem lại hiệu quả', purpose: 'So cùng cách đo ở hai thời điểm và ghi điều còn chưa rõ.',
    fields: [['Mốc đầu', 'Đếm lượt hỏi lại trong các ca đã chọn.'], ['Mốc sau', 'Đếm bằng cùng quy tắc, kèm khối lượng việc và trường hợp khác thường.'], ['Điều học được', 'Ghi phần dễ làm, phần tốn công và yếu tố có thể ảnh hưởng.'], ['Bước tiếp', 'Chọn giữ, sửa, thử rộng hơn hoặc kết thúc.']] },
] as const;

const english = [
  ['Current workflow survey', 'Observe a recent handoff in the words of the person doing it.', ['Situation — The evening shift learns an arrival time has changed.', 'People — Evening and morning shifts.', 'Tools — Messages and a handover notebook.', 'Check — Where will the morning shift find the update?']],
  ['Workflow problem report', 'Record what happened, possible causes and open questions.', ['Observation — Staff check several messages.', 'Possible cause — No single updated record.', 'Measure — Compare a routine shift and one with a late change.', 'First action — Decide where to record updates and who checks them.']],
  ['Direction brief', 'Set a goal and compare options.', ['Goal — The next shift finds open tasks on first opening the record.', 'Options — Improve the notebook, use a shared board or connect the existing system.', 'Trial — Use a board with one room type.', 'Decision — Compare update times and repeated questions.']],
  ['Scope of work', 'Agree on deliverables, owners and closure criteria.', ['Scope — One room group and two shifts.', 'Approver — Property manager.', 'Acceptance — Staff find open tasks and their owners.', 'Changes — Agree on schedule, cost and scope before proceeding.']],
  ['Milestone plan', 'Tie each stage to a test or handover.', ['Week one — Observe and set a baseline.', 'Week two — Trial with two shifts.', 'Review — Decide what to keep, change or stop.', 'Ownership — Project lead and property approver.']],
  ['Responsibility matrix', 'Name who does the work and who makes decisions.', ['Record changes — Person on shift.', 'Receive tasks — Next shift.', 'Resolve discrepancies — Property manager.', 'Train and test — Zenwork and the designated operator.']],
  ['Progress update', 'Record what is ready, pending and due for a decision.', ['Tried — Updating guest arrival time.', 'Waiting — Manager to confirm required fields.', 'Decision — Who reviews open requests?', 'Next — Try a busy shift and note repeat questions.']],
  ['Acceptance checklist', 'Let the people doing the work check what they can use.', ['Test — A guest changes their arrival time.', 'Criteria — The next shift finds the update, time and owner.', 'Result — Complete after testing together.', 'Outstanding work — Record owner and retest date.']],
  ['Handover guide', 'Explain operation, access, upkeep and recovery.', ['Accounts — List roles and access owners.', 'Tasks — Open, edit and check status.', 'Data — Export a copy and verify that it opens.', 'Recovery — Record fallback instructions and support contact.']],
  ['Outcome review', 'Compare the same measure at two points.', ['Baseline — Count repeat questions in selected shifts.', 'Follow-up — Repeat the method and record workload.', 'Lessons — Record gains, effort and other factors.', 'Decision — Keep, adjust, expand or end.']],
] as const;

export function getLibraryTemplates(lang: 'vi' | 'en') {
  return templates.map((item, index) => {
    const [title, description, lines] = english[index];
    return lang === 'en' ? { id: item.id, title, description, lines }
      : { id: item.id, title: item.title, description: item.purpose, lines: item.fields.map(([label, value]) => label + ' — ' + value) };
  });
}
