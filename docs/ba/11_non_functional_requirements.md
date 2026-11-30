# 12. YÊU CẦU PHI CHỨC NĂNG (NON-FUNCTIONAL REQUIREMENTS)

Tài liệu này tổng hợp toàn bộ các yêu cầu phi chức năng (Non-Functional Requirements - NFR) được xác thực trực tiếp từ hiện trạng mã nguồn hệ thống (cấu hình settings, middleware, database constraints, bảo mật và thuật toán xử lý). Những mục nào không tìm thấy trong code được ghi nhận rõ là "Chưa triển khai".

---

## 12.1. BẢO MẬT, XÁC THỰC VÀ THỜI HẠN PHIÊN

- **Cơ chế xác thực (Authentication Mechanism):**
  - Hệ thống sử dụng kiến trúc Stateless JSON Web Token (JWT) theo chuẩn giải thuật mã hóa `HS256`.
  - Khóa bí mật ký token được quản lý qua biến môi trường `JWT_SECRET`.
- **Thời hạn hiệu lực của mã thông báo (Token Expiration Lifespan):**
  - **Access Token:** Hết hạn sau đúng **15 phút** (`JWT_ACCESS_EXPIRATION_MINUTES = 15`), chứa thông tin định danh: mã người dùng (`sub`), tên đăng nhập, họ tên, vai trò và mã thẻ bạn đọc.
  - **Refresh Token:** Mã ngẫu nhiên 48-byte URL-safe an toàn mật mã (`secrets.token_urlsafe(48)`), được lưu băm bảo mật SHA-256 (`token_hash`) trong cơ sở dữ liệu.
  - Thời hạn sống tối đa của Refresh Token là **7 ngày** (`JWT_REFRESH_EXPIRATION_DAYS = 7`).
  - Thời hạn không hoạt động / Phiên rảnh (Idle Timeout) là **8 giờ** (`JWT_IDLE_EXPIRATION_HOURS = 8`). Nếu người dùng không có thao tác nào trong 8 giờ, phiên tự động hết hiệu lực.
- **Cơ chế luân chuyển và bảo vệ Refresh Token (Token Rotation & Family Tracking):**
  - Mỗi khi làm mới phiên (`/api/v1/auth/refresh`), token hiện tại bị thu hồi (`revoked_at = now()`) và hệ thống cấp phát một cặp Access & Refresh Token hoàn toàn mới nằm trong cùng một họ phiên (`family_id`).
  - **Cửa sổ ân hạn đồng thời (Grace Period):** Thiết lập khoảng thời gian **60 giây** (`time_since_revocation < 60`). Nếu trình duyệt gửi lại token cũ vừa bị thu hồi trong vòng 60 giây (do mạng chập chờn, F5 liên tục hoặc mở nhiều tab đồng thời trong React StrictMode), hệ thống không chặn mà cấp tiếp phiên làm việc hợp lệ.
  - **Phát hiện tái sử dụng trái phép (Token Reuse Detection):** Nếu token cũ bị tái sử dụng ngoài cửa sổ 60 giây, hệ thống nhận diện đây là hành vi đánh cắp phiên và lập tức thu hồi toàn bộ các Refresh Token cùng họ (`family_id`), bắt buộc đăng nhập lại (`AUTH_REFRESH_REVOKED`).
- **Thu hồi toàn bộ phiên khi đổi mật khẩu:**
  - Khi người dùng đổi mật khẩu thành công (`ChangePasswordView`), hệ thống thực hiện thu hồi ngay lập tức 100% Refresh Token còn hiệu lực của người dùng đó trên tất cả các thiết bị.

---

## 12.2. MÃ HÓA MẬT KHẨU (PASSWORD HASHING)

- Hệ thống áp dụng cấu hình đa tầng thuật toán mã hóa mật khẩu (`PASSWORD_HASHERS`) chuẩn công nghiệp:
  1. `Argon2PasswordHasher`: Thuật toán băm mật khẩu hiện đại nhất đạt chuẩn OWASP (dựa trên thư viện `argon2-cffi`).
  2. `BCryptSHA256PasswordHasher`: Thuật toán băm dự phòng bảo mật cao.
  3. `PBKDF2PasswordHasher`: Thuật toán băm mặc định của Django với số vòng lặp lớn chống tấn công phần cứng GPU.
- Mật khẩu của người dùng không bao giờ được lưu trữ dưới dạng văn bản thô (Plain Text) trong cơ sở dữ liệu.

---

## 12.3. GIỚI HẠN TẦN SUẤT VÀ BẢO VỆ CHỐNG DÒ QUÉT (RATE LIMITING & BRUTE FORCE)

- **Giới hạn tần suất đăng nhập theo địa chỉ IP (IP Rate Limiting):**
  - Triển khai tại hàm `check_ip_rate_limit` (`apps/accounts/services.py:50`):
  - Áp dụng bộ đếm trong Cache với thời gian sống TTL 60 giây theo khóa `login_rate_{ip}`.
  - Khống chế tối đa **5 yêu cầu đăng nhập trong vòng 1 phút** từ một địa chỉ IP. Vượt quá ngưỡng này hệ thống trả về mã lỗi HTTP `429 Too Many Requests` (`RATE_LIMITED`).
- **Khóa tài khoản tạm thời khi đăng nhập sai nhiều lần (Account Lockout):**
  - Hệ thống duy trì trường `failed_login_count` trên từng tài khoản.
  - Nếu nhập sai mật khẩu **5 lần liên tiếp**, tài khoản tự động bị khóa tạm thời trong vòng **15 phút** (`login_lock_minutes = 15`), gán lý do khóa `LockReason.LOGIN`.
  - Hết thời gian 15 phút, tài khoản tự động được phép đăng nhập lại; đăng nhập đúng sẽ đặt lại bộ đếm về 0.

---

## 12.4. KIỂM SOÁT VÀ XÁC THỰC TẬP TIN TẢI LÊN (FILE UPLOAD VALIDATION)

- **Dung lượng tệp tối đa:**
  - Khống chế dung lượng tải lên tối đa là **5 Megabytes** (`upload_max_size = 5242880` bytes) cho ảnh đại diện, ảnh thẻ sinh viên và ảnh bìa sách.
  - Vượt quá dung lượng trả về mã lỗi HTTP `413 Request Entity Too Large` (`FILE_TOO_LARGE`).
- **Kiểm tra định dạng tệp ảnh (MIME Type Validation):**
  - Hệ thống chỉ chấp nhận các định dạng hình ảnh hợp lệ: `image/jpeg`, `image/png`, `image/webp`.
  - Tải lên các định dạng tệp khác bị từ chối với mã lỗi HTTP `415 Unsupported Media Type` (`FILE_TYPE_NOT_ALLOWED`).
- **Xử lý tệp tài liệu số PDF dung lượng lớn (Safe PDF Streaming):**
  - Hàm `extract_pdf_page_count` (`apps/digital_library/views.py:38`) áp dụng kỹ thuật đọc tệp PDF theo từng luồng khối dữ liệu (Chunk size 64KB) với vùng chồng lấn 32-byte để đếm số trang bằng biểu thức chính quy.
  - Tuyệt đối không nạp toàn bộ tệp PDF hàng trăm MB vào bộ nhớ RAM, ngăn chặn hoàn toàn nguy cơ tràn bộ nhớ máy chủ (Out Of Memory - OOM).

---

## 12.5. TOÀN VẸN GIAO DỊCH VÀ XỬ LÝ ĐỒNG THỜI (TRANSACTIONS & CONCURRENCY)

- **Giao dịch nguyên tử (Atomic Database Transactions):**
  - 100% các thao tác thay đổi trạng thái liên quan đến kho sách, mượn/trả, gia hạn, đặt trước, thanh lý và thanh toán tiền phạt đều được bao bọc trong ngữ cảnh `with transaction.atomic()`. Nếu phát sinh bất kỳ lỗi nào giữa chừng, toàn bộ thay đổi dữ liệu đều được Rollback hoàn toàn.
- **Khóa bi quan chống xung đột đồng thời (Pessimistic Locking):**
  - Áp dụng lệnh `select_for_update()` của PostgreSQL trên các dòng dữ liệu trọng yếu:
    - Bảng `copies`: Khóa bản sao khi mượn hoặc giữ sách, loại bỏ 100% nguy cơ 2 thủ thư cùng quét mượn 1 cuốn sách tại một thời điểm (Race Condition).
    - Bảng `loans`: Khóa phiếu mượn khi trả hoặc gia hạn sách.
    - Bảng `reservations`: Khóa hàng đợi khi xét duyệt thăng hạng người chờ.
    - Bảng `barcode_sequences`: Khóa bộ đếm khi sinh dải mã vạch mới.
- **Khóa lạc quan (Optimistic Locking):**
  - Duy trì trường `version` trên thực thể `Copy` để kiểm tra xung đột phiên làm việc trước khi cập nhật.
- **Ràng buộc toàn vẹn mức Cơ sở dữ liệu (Database Constraints):**
  - `unique_active_loan_per_copy`: Ngăn chặn cơ sở dữ liệu tồn tại 2 phiếu mượn Active trên cùng 1 cuốn sách.
  - `unique_active_loan_per_user_book`: Ngăn chặn 1 bạn đọc mượn 2 cuốn của cùng 1 đầu sách.
  - `unique_pending_reservation_per_user_book`: Ngăn chặn 1 bạn đọc đặt trước 2 lần trên cùng 1 đầu sách.
  - `unique_ready_reservation_per_copy`: Ngăn chặn 1 cuốn sách bị gán giữ cho 2 người khác nhau.
  - Check Constraints trên bảng `fines`: Bảo đảm `paid_amount <= amount`, `amount >= 0` và `paid_amount >= 0`.

---

## 12.6. TÌM KIẾM TIẾNG VIỆT VÀ TỐI ƯU HÓA TRUY VẤN (SEARCH & INDEXING)

- **Hỗ trợ tìm kiếm toàn văn tiếng Việt không dấu (Unaccent Search):**
  - Cơ sở dữ liệu PostgreSQL kích hoạt tiện ích mở rộng `unaccent` và `pg_trgm`.
  - Cung cấp khả năng tìm kiếm linh hoạt không phụ thuộc vào dấu tiếng Việt (`title__unaccent__icontains`, `author__name__unaccent__icontains`). Người dùng gõ "giao thong van tai" vẫn tìm thấy "Giao thông Vận tải".
- **Chỉ mục hiệu năng cao (Database Indexes):**
  - Thiết lập B-Tree Indexes trên toàn bộ các trường tìm kiếm và lọc thường xuyên: `card_code`, `barcode`, `status`, `due_at`, `created_at`, `category`, `family_id`.
  - Thiết lập Composite Indexes cho các cặp trường truy vấn kết hợp: `(role, is_active)`, `(user, status)`, `(book, status)`.

---

## 12.7. PHÂN TRANG VÀ ĐỊNH DẠNG DỮ LIỆU (PAGINATION & LOCALIZATION)

- **Chuẩn phân trang (Pagination Standard):**
  - Sử dụng `StandardPagination` trên toàn bộ các API danh sách:
    - Kích thước trang mặc định: **20 bản ghi/trang** (`page_size = 20`).
    - Cho phép tùy biến qua tham số `?page_size=N`.
    - Giới hạn trần tối đa: **100 bản ghi/trang** (`max_page_size = 100`) nhằm bảo vệ máy chủ không bị quá tải bộ nhớ khi truy vấn.
- **Múi giờ chuẩn (Timezone Localization):**
  - Cấu hình chuẩn: `TIME_ZONE = 'Asia/Ho_Chi_Minh'` (UTC+7).
  - Toàn bộ dấu thời gian trong cơ sở dữ liệu được lưu dưới dạng Timezone-aware UTC và tự động chuyển đổi sang giờ địa phương khi hiển thị cho người dùng.
- **Tiền tệ và Ngày tháng:**
  - Tiền tệ: Đồng Việt Nam (VNĐ), lưu trữ dạng số nguyên lớn (`BigIntegerField`), không sử dụng phần thập phân.
  - Ngày tháng hiển thị: Định dạng chuẩn Việt Nam `DD/MM/YYYY` (hoặc `DD/MM/YYYY HH:mm:ss`).

---

## 12.8. NHẬT KÝ VÀ GIÁM SÁT HỆ THỐNG (AUDIT LOGGING)

- **Ghi nhật ký kiểm toán mức ứng dụng (`AuditLog`):**
  - Toàn bộ các thao tác làm thay đổi dữ liệu được hàm `log_action` ghi vết độc lập vào cơ sở dữ liệu:
    - Người thực hiện (`user_id`).
    - Tên hành động (`action`, VD: `BORROW_DIRECT`, `RETURN_LOAN`, `APPROVE_DEACCESSION_BATCH`).
    - Đối tượng tác động (`entity_type` và `entity_id`).
    - Địa chỉ IP người dùng (bóc tách từ header `HTTP_X_FORWARDED_FOR` hoặc `REMOTE_ADDR`).
    - Thiết bị và trình duyệt (`user_agent`).
    - Dữ liệu chi tiết dạng JSON (`detail`).
- **Ghi log máy chủ:**
  - Sử dụng bộ định dạng `JSONLogFormatter` chuẩn hóa đầu ra log hệ thống theo cấu trúc JSON phục vụ tích hợp các công cụ thu thập log tập trung (ELK / CloudWatch).

---

## 12.9. SAO LƯU VÀ PHỤC HỒI DỮ LIỆU (BACKUP & RECOVERY)

- **Hiện trạng trong mã nguồn:**
  - Hệ thống **chưa triển khai tác vụ sao lưu tự động (Automated Database Backup) trong mã nguồn ứng dụng**.
  - *Khuyến nghị BA / Kiến trúc:* Công tác sao lưu dự phòng phải được thiết lập ở tầng cơ sở hạ tầng (DevOps / DBA) thông qua lịch chạy sao lưu tự động `pg_dump` hàng ngày, thiết lập cơ chế Write-Ahead Logging (WAL archiving) hoặc cơ chế cơ sở dữ liệu Read-Replica của PostgreSQL để đảm bảo an toàn dữ liệu học thuật.
