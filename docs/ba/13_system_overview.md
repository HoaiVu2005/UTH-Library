# 1. TỔNG QUAN HỆ THỐNG VÀ PHẠM VI NGHIỆP VỤ

---

## 1.1. MỤC TIÊU HỆ THỐNG

Hệ thống Quản lý Thư viện Trường Đại học Giao thông Vận tải TP.HCM (UTH Library Portal & Management System) được thiết kế và lập trình nhằm hiện đại hóa toàn diện công tác quản lý tài nguyên thông tin và phục vụ lưu thông học liệu trong môi trường đại học đa ngành, đa cơ sở.

Hệ thống hướng đến 5 mục tiêu nghiệp vụ trọng tâm:
1. **Tối ưu hóa năng lực tự phục vụ của Bạn đọc:** Cho phép sinh viên và giảng viên tra cứu danh mục sách OPAC thông minh (không phụ thuộc vào dấu tiếng Việt), theo dõi hạn trả sách cá nhân, tự gia hạn sách 1-click trực tuyến, đăng ký mượn trước khi hết sách, nộp phạt tự động 24/7 qua mã VietQR và tiếp cận kho học liệu điện tử chất lượng cao.
2. **Nâng cao tốc độ phục vụ tại Quầy lưu thông:** Hỗ trợ thủ thư thao tác nhanh bằng máy quét mã vạch chuyên dụng chuẩn Code128, xử lý mượn/trả nhiều cuốn sách cùng lúc, tự động hóa đánh giá bồi thường hư hại và cảnh báo vi phạm tức thì.
3. **Chuẩn hóa quy trình thanh lọc tài liệu theo pháp luật:** Triển khai quy trình thanh lý sách theo đúng quy định tại Thông tư 02/2020/TT-BVHTTDL ngày 25/05/2020 của Bộ Văn hóa, Thể thao và Du lịch; áp dụng nguyên tắc kiểm soát độc lập (Maker-Checker) và gắn kết với Quyết định phê duyệt của Ban Giám hiệu Nhà trường.
4. **Bảo vệ bản quyền học liệu số (Digital Rights Management - DRM):** Quản lý và phân phối giáo trình, khóa luận, đồ án và tài liệu nghiên cứu trực tuyến; áp dụng cơ chế Dynamic Watermark thời gian thực chống chụp ảnh, in ấn và sao chép trái phép.
5. **Cung cấp dữ liệu minh chứng phục vụ Kiểm định chất lượng giáo dục:** Theo dõi tần suất mượn sách, thời lượng đọc học liệu số của sinh viên theo từng Chương trình Đào tạo (CTĐT), phục vụ công tác kiểm định chất lượng giáo dục trong nước và quốc tế (chuẩn AUN-QA).

---

## 1.2. PHẠM VI NGHIỆP VỤ ĐÃ CÓ (SYSTEM IN-SCOPE)

Căn cứ vào hiện trạng mã nguồn thực tế đã được lập trình và kiểm thử thành công, phạm vi nghiệp vụ của hệ thống bao gồm:

- **Phân hệ Quản lý Tài khoản & Thẻ Bạn đọc:**
  - Xác thực bảo mật bằng JWT và cơ chế luân chuyển Refresh Token an toàn.
  - Tự động đồng bộ hồ sơ sinh viên từ Phòng Đào tạo (`StudentRoster`) và cấp thẻ 1-click tại quầy hoặc tự động qua cổng thanh toán.
  - Khóa/Mở khóa thẻ tự động theo các ngưỡng vi phạm quá hạn ($> 7$ ngày), nợ tiền phạt ($> 50.000$đ), vi phạm không nhận sách đặt trước (No-show 3 lần trong 90 ngày) và sách quá hạn chuyển thành mất ($> 30$ ngày).
  - Cơ chế cấp quyền mượn ngoại lệ có giải trình (`Borrow Override`) để hỗ trợ bạn đọc mượn sách trong trường hợp khẩn cấp.
- **Phân hệ Biên mục & Quản lý Kho sách:**
  - Quản lý cây danh mục Chuyên ngành đào tạo và Tác giả.
  - Quản lý biểu ghi thư mục đầu sách, ảnh bìa, tóm tắt và từ khóa.
  - Quản lý từng bản sao sách vật lý trên giá kệ; Tự động cấp phát dải mã vạch Code128 và xuất nhãn in (PNG/SVG).
  - Nạp danh mục sách hàng loạt từ file CSV và xuất danh mục sách ra CSV chuẩn UTF-8.
  - Quy tắc xóa đầu sách nghiêm ngặt (chỉ cho phép xóa khi sách chưa từng có bản sao và chưa có lịch sử lưu thông).
- **Phân hệ Quản lý Thanh lý Tài liệu (Thông tư 02):**
  - Lập dự thảo biên bản thanh lý cho các bản sao hư hỏng/mất/lạc hậu.
  - Cơ chế kiểm soát độc lập Bốn mắt (Maker-Checker): Người duyệt bắt buộc phải khác người lập.
  - Bắt buộc cập nhật Số Quyết định và Ngày ký QĐ của Ban Giám hiệu khi duyệt.
  - Khóa bất biến biên bản đã duyệt; Bản sao chuyển sang `withdrawn` (ẩn khỏi tra cứu OPAC nhưng bảo lưu vĩnh viễn trong cơ sở dữ liệu để phục vụ kiểm toán tài sản Nhà nước).
  - Xuất in biên bản 3 liên chính thức (Lưu thư viện, gửi Phòng Tài chính, báo cáo BGH).
- **Phân hệ Lưu thông Mượn - Trả:**
  - Cho mượn trực tiếp tại quầy bằng máy quét mã vạch và mượn từ danh sách giữ đặt trước.
  - Lưu ảnh chụp bất biến các tham số chính sách (Snapshot) tại thời điểm xuất sách.
  - Tiếp nhận trả sách, tự động tính tiền phạt trễ hạn theo ngày lịch tự nhiên.
  - Đánh giá hiện trạng sách trả: Bình thường / Hư hỏng (% giá bìa) / Mất sách.
  - Tự động luân chuyển sách trả cho bạn đọc đang xếp hàng chờ đặt trước.
- **Phân hệ Gia hạn & Đặt trước:**
  - Bạn đọc tự gia hạn sách trực tuyến thêm 7 ngày (tối đa 1 lần nếu chưa quá hạn và không ai đặt trước).
  - Đặt trước giữ sách tại quầy trong 3 ngày nếu kho còn sách sẵn sàng.
  - Tự động xếp hàng đợi (`queue_position`) nếu kho đã hết sách cho mượn về.
  - Cơ chế hủy đặt trước có phân hóa: hủy sớm hoặc khi sách chưa ra quầy được miễn phạt; hủy sau khi sách đã ra quầy quá 1 giờ bị tính 1 điểm vi phạm No-show.
  - Tác vụ nền tự động hủy yêu cầu quá hạn 3 ngày tại quầy và ghi nhận lỗi No-show.
- **Phân hệ Quản lý Tiền phạt & Thu phí Tự động:**
  - Thu tiền phạt trực tiếp bằng tiền mặt tại quầy lưu thông, xuất biên lai `FinePayment`.
  - Tích hợp Cổng thanh toán SePay kết nối Ngân hàng Sacombank / VietQR: tự động khớp lệnh nộp phạt và cấp thẻ sinh viên qua Webhook 24/7.
  - Thẩm quyền miễn giảm tiền phạt vi phạm độc quyền của Trưởng thư viện / Admin.
- **Phân hệ Khảo sát & Đề xuất Mua sách:**
  - Quản lý các đợt khảo sát lấy ý kiến sinh viên và giảng viên theo khung ngày.
  - Kiểm tra chống trùng với kho sách OPAC và chống trùng trong cùng một đợt khảo sát.
  - Bảng nguyện vọng cộng đồng hỗ trợ bạn đọc bình chọn ủng hộ (+1 vote).
  - Phân tầng thẩm quyền phê duyệt: Thủ thư duyệt đề xuất < 2 triệu và < 5 bản; Admin duyệt đề xuất >= 2 triệu hoặc >= 5 bản.
- **Phân hệ Thư viện số & Học liệu Điện tử (DRM):**
  - Quản lý 10 loại hình học liệu số (giáo trình, luận văn, đồ án, bài báo khoa học).
  - Phân quyền kiểm duyệt xuất bản: Tài liệu nội bộ UTH (Thủ thư duyệt); Tài liệu bản quyền bên thứ ba (Admin duyệt).
  - Phân quyền truy cập theo Khoa / Ngành / Đối tượng tài khoản.
  - Phiên đọc an toàn có hiệu lực 4 giờ, nhúng lớp phủ Watermark động bảo mật (Họ tên, MSSV, IP, mã phiên, ngày giờ).
  - Tích hợp mô hình AI Gemini trích xuất tóm tắt nội dung học thuật.
- **Phân hệ Báo cáo & Thống kê:**
  - Dashboard KPI giám sát toàn diện thời gian thực.
  - Báo cáo phân tích lưu thông theo Tháng và theo Học kỳ (Học kỳ I, II, Hè).
  - Báo cáo Top đầu sách mượn nhiều nhất và Danh mục nợ đọng sách quá hạn.
  - Kết xuất 6 mẫu báo cáo lưu thông ra tập tin Excel (`.xlsx`) chuẩn UTH.
- **Phân hệ Nhật ký Kiểm toán (Audit Logs):**
  - Tự động ghi vết toàn bộ hành vi thay đổi dữ liệu kèm định danh, IP, thiết bị và chi tiết nghiệp vụ.

---

## 1.3. PHẠM VI KHÔNG CÓ TRONG HỆ THỐNG (OUT OF SCOPE)

Các nghiệp vụ sau đây **hoàn toàn không được lập trình trong mã nguồn** và không thuộc phạm vi xử lý tự động của phần mềm:

1. **Không có tài khoản người dùng trực tiếp cho Ban Giám hiệu:** Hệ thống không cung cấp màn hình đăng nhập cho Ban Giám hiệu. BGH phê duyệt chủ trương thanh lý hoặc mua sắm bằng văn bản giấy ngoài đời thực; Trưởng thư viện là người nhập số quyết định vào phần mềm.
2. **Không hỗ trợ quy trình thanh lý lẻ trực tiếp:** Hệ thống đã loại bỏ hoàn toàn tính năng thanh lý từng cuốn sách đơn lẻ nhằm chống thất thoát tài sản; mọi bản sao thanh lý bắt buộc phải nằm trong Biên bản thanh lý có mã định danh quản lý.
3. **Không tự động dời hạn trả sách sang ngày làm việc tiếp theo khi trùng ngày nghỉ lễ:** Hệ thống tính ngày mượn và hạn trả chót thuần túy theo số ngày lịch tự nhiên; bảng ngày nghỉ lễ (`Holiday`) hiện tại chỉ đóng vai trò tham khảo thông tin, chưa can thiệp vào thuật toán tính hạn trả tự động.
4. **Không hỗ trợ thanh toán trực tiếp bằng cổng thẻ tín dụng quốc tế (Visa/Mastercard):** Hệ thống chỉ hỗ trợ 2 phương thức: Tiền mặt tại quầy và Chuyển khoản ngân hàng nội địa qua chuẩn VietQR / Webhook SePay (Sacombank).
5. **Không quản lý phiên đọc vật lý trực tiếp tại chỗ trong phòng đọc:** Phần mềm chỉ quản lý việc cấm mượn về nhà đối với sách đọc tại chỗ (`reading_room_only`) và quản lý phiên đọc tài liệu số; chưa có giao diện quét thẻ chấm công/giờ đọc của sinh viên tại phòng đọc truyền thống.
6. **Không có chức năng sao lưu dữ liệu tự động (Automated Backup) ở tầng mã nguồn ứng dụng:** Công tác sao lưu dự phòng cơ sở dữ liệu phải được thực hiện bằng các giải pháp hạ tầng máy chủ và kịch bản DevOps bên ngoài.

---

## 1.4. BẢNG THUẬT NGỮ VÀ KHÁI NIỆM NGHIỆP VỤ (GLOSSARY)

| Thuật ngữ | Tiếng Anh tương đương | Định nghĩa và Quy chuẩn nghiệp vụ trong hệ thống |
| :--- | :--- | :--- |
| **Đầu sách** | Book / Title / Bibliographic Record | Biểu ghi mô tả một tác phẩm xuất bản (Ví dụ: *"Giáo trình Mạng máy tính"*). Một đầu sách có thể có nhiều bản sao vật lý trên kệ hoặc liên kết với tài liệu số. |
| **Bản sao** | Copy / Item | Một cuốn sách vật lý cụ thể hiện diện trong kho thư viện, được gắn một mã vạch Code128 duy nhất và sắp đặt tại một vị trí giá kệ xác định. |
| **Mã vạch Code128** | Barcode Code128 | Mã vạch 1 chiều được in dán trên gáy sách theo cấu trúc chuẩn UTH: `UTH-[MÃ_KHOA]-[6 SỐ]` (Ví dụ: `UTH-CNTT-000001`). |
| **Phiếu mượn** | Loan | Hợp đồng giao dịch ghi nhận việc thư viện xuất kho một bản sao sách cho một bạn đọc cụ thể mượn mang về nhà trong một khoảng thời gian xác định. |
| **Hạn trả chót** | Due Date / Due At | Mốc thời gian muộn nhất bạn đọc phải mang sách đến quầy hoàn trả mà không bị phạt. Trong hệ thống UTH, hạn trả luôn chốt vào mốc **23:59:59** của ngày đến hạn. |
| **Ảnh chụp chính sách** | Policy Snapshot | Việc lưu cố định các tham số chính sách (số ngày mượn, mức phạt/ngày, giá sách, phí xử lý) vào phiếu mượn tại thời điểm xuất sách, đảm bảo tính bất biến của hợp đồng mượn kể cả khi chính sách hệ thống sau này thay đổi. |
| **Đặt trước / Chờ nhận sách** | Reservation / Hold | Hành động bạn đọc đăng ký giữ một đầu sách qua mạng: (1) Nếu kho còn sách, hệ thống giữ sách tại quầy trong 3 ngày (`ready`); (2) Nếu kho hết sách, hệ thống xếp bạn đọc vào hàng đợi (`pending`). |
| **Hàng đợi đặt trước** | Reservation Queue | Danh sách thứ tự ưu tiên (`queue_position`) của các bạn đọc cùng đăng ký mượn một đầu sách khi toàn bộ bản sao đang được người khác mượn. |
| **Vi phạm giữ sách (No-show)** | Reservation No-show | Lỗi vi phạm của bạn đọc khi sách đã được giữ sẵn tại quầy nhưng quá 3 ngày không đến nhận, hoặc tự ý hủy yêu cầu sau khi thủ thư đã mất công vào kho lấy sách ra quầy quá 1 giờ. Tích lũy 3 lần No-show trong 90 ngày sẽ bị khóa quyền mượn 30 ngày. |
| **Thanh lý tài liệu** | Deaccession / Withdrawal | Quy trình rút hẳn các bản sao sách hư hỏng không thể phục hồi, sách mất hoặc lạc hậu nội dung ra khỏi kho lưu thông theo quy chuẩn Thông tư 02/2020/TT-BVHTTDL. |
| **Kiểm soát độc lập (Bốn mắt)** | Maker-Checker Principle | Nguyên tắc kiểm soát an toàn tài chính và tài sản công: Người lập biên bản đề xuất thanh lý bắt buộc phải khác với người phê duyệt biên bản (`created_by != approved_by`). |
| **Học liệu số** | Digital Document / E-Resource | Tài liệu học tập, giáo trình điện tử, khóa luận tốt nghiệp, bài báo khoa học định dạng PDF được lưu trữ và phục vụ trực tuyến trên Cổng Thư viện số. |
| **Lớp phủ Watermark động** | Dynamic DRM Watermark | Lớp chữ in mờ tự động đè chéo góc trên từng trang tài liệu số khi hiển thị, chứa Họ tên, Mã sinh viên, Địa chỉ IP, Mã phiên đọc và Ngày giờ truy cập của người xem nhằm chống sao chép và phát tán trái phép. |
| **Quyền mượn ngoại lệ** | Borrow Override | Quyết định nghiệp vụ của Cán bộ thư viện cấp phép tạm thời cho một bạn đọc đang có sách quá hạn hoặc nợ phạt được mượn sách khẩn cấp có thời hạn và bắt buộc phải có văn bản giải trình lý do. |
| **Cổng đối soát SePay** | SePay Webhook Integration | Dịch vụ trung gian kết nối tài khoản Ngân hàng Sacombank của Thư viện UTH, tự động bắn thông báo biến động số dư qua Webhook để hệ thống gạch nợ tiền phạt và cấp thẻ sinh viên tức thì. |
| **Kiểm định AUN-QA** | AUN-QA Accreditation | Tiêu chuẩn Đảm bảo Chất lượng của Mạng lưới các trường Đại học Đông Nam Á. Hệ thống lưu vết chi tiết lượt mượn sách và thời lượng đọc học liệu của sinh viên theo từng CTĐT để phục vụ công tác kiểm định này. |
