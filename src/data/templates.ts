import { getLibraryTemplates } from './template-library';
import { translate, type Language } from '../i18n/language';

export const templateHref = (language: Language, id: string) => '/materials/' + language + '/' + id + '.txt';

export function getTemplates(language: Language) {
  const t = translate(language);
  return [
    {
      id: 'discovery', title: t('Ghi lại một việc đang vướng', 'Record one task that gets stuck'),
      description: t('Mang một tình huống thật vào buổi khảo sát.', 'Bring a real example into a discovery session.'),
      lines: [
        t('Việc này bắt đầu khi nào và kết thúc ở đâu?', 'When does this task start and end?'),
        t('Ai làm từng bước và cần nhận thông tin gì?', 'Who does each step and what information do they need?'),
        t('Ghi một ví dụ có thể đối chiếu. Bỏ thông tin cá nhân không cần thiết.', 'Write down one example that can be checked. Remove unnecessary personal details.'),
        t('Điều đã biết | Điều đang giả định | Câu hỏi cần thử', 'What we know | What we assume | What to test'),
        t('Thay đổi nhỏ nhất | Người phụ trách | Ngày xem lại', 'Smallest useful change | Owner | Review date'),
      ],
    },
    {
      id: 'technology-cost', title: t('So chi phí sở hữu công nghệ', 'Compare the cost of owning a tool'),
      description: t('Đặt chi phí xây, duy trì và chuyển giao cạnh nhau.', 'Put build, upkeep and handover costs side by side.'),
      lines: [
        t('Lựa chọn | Phần việc phù hợp | Chi phí ban đầu', 'Option | Task it fits | Initial cost'),
        t('Tên miền và hosting | Giấy phép | Dịch vụ tích hợp | Sao lưu', 'Domain and hosting | Licences | Integrations | Backups'),
        t('Giờ làm mỗi tháng | Người phụ trách | Chi phí chuyển sang công cụ khác', 'Staff hours a month | Owner | Cost of moving to another tool'),
        t('Tổng 12 và 36 tháng | Giả định | Khoản chưa biết', 'Total at 12 and 36 months | Assumptions | Unknown costs'),
        t('Cách xuất dữ liệu và thử phục hồi trước khi chọn.', 'How to export data and test recovery before choosing.'),
      ],
    },
    {
      id: 'handover', title: t('Nghiệm thu và bàn giao', 'Acceptance and handover'),
      description: t('Dùng để kiểm tra người tiếp quản có tự làm được việc chính.', 'Check that the next person can carry out the main task on their own.'),
      lines: [
        t('Tác vụ | Điều kiện thử | Kết quả mong đợi | Kết quả thực tế', 'Task | Test conditions | Expected result | Actual result'),
        t('Người tiếp nhận | Ngày thử | Việc cần chỉnh | Ngày kiểm tra lại', 'Receiving owner | Test date | Change needed | Recheck date'),
        t('Quyền quản trị | Hướng dẫn vận hành | Xuất dữ liệu | Nơi sao lưu', 'Admin access | Operating guide | Data export | Backup location'),
        t('Danh sách dịch vụ phụ thuộc, cách phục hồi và chủ thể sở hữu tài sản.', 'Dependencies, recovery steps and asset ownership.'),
        t('Mốc kết thúc và phạm vi hỗ trợ sau bàn giao theo thỏa thuận.', 'Closure date and agreed support after handover.'),
      ],
    },
    ...getLibraryTemplates(language),
  ];
}
