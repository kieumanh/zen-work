import { translate, type Language } from '../i18n/language';


export function getTechnology(lang: Language) {
  const t = translate(lang);
  const technologySteps = [
    { icon: 'compass', result: t('Việc mình đề xuất và lý do chọn.', 'What I suggest and why.') },
    { icon: 'network', result: t('Bản thử và điều cần thấy trước khi làm tiếp.', 'A prototype and what we need to see before going further.') },
    { icon: 'layers', result: t('Quyền truy cập, hướng dẫn và người tiếp quản.', 'Access, instructions and the next owner.') },
  ] as const;

  const technologyHandover = [
    [t('Bản có thể dùng', 'A version people can use'), t('Bản chạy được trong phần đã thống nhất, kèm việc đã thử và giới hạn cần biết.', 'A working version within the agreed scope, with what we tested and limits to know about.')],
    [t('Quyền truy cập & hướng dẫn', 'Access and instructions'), t('Tài khoản, quyền, hướng dẫn việc thường ngày và cách khôi phục khi gặp lỗi.', 'Accounts, roles, everyday instructions and how to recover if something breaks.')],
    [t('Ghi chép để làm tiếp', 'Notes for the next round'), t('Lý do chọn, kết quả thử nếu có và dấu hiệu đến lúc cần đổi.', 'The choices we made, trial results where available and signs it\'s time for a change.')],
  ] as const;

  const technologyExample = [
    [t('Chọn tài liệu', 'Choose the sources'), t('Mình chọn tài liệu nội bộ được phép dùng.', 'I pick internal documents we have permission to use.')],
    [t('Tạo bản nháp', 'Make a draft'), t('AI tóm tắt, kèm nguồn để người đọc kiểm tra.', 'AI summarizes with sources readers can check.')],
    [t('Đọc lại trước khi dùng', 'Check it before use'), t('Biên tập viên đọc và duyệt trước khi xuất bản.', 'An editor reads and approves it before publication.')],
  ] as const;
  return { technologySteps, technologyHandover, technologyExample };
}
