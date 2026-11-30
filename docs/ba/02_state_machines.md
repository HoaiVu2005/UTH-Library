# 8. VÒNG ĐỜI THỰC THỂ VÀ BẢNG CHUYỂN TRẠNG THÁI

Tài liệu này đặc tả chi tiết toàn bộ vòng đời, sơ đồ máy trạng thái (State Machine) và bảng điều kiện chuyển đổi trạng thái của các thực thể cốt lõi trong Hệ thống Quản lý Thư viện UTH.

---

## 8.1. VÒNG ĐỜI BẢN SAO SÁCH VẬT LÝ (`Copy`)

### 1. Sơ đồ trạng thái Bản sao
```mermaid
stateDiagram-v2
    [*] --> AVAILABLE: "Nhập mới từ biên mục / CSV"
    
    AVAILABLE --> BORROWED: "Quét cho bạn đọc mượn"
    AVAILABLE --> RESERVED_HOLD: "Gán giữ cho bạn đọc đặt trước (3 ngày)"
    AVAILABLE --> READING_ROOM: "Chuyển thành sách đọc tại chỗ"
    AVAILABLE --> DAMAGED: "Kiểm kê phát hiện hư hỏng"
    AVAILABLE --> LOST: "Kiểm kê phát hiện thất lạc"
    AVAILABLE --> PENDING_DEACCESSION: "Đưa vào biên bản thanh lý dự thảo"

    BORROWED --> AVAILABLE: "Trả sách đúng hạn & Không có ai chờ"
    BORROWED --> RESERVED_HOLD: "Trả sách & Chuyển cho người chờ kế tiếp"
    BORROWED --> DAMAGED: "Trả sách phát hiện hư hỏng"
    BORROWED --> LOST: "Báo mất sách hoặc quá hạn > 30 ngày"

    RESERVED_HOLD --> BORROWED: "Bạn đọc đến nhận sách đúng hẹn"
    RESERVED_HOLD --> AVAILABLE: "Hết hạn 3 ngày / Hủy đặt trước & Không ai chờ"
    RESERVED_HOLD --> RESERVED_HOLD: "Hết hạn 3 ngày & Chuyển cho người chờ kế tiếp"

    READING_ROOM --> AVAILABLE: "Chuyển về kho mượn về nhà"

    DAMAGED --> AVAILABLE: "Phục chế / Tu bổ đóng bìa hoàn tất"
    DAMAGED --> PENDING_DEACCESSION: "Lập biên bản đề xuất thanh lý"

    PENDING_DEACCESSION --> WITHDRAWN: "Trưởng TV duyệt biên bản (Có QĐ BGH)"
    PENDING_DEACCESSION --> AVAILABLE: "Hủy biên bản thanh lý dự thảo"

    WITHDRAWN --> [*]: "Bảo lưu vĩnh viễn sổ kiểm toán, ẩn khỏi OPAC"
```

### 2. Bảng chuyển trạng thái Bản sao Sách

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-01** | `None` | `available` | Nhập bản sao mới | Mã vạch đúng chuẩn `UTH-[KHOA]-[SỐ]` | Sinh mã vạch Code128, cập nhật vị trí kệ | Thủ thư / Hệ thống CSV |
| **ST-02** | `available` | `borrowed` | Cho mượn trực tiếp | Bạn đọc đủ điều kiện mượn (BR01..BR04) | Tạo phiếu mượn `Loan` mới, ghi nhận hạn trả | Thủ thư tại quầy |
| **ST-03** | `available` | `reserved_hold` | Giữ sách đặt trước | Bạn đọc gửi yêu cầu đặt khi có sách sẵn | Đặt hạn giữ sách `hold_expires_at` (3 ngày) | Bạn đọc / Hệ thống |
| **ST-04** | `borrowed` | `available` | Nhận trả sách nguyên vẹn | Sách nguyên vẹn, không có ai trong hàng chờ | Đóng phiếu mượn, cập nhật `returned_at` | Thủ thư tại quầy |
| **ST-05** | `borrowed` | `reserved_hold` | Nhận trả sách có người chờ | Sách nguyên vẹn, có bạn đọc chờ trong hàng đợi| Gán bản sao cho người đầu hàng, hẹn 3 ngày | Thủ thư / Hệ thống |
| **ST-06** | `borrowed` | `damaged` | Nhận trả sách hư hỏng | Sách bị rách, nát, ố bẩn theo đánh giá thủ thư | Tạo khoản phạt bồi hoàn hư hỏng (% giá bìa) | Thủ thư tại quầy |
| **ST-07** | `borrowed` | `lost` | Báo mất / Quá hạn 30 ngày | Bạn đọc báo mất hoặc quá hạn quá 30 ngày | Tạo phạt đền sách + phí xử lý, khóa thẻ bạn đọc | Thủ thư / Tác vụ tự động |
| **ST-08** | `reserved_hold`| `borrowed` | Xuất mượn sách đã giữ | Đúng bạn đọc đã được giữ sách đến nhận | Chuyển trạng thái yêu cầu đặt trước thành nhận | Thủ thư tại quầy |
| **ST-09** | `reserved_hold`| `available` | Hết hạn giữ sách / Hủy giữ| Quá 3 ngày không đến lấy và không còn ai chờ | Tính 1 điểm vi phạm No-show, giải phóng sách | Tác vụ tự động / Bạn đọc |
| **ST-10** | `reserved_hold`| `reserved_hold`| Chuyển người chờ kế tiếp | Quá 3 ngày không đến lấy và còn người chờ sau | Tính 1 vi phạm No-show, thông báo người mới | Tác vụ tự động |
| **ST-11** | `damaged` | `available` | Hoàn thành phục chế | Bản sao đã được dán bìa, phục hồi đọc được | Ghi chú lịch sử tu bổ, đưa trở lại giá kệ | Thủ thư kho |
| **ST-12** | `damaged` | `pending_deaccession`| Đưa vào biên bản thanh lý| Sách nát không thể phục hồi | Gán `deaccession_batch_id`, khóa mượn | Thủ thư lập đợt |
| **ST-13** | `pending_deaccession`| `withdrawn`| Phê duyệt thanh lý | Bắt buộc có Số QĐ & Ngày ký QĐ của BGH | Khóa vĩnh viễn, ẩn khỏi tra cứu OPAC | Trưởng thư viện / Admin |
| **ST-14** | `pending_deaccession`| `available`| Hủy biên bản thanh lý | Biên bản thanh lý bị hủy khi đang là Dự thảo | Giải phóng bản sao, đưa trở lại lưu thông | Thủ thư lập đợt |

---

## 8.2. VÒNG ĐỜI PHIẾU MƯỢN LƯU THÔNG (`Loan`)

### 1. Sơ đồ trạng thái Phiếu mượn
```mermaid
stateDiagram-v2
    [*] --> ACTIVE: "Thủ thư quét mã vạch cho mượn"
    
    ACTIVE --> ACTIVE: "Gia hạn trực tuyến thành công (+7 ngày)"
    ACTIVE --> RETURNED: "Quét trả sách tại quầy lưu thông"
    ACTIVE --> LOST: "Báo mất sách hoặc tự động quá hạn > 30 ngày"

    RETURNED --> [*]: "Lưu trữ lịch sử mượn trả phục vụ kiểm định AUN-QA"
    LOST --> [*]: "Khóa nghĩa vụ tài chính cho đến khi nộp phạt xong"
```

### 2. Bảng chuyển trạng thái Phiếu mượn

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-15** | `None` | `active` | Thiết lập hợp đồng mượn | Bạn đọc và bản sao thỏa mãn đầy đủ quy chế | Snapshot chính sách mượn (ngày, phạt, đền bù)| Thủ thư tại quầy |
| **ST-16** | `active` | `active` | Gia hạn thời gian mượn | Chưa quá hạn, chưa hết lần gia hạn, không ai chờ| Gia hạn ngày hẹn trả thêm 7 ngày, tăng lần gia hạn| Bạn đọc / Thủ thư |
| **ST-17** | `active` | `returned` | Hoàn tất trả tài liệu | Bản sao được mang đến quầy kiểm tra | Ghi nhận `returned_at`, tính phạt trễ hạn nếu có| Thủ thư tại quầy |
| **ST-18** | `active` | `lost` | Chốt trạng thái mất sách | Bạn đọc xác nhận mất hoặc hệ thống quét trễ 30 ngày| Khóa thẻ bạn đọc, sinh khoản phạt bồi thường | Thủ thư / Tác vụ tự động |

---

## 8.3. VÒNG ĐỜI YÊU CẦU ĐẶT TRƯỚC & CHỜ NHẬN SÁCH (`Reservation`)

### 1. Sơ đồ trạng thái Đặt trước
```mermaid
stateDiagram-v2
    [*] --> READY: "Đặt trước khi kho CÒN sách sẵn sàng"
    [*] --> PENDING: "Đặt trước khi kho HẾT sách (vào hàng chờ)"

    PENDING --> READY: "Bản sao được hoàn trả & đến lượt ưu tiên"
    PENDING --> CANCELLED: "Bạn đọc tự hủy hàng chờ / Bị hủy do vi phạm"

    READY --> FULFILLED: "Bạn đọc đến quầy nhận sách để mượn"
    READY --> EXPIRED: "Quá 3 ngày không đến nhận tại quầy (Tự động)"
    READY --> CANCELLED: "Hủy đặt khi đã giữ tại quầy"

    FULFILLED --> [*]: "Chuyển thành phiếu mượn Active"
    EXPIRED --> [*]: "Ghi nhận 1 điểm vi phạm No-show"
    CANCELLED --> [*]: "Xét vi phạm No-show nếu đã ra quầy quá 1 giờ"
```

### 2. Bảng chuyển trạng thái Yêu cầu Đặt trước

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-19** | `None` | `ready` | Đặt sách giữ quầy ngay | Kho sách còn bản sao sẵn sàng cho mượn về | Gán bản sao, hẹn hạn đến nhận trước 3 ngày | Bạn đọc trên cổng OPAC |
| **ST-20** | `None` | `pending` | Xếp hàng chờ sách về | Kho sách đã hết sạch bản sao có thể mượn về | Gán vị trí `queue_position` ở cuối hàng chờ | Bạn đọc trên cổng OPAC |
| **ST-21** | `pending` | `ready` | Thăng hạng khi có sách | Có sách trả về và bạn đọc đứng đầu đủ tư cách thẻ| Chuyển thành giữ sách quầy, hẹn 3 ngày nhận | Hệ thống tự động |
| **ST-22** | `pending` | `cancelled` | Hủy hàng chờ | Bạn đọc không còn nhu cầu hoặc thẻ bị khóa | Giải phóng thứ tự xếp hàng chờ đợi | Bạn đọc / Hệ thống |
| **ST-23** | `ready` | `fulfilled` | Nhận sách thành công | Bạn đọc đến quầy xuất trình thẻ nhận đúng cuốn đã giữ| Đóng yêu cầu đặt trước, tạo phiếu mượn sách | Thủ thư tại quầy |
| **ST-24** | `ready` | `expired` | Quá hạn nhận sách | Hết 3 ngày lưu quầy mà bạn đọc không đến lấy | Tự động hủy, tính 1 vi phạm No-show cho bạn đọc| Tác vụ nền định kỳ |
| **ST-25** | `ready` | `cancelled` | Hủy giữ sách đã duyệt | Hủy trong 1h hoặc chưa ra quầy -> Miễn phạt; Quá 1h và đã ra quầy -> Phạt 1 No-show | Chuyển sách cho người tiếp theo hoặc về kệ | Bạn đọc / Thủ thư |

---

## 8.4. VÒNG ĐỜI KHOẢN PHẠT VI PHẠM (`Fine`)

### 1. Sơ đồ trạng thái Khoản phạt
```mermaid
stateDiagram-v2
    [*] --> UNPAID: "Phát sinh vi phạm (Quá hạn, Hỏng, Mất)"

    UNPAID --> PARTIAL: "Nộp một phần tiền phạt tại quầy"
    UNPAID --> PAID: "Nộp đủ 100% tiền phạt (Tiền mặt / VietQR)"
    UNPAID --> WAIVED: "Trưởng thư viện phê duyệt miễn phạt"

    PARTIAL --> PARTIAL: "Nộp thêm một phần tiền phạt"
    PARTIAL --> PAID: "Nộp hết phần tiền nợ còn lại"
    PARTIAL --> WAIVED: "Trưởng thư viện miễn phần nợ còn lại"

    PAID --> [*]: "Mở khóa thẻ tự động nếu trước đó bị khóa vì tiền phạt"
    WAIVED --> [*]: "Mở khóa thẻ tự động nếu trước đó bị khóa vì tiền phạt"
```

### 2. Bảng chuyển trạng thái Khoản phạt

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-26** | `None` | `unpaid` | Khởi tạo khoản phạt | Phát sinh trễ hạn, hư hỏng hoặc mất sách | Ghi nhận số tiền nợ, gửi thông báo cho bạn đọc | Hệ thống / Thủ thư |
| **ST-27** | `unpaid` | `partial` | Thu một phần tiền phạt | Số tiền nộp $> 0$ và $<$ tổng nợ khoản phạt | Ghi nhận phiếu thu `FinePayment`, giảm trừ nợ | Thủ thư tại quầy |
| **ST-28** | `unpaid` / `partial` | `paid` | Thanh toán toàn bộ | Nộp đủ số tiền còn lại (tiền mặt / SePay VietQR)| Đóng khoản phạt, tự động mở khóa thẻ nếu hết nợ| Thủ thư / Webhook SePay |
| **ST-29** | `unpaid` / `partial` | `waived` | Phê duyệt miễn giảm | Chỉ Trưởng TV / Admin, bắt buộc ghi lý do | Ghi rõ lý do miễn giảm, tự động mở khóa thẻ | Trưởng thư viện / Admin |

---

## 8.5. VÒNG ĐỜI ĐỀ XUẤT MUA SÁCH (`Suggestion`)

### 1. Sơ đồ trạng thái Đề xuất Sách
```mermaid
stateDiagram-v2
    [*] --> PENDING: "Bạn đọc gửi đề xuất trong đợt khảo sát mở"

    PENDING --> APPROVED: "Thủ thư (< 2tr, < 5 bản) hoặc Admin duyệt"
    PENDING --> REJECTED: "Cán bộ từ chối duyệt (Bắt buộc kèm lý do)"

    APPROVED --> RECEIVED: "Thư viện đã nhập sách về kho lưu thông"

    REJECTED --> [*]: "Thông báo lý do từ chối cho bạn đọc"
    RECEIVED --> [*]: "Thông báo sách đã về cho người đề xuất và người ủng hộ"
```

### 2. Bảng chuyển trạng thái Đề xuất Sách

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-30** | `None` | `pending` | Gửi đề xuất mua sắm | Đợt khảo sát đang mở, sách chưa có trong kho | Tự động tính 1 lượt bình chọn từ chính người gửi | Bạn đọc trên cổng OPAC |
| **ST-31** | `pending` | `approved` | Phê duyệt đề xuất | Tổng kinh phí < 2 triệu (Thủ thư); >= 2 triệu (Admin) | Gửi thông báo phê duyệt tới người đề xuất & người vote | Thủ thư / Admin |
| **ST-32** | `pending` | `rejected` | Từ chối đề xuất | Bắt buộc phải có lý do giải trình từ chối | Gửi thông báo nêu rõ nguyên nhân từ chối | Thủ thư / Admin |
| **ST-33** | `approved` | `received` | Tiếp nhận nhập kho | Sách đã mua sắm hoàn tất và biên mục vào kho OPAC | Gửi thông báo mời bạn đọc đến mượn sách sớm nhất | Thủ thư / Admin |

---

## 8.6. VÒNG ĐỜI BIÊN BẢN THANH LÝ TÀI LIỆU (`DeaccessionBatch`)

### 1. Sơ đồ trạng thái Biên bản Thanh lý
```mermaid
stateDiagram-v2
    [*] --> DRAFT: "Thủ thư chọn sách hỏng/mất -> Tạo biên bản"
    
    DRAFT --> PENDING_APPROVAL: "Thủ thư hoàn thiện danh mục hội đồng -> Gửi duyệt"
    DRAFT --> CANCELLED: "Thủ thư hủy biên bản dự thảo (Trả sách về Available)"

    PENDING_APPROVAL --> CANCELLED: "Trưởng TV hủy biên bản (Trả sách về Available)"
    PENDING_APPROVAL --> REJECTED: "Trưởng TV từ chối duyệt (Nêu rõ lý do)"
    PENDING_APPROVAL --> APPROVED: "Trưởng TV nhập Số QĐ & Ngày ký QĐ của BGH"

    APPROVED --> EXECUTED: "Hội đồng hoàn tất xử lý tài sản ngoài đời thực"

    REJECTED --> [*]: "Trả bản sao về trạng thái ban đầu"
    CANCELLED --> [*]: "Giải phóng bản sao về Available"
    EXECUTED --> [*]: "Lưu trữ hồ sơ vĩnh viễn phục vụ kiểm toán"
```

### 2. Bảng chuyển trạng thái Biên bản Thanh lý

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-34** | `None` | `draft` | Lập dự thảo biên bản | Chọn các bản sao hư hỏng/mất không ai mượn | Khóa bản sao sang trạng thái chờ thanh lý | Thủ thư quản lý kho |
| **ST-35** | `draft` | `pending_approval` | Trình phê duyệt | Danh mục bản sao đã hoàn tất thành viên hội đồng| Khóa quyền sửa danh mục, chuyển hàng chờ duyệt | Thủ thư lập đợt |
| **ST-36** | `draft` | `cancelled` | Hủy dự thảo thanh lý | Thủ thư chỉ được hủy biên bản do chính mình lập | Mở khóa toàn bộ bản sao trở lại trạng thái sẵn sàng| Thủ thư lập đợt |
| **ST-37** | `pending_approval`| `approved` | Duyệt thanh lý chính thức | Người duyệt != người lập; có Số QĐ & Ngày ký BGH | Chuyển toàn bộ bản sao sang đã thanh lý, khóa sổ | Trưởng thư viện / Admin |
| **ST-38** | `pending_approval`| `rejected` | Từ chối duyệt thanh lý | Bắt buộc nhập ý kiến chỉ đạo từ chối | Trả các bản sao về trạng thái hư hỏng ban đầu | Trưởng thư viện / Admin |
| **ST-39** | `approved` | `executed` | Xác nhận tiêu hủy thực tế| Hội đồng hoàn thành tiêu hủy / phân loại bán phế liệu| Hoàn tất đóng hồ sơ lưu trữ kiểm toán | Trưởng thư viện / Admin |

---

## 8.7. VÒNG ĐỜI HỌC LIỆU SỐ & TÀI LIỆU ĐIỆN TỬ (`DigitalDocument`)

### 1. Sơ đồ trạng thái Học liệu Số
```mermaid
stateDiagram-v2
    [*] --> DRAFT: "Tải lên tệp tài liệu PDF & Khởi tạo metadata"

    DRAFT --> PENDING_APPROVAL: "Thủ thư gửi hồ sơ kiểm duyệt"
    DRAFT --> PUBLISHED: "Admin tạo tài liệu và xuất bản trực tiếp"

    PENDING_APPROVAL --> PUBLISHED: "Phê duyệt xuất bản (Tài liệu bản quyền ngoài do Admin duyệt)"
    PENDING_APPROVAL --> REJECTED: "Từ chối duyệt xuất bản (Nêu rõ lý do)"

    PUBLISHED --> DISABLED: "Tạm ngưng phục vụ khi có khiếu nại bản quyền"
    DISABLED --> PUBLISHED: "Khôi phục phục vụ sau khi hiệu chỉnh"
    
    PUBLISHED --> ARCHIVED: "Lưu trữ lịch sử khi có giáo trình phiên bản mới"
    DISABLED --> ARCHIVED: "Lưu trữ lịch sử vĩnh viễn"
```

### 2. Bảng chuyển trạng thái Học liệu Số

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-40** | `None` | `draft` | Tải lên tài liệu mới | Tệp định dạng PDF, dung lượng hợp lệ | Tự động đếm trang theo luồng, lưu phiên bản 1 | Thủ thư / Cán bộ số |
| **ST-41** | `draft` | `pending_approval` | Gửi kiểm duyệt bản quyền | Khai báo đầy đủ nguồn gốc và bản quyền | Khóa biên tập, chuyển hồ sơ chờ cấp trên duyệt | Thủ thư / Cán bộ số |
| **ST-42** | `pending_approval`| `published` | Phê duyệt xuất bản | Tài liệu bên thứ 3 bắt buộc do Admin phê duyệt | Mở quyền đọc trên Cổng Thư viện số UTH | Thủ thư / Admin |
| **ST-43** | `pending_approval`| `rejected` | Từ chối xuất bản | Bắt buộc nhập lý do từ chối kiểm duyệt | Ghi nhật ký kiểm duyệt, thông báo người tạo | Trưởng thư viện / Admin |
| **ST-44** | `published` | `disabled` | Tạm ngưng phục vụ | Phát hiện tranh chấp bản quyền hoặc sai sót nội dung | Thu hồi ngay toàn bộ các phiên đọc đang mở | Thủ thư / Admin |
| **ST-45** | `disabled` | `published` | Khôi phục xuất bản | Đã hoàn tất xử lý giải trình bản quyền/nội dung | Mở lại quyền truy cập cho bạn đọc | Thủ thư / Admin |
| **ST-46** | `published` / `disabled` | `archived` | Chuyển lưu trữ lịch sử | Đã có giáo trình tái bản mới thay thế | Chuyển vào kho lưu trữ, chỉ dùng tham khảo nội bộ| Thủ thư / Admin |

---

## 8.8. VÒNG ĐỜI TÀI KHOẢN & QUYỀN MƯỢN CỦA BẠN ĐỌC (`User`)

### 1. Sơ đồ trạng thái Tài khoản Bạn đọc
```mermaid
stateDiagram-v2
    [*] --> HOAT_DONG: "Cấp thẻ mới (Đồng bộ Đào tạo / Nộp phí)"

    HOAT_DONG --> KHOA_TAM_THOI: "Đăng nhập sai 5 lần liên tiếp"
    KHOA_TAM_THOI --> HOAT_DONG: "Hết 15 phút khóa bảo vệ"

    HOAT_DONG --> KHOA_QUYEN_MUON: "Vi phạm: Sách trễ > 7 ngày HOẶC Nợ phạt > 50k"
    KHOA_QUYEN_MUON --> HOAT_DONG: "Tự động mở khóa khi đã trả sách & nộp phạt"

    HOAT_DONG --> KHOA_NO_SHOW: "Vi phạm 3 lần không nhận sách trong 90 ngày"
    KHOA_NO_SHOW --> HOAT_DONG: "Hết thời gian phạt 30 ngày khóa mượn"

    HOAT_DONG --> KHOA_MAT_SACH: "Sách quá hạn > 30 ngày tự động chuyển mất"
    KHOA_MAT_SACH --> HOAT_DONG: "Tự động mở khóa khi nộp xong phạt đền sách"

    HOAT_DONG --> KHOA_THU_CONG: "Thủ thư chủ động khóa thẻ có lý do"
    KHOA_THU_CONG --> HOAT_DONG: "Thủ thư chủ động mở khóa có lý do giải trình"

    HOAT_DONG --> HET_HAN_THE: "Quá ngày hạn thẻ (card_expiry < Hôm nay)"
    HET_HAN_THE --> HOAT_DONG: "Gia hạn thẻ (Đóng phí 100k gia hạn thêm 1 năm)"
```

### 2. Bảng chuyển trạng thái Tài khoản & Thẻ Bạn đọc

| Mã | Trạng thái nguồn | Trạng thái đích | Tên sự kiện nghiệp vụ | Điều kiện tiên quyết | Hành động kèm theo | Tác nhân kích hoạt |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **ST-47** | `None` | `Hoạt động` | Cấp thẻ bạn đọc mới | Thuộc danh sách Đào tạo hoặc nộp phí cấp thẻ 100k | Cấp mã thẻ Code128, hạn dùng 365 ngày | Thủ thư / Cổng SePay |
| **ST-48** | `Hoạt động` | `Khóa tạm thời` | Đăng nhập sai quá số lần | Sai mật khẩu 5 lần liên tiếp | Khóa đăng nhập 15 phút (`LockReason.LOGIN`) | Hệ thống bảo mật |
| **ST-49** | `Khóa tạm thời` | `Hoạt động` | Hết hạn khóa đăng nhập | Qua 15 phút kể từ thời điểm bị khóa | Tự động đặt lại bộ đếm số lần sai về 0 | Hệ thống tự động |
| **ST-50** | `Hoạt động` | `Khóa quyền mượn` | Vi phạm ngưỡng trễ / nợ phạt| Có sách trễ hạn $> 7$ ngày HOẶC Nợ phạt $> 50.000$đ | Tước quyền mượn sách, gửi thông báo cảnh báo | Hệ thống quét tự động |
| **ST-51** | `Khóa quyền mượn`| `Hoạt động` | Tự động khôi phục thẻ | Đã trả hết sách trễ hạn VÀ Nợ phạt $\le 50.000$đ | Phục hồi quyền mượn sách, gửi thông báo chúc mừng| Hệ thống quét tự động |
| **ST-52** | `Hoạt động` | `Khóa vi phạm giữ sách`| Chế tài No-show giữ sách | Tích lũy 3 lần vi phạm No-show trong 90 ngày | Khóa quyền mượn sách trong thời hạn 30 ngày | Hệ thống quét tự động |
| **ST-53** | `Khóa No-show` | `Hoạt động` | Hết hạn phạt No-show | Đã qua đủ 30 ngày chịu chế tài khóa mượn | Khôi phục quyền mượn sách cho bạn đọc | Hệ thống tự động |
| **ST-54** | `Hoạt động` | `Khóa do mất sách` | Quá hạn chuyển mất sách | Khoản mượn quá hạn trên 30 ngày chưa trả | Tự động phạt đền 200% giá sách, khóa toàn bộ thẻ | Tác vụ tự động |
| **ST-55** | `Khóa mất sách`| `Hoạt động` | Đền bù mất sách hoàn tất | Bạn đọc thanh toán đủ 100% tiền phạt mất sách | Tự động mở khóa thẻ mượn cho bạn đọc | Hệ thống / Thủ thư |
| **ST-56** | `Hoạt động` | `Hết hạn thẻ` | Thẻ hết niên hạn | Ngày hiện tại vượt quá mốc `card_expiry` | Chặn mượn sách mới, chỉ cho phép hoàn trả sách | Thời gian tự nhiên |
| **ST-57** | `Hết hạn thẻ` | `Hoạt động` | Gia hạn thẻ thư viện | Nộp lệ phí gia hạn 100.000đ (tiền mặt / VietQR) | Cộng thêm 365 ngày vào hạn thẻ hiện tại | Thủ thư / Cổng SePay |

