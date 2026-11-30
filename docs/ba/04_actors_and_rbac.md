# 2. TÁC NHÂN VÀ PHÂN QUYỀN HỆ THỐNG (ACTORS & RBAC)

Tài liệu này xác định toàn bộ các tác nhân (Actors) tham gia vào hệ thống, các đặc trưng nghiệp vụ và Ma trận phân quyền theo vai trò (Role-Based Access Control - RBAC) được trích xuất trực tiếp từ mã nguồn.

---

## 2.1. DANH SÁCH TÁC NHÂN HỆ THỐNG

| Tác nhân | Mã vai trò | Định nghĩa và Phạm vi nghiệp vụ | Nguồn gốc / Cơ chế cấp phát tài khoản |
| :--- | :---: | :--- | :--- |
| **Khách vãng lai** | `guest` | Người dùng chưa đăng nhập. Chỉ có quyền tra cứu danh mục sách OPAC công khai, xem thông tin giới thiệu thư viện, giờ mở cửa và vị trí kệ sách. Không có mã bạn đọc, không thể mượn hay đặt trước sách. | Truy cập công khai qua mạng Internet không yêu cầu xác thực. |
| **Sinh viên chính quy** | `student` | Bạn đọc tiêu chuẩn của Trường ĐH Giao thông vận tải TP.HCM. Có quyền: mượn sách về nhà (tối đa 5 cuốn / 14 ngày), gia hạn sách trực tuyến (1 lần / 7 ngày), đặt trước sách khi hết bản sao, đọc học liệu số, gửi đề xuất mua sách, nộp phạt trực tuyến qua VietQR SePay. | 1. Tự động đồng bộ từ danh sách Phòng Đào tạo (`StudentRoster`).<br>2. Cấp thẻ 1-click tại quầy sau khi đóng phí làm thẻ 100.000đ. |
| **Giảng viên & Nghiên cứu sinh** | `lecturer` | Bạn đọc ưu tiên phục vụ công tác giảng dạy, nghiên cứu khoa học. Hạn ngạch ưu tiên: mượn tối đa 10 cuốn / 30 ngày, đặt trước tối đa 5 cuốn, tiếp cận các tài liệu số chuyên sâu giới hạn theo khoa. | Được Quản trị viên tạo tài khoản thủ công trong trang Quản lý Người dùng hoặc tích hợp tài khoản cán bộ trường. |
| **Thủ thư quầy lưu thông** | `librarian` | Cán bộ nghiệp vụ vận hành hàng ngày: quét mã vạch cho mượn và nhận trả sách tại quầy, kiểm tra hư hại sách, thu tiền phạt tiền mặt, biên mục sách và sinh mã vạch Code128, kiểm kê kho sách, lập dự thảo biên bản thanh lý tài liệu (Thông tư 02), sơ duyệt đề xuất sách (< 2 triệu). | Do Trưởng thư viện / Quản trị viên cấp quyền tài khoản nhân sự thư viện. |
| **Trưởng thư viện / Quản trị viên** | `admin` | Người có thẩm quyền cao nhất trong hệ thống phần mềm thư viện. Chịu trách nhiệm: phê duyệt biên bản thanh lý tài liệu (khi có Quyết định BGH), xóa hẳn đầu sách khỏi hệ thống, phê duyệt đề xuất mua sắm lớn (>= 2 triệu hoặc >= 5 bản), phê duyệt xuất bản học liệu số bản quyền bên thứ ba, miễn giảm tiền phạt vi phạm, quản lý nhân sự thư viện, cấu hình hệ thống và chính sách lưu thông. | Được khởi tạo khi triển khai hệ thống (`createsuperuser`). |
| **Hệ thống tự động** | `system` | Tác nhân ngầm định thực thi các tiến trình nền định kỳ (Cron / Scheduled Jobs) và tiếp nhận Webhook ngân hàng: quét gửi thông báo nhắc hạn (trước 2 ngày), gửi thông báo quá hạn hàng ngày, quét hủy yêu cầu đặt trước quá hạn 3 ngày tại quầy và tính điểm vi phạm No-show, tự động chuyển sách quá hạn trên 30 ngày thành mất và khóa thẻ, đối soát khớp lệnh nộp tiền từ Cổng SePay. | Máy chủ tự động kích hoạt theo lịch trình thời gian thực. |

> [!NOTE]
> **Về Ban Giám hiệu (BGH) trường UTH:**
> Ban Giám hiệu Nhà trường không sử dụng tài khoản đăng nhập trực tiếp trên phần mềm. BGH phê duyệt các chủ trương thanh lý tài sản hoặc bổ sung ngân sách lớn bằng **Văn bản Quyết định giấy ngoài đời thực**. Trưởng thư viện là người tiếp nhận văn bản, nhập **Số Quyết định**, **Ngày ký** và **Tên người ký duyệt của BGH** vào phần mềm khi bấm nút phê duyệt chính thức.

---

## 2.2. NGUYÊN TẮC BẢO MẬT & ĐỘC QUYỀN DỮ LIỆU CÁ NHÂN (DATA OWNERSHIP)

Mã nguồn áp dụng nghiêm ngặt các nguyên tắc kiểm soát truy cập và bảo vệ quyền riêng tư:

1. **Quy tắc sở hữu dữ liệu cá nhân của Bạn đọc (`IsOwnerOrAdmin`):**
   - Bạn đọc (`student`, `lecturer`) **chỉ được phép xem, theo dõi và thao tác trên dữ liệu của chính mình**: lịch sử phiếu mượn cá nhân (`/api/v1/circulation/my-loans`), danh sách đặt trước cá nhân (`/api/v1/reservations/my-reservations`), danh sách khoản phạt cá nhân (`/api/v1/fines/my-fines`), đề xuất sách cá nhân, thông báo và lịch sử đọc tài liệu số.
   - Hệ thống chặn hoàn toàn các hành vi thao túng tham số trên URL (IDOR Attack): nếu bạn đọc cố tình truyền mã phiếu mượn hoặc mã bạn đọc khác vào yêu cầu thì hệ thống sẽ trả về lỗi `403 Forbidden` ngay tại tầng kiểm tra quyền.

2. **Quy tắc phân tầng nhật ký kiểm toán giữa Thủ thư và Quản trị viên:**
   - Thủ thư (`librarian`) chỉ được phép xem nhật ký kiểm toán (`AuditLog`) do chính mình thực hiện để phục vụ đối chiếu ca trực tại quầy.
   - Quản trị viên (`admin`) được xem toàn bộ nhật ký thao tác của tất cả các cán bộ và bạn đọc trên toàn hệ thống.

3. **Nguyên tắc Kiểm soát Độc lập Bốn mắt (Maker-Checker):**
   - Người lập biên bản thanh lý sách không bao giờ được phép tự duyệt biên bản của chính mình (`batch.created_by != approved_by`). Nếu Quản trị viên tự lập biên bản thì phải chuyển cho một Quản trị viên khác phê duyệt.

---

## 2.3. MA TRẬN PHÂN QUYỀN CHỨC NĂNG (RBAC MATRIX)

**Ký hiệu:**
- ✔ : Được phép thao tác không giới hạn.
- ✖ : Không được phép (Bị chặn ở tầng Permission hoặc API).
- ◐ : Được phép có điều kiện ràng buộc cụ thể.

| Nhóm chức năng nghiệp vụ | Chi tiết nghiệp vụ cụ thể | Khách | Sinh viên | Giảng viên | Thủ thư | Trưởng TV / Admin | Điều kiện ràng buộc nghiệp vụ (Business Conditions) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Xác thực & Thẻ** | Đăng nhập hệ thống, đổi mật khẩu cá nhân | ✖ | ✔ | ✔ | ✔ | ✔ | Theo tài khoản cá nhân |
| | Xem thông tin hồ sơ cá nhân và hạn thẻ | ✖ | ✔ | ✔ | ✔ | ✔ | Chỉ xem hồ sơ của chính mình |
| | Cấp thẻ bạn đọc mới từ danh sách đào tạo | ✖ | ✖ | ✖ | ✔ | ✔ | Thu lệ phí 100.000đ, cấp mã Code128 |
| | Gia hạn thời hạn sử dụng thẻ bạn đọc | ✖ | ✖ | ✖ | ✔ | ✔ | Thu lệ phí gia hạn 100.000đ / năm |
| | Khóa / Mở khóa thẻ bạn đọc thủ công | ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư chỉ khóa/mở thẻ bạn đọc (`student`, `lecturer`); cấm can thiệp tài khoản cán bộ |
| | Cấp quyền mượn ngoại lệ (`Borrow Override`) | ✖ | ✖ | ✖ | ✔ | ✔ | Bắt buộc phải nhập văn bản giải trình lý do |
| | Quản lý tài khoản nhân sự thư viện (CRUD) | ✖ | ✖ | ✖ | ✖ | ✔ | Độc quyền của Trưởng thư viện / Admin |
| | Import danh sách sinh viên từ Phòng Đào tạo | ✖ | ✖ | ✖ | ✖ | ✔ | Độc quyền của Trưởng thư viện / Admin |
| **Biên mục & Danh mục**| Tra cứu OPAC, xem chi tiết sách, xem vị trí kệ| ✔ | ✔ | ✔ | ✔ | ✔ | Xem công khai |
| | Thêm mới, chỉnh sửa đầu sách, chuyên ngành | ✖ | ✖ | ✖ | ✔ | ✔ | Phải có mã chuyên ngành và tác giả |
| | Tạo bản sao vật lý, sinh mã vạch Code128 | ✖ | ✖ | ✖ | ✔ | ✔ | Sinh tự động theo dải số chuyên ngành |
| | Nhập sách hàng loạt bằng tập tin CSV | ✖ | ✖ | ✖ | ✔ | ✔ | Báo lỗi chi tiết theo từng dòng |
| | Xuất danh mục sách ra tập tin CSV | ✖ | ✖ | ✖ | ✔ | ✔ | Kết xuất toàn bộ kho hoặc theo bộ lọc |
| | Xóa hẳn đầu sách khỏi hệ thống | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Chặn nếu còn bản sao, lịch sử mượn hoặc đang có người đặt trước |
| **Thanh lý tài liệu** | Lập dự thảo biên bản thanh lý tài liệu | ✖ | ✖ | ✖ | ✔ | ✔ | Bản sao chuyển sang `pending_deaccession` |
| | Hủy biên bản thanh lý dự thảo | ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư chỉ được hủy biên bản do chính mình lập khi còn ở trạng thái Dự thảo |
| | Phê duyệt biên bản thanh lý tài liệu | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Bắt buộc Maker-Checker (`created_by != approved_by`) và có Số QĐ, Ngày ký BGH |
| **Lưu thông Mượn - Trả**| Mượn sách trực tiếp tại quầy bằng barcode | ✖ | ✖ | ✖ | ✔ | ✔ | Quét thẻ bạn đọc + quét mã vạch sách |
| | Mượn từ danh sách sách giữ đặt trước | ✖ | ✖ | ✖ | ✔ | ✔ | Phải khớp mã vạch bản sao đã giữ |
| | Trả sách, đánh giá hư hại, báo mất | ✖ | ✖ | ✖ | ✔ | ✔ | Đánh giá tình trạng: Bình thường / Hỏng / Mất |
| | Tự gia hạn thời gian mượn trực tuyến | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Chỉ gia hạn phiếu của chính mình, chưa quá hạn, còn lượt gia hạn và không ai chờ |
| | Thủ thư gia hạn sách tại quầy | ✖ | ✖ | ✖ | ✔ | ✔ | Thao tác tại quầy khi bạn đọc yêu cầu |
| **Đặt trước & Hàng chờ**| Gửi yêu cầu đặt trước sách | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Thẻ còn hạn, không nợ phạt, chưa mượn cuốn sách đó, trong hạn mức cho phép |
| | Tự hủy yêu cầu đặt trước sách của mình | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Hủy trong 1h hoặc chưa ra quầy miễn phạt; quá 1h và đã ra quầy tính 1 No-show |
| | Xác nhận đã mang sách ra Quầy lưu thông | ✖ | ✖ | ✖ | ✔ | ✔ | Chuyển trạng thái `is_placed_at_desk = True` |
| | Điều chỉnh ưu tiên hàng chờ đặt trước | ✖ | ✖ | ✖ | ✖ | ✔ | Đưa bạn đọc lên đầu hàng chờ |
| **Xử lý Vi phạm & Phạt**| Xem danh sách khoản phạt cá nhân | ✖ | ◐ | ◐ | ✖ | ✖ | Chỉ xem các khoản phạt của chính mình |
| | Thu tiền phạt trực tiếp bằng tiền mặt tại quầy | ✖ | ✖ | ✖ | ✔ | ✔ | Lập biên lai thu tiền `FinePayment` |
| | Nộp phạt trực tuyến qua Cổng SePay (VietQR)| ✖ | ✔ | ✔ | ✖ | ✖ | Tự động khớp lệnh đối soát qua Webhook |
| | Phê duyệt miễn giảm tiền phạt vi phạm | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Bắt buộc phải nhập lý do giải trình |
| **Đề xuất mua sách** | Gửi đề xuất mua sắm tài liệu mới | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Trong đợt khảo sát mở, tối đa 3 đề xuất pending, sách chưa có trong kho thư viện |
| | Bình chọn ủng hộ (+1 vote) trên bảng cộng đồng| ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Trong đợt khảo sát mở, mỗi người 1 vote/sách |
| | Tạo và đóng đợt khảo sát thu thập đề xuất | ✖ | ✖ | ✖ | ✔ | ✔ | Thiết lập khung ngày bắt đầu và kết thúc |
| | Phê duyệt đề xuất mua sắm thông thường | ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư duyệt đề xuất < 2 triệu và < 5 bản |
| | Phê duyệt đề xuất mua sắm quy mô lớn | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Đề xuất >= 2 triệu hoặc >= 5 bản |
| **Thư viện số & DRM** | Tra cứu danh mục học liệu số phát hành | ✔ | ✔ | ✔ | ✔ | ✔ | Khách chỉ xem trích yếu thông tin |
| | Đọc tài liệu số trực tuyến có Watermark DRM | ✖ | ◐ | ◐ | ✔ | ✔ | ◐: Thỏa mãn phạm vi truy cập (Khoa/Ngành), thẻ còn hạn (nếu có yêu cầu) |
| | Tải tệp tài liệu số gốc (PDF) về máy | ✖ | ◐ | ◐ | ✔ | ✔ | ◐: Chỉ khi tài liệu được bật `allow_download = True` |
| | Đăng tải học liệu số và quản lý phiên bản | ✖ | ✖ | ✖ | ✔ | ✔ | Tải file PDF, tự động trích xuất số trang |
| | Phê duyệt xuất bản học liệu số nội bộ / OPAC| ✖ | ✖ | ✖ | ✔ | ✔ | Tài liệu nội bộ UTH, khóa luận, đồ án |
| | Phê duyệt xuất bản học liệu bản quyền bên thứ 3| ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Mua bản quyền thương mại bên ngoài |
| | Tạm ngưng phục vụ / Thu hồi tài liệu số | ✖ | ✖ | ✖ | ✔ | ✔ | Khi có khiếu nại bản quyền hoặc sai sót |
| **Báo cáo & Kiểm toán** | Xem Dashboard chỉ số lưu thông tổng hợp | ✖ | ✖ | ✖ | ✔ | ✔ | Thống kê số lượng, lượt mượn, cảnh báo nợ |
| | Xem báo cáo phân tích theo tháng và học kỳ | ✖ | ✖ | ✖ | ✔ | ✔ | Biểu đồ lưu thông và cơ cấu chuyên ngành |
| | Xuất báo cáo lưu thông ra tập tin Excel | ✖ | ✖ | ✖ | ✔ | ✔ | Kết xuất 6 mẫu báo cáo chuẩn trường UTH |
| | Xem nhật ký kiểm toán hệ thống (`AuditLog`)| ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư chỉ xem log của chính mình; Admin xem toàn bộ |
| **Cấu hình hệ thống** | Cập nhật cấu hình tham số thư viện | ✖ | ✖ | ✖ | ✖ | ✔ | Độc quyền của Trưởng thư viện / Admin |
| | Cập nhật chính sách mượn trả (`Policy`) | ✖ | ✖ | ✖ | ✖ | ✔ | Độc quyền của Trưởng thư viện / Admin |
