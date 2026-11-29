export const packages = [
  {
    id: 'website',
    title: 'Website doanh nghiệp',
    price: '6.600.000 ₫',
    use: 'Giúp khách hiểu bạn làm gì, tìm thông tin cần thiết và biết cách liên hệ.',
    items: [
      'Thiết kế bộ nhận diện và giao diện, xây dựng website.',
      'Hosting và bản quyền công nghệ dùng trong phạm vi đã chốt trong năm đầu.',
      'Thiết lập bảo mật, hỗ trợ bảo trì trong một năm.',
    ],
    note: 'Doanh nghiệp tự chi trả phí gia hạn tên miền mỗi năm. Từ năm thứ hai, hai bên trao đổi riêng chi phí duy trì và hỗ trợ.',
  },
  {
    id: 'ung-dung',
    title: 'Ứng dụng cho doanh nghiệp',
    price: '6.000.000–10.000.000 ₫',
    use: 'Giúp đội ngũ làm một việc hằng ngày dễ hơn, như theo dõi đơn, lịch hẹn hoặc việc đang chờ.',
    items: [
      'Dành cho doanh nghiệp siêu nhỏ, startup và doanh nghiệp vừa.',
      'Chốt giá theo số tính năng, độ phức tạp và nhu cầu nối với công cụ bạn đã có.',
      'Thống nhất người quản lý, cách kiểm tra, quyền truy cập và chi phí duy trì trước khi làm.',
    ],
    note: 'Mình cùng bạn chọn việc cần đưa vào bản đầu để đội ngũ có thể thử sớm.',
  },
  {
    id: 'he-sinh-thai',
    title: 'Xây hệ sinh thái doanh nghiệp',
    price: '6.000.000 ₫/tháng',
    use: 'Giúp khách dễ tìm đến, được chăm sóc tốt và có lý do để quay lại.',
    items: [
      'Lên hướng truyền thông, xây nội dung và cách chăm sóc khách.',
      'Cùng xây cách kết nối cộng đồng, thành viên và đối tác phù hợp.',
      'Gói 3 tháng là 18.000.000 ₫. Gói trọn 6 tháng là 33.000.000 ₫, tiết kiệm 3.000.000 ₫.',
    ],
    note: 'Xây và thử trong 3–6 tháng. Kế hoạch xem lại hiệu quả sau 1, 2 và 3 năm được thống nhất riêng với bạn.',
  },
] as const;

export const bundles = [
  {
    id: 'web-va-he-sinh-thai', title: 'Website + hệ sinh thái',
    use: 'Bạn muốn khách tìm thấy mình và biết bước tiếp theo sau khi ghé website.',
    three: '24.600.000 ₫', six: '39.600.000 ₫',
    benefit: 'Đề xuất tặng buổi nối website với kế hoạch nội dung và một mẫu theo dõi nguồn khách hỏi.',
  },
  {
    id: 'app-va-he-sinh-thai', title: 'Ứng dụng + hệ sinh thái',
    use: 'Bạn đã có khách và muốn giảm việc lặp khi chăm sóc hoặc theo dõi yêu cầu.',
    three: '24.000.000–28.000.000 ₫', six: '39.000.000–43.000.000 ₫',
    benefit: 'Đề xuất tặng buổi tập cho đội ngũ với một tình huống thật và một mẫu bàn giao giữa các ca.',
  },
  {
    id: 'tron-bo', title: 'Website + ứng dụng + hệ sinh thái',
    use: 'Bạn muốn nối phần khách nhìn thấy với việc đội ngũ làm hằng ngày.',
    three: '30.600.000–34.600.000 ₫', six: '45.600.000–49.600.000 ₫',
    benefit: 'Đề xuất tặng bản đồ từ lần hỏi đầu đến lần quay lại, một buổi hướng dẫn chung và một lần xem lại sau bàn giao.',
  },
] as const;

export const businessCircle = [
  { title: 'Website & thương hiệu', short: 'Thương hiệu', icon: 'spark', text: 'Một nơi khách kiểm tra thông tin chính thức, xem bạn là ai và có thể liên hệ ra sao.' },
  { title: 'Đặt chỗ và mua hàng', short: 'Đặt chỗ', icon: 'check', text: 'Giảm bước phải hỏi lại. Giữ lịch, điều kiện hoặc trạng thái đơn dễ tra cứu.' },
  { title: 'Nội dung và cẩm nang', short: 'Nội dung', icon: 'layers', text: 'Giải đáp chuyện khách thường hỏi và chia sẻ kinh nghiệm đủ rõ để họ tự làm tiếp.' },
  { title: 'Chăm sóc và thành viên', short: 'Chăm sóc', icon: 'heart', text: 'Có người nhận yêu cầu, biết khi nào cần hỏi thăm và ghi lại nguyện vọng của khách.' },
  { title: 'Cộng đồng', short: 'Cộng đồng', icon: 'leaf', text: 'Tạo dịp gặp gỡ, học hoặc làm chung để người có cùng mối quan tâm kết nối.' },
  { title: 'Truyền thông', short: 'Truyền thông', icon: 'waves', text: 'Chọn kênh theo người muốn gặp và giữ lịch chia sẻ mà đội ngũ theo được.' },
  { title: 'Đối tác', short: 'Đối tác', icon: 'network', text: 'Kết nối người có thể cùng làm tốt hơn một việc, rõ quyền lợi và trách nhiệm của mỗi bên.' },
] as const;
