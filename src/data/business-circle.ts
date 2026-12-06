export const businessCircle = [
  { title: 'Website & thương hiệu', short: 'Thương hiệu', icon: 'spark', text: 'Một nơi khách kiểm tra thông tin chính thức, xem bạn là ai và có thể liên hệ ra sao.' },
  { title: 'Đặt chỗ và mua hàng', short: 'Đặt chỗ', icon: 'check', text: 'Giảm bước phải hỏi lại. Giữ lịch, điều kiện hoặc trạng thái đơn dễ tra cứu.' },
  { title: 'Nội dung và cẩm nang', short: 'Nội dung', icon: 'layers', text: 'Giải đáp chuyện khách thường hỏi và chia sẻ kinh nghiệm đủ rõ để họ tự làm tiếp.' },
  { title: 'Chăm sóc và thành viên', short: 'Chăm sóc', icon: 'heart', text: 'Có người nhận yêu cầu, biết khi nào cần hỏi thăm và ghi lại nguyện vọng của khách.' },
  { title: 'Cộng đồng', short: 'Cộng đồng', icon: 'leaf', text: 'Tạo dịp gặp gỡ, học hoặc làm chung để người có cùng mối quan tâm kết nối.' },
  { title: 'Truyền thông', short: 'Truyền thông', icon: 'waves', text: 'Chọn kênh theo người muốn gặp và giữ lịch chia sẻ mà đội ngũ theo được.' },
  { title: 'Đối tác', short: 'Đối tác', icon: 'network', text: 'Kết nối người có thể cùng làm tốt hơn một việc, rõ quyền lợi và trách nhiệm của mỗi bên.' },
] as const;

const english = [
  ['Website & brand', 'Brand', 'A reliable place to see what you offer and how to get in touch.'],
  ['Bookings and sales', 'Bookings', 'Clear availability, terms and order status.'],
  ['Content and guides', 'Content', 'Answers to common questions and material people can use on their own.'],
  ['Customer care', 'Care', 'An owner for every request and follow-up that respects the customer’s choice.'],
  ['Community', 'Community', 'A place for people with shared interests to meet, learn or work together.'],
  ['Communications', 'Outreach', 'Channels your audience knows and a schedule your team can sustain.'],
  ['Partners', 'Partners', 'A shared task with clear benefits and responsibilities.'],
] as const;

export function getBusinessCircle(lang: 'vi' | 'en') {
  return businessCircle.map((item, index) => {
    const [title, short, text] = english[index];
    return lang === 'vi' ? item : { ...item, title, short, text };
  });
}
