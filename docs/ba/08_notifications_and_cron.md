# 9. THÔNG BÁO VÀ TÁC VỤ TỰ ĐỘNG (NOTIFICATIONS & CRON JOBS)

Tài liệu này tổng hợp toàn bộ danh mục thông báo người dùng, tác vụ chạy nền định kỳ (Cron Commands) và Bảng thông báo lỗi nghiệp vụ nguyên văn được trích xuất trực tiếp từ mã nguồn Hệ thống Quản lý Thư viện UTH.

---

## 9.1. BẢNG DANH MỤC THÔNG BÁO NGƯỜI DÙNG

| Loại thông báo (`type`) | Người nhận | Kênh gửi | Thời điểm phát sinh sự kiện | Nội dung thông báo mẫu | Đường dẫn hành động (`link`) |
| :--- | :--- | :---: | :--- | :--- | :---: |
| `due_soon` | Bạn đọc | In-app | Trước ngày đến hạn trả 2 ngày (`reminder_days=2`), quét tự động lúc 07:00 sáng | *"Sách '{tên_sách}' (Mã vạch: {mã_vạch}) của bạn sẽ đến hạn trả trong {thời_gian} ({ngày_hạn}). Vui lòng gia hạn hoặc chuẩn bị trả sách."* | `/loans` |
| `overdue` | Bạn đọc | In-app | Sách bị quá hạn trả, quét định kỳ hàng ngày (1 lần/ngày/phiếu mượn) | *"Sách '{tên_sách}' (Mã vạch: {mã_vạch}) đã quá hạn {số_ngày} ngày (hạn trả: {ngày_hạn}). Tiền phạt hiện tại ước tính: {tiền_phạt}đ. Vui lòng trả sách ngay để tránh tăng thêm tiền phạt."* | `/loans` |
| `reservation_ready` | Bạn đọc | In-app | Sách đặt trước đã được chuyển về quầy và gán giữ riêng cho bạn đọc | *"Sách '{tên_sách}' đã được thủ thư đem ra Quầy lưu thông. Bạn vui lòng đến nhận trước 23:59 ngày {hạn_nhận} (giữ trong 3 ngày)."* | `/reservations` |
| `card_expiring` | Bạn đọc | In-app | Thẻ bạn đọc còn hạn dưới 30 ngày (`card_expiring_days=30`) | *"Thẻ bạn đọc ({mã_thẻ}) của bạn sẽ hết hạn vào ngày {ngày_hết_hạn}. Vui lòng liên hệ quầy thư viện UTH để làm thủ tục gia hạn thẻ."* | `/profile` |
| `fine_created` | Bạn đọc | In-app | Khi thủ thư xác nhận trả sách trễ hạn, làm hỏng hoặc làm mất sách | *"Bạn có khoản tiền phạt mới #{id_phạt} ({số_tiền}đ) do {lý_do_phạt}. Vui lòng nộp phạt tại quầy hoặc thanh toán qua VietQR."* | `/my-fines` |
| `fine_paid` | Bạn đọc | In-app | Ngân hàng khớp lệnh nộp tiền phạt thành công qua Webhook SePay | *"Khoản phạt #{id_phạt} ({số_tiền}đ) đã được thanh toán thành công qua chuyển khoản ngân hàng (Mã GD: {mã_gd})."* | `/my-fines` |
| `suggestion_result` (Được duyệt) | Người đề xuất & Người vote | In-app | Thủ thư hoặc Admin bấm phê duyệt đề xuất mua sắm tài liệu | *"Đề xuất sách '{tên_sách}' của bạn đã được Thư viện phê duyệt mua sắm! {ghi_chú_thủ_thư}"* | `/suggestions` |
| `suggestion_result` (Từ chối) | Người đề xuất | In-app | Cán bộ từ chối đề xuất mua sắm tài liệu | *"Đề xuất sách '{tên_sách}' của bạn chưa được duyệt trong đợt này. Lý do: {ghi_chú_thủ_thư}"* | `/suggestions` |
| `suggestion_result` (Sách về) | Người đề xuất & Người vote | In-app | Cán bộ xác nhận sách đề xuất đã được mua sắm nhập kho OPAC | *"Sách bạn đề xuất '{tên_sách}' đã được nhập về kho Thư viện UTH! Bạn có thể đến mượn ngay."* | `/books` |
| `suggestion_result` (Mở đợt) | Toàn thể Bạn đọc | In-app | Thư viện mở đợt khảo sát thu thập nguyện vọng mua sách mới | *"Thư viện UTH vừa mở {tên_đợt}! Bạn đọc có thể gửi đề xuất giáo trình và bình chọn sách ngay bây giờ."* | `/suggestions` |
| `overdue` (Kỷ luật No-show) | Bạn đọc | In-app | Bạn đọc vi phạm 3 lần không nhận sách đặt trước trong vòng 90 ngày | *"Quyền mượn sách của bạn đã bị khóa 30 ngày do có 3 lần không đến nhận sách đã đăng ký đúng hẹn."* | `/reservations` |
| `overdue` (Tự động khóa thẻ) | Bạn đọc | In-app | Có sách quá hạn > 7 ngày hoặc nợ phạt > 50.000đ | *"Thẻ bạn đọc bị tạm khóa tự động: Tự động khóa thẻ do có {số_lượng} lượt mượn quá hạn trên 7 ngày."* (hoặc do nợ phạt) | `/loans` |
| `card_expiring` (Mở khóa thẻ) | Bạn đọc | In-app | Bạn đọc hoàn tất trả sách trễ hạn và nộp xong tiền phạt | *"Thẻ bạn đọc đã được tự động mở khóa. Tài khoản đã hoàn tất các nghĩa vụ sách quá hạn và tiền phạt. Quyền mượn sách được khôi phục."* | `/dashboard` |

---

## 9.2. BẢNG TÁC VỤ NỀN ĐỊNH KỲ (CRON JOBS / MANAGEMENT COMMANDS)

| Tên lệnh (Management Command) | Lịch chạy khuyến nghị | Điều kiện lọc đối tượng | Hành động của hệ thống | Tác động nghiệp vụ |
| :--- | :---: | :--- | :--- | :--- |
| `send_due_reminders` | `0 7 * * *`<br>(07:00 hàng ngày) | `Loan.status = 'active'`, `due_soon_notified = False`, `now < due_at <= now + 2 ngày` | Tạo bản ghi thông báo loại `due_soon` kèm khóa chống gửi lặp `due_soon_{loan_id}_{date}`; Đánh dấu `due_soon_notified = True`. | Nhắc bạn đọc chuẩn bị trả sách hoặc thực hiện gia hạn trực tuyến để tránh bị phạt. |
| `send_overdue_notices` | `0 7 * * *`<br>(07:00 hàng ngày) | `Loan.status = 'active'`, `due_at < now`, loại trừ phiếu đã thông báo trong ngày | Tính số ngày trễ `days_late` và tiền phạt ước tính; Gửi thông báo loại `overdue`; Cập nhật `last_overdue_notification_date = today`. | Đôn đốc bạn đọc mang sách đến quầy hoàn trả, minh bạch số tiền phạt lũy kế. |
| `expire_reservations` | `*/30 * * * *`<br>(Mỗi 30 phút) | `Reservation.status = 'ready'`, `hold_expires_at <= now` (quá 3 ngày tại quầy) | Chuyển yêu cầu sang `expired`; Tính 1 lần vi phạm No-show (`no_show_counted=True`); Nếu tích lũy 3 lần trong 90 ngày thì khóa mượn 30 ngày; Chuyển giao sách cho người tiếp theo hoặc về kệ `available`. | Chống tình trạng chiếm giữ sách ảo, giải phóng tài liệu cho các sinh viên khác đang có nhu cầu thực tế. |
| `auto_lost_loans` | `0 1 * * *`<br>(01:00 hàng ngày) | `Loan.status = 'active'`, `due_at < now - 30 ngày` (quá hạn trên 30 ngày) | Chuyển phiếu mượn và bản sao sang `lost`; Tạo phạt quá hạn 30 ngày (60.000đ); Tạo phạt đền sách 200% giá sách + phí xử lý 20.000đ; Khóa tài khoản lý do `unpaid_lost_fine`; Gửi thông báo kỷ luật. | Xử lý tài sản thất thoát lâu ngày, khóa quyền lợi để buộc người vi phạm phải bồi hoàn tài sản cho nhà trường. |
| `auto_suspend_users` | `0 6 * * *`<br>(06:00 hàng ngày) | Bạn đọc `student` và `lecturer` đang hoạt động, không có quyền ngoại lệ còn hạn | Quét kiểm tra vi phạm ngưỡng: nếu có sách trễ > 7 ngày HOẶC nợ phạt > 50.000đ -> Khóa thẻ (`is_locked=True`); Nếu đã khắc phục hết -> Tự động mở khóa thẻ (`is_locked=False`). | Tự động hóa chế tài kỷ luật lưu thông, giảm tải công việc giám sát thủ công cho thủ thư. |
| `notify_card_expiring` | `0 8 * * 1`<br>(08:00 sáng thứ Hai) | Thẻ bạn đọc có `today <= card_expiry <= today + 30 ngày` | Gửi thông báo loại `card_expiring` kèm hạn dùng cụ thể; Chống gửi lặp bằng khóa `card_expiring_{user_id}_{expiry}`. | Giúp sinh viên nắm bắt hạn thẻ để làm thủ tục gia hạn kịp thời trước các kỳ thi và làm đồ án. |

---

## 9.3. BẢNG THÔNG BÁO LỖI NGHIỆP VỤ NGUYÊN VĂN (ERROR CODES & MESSAGES)

Dưới đây là bảng tra cứu toàn bộ các thông điệp thông báo lỗi nghiệp vụ chính xác được trả về từ hệ thống:

| Mã lỗi hệ thống | Mã HTTP | Thông điệp lỗi nguyên văn hiển thị cho người dùng | Điều kiện xuất hiện trong mã nguồn | Quy tắc liên quan |
| :--- | :---: | :--- | :--- | :---: |
| `AUTH_INVALID_CREDENTIALS` | 401 | *"Thông tin đăng nhập không chính xác. Vui lòng kiểm tra lại tên đăng nhập hoặc mật khẩu."* | Sai tên đăng nhập hoặc sai mật khẩu | `BR-04` |
| `AUTH_TOKEN_EXPIRED` | 401 | *"Phiên đăng nhập đã hết hạn. Vui lòng làm mới phiên hoặc đăng nhập lại."* | Access Token hoặc Refresh Token đã quá hạn sống | `BR-06` |
| `AUTH_TOKEN_INVALID` | 401 | *"Mã thông báo không hợp lệ hoặc đã bị thay đổi."* | Token sai chữ ký hoặc Refresh Token không tồn tại | `BR-06` |
| `AUTH_REFRESH_REVOKED` | 401 | *"Phiên đăng nhập đã bị thu hồi vì lý do bảo mật. Vui lòng đăng nhập lại."* | Phát hiện tái sử dụng Refresh Token cũ ngoài 60s | `BR-07` |
| `UNAUTHORIZED` | 401 | *"Yêu cầu đăng nhập để thực hiện chức năng này."* | Truy cập tài nguyên bảo mật mà chưa truyền JWT | `BR-06` |
| `FORBIDDEN` | 403 | *"Bạn không có quyền thực hiện thao tác này."* | Vi phạm ma trận phân quyền vai trò (RBAC) | `BR-55` |
| `USER_LOCKED` | 403 | *"Tài khoản hiện đang bị tạm khóa. Vui lòng liên hệ thủ thư hoặc thử lại sau."* | Tài khoản bị khóa thủ công hoặc khóa theo ngưỡng | `BR-01`, `BR-03`, `BR-31`, `BR-36`, `BR-39`, `BR-40` |
| `USER_EXPIRED` | 403 | *"Thẻ bạn đọc đã hết hạn sử dụng. Vui lòng liên hệ quầy thư viện để gia hạn thẻ."* | Ngày hiện tại vượt quá mốc `card_expiry` | `BR-02` |
| `NOT_FOUND` | 404 | *"Dữ liệu yêu cầu không tồn tại trong hệ thống."* | Không tìm thấy sách, bản sao hoặc phiếu mượn | `BR-44` |
| `USER_NOT_FOUND` | 404 | *"Không tìm thấy người dùng hoặc thẻ bạn đọc tương ứng."* | Quét mã thẻ không có trong cơ sở dữ liệu | `BR-01` |
| `INVALID_BARCODE_FORMAT` | 400 | *"Mã vạch không đúng định dạng chuẩn UTH (UTH-[CHUYÊN_NGÀNH]-[6 SỐ])."* | Quét hoặc nhập mã vạch sai định dạng Regex | `BR-43` |
| `LOAN_LIMIT_REACHED` | 422 | *"Bạn đọc đã đạt giới hạn số sách được mượn/chờ nhận sách tối đa."* | Số sách mượn + giữ vượt quá 5 (SV) hoặc 10 (GV) | `BR-09` |
| `LOAN_HAS_OVERDUE` | 422 | *"Bạn đọc hiện có sách quá hạn chưa trả. Vui lòng trả sách trước khi thực hiện mượn hoặc chờ nhận sách."* | Tồn tại ít nhất 1 cuốn sách đang mượn quá hạn | `BR-10` |
| `LOAN_HAS_UNPAID_FINE` | 422 | *"Bạn đọc có khoản tiền phạt chưa thanh toán. Vui lòng hoàn tất nộp phạt tại quầy."* | Tồn tại khoản phạt chưa nộp (`unpaid`/`partial`) | `BR-11` |
| `RENEWAL_LIMIT_REACHED` | 422 | *"Sách này đã đạt số lần gia hạn tối đa cho phép."* | Đã gia hạn 1 lần trước đó (`renewal_count >= 1`) | `BR-20` |
| `RENEWAL_OVERDUE` | 422 | *"Không thể gia hạn sách khi sách đã bị quá hạn trả."* | Bấm gia hạn khi ngày hiện tại đã quá hạn trả | `BR-19` |
| `RENEWAL_HAS_RESERVATION` | 422 | *"Không thể gia hạn vì đầu sách này đang có bạn đọc khác xếp hàng mượn sách."* | Đầu sách đang có người đặt trước trong hàng đợi | `BR-21` |
| `RESERVATION_LIMIT_REACHED`| 422 | *"Bạn đã đạt giới hạn số lượng mượn sách đang chờ tối đa."* | Đã có 3 (SV) hoặc 5 (GV) yêu cầu đặt trước pending | `BR-25` |
| `RESERVATION_HAS_OVERDUE` | 422 | *"Không thể mượn sách do tài khoản đang có sách quá hạn."* | Đặt trước khi đang có sách mượn quá hạn chưa trả | `BR-10` |
| `RESERVATION_EXPIRED` | 422 | *"Yêu cầu chờ nhận sách này đã hết thời gian hiệu lực."* | Nhận sách đặt trước sau khi đã quá hạn 3 ngày | `BR-30` |
| `COPY_READING_ROOM_ONLY` | 422 | *"Bản sao này chỉ dành để đọc tại chỗ, không thể mượn về nhà hoặc mượn sách."* | Mượn về hoặc đặt trước cuốn sách đọc tại chỗ | `BR-13`, `BR-27` |
| `COPY_NOT_AVAILABLE` | 422 | *"Bản sao hiện không ở trạng thái sẵn sàng để mượn hoặc chờ nhận sách."* | Bản sao đang hỏng, mất hoặc chờ thanh lý | `BR-14` |
| `FINE_AMOUNT_INVALID` | 422 | *"Số tiền phạt không hợp lệ hoặc vượt quá số tiền cần thu."* | Số tiền thu \le 0 hoặc lớn hơn số nợ còn lại | `BR-34`, `BR-37` |
| `FINE_ALREADY_PAID` | 422 | *"Khoản phạt này đã được thanh toán hoặc đã được miễn giảm."* | Nộp phạt hoặc miễn giảm cho khoản đã đóng | `BR-37`, `BR-38` |
| `DAMAGE_NOTE_REQUIRED` | 422 | *"Bắt buộc phải nhập ghi chú giải thích khi thay đổi số tiền đền bù hư hỏng."* | Thủ thư sửa tiền phạt hỏng mà không ghi lý do | `BR-34` |
| `WAIVE_REASON_REQUIRED` | 422 | *"Bắt buộc phải nhập lý do miễn giảm khoản phạt."* | Miễn giảm tiền phạt mà không nhập văn bản giải trình | `BR-38` |
| `COPY_ALREADY_BORROWED` | 409 | *"Bản sao này hiện đang được người khác mượn."* | Quét cuốn sách đang thuộc một phiếu mượn active | `BR-14`, `BR-42` |
| `COPY_HELD_FOR_OTHER` | 409 | *"Bản sao này đang chờ một bạn đọc khác đến nhận để mượn."* | Quét cuốn sách đang được giữ riêng cho bạn đọc khác | `BR-14` |
| `LOAN_DUPLICATE_BOOK` | 409 | *"Bạn đọc đang mượn hoặc đang giữ một bản khác của cùng đầu sách này."* | Mượn hoặc đặt trước 2 bản của cùng 1 đầu sách | `BR-12`, `BR-26` |
| `LOAN_ALREADY_RETURNED` | 409 | *"Phiếu mượn này đã được trả hoặc sách đã được ghi nhận trước đó."* | Quét trả cuốn sách không có phiếu mượn active | `BR-32` |
| `RESERVATION_DUPLICATE` | 409 | *"Bạn đọc đã có một yêu cầu mượn sách hoặc chờ nhận sách cho đầu sách này."* | Gửi 2 yêu cầu đặt trước trên cùng 1 đầu sách | `BR-26` |
| `BOOK_HAS_ACTIVE_LOANS` | 409 | *"Không thể xóa đầu sách do vẫn còn các bản sao đang được mượn hoặc chờ nhận sách."* | Xóa đầu sách đang có người mượn / giữ | `BR-44` |
| `BOOK_HAS_COPIES` | 409 | *"Không thể xóa đầu sách: Tựa sách này đang có bản sao vật lý trên kệ/trong kho lưu thông."* | Xóa đầu sách khi chưa thanh lý hết bản sao | `BR-44` |
| `BOOK_HAS_WITHDRAWN_COPIES`| 409 | *"Không thể xóa đầu sách: Cuốn sách này đã từng lưu thông và có bản sao nằm trong Biên bản thanh lý..."* | Xóa đầu sách đã thanh lý (phải lưu kiểm toán) | `BR-44` |
| `BOOK_HAS_ACTIVE_RESERVATIONS`| 409 | *"Không thể xóa đầu sách: Đang có bạn đọc xếp hàng mượn sách tựa sách này."* | Xóa đầu sách đang có người xếp hàng chờ | `BR-44` |
| `BOOK_HAS_LOAN_HISTORY` | 409 | *"Không thể xóa đầu sách: Tựa sách này đã từng phát sinh giao dịch mượn trả của sinh viên."* | Xóa đầu sách có lịch sử mượn (lưu AUN-QA) | `BR-44` |
| `MAKER_CHECKER_VIOLATION` | 422 | *"Người lập biên bản không được phép tự phê duyệt biên bản thanh lý của chính mình..."* | Người duyệt trùng với người tạo biên bản thanh lý | `BR-46` |
| `RATE_LIMITED` | 429 | *"Quá nhiều yêu cầu gửi liên tục. Vui lòng chờ ít phút và thử lại."* | Gửi quá 5 request/phút từ cùng một IP | `BR-05` |
| `FILE_TOO_LARGE` | 413 | *"Kích thước tập tin vượt quá giới hạn tối đa cho phép (5MB)."* | Tải ảnh bìa, avatar vượt quá 5MB | `BR-55` |
| `FILE_TYPE_NOT_ALLOWED` | 415 | *"Định dạng tập tin không được hỗ trợ. Chỉ chấp nhận các định dạng ảnh JPG, PNG, WebP."* | Tải lên tệp không đúng định dạng cho phép | `BR-55` |
