# 13. CÁC HẠNG MỤC CHƯA HOÀN THIỆN, MÂU THUẪN VÀ ĐIỂM CẦN XÁC NHẬN

Tài liệu này đóng vai trò là Báo cáo Đánh giá Kỹ thuật & Khoảng cách Nghiệp vụ (Gap Analysis) từ góc nhìn của Chuyên viên Phân tích Nghiệp vụ (BA). Tài liệu phân loại rõ các tính năng viết dở, quy tắc chỉ kiểm tra ở giao diện, mâu thuẫn trong code, các giá trị bị gán cứng và kết quả xác nhận chính thức từ Chủ quản hệ thống.

---

## 13.1. CÁC TÍNH NĂNG CHƯA HOÀN THIỆN HOẶC MÃ NGUỒN KHÔNG ĐƯỢC GỌI TỚI (DEAD / UNUSED CODE)

1. **Bảng Ngày nghỉ lễ (`Holiday`) chưa được tích hợp vào thuật toán tính hạn trả:**
   - *Hiện trạng:* Model `Holiday` (`apps/core/models.py:95`) đã được tạo schema trong cơ sở dữ liệu và có trang quản trị. Tuy nhiên, hàm tính ngày đến hạn mượn (`borrow_direct`) và hạn gia hạn (`renew_loan`) tại `apps/circulation/services.py` hoàn toàn **chưa gọi đối chiếu bảng này** mà chỉ cộng số ngày lịch tự nhiên thuần túy (`timezone.localdate() + timedelta(days=loan_days)`).
   - *Đánh giá:* Tính năng này đang ở trạng thái viết dở ở tầng dịch vụ lưu thông.
   - *Quyết định của Chủ quản:* Chấp nhận giữ nguyên cơ chế tính ngày theo ngày lịch tự nhiên như code đang chạy; bảng `Holiday` chỉ dùng để hiển thị tham khảo lịch hoạt động.

2. **Các tham số Quản lý Phòng đọc tại chỗ trong Chính sách (`Policy`):**
   - *Hiện trạng:* Model `Policy` có định nghĩa 4 trường: `reading_room_hours` (2 giờ), `reading_room_grace_minutes` (30 phút), `reading_room_overstay_lock_days` (7 ngày), `reading_room_max_per_day` (2 lượt).
   - *Đánh giá:* Trong toàn bộ mã nguồn backend và frontend, **chưa có bất kỳ màn hình hoặc API nào quản lý phiên đọc tại chỗ vật lý** của sinh viên tại phòng đọc (chỉ có kiểm tra cờ `reading_room_only` để chặn không cho mượn mang về nhà). Các trường này hiện tại là cấu hình thừa/chưa sử dụng.

3. **Mô hình Tài liệu số cũ (`DigitalResource` & `ReadingSession` trong `catalog`):**
   - *Hiện trạng:* Trong `apps/catalog/models.py:179-225` có tồn tại 2 model `DigitalResource` và `ReadingSession`. Trong khi đó, hệ thống đã phát triển một phân hệ Thư viện số độc lập, hoàn chỉnh và hiện đại hơn rất nhiều tại `apps/digital_library/` (`DigitalDocument`, `DigitalDocumentVersion`, `DigitalReadingSession`).
   - *Đánh giá:* 2 model cũ trong app `catalog` là tàn dư kỹ thuật (Legacy Code) trong quá trình phát triển phiên bản trước, không còn đóng vai trò nghiệp vụ chính.

---

## 13.2. CÁC QUY TẮC NGHIỆP VỤ CHỈ KIỂM TRA Ở GIAO DIỆN (FRONTEND-ONLY VALIDATION)

1. **Khống chế số lượng sách chọn trong giỏ mượn quầy:**
   - *Hiện trạng:* Trên màn hình `CirculationDeskPage.tsx`, giao diện kiểm tra số lượng sách quét không vượt quá số lượng mượn tối đa của sinh viên. Tuy nhiên, nếu gọi trực tiếp API mượn đơn lẻ nhiều lần liên tiếp trong một khoảng thời gian cực ngắn thì kiểm tra hạn mức phụ thuộc vào tính toàn vẹn của transaction backend.
   - *Đánh giá:* Cần duy trì kiểm tra trần hạn mức chặt chẽ ở cả `validate_user_can_borrow` tại Backend (hiện tại backend đã có kiểm tra nhưng nên bọc đồng bộ trong toàn bộ quy trình checkout).

2. **Kiểm tra định dạng số điện thoại sinh viên:**
   - *Hiện trạng:* Giao diện kiểm tra định dạng đầu số di động Việt Nam (10 số, bắt đầu bằng 03, 05, 07, 08, 09), trong khi Backend (`apps/accounts/models.py`) chỉ lưu trường chuỗi `CharField(max_length=20)` mà chưa áp dụng Regex Validator ở tầng Model.

---

## 13.3. CÁC MÂU THUẪN NGHIỆP VỤ TRONG MÃ NGUỒN (INTERNAL CONFLICTS)

1. **Mâu thuẫn về công thức tính tiền phạt đền sách mất:**
   - *Mâu thuẫn:*
     - Khi bạn đọc **chủ động đến quầy báo mất sách** (`circulation/services.py:389`): Tiền phạt = `100% giá sách snapshot + Phí xử lý 20.000đ`.
     - Khi để **tự động quá hạn trên 30 ngày** (`auto_lost_loans.py:65`): Tiền phạt = `200% giá sách snapshot + Phí xử lý 20.000đ` (+ 60.000đ tiền phạt trễ hạn).
   - *Làm rõ từ Chủ quản:* Mức phạt 200% là công thức đề xuất nội bộ của đội ngũ phát triển nhằm mục đích răn đe kỹ thuật trong giai đoạn demo, chưa phải là văn bản pháp quy chính thức được Ban Giám hiệu UTH phê duyệt.

2. **Mâu thuẫn giữa Dữ liệu Form duyệt đề xuất và Cơ sở dữ liệu:**
   - *Mâu thuẫn:* Trong `ApproveSuggestionView` (`apps/suggestions/views.py:555`), code kiểm tra thẩm quyền phân tầng dựa trên `price` (ngưỡng 2.000.000đ) và `quantity` (ngưỡng 5 bản) gửi lên từ request. Tuy nhiên, bảng `suggestions` trong cơ sở dữ liệu lại **không có hai cột `estimated_price` và `quantity`** mà chỉ có `book_title`, `author`, `department`, `reason`.
   - *Đánh giá:* Dữ liệu về đơn giá và số lượng dự kiến mua hiện chỉ tồn tại trong payload gửi lên của lượt duyệt, chưa được lưu trữ bền vững vào bản ghi đề xuất.

---

## 13.4. CÁC GIÁ TRỊ CỐ ĐỊNH (HARDCODED VALUES) NÊN CHUYỂN VÀO BẢNG CẤU HÌNH

Để tăng tính linh hoạt khi Nhà trường thay đổi biểu phí hoặc quy chế, các giá trị sau đang bị gán cứng trong mã nguồn cần được chuyển vào bảng `SystemConfig`:

| Giá trị bị gán cứng | Vị trí xuất hiện trong code | Giá trị hiện tại | Đề xuất giải pháp cấu hình |
| :--- | :--- | :---: | :--- |
| **Lệ phí cấp thẻ / gia hạn thẻ sinh viên** | `apps/accounts/models.py:223`<br>`apps/fines/views.py:384` | `100.000 VNĐ` | Thêm trường `card_issuance_fee` vào bảng `SystemConfig` để quản trị viên có thể điều chỉnh khi nhà trường đổi biểu phí. |
| **Lệ phí xử lý kỹ thuật khi mất sách** | `apps/catalog/models.py:54`<br>`apps/circulation/services.py:390` | `20.000 VNĐ` | Thêm trường `default_processing_fee` vào `SystemConfig` thay vì gán mặc định trên từng đầu sách. |
| **Cửa sổ thời gian miễn phạt No-show khi hủy đặt trước**| `apps/reservations/services.py:233` | `1 giờ` (`hours=1`) | Thêm trường `noshow_cancel_grace_hours` vào cấu hình chính sách đặt trước. |
| **Ngưỡng tự động khóa thẻ do quá hạn** | `apps/accounts/services.py:197` | `7 ngày` | Thêm trường `auto_lock_overdue_days` vào `SystemConfig`. |
| **Ngưỡng tự động khóa thẻ do nợ tiền phạt** | `apps/accounts/services.py:198` | `50.000 VNĐ` | Thêm trường `auto_lock_fine_threshold` vào `SystemConfig`. |
| **Hạn mức kinh phí phân tầng duyệt đề xuất** | `apps/suggestions/views.py:564` | `2.000.000 VNĐ` và `5 bản` | Thêm trường `suggestion_librarian_max_value` và `suggestion_librarian_max_quantity` vào cấu hình. |

---

## 13.5. CÁC QUY TẮC NGHIỆP VỤ CHƯA CÓ KIỂM THỬ TỰ ĐỘNG (UNTESTED RULES)

Mặc dù hệ thống có bộ kiểm thử tự động ấn tượng gồm **139 test cases** bao phủ hầu hết các ràng buộc cốt lõi, vẫn còn một số luồng nghiệp vụ phụ chưa được viết test case tự động:
1. **Gửi thông báo qua Thư điện tử (Email Channel):** Model có hỗ trợ `NotificationChannel.EMAIL`, nhưng toàn bộ các test hiện tại chỉ kiểm tra thông báo nội bộ In-App (`NotificationChannel.IN_APP`), chưa có test case mock gửi email qua máy chủ SMTP.
2. **Luồng Hủy biên bản thanh lý (`cancel_deaccession_batch`):** Chưa có kịch bản test kiểm tra việc hoàn trả các bản sao từ `pending_deaccession` về `available` khi thủ thư hủy dự thảo biên bản thanh lý.
3. **Quy trình Khôi phục Học liệu số sau khi Tạm ngưng (`restore action`):** Chưa có test case kiểm thử chuyển trạng thái từ `disabled` trở lại `published`.

---

## 13.6. TỔNG KẾT KẾT QUẢ XÁC NHẬN TỪ CHỦ QUẢN HỆ THỐNG

| Hạng mục cần xác nhận | Hiện trạng trong code | Phản hồi chính thức từ Chủ quản | Kết luận & Định hướng tài liệu |
| :--- | :--- | :--- | :--- |
| **1. Thuật toán tính ngày hết hạn mượn và ngày nghỉ lễ** | Code cộng số ngày tự nhiên (`localdate() + loan_days`), chưa gọi đối chiếu bảng `Holiday`. | **Xác nhận giữ nguyên ngày lịch tự nhiên như mã nguồn đang chạy.** | Hạn trả chót luôn là 23:59:59 của ngày thứ N theo lịch tự nhiên. Không tự động lùi sang ngày làm việc kế tiếp. Bảng `Holiday` giữ vai trò thông tin tham khảo. |
| **2. Mức phạt đền 200% giá sách khi quá hạn 30 ngày** | `auto_lost_loans.py` phạt gấp đôi giá sách (200%), trong khi chủ động báo mất chỉ phạt 100%. | **Xác nhận đây chỉ là công thức đề xuất nội bộ của đội ngũ phát triển.** | Ghi nhận rõ tính chất kỹ thuật thử nghiệm. Khuyến nghị Nhà trường ban hành văn bản chính thức trước khi áp dụng vào thực tế vận hành. |
