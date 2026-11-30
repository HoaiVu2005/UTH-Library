# 7. MÔ HÌNH DỮ LIỆU VÀ TỪ ĐIỂN DỮ LIỆU NGHIỆP VỤ

Tài liệu này mô tả chi tiết mô hình thực thể - quan hệ (ERD), từ điển dữ liệu và định nghĩa toàn bộ các giá trị danh mục liệt kê (Enums) của Hệ thống Quản lý Thư viện UTH, được trích xuất trực tiếp từ cấu trúc cơ sở dữ liệu thực tế.

---

## 7.1. SƠ ĐỒ THỰC THỂ - QUAN HỆ (ERD)

```mermaid
erDiagram
    SYSTEM_CONFIG ||--|| POLICY : "cấu hình chung"
    USER ||--o{ REFRESH_TOKEN : "sở hữu"
    USER ||--o{ PAYMENT_TRANSACTION : "nộp tiền"
    USER ||--o| STUDENT_ROSTER : "liên kết hồ sơ đào tạo"
    USER ||--o{ LOAN : "mượn sách"
    USER ||--o{ RESERVATION : "đặt trước"
    USER ||--o{ FINE : "bị phạt"
    USER ||--o{ SUGGESTION : "gửi đề xuất"
    USER ||--o{ SUGGESTION_VOTE : "bình chọn"
    USER ||--o{ NOTIFICATION : "nhận"
    USER ||--o{ AUDIT_LOG : "ghi vết"
    USER ||--o{ DIGITAL_READING_SESSION : "tham gia đọc"

    CATEGORY ||--o{ BOOK : "phân loại"
    CATEGORY ||--|| BARCODE_SEQUENCE : "quản lý dải mã vạch"
    BOOK }o--o{ AUTHOR : "đồng tác giả"
    BOOK ||--o{ COPY : "chứa các bản sao"
    BOOK ||--o{ RESERVATION : "nhận đặt trước"
    BOOK ||--o{ SUGGESTION : "liên kết nếu có"

    DEACCESSION_BATCH ||--o{ COPY : "thanh lý theo lô"

    COPY ||--o{ LOAN : "phát sinh giao dịch mượn"
    COPY ||--o{ RESERVATION : "gán giữ cho bạn đọc"

    LOAN ||--o{ FINE : "phát sinh tiền phạt"
    FINE ||--o{ FINE_PAYMENT : "thanh toán từng phần"

    SUGGESTION_CAMPAIGN ||--o{ SUGGESTION : "thuộc đợt khảo sát"
    SUGGESTION ||--o{ SUGGESTION_VOTE : "nhận ủng hộ"

    DIGITAL_DOCUMENT ||--o{ DIGITAL_DOCUMENT_VERSION : "quản lý các phiên bản"
    DIGITAL_DOCUMENT ||--o{ APPROVAL_LOG : "lịch sử kiểm duyệt"
    DIGITAL_DOCUMENT ||--o| BOOK : "liên kết đầu sách in"
    DIGITAL_DOCUMENT_VERSION ||--o{ DIGITAL_READING_SESSION : "phục vụ đọc"
```

---

## 7.2. TỪ ĐIỂN DỮ LIỆU NGHIỆP VỤ THEO THỰC THỂ

### 1. Thực thể: Người dùng & Bạn đọc (`User`)
*Đại diện cho tất cả các đối tượng tương tác với hệ thống, bao gồm Sinh viên, Giảng viên, Thủ thư và Quản trị viên.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh người dùng nội bộ | Có | Khóa chính tự tăng | Tự sinh |
| `username` | Tên đăng nhập hệ thống (thường trùng MSSV/Mã CB) | Có | Duy nhất, phân biệt hoa thường | Không |
| `password` | Mật khẩu tài khoản đã mã hóa | Có | Thuật toán Argon2/PBKDF2 | Không |
| `full_name` | Họ và tên đầy đủ | Có | Tối đa 255 ký tự | Không |
| `email` | Địa chỉ thư điện tử liên hệ | Không | Định dạng email hợp lệ | `NULL` |
| `phone` | Số điện thoại liên lạc | Không | Tối đa 20 ký tự | `NULL` |
| `avatar` | Đường dẫn ảnh chân dung / ảnh thẻ | Không | Định dạng URL ảnh | `NULL` |
| `dob` | Ngày tháng năm sinh | Không | Ngày sinh thực tế | `NULL` |
| `address` | Địa chỉ cư trú / liên hệ | Không | Tối đa 500 ký tự | `NULL` |
| `role` | Phân loại vai trò trong thư viện | Có | Thuộc danh mục `UserRole` | `student` |
| `card_code` | Mã thẻ thư viện (chuẩn Code128) | Có | Duy nhất trên toàn hệ thống | Không |
| `department` | Khoa / Viện / Phòng ban trực thuộc | Không | Tối đa 255 ký tự | `NULL` |
| `card_expiry` | Ngày hết hạn hiệu lực của thẻ bạn đọc | Không | Kiểm tra điều kiện mượn | `NULL` |
| `is_locked` | Trạng thái khóa tài khoản / khóa thẻ mượn | Có | Boolean | `False` |
| `lock_reason` | Nguyên nhân khóa tài khoản | Không | Thuộc danh mục `LockReason` | `NULL` |
| `locked_until` | Mốc thời gian mở khóa tự động (nếu có) | Không | Dành cho khóa tạm thời | `NULL` |
| `failed_login_count` | Số lần đăng nhập sai mật khẩu liên tiếp | Có | Số nguyên không âm | `0` |
| `last_failed_login_at` | Thời điểm lần đăng nhập thất bại gần nhất | Không | Dấu thời gian | `NULL` |
| `borrow_override_until`| Thời hạn miễn trừ kiểm tra vi phạm để mượn | Không | Cán bộ cấp quyền ngoại lệ | `NULL` |
| `borrow_override_reason`| Lý do cấp quyền mượn ngoại lệ | Không | Văn bản giải trình bắt buộc | `NULL` |
| `must_change_password` | Yêu cầu đổi mật khẩu trong lần đầu đăng nhập | Có | Boolean | `False` |
| `is_active` | Trạng thái hoạt động của tài khoản | Có | Boolean | `True` |
| `deleted_at` | Mốc thời gian xóa mềm tài khoản | Không | Bảo toàn lịch sử lưu thông | `NULL` |

---

### 2. Thực thể: Hồ sơ Sinh viên Đào tạo (`StudentRoster`)
*Dữ liệu sinh viên chính quy được đồng bộ từ Phòng Đào tạo UTH làm căn cứ cấp thẻ thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh hồ sơ sinh viên | Có | Khóa chính tự tăng | Tự sinh |
| `student_code` | Mã số sinh viên (MSSV) | Có | Duy nhất trên toàn trường | Không |
| `full_name` | Họ và tên sinh viên | Có | Tối đa 255 ký tự | Không |
| `department` | Khoa / Viện quản lý đào tạo | Có | Tối đa 255 ký tự | Không |
| `major` | Chuyên ngành học | Không | Tối đa 255 ký tự | `NULL` |
| `class_name` | Lớp sinh hoạt chính quy | Không | Tối đa 100 ký tự | `NULL` |
| `email` | Hòm thư điện tử do trường cấp | Không | Tên miền `@sv.ut.edu.vn` | `NULL` |
| `phone` | Số điện thoại cá nhân | Không | Tối đa 20 ký tự | `NULL` |
| `academic_year`| Niên khóa học tập | Có | Tối đa 50 ký tự | `K22 (2022 - 2026)` |
| `status` | Tình trạng đào tạo của sinh viên | Có | Thuộc danh mục `StudentStatus` | `enrolled` |
| `avatar` | Ảnh chân dung sinh viên chuẩn hồ sơ | Không | Định dạng URL ảnh | `NULL` |
| `is_card_issued` | Đã được kích hoạt thẻ thư viện hay chưa | Có | Boolean | `False` |
| `user_id` | Tài khoản người dùng thư viện liên kết | Không | Khóa ngoại 1-1 tới `User` | `NULL` |

---

### 3. Thực thể: Giao dịch Thu phí & Biên lai (`PaymentTransaction`)
*Lưu trữ biên lai thu phí làm thẻ, gia hạn thẻ và phí dịch vụ tại thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh giao dịch | Có | Khóa chính tự tăng | Tự sinh |
| `transaction_code` | Mã tra cứu giao dịch tài chính | Có | Duy nhất (VD: `PAY-2026-00001`) | Không |
| `receipt_code` | Số biên lai thu phí chính thức | Có | Duy nhất (VD: `RC-2026-00001`) | Không |
| `transaction_type` | Nội dung khoản phí thu | Có | Thuộc danh mục `TransactionType` | `card_issuance` |
| `user_id` | Bạn đọc nộp tiền | Có | Khóa ngoại tới `User` | Không |
| `student_code` | Mã số sinh viên / Mã bạn đọc nộp tiền | Có | Lưu vết đối soát | Không |
| `payer_name` | Họ tên người nộp thực tế | Có | Tối đa 255 ký tự | Không |
| `amount` | Số tiền thu thực tế (VNĐ) | Có | Số nguyên dương | `100.000` |
| `payment_method` | Phương thức thanh toán | Có | Thuộc `PaymentMethod` | `cash` |
| `status` | Trạng thái xử lý giao dịch | Có | Thuộc `TransactionStatus` | `success` |
| `collected_by_id` | Thủ thư hoặc Quản trị viên tiếp nhận tiền | Có | Khóa ngoại tới `User` | Không |
| `collected_at` | Thời điểm thu tiền và xuất biên lai | Có | Dấu thời gian | Thời điểm tạo |
| `note` | Ghi chú hoặc mã đối soát ngân hàng | Không | Văn bản chi tiết giao dịch | `NULL` |

---

### 4. Thực thể: Chuyên ngành & Dãy mã vạch (`Category` & `BarcodeSequence`)
*Quản lý danh mục khoa chuyên ngành và quy tắc sinh mã vạch sách Code128.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `code` | Mã viết tắt chuyên ngành (VD: `CNTT`, `GTVT`) | Có | Duy nhất, viết hoa từ 2 đến 10 ký tự | Không |
| `name` | Tên đầy đủ của Chuyên ngành / Khoa | Có | Duy nhất trên toàn hệ thống | Không |
| `description` | Mô tả phạm vi chuyên môn | Không | Văn bản | `NULL` |
| `display_order` | Thứ tự hiển thị ưu tiên trên cổng tra cứu | Có | Số nguyên không âm | `0` |
| `last_value` *(Sequence)* | Giá trị số thứ tự mã vạch cao nhất đã cấp | Có | Số nguyên không âm, cập nhật có khóa bi quan | `0` |

---

### 5. Thực thể: Đầu sách Thư mục (`Book`)
*Biểu ghi mô tả ấn phẩm xuất bản (tác phẩm) trong kho thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh đầu sách | Có | Khóa chính tự tăng | Tự sinh |
| `isbn` | Mã số tiêu chuẩn quốc tế cho sách (ISBN) | Không | Chuỗi 10 hoặc 13 chữ số | `NULL` |
| `title` | Nhan đề / Tên chính thức của ấn phẩm | Có | Tối đa 500 ký tự | Không |
| `category_id` | Chuyên ngành quản lý đầu sách | Có | Khóa ngoại tới `Category` | Không |
| `publisher` | Nhà xuất bản ấn hành | Không | Tối đa 255 ký tự | `NULL` |
| `year` | Năm xuất bản | Không | Số nguyên 4 chữ số hợp lệ | `NULL` |
| `edition` | Lần tái bản / Phiên bản ấn hành | Không | Tối đa 50 ký tự | `NULL` |
| `price` | Giá bìa chính thức của sách (VNĐ) | Có | Căn cứ bồi hoàn khi mất/hỏng | `100.000` |
| `processing_fee`| Chi phí gia công, dán nhãn, bảo quản (VNĐ)| Có | Căn cứ cộng thêm khi mất sách | `20.000` |
| `language` | Ngôn ngữ thể hiện nội dung | Có | Tối đa 50 ký tự | `Tiếng Việt` |
| `page_count` | Tổng số trang sách | Không | Số nguyên dương | `NULL` |
| `cover_image` | Đường dẫn ảnh bìa sách | Không | Tối đa 500 ký tự | `NULL` |
| `description` | Tóm tắt trích yếu nội dung sách | Không | Văn bản mô tả | `NULL` |
| `keywords` | Từ khóa chỉ mục tìm kiếm | Không | Hỗ trợ tìm kiếm toàn văn | `NULL` |
| `deleted_at` | Mốc thời gian xóa mềm đầu sách | Không | Chỉ cho phép xóa khi chưa có bản sao/lưu thông | `NULL` |

---

### 6. Thực thể: Bản sao Vật lý (`Copy`)
*Từng cuốn sách cụ thể hiện diện trên giá kệ với mã vạch Code128 duy nhất.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh bản sao | Có | Khóa chính tự tăng | Tự sinh |
| `book_id` | Đầu sách mà bản sao này thuộc về | Có | Khóa ngoại tới `Book` | Không |
| `barcode` | Mã vạch định danh dán trên gáy sách | Có | Duy nhất, mẫu `UTH-[MÃ_KHOA]-[6 SỐ]` | Không |
| `shelf_location`| Vị trí sắp đặt trên giá kệ kho sách | Có | Định dạng Phòng/Kệ/Ngăn | `Kệ 01` |
| `status` | Tình trạng lưu thông của bản sao | Có | Thuộc danh mục `CopyStatus` | `available` |
| `reading_room_only`| Ràng buộc chỉ đọc tại chỗ, không cho mượn về | Có | Boolean | `False` |
| `held_for_user_id`| Bạn đọc đang được giữ cuốn sách này | Không | Khóa ngoại tới `User` | `NULL` |
| `hold_expires_at`| Hạn chót giữ sách tại quầy lưu thông | Không | Sau hạn này chuyển người kế tiếp | `NULL` |
| `purchase_price`| Giá mua thực tế vào sổ tài sản (VNĐ) | Không | Số nguyên dương | Giá bìa sách |
| `source` | Nguồn bổ sung tài liệu | Có | Tối đa 100 ký tự | `Trường cấp` |
| `supplier` | Nhà cung cấp / Đơn vị tài trợ | Không | Tối đa 255 ký tự | `NULL` |
| `note` | Ghi chú tình trạng vật lý đặc thù | Không | Văn bản mô tả | `NULL` |
| `deaccession_batch_id`| Đợt thanh lý mà bản sao thuộc về (nếu có)| Không | Khóa ngoại tới `DeaccessionBatch` | `NULL` |
| `version` | Khóa lạc quan kiểm soát xung đột dữ liệu | Có | Tăng tự động khi cập nhật | `1` |
| `deleted_at` | Mốc thời gian xóa mềm bản sao | Không | Phục vụ bảo tồn kiểm toán | `NULL` |

---

### 7. Thực thể: Biên bản Thanh lý Sách (`DeaccessionBatch`)
*Hồ sơ thanh lọc tài liệu thư viện theo quy định Thông tư 02/2020/TT-BVHTTDL.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh biên bản thanh lý | Có | Khóa chính tự tăng | Tự sinh |
| `code` | Số hiệu biên bản thanh lý nội bộ | Có | Duy nhất (VD: `BBTL-2026-001`) | Không |
| `decision_number`| Số quyết định thành lập hội đồng thanh lý | Có | Tối đa 100 ký tự | Không |
| `decision_date` | Ngày ký quyết định thành lập hội đồng | Có | Định dạng ngày tháng | Không |
| `reason` | Lý do thanh lý tài liệu | Có | `damaged`, `lost`, `outdated`, `other` | `damaged` |
| `status` | Trạng thái xử lý biên bản | Có | `draft`, `pending_approval`, `approved`, `executed`, `rejected`, `cancelled` | `draft` |
| `committee` | Danh sách thành viên Hội đồng thẩm định | Không | Văn bản chi tiết chức danh | Không |
| `total_copies` | Tổng số lượng bản sao đưa vào danh mục | Có | Số nguyên không âm | `0` |
| `total_value` | Tổng nguyên giá tài sản thanh lý (VNĐ) | Có | Tổng giá mua các bản sao | `0` |
| `created_by_id` | Thủ thư lập danh mục đề xuất thanh lý | Có | Khóa ngoại tới `User` | Không |
| `approved_by_id`| Trưởng thư viện / Admin phê duyệt | Không | Bắt buộc khác `created_by_id` | `NULL` |
| `approved_at` | Thời điểm phê duyệt biên bản | Không | Dấu thời gian | `NULL` |
| `bgh_decision_number`| Số Quyết định phê duyệt của Ban Giám hiệu | Không | Bắt buộc khi duyệt chính thức | `NULL` |
| `bgh_decision_date` | Ngày ký Quyết định phê duyệt của BGH | Không | Bắt buộc khi duyệt chính thức | `NULL` |
| `bgh_approver_name` | Họ tên người ký thay mặt Ban Giám hiệu | Không | Tối đa 150 ký tự | `NULL` |
| `disposal_method`| Phương thức xử lý vật chất sau thanh lý | Có | Tối đa 100 ký tự | `Tiêu hủy phân loại sinh học` |
| `note` | Ý kiến chỉ đạo hoặc lý do hủy biên bản | Không | Văn bản chi tiết | `NULL` |

---

### 8. Thực thể: Phiếu Mượn Lưu thông (`Loan`)
*Ghi nhận hợp đồng giao dịch mượn một cuốn sách vật lý giữa Thư viện và Bạn đọc.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã phiếu mượn lưu thông | Có | Khóa chính tự tăng | Tự sinh |
| `user_id` | Bạn đọc đứng tên mượn sách | Có | Khóa ngoại tới `User` | Không |
| `copy_id` | Cuốn sách cụ thể được xuất kho | Có | Duy nhất trong số các phiếu đang mượn | Không |
| `book_id` | Đầu sách tương ứng (phi chuẩn hóa kiểm tra trùng)| Có | Mỗi bạn đọc chỉ mượn 1 bản/đầu sách | Không |
| `borrowed_at` | Thời điểm quét mã vạch giao sách | Có | Dấu thời gian | Thời điểm mượn |
| `due_at` | Hạn chót trả sách (mặc định 23:59:59) | Có | Tính theo chính sách tại thời điểm mượn | Không |
| `returned_at` | Thời điểm quét mã nhận lại sách tại quầy | Không | Dấu thời gian thực tế trả | `NULL` |
| `renewal_count` | Số lần đã thực hiện gia hạn thời gian mượn | Có | Giới hạn tối đa theo chính sách | `0` |
| `created_by_id` | Thủ thư thực hiện quét lệnh cho mượn | Không | Khóa ngoại tới `User` | `NULL` |
| `status` | Trạng thái hiện tại của phiếu mượn | Có | Thuộc danh mục `LoanStatus` | `active` |
| `lost_at` | Thời điểm xác nhận sách bị mất | Không | Dấu thời gian | `NULL` |
| `return_condition`| Tình trạng vật lý khi nhận trả sách | Có | Thuộc danh mục `ReturnCondition` | `normal` |
| `handled_by_id` | Thủ thư tiếp nhận xử lý trả sách | Không | Khóa ngoại tới `User` | `NULL` |
| `fine_per_day_snapshot`| Mức phạt trễ hạn áp dụng cho lượt mượn | Có | Snapshot bất biến theo chính sách (VNĐ) | `2.000` |
| `loan_days_snapshot` | Số ngày mượn tiêu chuẩn ban đầu | Có | Snapshot bất biến theo chính sách (ngày) | 14 (SV) / 30 (GV) |
| `renewal_limit_snapshot`| Hạn mức số lần gia hạn được phép | Có | Snapshot bất biến theo chính sách | `1` |
| `book_price_snapshot` | Giá trị đền bù gốc của cuốn sách (VNĐ) | Có | Snapshot giá bìa tại thời điểm mượn | `100.000` |
| `processing_fee_snapshot`| Lệ phí xử lý khi phát sinh sự cố mất (VNĐ) | Có | Snapshot phí gia công | `20.000` |
| `last_overdue_notification_date`| Ngày gần nhất đã gửi thông báo quá hạn | Không | Chống gửi thông báo lặp trong ngày | `NULL` |
| `due_soon_notified`| Đã gửi thông báo nhắc sắp đến hạn hay chưa | Có | Boolean, chống gửi thông báo lặp | `False` |

---

### 9. Thực thể: Đặt trước & Chờ nhận Sách (`Reservation`)
*Quản lý hàng đợi khi sách hết hoặc giữ sách tại quầy lưu thông trong 3 ngày.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã yêu cầu đặt trước | Có | Khóa chính tự tăng | Tự sinh |
| `user_id` | Bạn đọc gửi yêu cầu đặt trước | Có | Khóa ngoại tới `User` | Không |
| `book_id` | Đầu sách mong muốn tiếp cận | Có | Duy nhất 1 yêu cầu pending/đầu sách | Không |
| `copy_id` | Bản sao vật lý được giữ tại quầy | Không | Khóa ngoại tới `Copy` khi chuyển Ready | `NULL` |
| `status` | Trạng thái của yêu cầu | Có | Thuộc danh mục `ReservationStatus` | `pending` |
| `type` | Mục đích tiếp cận tài liệu | Có | Mượn về nhà (`borrow`) hoặc Đọc tại chỗ | `borrow` |
| `ready_at` | Mốc thời gian sách có sẵn tại quầy | Không | Dấu thời gian | `NULL` |
| `hold_expires_at`| Hạn chót đến quầy nhận sách (sau 3 ngày) | Không | Sau thời hạn này sẽ tính vi phạm No-show | `NULL` |
| `queue_position`| Vị trí thứ tự xếp hàng chờ đợi | Có | Số nguyên dương $\ge 1$ | `1` |
| `is_placed_at_desk`| Thủ thư đã chuyển sách ra quầy lưu thông | Có | Căn cứ xét vi phạm No-show khi hủy | `False` |
| `desk_placed_at`| Thời điểm thủ thư đem sách đặt ra quầy | Không | Dấu thời gian | `NULL` |
| `no_show_counted`| Đã bị tính điểm phạt không đến nhận hay chưa | Có | Boolean | `False` |
| `cancel_reason` | Lý do hủy bỏ yêu cầu hoặc lý do hết hạn | Không | Văn bản mô tả | `NULL` |

---

### 10. Thực thể: Khoản phạt & Thanh toán (`Fine` & `FinePayment`)
*Quản lý nghĩa vụ tài chính do vi phạm quy chế mượn trả tài liệu thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã khoản phạt vi phạm | Có | Khóa chính tự tăng | Tự sinh |
| `loan_id` | Phiếu mượn phát sinh vi phạm | Không | Khóa ngoại tới `Loan` | `NULL` |
| `user_id` | Bạn đọc chịu trách nhiệm nộp phạt | Có | Khóa ngoại tới `User` | Không |
| `type` | Tính chất lỗi vi phạm | Có | Thuộc danh mục `FineType` | `overdue` |
| `amount` | Tổng số tiền phạt phải nộp (VNĐ) | Có | Số nguyên $\ge 0$ | Không |
| `paid_amount` | Số tiền đã nộp vào quỹ thư viện (VNĐ) | Có | 0 <= paid_amount <= amount | `0` |
| `status` | Trạng thái hoàn thành nghĩa vụ nộp phạt | Có | Thuộc danh mục `FineStatus` | `unpaid` |
| `damage_level` | Mức độ tổn hại vật chất của sách | Không | Thuộc danh mục `DamageLevel` | `NULL` |
| `note` | Ghi chú diễn giải chi tiết vi phạm | Không | Bắt buộc khi thủ thư sửa đổi mức phạt | `NULL` |
| `waive_reason` | Lý do được Ban Giám đốc / Admin miễn phạt | Không | Bắt buộc khi thực hiện miễn giảm | `NULL` |
| `waived_by_id` | Cán bộ lãnh đạo phê duyệt miễn giảm | Không | Khóa ngoại tới `User` (Chỉ Admin) | `NULL` |
| `amount` *(Payment)*| Số tiền thanh toán trong lần thu (VNĐ) | Có | Khóa ngoại từ `FinePayment`, số tiền $> 0$| Không |
| `collected_by_id`| Thủ thư thu tiền hoặc Bạn đọc chuyển khoản | Có | Khóa ngoại tới `User` | Không |

---

### 11. Thực thể: Đề xuất Sách & Bình chọn (`Suggestion`, `Campaign`, `Vote`)
*Thu thập nhu cầu tài liệu từ Giảng viên, Sinh viên để xây dựng kế hoạch mua sắm.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `title` *(Campaign)*| Tên đợt khảo sát thu thập đề xuất | Có | Tối đa 255 ký tự | Không |
| `start_date` / `end_date`| Khung thời gian mở đợt khảo sát | Có | Định dạng ngày tháng, tự đóng khi hết hạn | Không |
| `status` *(Campaign)*| Trạng thái tiếp nhận ý kiến của đợt | Có | Thuộc danh mục `CampaignStatus` | `open` |
| `book_title` *(Sugg)* | Nhan đề tác phẩm đề xuất mua sắm | Có | Tối đa 500 ký tự, không trùng sách đã có | Không |
| `author` *(Sugg)* | Tên tác giả ấn phẩm | Không | Tối đa 255 ký tự | `NULL` |
| `department` *(Sugg)*| Khoa / Ngành đề xuất phục vụ giảng dạy | Không | Tối đa 150 ký tự | `NULL` |
| `reason` *(Sugg)* | Giải trình tính cần thiết của tài liệu | Có | Văn bản chi tiết | Không |
| `status` *(Sugg)* | Kết quả thẩm định của Thư viện | Có | Thuộc danh mục `SuggestionStatus` | `pending` |
| `review_note` *(Sugg)*| Ý kiến phản hồi / Lý do từ chối của thủ thư | Không | Bắt buộc khi từ chối đề xuất | `NULL` |
| `reviewed_by_id`| Cán bộ thẩm định duyệt đề xuất | Không | Thủ thư (< 2 triệu) / Admin (>= 2 triệu)| `NULL` |
| `votes` *(Vote)* | Số lượt bạn đọc khác đồng tình ủng hộ | Có | Tự động tăng khi bạn đọc bấm (+1) | `1` |

---

### 12. Thực thể: Học liệu Số & Phiên đọc An toàn (`DigitalDocument` & `Session`)
*Quản lý và phục vụ tài liệu số trực tuyến chống sao chép trái phép.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh tài liệu số | Có | Khóa chính tự tăng | Tự sinh |
| `title` | Tên đề tài, luận văn hoặc tên giáo trình điện tử | Có | Tối đa 500 ký tự | Không |
| `document_type` | Loại hình tài liệu số | Có | Thuộc danh mục `DocumentType` (10 loại) | `learning_material`|
| `status` | Trạng thái phát hành | Có | Thuộc danh mục `DocumentStatus` | `draft` |
| `access_scope` | Phạm vi đối tượng được phép truy cập | Có | Thuộc danh mục `AccessScope` | `all_university` |
| `allowed_departments`| Danh sách khoa được phép tiếp cận tài liệu | Có | Mảng JSON các mã khoa | `[]` |
| `allowed_majors` | Danh sách chuyên ngành được phép đọc | Có | Mảng JSON các mã ngành | `[]` |
| `require_active_card`| Ràng buộc bạn đọc phải có thẻ thư viện còn hạn| Có | Boolean | `False` |
| `allow_download` | Cho phép tải tập tin PDF gốc về máy tính | Có | Mặc định cấm tải để bảo vệ bản quyền | `False` |
| `session_code` *(Session)*| Mã phiên đọc bảo mật (VD: `SES-20261128-ABC`)| Có | Duy nhất trên hệ thống | Tự sinh |
| `current_page` | Trang sách bạn đọc đang mở xem dở dang | Có | Số nguyên dương | `1` |
| `max_page_reached`| Trang sách sâu nhất bạn đọc đã xem tới | Có | Phục vụ kiểm định học thuật AUN-QA | `1` |
| `total_reading_seconds`| Tổng thời gian tương tác đọc tài liệu (giây) | Có | Tích lũy qua nhịp tim định kỳ (Heartbeat)| `0` |
| `expires_at` *(Session)*| Thời điểm hết hạn hiệu lực của phiên đọc | Có | Có giá trị trong 4 giờ liên tục | Sau 4 giờ |

---

### 13. Thực thể: Tham số Cấu hình & Chính sách Thư viện (`SystemConfig` & `Policy`)
*Bảng cấu hình đơn bản (`id=1`) và bảng phân quyền hạn ngạch mượn trả theo nhóm đối tượng.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `overdue_grace_days`| Số ngày ân hạn sau ngày hết hạn chưa tính tiền | Có | Số nguyên không âm | `0` (Không ân hạn) |
| `overdue_lost_days` | Số ngày quá hạn tự động chuyển thành sách mất | Có | Quá thời gian này đền 200% giá sách | `30` ngày |
| `reminder_days` | Số ngày gửi thông báo trước khi đến hạn trả | Có | Gửi nhắc nhở tự động qua ứng dụng | `2` ngày trước |
| `card_expiring_days`| Số ngày gửi cảnh báo thẻ thư viện sắp hết hạn | Có | Gửi nhắc nhở gia hạn thẻ | `30` ngày trước |
| `noshow_limit` | Giới hạn số lần vi phạm không nhận sách đặt trước| Có | Đạt ngưỡng này sẽ bị khóa quyền mượn | `3` lần |
| `noshow_window_days`| Khung thời gian theo dõi cộng dồn vi phạm no-show| Có | Tính lùi từ thời điểm hiện tại | `90` ngày |
| `noshow_lock_days` | Thời gian áp dụng chế tài khóa quyền mượn sách | Có | Thời gian bị tước quyền mượn | `30` ngày |
| `login_max_attempts`| Số lần đăng nhập sai tối đa trước khi khóa tài khoản| Có | Chống tấn công dò mật khẩu Brute-force | `5` lần |
| `login_lock_minutes`| Thời gian tạm khóa chức năng đăng nhập | Có | Khóa tài khoản tạm thời | `15` phút |
| `upload_max_size` | Dung lượng tập tin tải lên tối đa cho phép | Có | Tính theo đơn vị Bytes | `5.242.880` (5MB) |
| `role` *(Policy)* | Nhóm đối tượng thụ hưởng chính sách | Có | Sinh viên (`student`) hoặc Giảng viên (`lecturer`)| Không |
| `max_loans` *(Policy)*| Số lượng đầu sách tối đa được mượn cùng một lúc | Có | Quy định trần hạn mức | 5 (SV) / 10 (GV) |
| `loan_days` *(Policy)*| Thời gian mượn tiêu chuẩn cho một lượt xuất kho | Có | Quy định chu kỳ mượn | 14 (SV) / 30 (GV) |
| `renewal_limit` | Số lần tối đa được phép xin gia hạn thời gian | Có | Giới hạn số lần quay vòng | `1` lần |
| `renewal_days` | Số ngày cộng thêm vào hạn trả khi gia hạn hợp lệ | Có | Số ngày gia hạn thêm | `7` ngày |
| `fine_per_day` | Số tiền phạt tính trên mỗi ngày quá hạn một cuốn| Có | Căn cứ phạt chậm nộp (VNĐ/ngày/cuốn) | `2.000` VNĐ |
| `hold_days` | Số ngày thư viện giữ cuốn sách chờ bạn đọc đến lấy| Có | Thời hạn giữ sách tại quầy lưu thông | `3` ngày |
| `max_reservations_pending`| Hạn ngạch số cuốn sách được xếp hàng đặt trước | Có | Số lượng đặt trước đang chờ tối đa | 3 (SV) / 5 (GV) |
| `damage_light_pct` | Tỷ lệ bồi thường thiệt hại đối với sách hỏng nhẹ | Có | % tính trên giá bìa sách | `20%` |
| `damage_medium_pct`| Tỷ lệ bồi thường thiệt hại đối với sách hỏng vừa | Có | % tính trên giá bìa sách | `50%` |
| `damage_heavy_pct` | Tỷ lệ bồi thường thiệt hại đối với sách hỏng nặng | Có | % tính trên giá bìa sách | `80%` |

---

## 7.3. TỪ ĐIỂN DANH MỤC GIÁ TRỊ LIỆT KÊ (ENUMS)

### 1. Vai trò Người dùng (`UserRole`)
- `student`: **Sinh viên chính quy** — Bạn đọc tiêu chuẩn, hạn mức mượn 5 cuốn trong 14 ngày.
- `lecturer`: **Giảng viên & Nhà nghiên cứu** — Bạn đọc ưu tiên học thuật, hạn mức 10 cuốn trong 30 ngày.
- `librarian`: **Thủ thư quầy lưu thông** — Cán bộ vận hành mượn trả, biên mục, lập biên bản thanh lý và kiểm kê.
- `admin`: **Trưởng thư viện / Quản trị viên** — Phê duyệt thanh lý, xóa sách, miễn phạt, quản trị hệ thống.

### 2. Tình trạng Bản sao Sách (`CopyStatus`)
- `available`: **Sẵn sàng** — Sách đang nằm trên giá kệ, sẵn sàng phục vụ mượn về nhà hoặc đọc tại chỗ.
- `borrowed`: **Đang mượn** — Cuốn sách đang do bạn đọc nắm giữ lưu thông bên ngoài thư viện.
- `reserved_hold`: **Chờ nhận để mượn** — Cuốn sách đã được đem ra quầy lưu thông và đang giữ riêng cho bạn đọc đặt trước (tối đa 3 ngày).
- `reading_room`: **Đọc tại chỗ** — Ấn phẩm đặc biệt, giáo trình mẫu chỉ được đọc trong phòng đọc thư viện.
- `damaged`: **Bị hỏng** — Bản sao bị rách bìa, nhòe mực, bung gáy; đang chờ phục chế hoặc lập biên bản thanh lý.
- `lost`: **Đã mất** — Bản sao được ghi nhận mất mát do bạn đọc làm mất hoặc mất khi kiểm kê kho.
- `pending_deaccession`: **Chờ thanh lý** — Đã đưa vào danh mục biên bản thanh lý dự thảo, khóa không cho mượn.
- `withdrawn`: **Đã thanh lý** — Đã được Ban Giám hiệu ký duyệt thanh lý; ẩn khỏi tra cứu nhưng lưu sổ kiểm toán.

### 3. Trạng thái Phiếu Mượn (`LoanStatus`)
- `active`: **Đang mượn** — Giao dịch mượn đang diễn ra, sách chưa được hoàn trả về quầy.
- `returned`: **Đã trả** — Bạn đọc đã mang sách đến quầy và được thủ thư quét mã xác nhận tiếp nhận.
- `lost`: **Đã báo mất** — Bạn đọc hoặc hệ thống xác nhận không thể hoàn trả sách vật lý, chuyển sang nộp phạt đền bù.

### 4. Tình trạng Sách khi Hoàn trả (`ReturnCondition`)
- `normal`: **Bình thường** — Sách nguyên vẹn, trang ruột sạch đẹp, không phát sinh chi phí bồi hoàn.
- `damaged`: **Hư hỏng** — Sách bị tổn hại cơ học/hóa học, phát sinh khoản phạt bồi thường theo % giá bìa.
- `lost`: **Mất sách** — Bạn đọc làm mất sách, phát sinh khoản phạt đền giá bìa và chi phí xử lý.

### 5. Mức độ Tổn hại Sách (`DamageLevel`)
- `light`: **Hỏng nhẹ** — Quăn góc mép, ố bẩn nhẹ mép trang, bồi hoàn 20% giá trị sách.
- `medium`: **Hỏng vừa** — Rách vài trang không ảnh hưởng chữ, gãy gáy nhẹ, bồi hoàn 50% giá trị sách.
- `heavy`: **Hỏng nặng** — Ướt toàn bộ, mất trang nội dung, rách nát bìa ruột, bồi hoàn 80% giá trị sách.

### 6. Trạng thái Yêu cầu Đặt trước (`ReservationStatus`)
- `pending`: **Chờ có sách** — Toàn bộ bản sao đang được người khác mượn; bạn đọc xếp hàng chờ người khác trả.
- `ready`: **Sẵn sàng để nhận** — Đã có sách sẵn sàng tại quầy; hệ thống giữ riêng trong vòng 3 ngày.
- `fulfilled`: **Đã nhận sách** — Bạn đọc đã đến quầy nhận sách và hoàn tất thủ tục lập phiếu mượn.
- `expired`: **Hết hạn nhận sách** — Bạn đọc không đến nhận sau 3 ngày; hủy lượt giữ và tính 1 lần vi phạm No-show.
- `cancelled`: **Đã hủy** — Bạn đọc tự bấm hủy hoặc bị hủy tự động do tài khoản vi phạm quy chế.

### 7. Phân loại Khoản phạt (`FineType`)
- `overdue`: **Phạt trễ hạn** — Tiền phạt tính lũy tiến theo số ngày trả chậm sau ngày hết hạn mượn.
- `damage`: **Bồi thường hư hỏng** — Tiền phạt đền bù do làm rách nát, hư hại tài sản thư viện.
- `lost`: **Bồi thường mất sách** — Tiền bồi hoàn tài sản thư viện bao gồm giá sách và chi phí gia công.

### 8. Trạng thái Khoản phạt (`FineStatus`)
- `unpaid`: **Chưa thanh toán** — Khoản tiền phạt chưa được nộp đồng nào vào quỹ thư viện.
- `partial`: **Thanh toán một phần** — Bạn đọc đã nộp một phần tiền phạt tại quầy, vẫn còn nợ đọng.
- `paid`: **Đã thanh toán đủ** — Bạn đọc đã hoàn tất 100% nghĩa vụ nộp phạt (tiền mặt hoặc chuyển khoản).
- `waived`: **Được miễn giảm** — Trưởng thư viện / Admin phê duyệt miễn thu tiền có lý do chính đáng.

### 9. Nguyên nhân Khóa Tài khoản (`LockReason`)
- `manual`: **Khóa thủ công** — Thủ thư hoặc Quản trị viên chủ động khóa bằng tay theo yêu cầu nghiệp vụ.
- `login`: **Khóa do đăng nhập sai** — Nhập sai mật khẩu liên tiếp 5 lần; hệ thống tạm khóa bảo vệ 15 phút.
- `unpaid_lost_fine`: **Khóa do mất sách chưa bồi thường** — Quá hạn quá 30 ngày chuyển thành mất sách.
- `overdue_threshold`: **Khóa do có sách quá hạn > 7 ngày** — Hệ thống tự động tước quyền mượn để đôn đốc thu hồi.
- `unpaid_fine_threshold`: **Khóa do nợ phạt vượt ngưỡng** — Tổng nợ tiền phạt chưa nộp $> 50.000$ VNĐ.
- `no_show_threshold`: **Khóa do vi phạm giữ sách** — Có 3 lần không đến nhận sách đặt trước trong vòng 90 ngày.

### 10. Loại Học liệu Số (`DocumentType`)
Bao gồm 10 loại hình: `ebook` (Sách điện tử), `textbook` (Giáo trình), `thesis` (Khóa luận tốt nghiệp), `capstone` (Đồ án tốt nghiệp), `project` (Đồ án môn học), `internship_report` (Báo cáo thực tập), `research_project` (Đề tài NCKH), `journal_paper` (Bài báo khoa học), `lecture_slide` (Slide bài giảng), `learning_material` (Tài liệu học tập & tham khảo).

### 11. Trạng thái Kiểm duyệt Học liệu Số (`DocumentStatus`)
- `draft`: **Bản nháp** — Tài liệu do cán bộ/giảng viên tải lên, chưa gửi kiểm duyệt.
- `pending_approval`: **Chờ phê duyệt** — Đã gửi hồ sơ lên Admin để thẩm định bản quyền và nội dung.
- `published`: **Đã xuất bản** — Đã phát hành chính thức lên Cổng thư viện số cho bạn đọc học tập.
- `rejected`: **Từ chối duyệt** — Không đạt tiêu chuẩn học thuật hoặc có tranh chấp bản quyền; nêu rõ lý do.
- `disabled`: **Tạm ngưng phục vụ** — Thu hồi tạm thời khi có yêu cầu kiểm tra hoặc hiệu chỉnh tài liệu.
- `archived`: **Lưu trữ lịch sử** — Chuyển vào kho lưu trữ nội bộ, không còn phục vụ rộng rãi.

