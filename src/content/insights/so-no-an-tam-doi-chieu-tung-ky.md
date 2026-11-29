---
title: "Sổ Nợ An Tâm và cách mình làm rõ từng kỳ trả"
description: "Mình lần theo từng giao dịch để thiết kế lịch trả, phần còn lại và cách đối chiếu khi một khoản được trả nhiều lần."
category: "Nhật ký dự án"
journey: "thu-giai-phap"
project: "so-no-an-tam"
takeaway: "Mình lấy lịch sử thanh toán làm căn cứ cho tổng số. Một kỳ có thể trả nhiều lần, một lần sửa phải đối chiếu được và màu trên thanh tiến độ cần khớp với con số."
date: "2026-11-29"
order: 4
photo: "soNoCase"
pattern: "grid"
figure:
  title: "Đối chiếu một kỳ và phần còn lại"
  format: "sequence"
  items:
    - heading: "Đọc kỳ đến hạn"
      text: "Mở khoản cần xem và đọc số phải trả cho kỳ đó."
    - heading: "Ghi mỗi lần trả"
      text: "Giữ ngày, số tiền và kỳ nhận khoản thanh toán."
    - heading: "Kiểm tra số còn lại"
      text: "Đối chiếu số đã trả, số còn thiếu và ngày hẹn tiếp theo."
related: ["do-gia-tri-sau-phat-hanh", "chon-cong-nghe-phu-hop", "kanban-zen-studio-ngoai-bang-cong-viec"]
---

## Vấn đề nằm ở lần đối chiếu sau khi đã ghi

Khi xây Sổ Nợ An Tâm, mình muốn thông tin về khoản đi vay và cho vay nằm ở cùng một nơi. Việc ghi tên người liên quan, số tiền và ngày hẹn là điểm bắt đầu. Khó hơn là đến cuối tháng, khi cần hiểu điều gì đã thay đổi sau nhiều lần thanh toán. Trí nhớ, ghi chú và lịch có thể mỗi nơi đúng một phần. Nếu ứng dụng chỉ cho nhập một con số “còn nợ” và sửa đè con số ấy, người dùng sẽ khó biết nó đến từ lần ghi nào khi thấy có chênh lệch.

Mình thử hình dung một người vừa trả hai lần cho cùng một kỳ. Họ mở ứng dụng trên điện thoại và muốn biết tiền đã ghi đúng hay chưa, kỳ này còn bao nhiêu, một tuần tới cần theo dõi ngày nào. Mình đặt ba câu hỏi ấy gần nhau. Từ phần tổng quan, người dùng có thể đi vào chi tiết, thấy lịch và các đợt đã ghi. Mỗi đợt có ngày và số tiền riêng. Khi làm rõ đường từ con số tổng tới từng dòng, ứng dụng có thể giúp họ tự kiểm tra mà ít phải tin vào một phép tính khó nhìn thấy.

<figure class="insight-inline-photo">
  <img src="/images/insights/ledger-notes.webp" width="960" height="640" loading="lazy" decoding="async" alt="Một bàn tay viết lên trang sổ mở trên bàn gỗ.">
  <figcaption>Sổ ghi chép giữ lại từng lần phát sinh. Khi đưa lên ứng dụng, lịch sử đó vẫn cần hiện rõ để đối chiếu với số dư. Nguồn <a href="https://pixabay.com/photos/arm-hand-write-planner-planning-1284248/">Pexels · Pixabay</a></figcaption>
</figure>

## Tách khoản, kỳ thanh toán và lần phát sinh

Mình dùng ba mức để suy nghĩ về dữ liệu. Một khoản ghi bối cảnh chung, số tiền và chiều giao dịch. Một kỳ cho biết mốc hẹn và phần đến hạn vào mốc đó. Một lần thanh toán ghi thời điểm và số tiền thực tế. Phân biệt được ba mức giúp mình viết lại các câu hỏi trong giao diện. Nút ghi khoản mới tạo một cam kết theo dõi. Nút ghi lần trả tác động tới danh sách giao dịch. Thông tin kỳ hiển thị số còn lại dựa trên lịch sử, để người dùng biết vì sao màu hoặc trạng thái vừa đổi.

Ví dụ giả định, kỳ này đến hạn một triệu đồng và người dùng ghi đã trả bốn trăm nghìn. Chi tiết kỳ cần hiện sáu trăm nghìn còn lại và cho thấy khoản bốn trăm nghìn đã ghi ngày nào. Nếu đến ngày hẹn mà phần còn lại vẫn còn, trạng thái phản ánh thực tế đó. Một kỳ khác phải giữ con số của nó. Nếu giao diện có tổng cho cả khoản, mình muốn người dùng thấy tổng đó được cộng từ những gì. Ví dụ dùng số giả để nói rõ hành vi cần thử, còn dữ liệu cá nhân nằm ở tài khoản của người dùng.

## Viết quy tắc đối chiếu trước khi tính màu

Thanh tiến độ có thể giúp đọc nhanh. Trong dự án, màu xanh gắn với phần đã trả và màu cam với phần còn theo dõi. Mình đặt số và nhãn bên cạnh để thông tin vẫn rõ trên màn hình nhỏ hoặc cho người khó phân biệt màu. Câu “đã trả bao nhiêu” cần có câu trả lời nhất quán khi mở tổng quan, chi tiết và một báo cáo. Nếu một khoản được chỉnh gần giờ đến hạn, mỗi màn hình nên dùng cùng cách xác định kỳ đã trả, kỳ chưa đến hạn và kỳ cần xem lại.

Một bài thử mình muốn duy trì là lập khoản thử với ba kỳ. Ghi một phần vào kỳ đầu, đóng ứng dụng, mở lại rồi kiểm tra tổng. Tiếp theo ghi nốt phần còn lại, so số tiền ở từng kỳ và các màn hình. Cuối cùng chỉnh một lần trả sai và quan sát ứng dụng giải thích thay đổi ra sao. Nên có cả ca trả đủ trong một lần, ca đến hạn sau khi trả một phần và ca chỉnh ngày. Nếu có ca thanh toán vượt kỳ, trước tiên xác định cách hệ thống ghi phần dư rồi giải thích bằng câu chữ và kiểm thử riêng.

<figure class="insight-example insight-example--ledger" data-story-motion>
  <figcaption>Đối chiếu một kỳ thanh toán giả định</figcaption>
  <div class="example-balance">
    <div class="example-balance-total"><span>Đến hạn kỳ này</span><strong>1.000.000 ₫</strong></div>
    <div class="example-balance-rail" aria-hidden="true"><span></span></div>
    <div class="example-balance-labels">
      <div class="example-balance-paid"><span>Đã trả</span><strong>400.000 ₫</strong></div>
      <div class="example-balance-open"><span>Còn lại</span><strong>600.000 ₫</strong></div>
    </div>
  </div>
</figure>

## Làm rõ mục đích của bảng tổng quan

Khi có nhiều khoản, mình muốn phần tổng quan trả lời câu “Hôm nay cần xem khoản nào?”. Danh sách đi vay và cho vay cần mang nhãn riêng, vì hai việc có cách xử lý khác nhau. Các khoản còn theo dõi nằm ở nơi dễ mở, còn lịch sử đã hoàn thành vẫn có lối vào. Những số nằm cạnh nhau phải dùng cùng phạm vi. Ví dụ, nếu đang lọc một nhóm khoản, thanh tiến độ và nhãn tổng cần cho biết mình đang nhìn cả sổ hay chỉ nhóm vừa chọn.

Mình sẽ thử với người dùng bằng một câu hỏi cụ thể. “Trong tuần này có kỳ nào cần đối chiếu và nếu cần xem lại thì mở ở đâu?”. Mình quan sát xem họ mở lịch, lọc loại giao dịch hay tìm tên trước. Nếu họ chọn đúng khoản nhưng đọc nhầm phần còn lại với số đã trả, nút bấm dễ thấy vẫn chưa đủ. Mình sẽ sửa thứ tự thông tin và thử lại bằng khoản có nhiều lần trả. Đây là cách phát hiện nhầm lẫn mà một ảnh chụp giao diện đẹp thường bỏ sót.

## Để người dùng làm chủ dữ liệu của mình

Dữ liệu công nợ liên quan đến các mối quan hệ cá nhân nên người dùng cần biết nơi nó được lưu, ai có thể truy cập và họ có thể mang dữ liệu đi thế nào. Mình muốn một báo cáo chia sẻ có phạm vi rõ và dễ kiểm tra trước khi gửi. Khi kể lại dự án hoặc minh họa, mình dùng số, tên và mã giả. Điều dễ làm nhất là lấy một ảnh màn hình thật, nhưng việc giải thích cấu trúc vẫn làm được bằng tình huống giả mà không cần mở dữ liệu riêng của ai.

Nếu phát triển tiếp, mình sẽ dành một lượt thử cho việc xuất, đối chiếu và phục hồi trên bộ dữ liệu thử. Mình muốn nhìn thấy bản sao có đủ số, ngày, lịch sử và các mối liên hệ cần thiết. Tình huống gửi nhắc cũng cần thử bằng mốc giả để kiểm tra người nhận, khoảng thời gian và dữ liệu trong thư. Chất lượng của chức năng này nằm ở việc một thông tin thật sự hữu ích đến đúng người, đúng lúc, trong phạm vi mà họ đã chọn. Số lượt nhắc sẽ là dữ liệu tham khảo để biết quy tắc có gây quá nhiều thông báo hay không.

Việc đổi hướng một giao dịch cũng đáng thử riêng. Mình sẽ tạo hai khoản có cùng tên giả và gần nhau về số tiền nhưng một khoản là đi vay, khoản kia là cho vay. Người dùng thử ghi một lần thanh toán rồi mở lịch, tổng quan và màn hình của từng khoản. Sau đó mình hỏi họ khoản nào đã thay đổi, màn hình nào giúp kiểm tra và liệu một chữ hoặc màu có làm họ hiểu nhầm. Bài thử buộc thiết kế giữ rõ chiều giao dịch qua nhiều bước. Nó còn giúp phát hiện một phép cộng tưởng đúng khi dùng mỗi ví dụ đơn lẻ, nhưng sai khi hai chiều cùng có dữ liệu.

## Chọn một vòng cải tiến có thể nghiệm thu

Nếu chỉ chọn một việc tiếp theo, mình sẽ rà lại con đường từ bảng tổng quan đến một kỳ trả dở. Trên điện thoại, người dùng cần thấy khoản nào đến hạn, mở chi tiết và tự đọc lại lần đã ghi gần nhất. Sau đó họ có thể thực hiện một giao dịch giả, đối chiếu tổng và giải thích con số mới. Mình sẽ ghi những điểm họ đọc nhầm, chỗ cần thêm một câu chỉ dẫn và số thao tác họ phải quay lại. Một màn hình được cải tiến khi các tác vụ đó trở nên rõ hơn với người dùng thử.

Mình cũng muốn ghi riêng các hồi quy về dữ liệu. Mỗi lần sửa cách cộng số, lọc hoặc hiển thị kỳ cần chạy lại cùng một bộ tình huống trước khi công bố. Điều khiến mình an tâm nhất là khi một người có thể kiểm tra số bằng lịch sử thay vì hỏi người xây ứng dụng. Hồ sơ dự án giới thiệu được cấu trúc theo dõi khoản và tiến độ. Các ví dụ kiểm thử trong bài là cách mình đề xuất để tiếp tục nâng độ tin cậy của sản phẩm trong thực tế.

## Một bài tập cho bất kỳ công cụ theo dõi nào

Có thể viết ba dòng trên giấy trước khi mở ứng dụng. Dòng đầu ghi một khoản thử và ngày hẹn. Dòng hai ghi một phần đã thanh toán. Dòng ba ghi số còn lại dự kiến và lý do. Sau đó làm cùng thao tác trên ứng dụng rồi đọc kết quả ở cả tổng quan và chi tiết. Nếu hai nơi cho cùng kết quả và người đọc giải thích được con số từ các dòng gốc, mình có một tín hiệu tốt. Nếu có chênh lệch, ghi lại dữ kiện và màn hình tạo chênh lệch trước khi sửa. Bài tập nhỏ này giúp một quyết định giao diện vẫn bám vào việc người dùng cần làm.
