# 4. SƠ ĐỒ VÀ ĐẶC TẢ USE CASE CHI TIẾT

Tài liệu này cung cấp Sơ đồ Use Case tổng thể và các bản Đặc tả chi tiết cho toàn bộ các trường hợp sử dụng (Use Cases) trọng yếu của Hệ thống Quản lý Thư viện UTH.

---

## 4.1. SƠ ĐỒ USE CASE TỔNG THỂ (MERMAID)

```mermaid
flowchart LR
    %% Subgraphs tác nhân
    subgraph KHACH["Khách vãng lai"]
        A_GUEST["Khách"]
    end

    subgraph BANDO["Bạn đọc Thư viện"]
        A_PATRON["Bạn đọc"]
        A_STU["Sinh viên"]
        A_LEC["Giảng viên"]
        A_STU --> A_PATRON
        A_LEC --> A_PATRON
    end

    subgraph CANBO["Cán bộ Vận hành"]
        A_STAFF["Cán bộ"]
        A_LIB["Thủ thư"]
        A_ADM["Trưởng TV / Admin"]
        A_LIB --> A_STAFF
        A_ADM --> A_STAFF
    end

    subgraph HE_THONG["Hệ thống Tự động"]
        A_SYS["Tiến trình nền / Webhook"]
    end

    %% Subgraphs Hệ thống chức năng
    subgraph HE_THONG_THU_VIEN["Hệ thống Quản lý Thư viện UTH"]
        subgraph UC_AUTH["Xác thực & Thẻ"]
            UC01["UC-01: Đăng nhập hệ thống"]
            UC02["UC-02: Cấp thẻ bạn đọc mới"]
            UC20["UC-20: Cấp quyền mượn ngoại lệ"]
        end

        subgraph UC_CAT["Biên mục & Tra cứu"]
            UC03["UC-03: Tra cứu tài liệu (OPAC)"]
            UC13["UC-13: Lập biên bản thanh lý (TT02)"]
            UC14["UC-14: Phê duyệt thanh lý (Maker-Checker)"]
        end

        subgraph UC_CIRC["Lưu thông Mượn - Trả"]
            UC04["UC-04: Mượn sách trực tiếp tại quầy"]
            UC05["UC-05: Mượn từ sách giữ đặt trước"]
            UC06["UC-06: Trả sách & Đánh giá hư hại"]
            UC07["UC-07: Gia hạn sách trực tuyến"]
        end

        subgraph UC_RESV["Đặt trước & Hàng chờ"]
            UC08["UC-08: Đặt trước tài liệu"]
            UC09["UC-09: Hủy yêu cầu đặt trước"]
        end

        subgraph UC_FINE["Tiền phạt & Tài chính"]
            UC10["UC-10: Thu tiền phạt tại quầy"]
            UC11["UC-11: Thanh toán SePay VietQR"]
            UC12["UC-12: Miễn giảm phạt (Admin)"]
        end

        subgraph UC_SUGG["Đề xuất Mua sách"]
            UC15["UC-15: Gửi đề xuất mua sách"]
            UC16["UC-16: Bình chọn nguyện vọng (+1)"]
            UC17["UC-17: Phê duyệt đề xuất mua"]
        end

        subgraph UC_DIGI["Thư viện số & DRM"]
            UC18["UC-18: Xuất bản học liệu số"]
            UC19["UC-19: Đọc tài liệu số có Watermark"]
        end

        subgraph UC_REPT["Báo cáo & Thống kê"]
            UC21["UC-21: Xuất báo cáo lưu thông Excel"]
        end
    end

    %% Quan hệ giữa tác nhân và Use Case
    A_GUEST --> UC03
    A_PATRON --> UC01
    A_PATRON --> UC03
    A_PATRON --> UC07
    A_PATRON --> UC08
    A_PATRON --> UC09
    A_PATRON --> UC11
    A_PATRON --> UC15
    A_PATRON --> UC16
    A_PATRON --> UC19

    A_STAFF --> UC01
    A_STAFF --> UC02
    A_STAFF --> UC04
    A_STAFF --> UC05
    A_STAFF --> UC06
    A_STAFF --> UC10
    A_STAFF --> UC13
    A_STAFF --> UC18
    A_STAFF --> UC20
    A_STAFF --> UC21

    A_LIB --> UC17
    A_ADM --> UC12
    A_ADM --> UC14
    A_ADM --> UC17

    A_SYS --> UC11
```

---

## 4.2. DANH MỤC USE CASE HỆ THỐNG

| Mã Use Case | Tên Use Case | Tác nhân chính | Module nghiệp vụ |
| :---: | :--- | :--- | :--- |
| **UC-01** | Đăng nhập hệ thống | Bạn đọc, Thủ thư, Admin | Xác thực & Phân quyền |
| **UC-02** | Cấp thẻ bạn đọc mới từ danh sách đào tạo | Thủ thư, Admin | Tài khoản & Thẻ bạn đọc |
| **UC-03** | Tra cứu tài liệu trên Cổng thông tin (OPAC) | Mọi tác nhân | Biên mục & Tìm kiếm |
| **UC-04** | Mượn sách trực tiếp tại Quầy lưu thông | Thủ thư, Admin | Lưu thông Mượn - Trả |
| **UC-05** | Mượn sách từ danh sách Đặt trước đã sẵn sàng | Thủ thư, Admin | Lưu thông Mượn - Trả |
| **UC-06** | Trả sách và Đánh giá tình trạng tại quầy | Thủ thư, Admin | Lưu thông Mượn - Trả |
| **UC-07** | Gia hạn thời hạn mượn sách trực tuyến | Sinh viên, Giảng viên | Gia hạn tài liệu |
| **UC-08** | Đặt trước tài liệu (Khi còn sách & Khi hết sách) | Sinh viên, Giảng viên | Đặt trước & Hàng chờ |
| **UC-09** | Hủy yêu cầu đặt trước sách | Sinh viên, Giảng viên | Đặt trước & Hàng chờ |
| **UC-10** | Thu tiền phạt vi phạm tại quầy | Thủ thư, Admin | Xử lý Vi phạm & Tiền phạt |
| **UC-11** | Nộp phạt và đóng phí qua Cổng SePay (VietQR) | Bạn đọc, Hệ thống Webhook | Xử lý Vi phạm & Tiền phạt |
| **UC-12** | Miễn giảm tiền phạt vi phạm (Dành riêng Admin) | Trưởng thư viện / Admin | Xử lý Vi phạm & Tiền phạt |
| **UC-13** | Lập dự thảo biên bản thanh lý tài liệu (Thông tư 02) | Thủ thư, Admin | Quản lý Thanh lý Sách |
| **UC-14** | Phê duyệt biên bản thanh lý tài liệu | Trưởng thư viện / Admin | Quản lý Thanh lý Sách |
| **UC-15** | Gửi đề xuất mua sắm tài liệu mới | Sinh viên, Giảng viên | Đề xuất mua sách |
| **UC-16** | Bình chọn (+1) nguyện vọng bổ sung tài liệu | Sinh viên, Giảng viên | Đề xuất mua sách |
| **UC-17** | Phê duyệt đề xuất mua sắm tài liệu (Triển khai một phần) | Thủ thư, Admin | Đề xuất mua sách |
| **UC-18** | Xuất bản và Phân quyền truy cập học liệu số | Thủ thư, Admin | Thư viện số & Học liệu |
| **UC-19** | Khởi tạo phiên đọc học liệu số có Watermark DRM | Sinh viên, Giảng viên | Thư viện số & Học liệu |
| **UC-20** | Cấp quyền mượn ngoại lệ có giải trình | Thủ thư, Admin | Lưu thông Mượn - Trả |
| **UC-21** | Xuất báo cáo lưu thông thư viện ra tập tin Excel | Thủ thư, Admin | Báo cáo & Thống kê |

---

## 4.3. ĐẶC TẢ CHI TIẾT TỪNG USE CASE

---

### UC-01: Đăng nhập hệ thống
- **Tác nhân:** Bạn đọc (Sinh viên, Giảng viên), Thủ thư, Quản trị viên.
- **Mục tiêu:** Xác thực danh tính người dùng vào hệ thống để tiếp cận các chức năng theo vai trò.
- **Tiền điều kiện:** Người dùng có tài khoản đang hoạt động trong hệ thống.
- **Hậu điều kiện:** Người dùng nhận được mã thông báo phiên làm việc (JWT Access & Refresh Token) và được điều hướng về trang chủ tương ứng.
- **Luồng chính:**
  1. Người dùng truy cập trang Đăng nhập và nhập định danh (Tên đăng nhập / Mã thẻ / Email) cùng Mật khẩu.
  2. Người dùng nhấn nút "Đăng nhập".
  3. Hệ thống kiểm tra số lần đăng nhập sai từ địa chỉ IP (chặn nếu quá 5 lần/phút).
  4. Hệ thống tìm kiếm bản ghi tài khoản và kiểm tra trạng thái khóa.
  5. Hệ thống xác thực mật khẩu.
  6. Hệ thống đặt lại bộ đếm số lần đăng nhập sai về 0, ghi nhận thời điểm đăng nhập thành công.
  7. Hệ thống sinh cặp Access Token và Refresh Token, lưu Refresh Token vào cơ sở dữ liệu.
  8. Hệ thống phản hồi thông tin người dùng, quyền hạn và điều hướng vào giao diện phù hợp.
- **Luồng thay thế (Luồng làm mới phiên tự động):**
  - Trình duyệt gửi Refresh Token lên hệ thống khi Access Token hết hạn để duy trì phiên làm việc không gián đoạn.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Sai thông tin):* Nhập sai định danh hoặc mật khẩu. Hệ thống tăng bộ đếm đăng nhập sai thêm 1. Thông báo lỗi nguyên văn: *"Thông tin đăng nhập không chính xác. Vui lòng kiểm tra lại tên đăng nhập hoặc mật khẩu."* (`AUTH_INVALID_CREDENTIALS`).
  - *Ngoại lệ 2 (Khóa do sai liên tiếp 5 lần):* Số lần sai đạt 5 lần. Hệ thống tự động khóa tài khoản trong 15 phút. Thông báo lỗi: *"Tài khoản hiện đang bị tạm khóa. Vui lòng liên hệ thủ thư hoặc thử lại sau."* kèm thời điểm mở khóa cụ thể (`USER_LOCKED`).
  - *Ngoại lệ 3 (Tần suất IP vượt ngưỡng):* Gửi quá 5 yêu cầu/phút từ 1 IP. Báo lỗi: *"Quá nhiều yêu cầu đăng nhập từ IP này. Vui lòng chờ 1 phút."* (`RATE_LIMITED`).
- **Quy tắc áp dụng:** `BR-01`, `BR-03`, `BR-04`, `BR-05`, `BR-06`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Thành công):*
    - **Given:** Sinh viên có tài khoản `sv001` đang hoạt động bình thường, không bị khóa.
    - **When:** Nhập đúng tên đăng nhập `sv001` và mật khẩu hợp lệ rồi nhấn Đăng nhập.
    - **Then:** Hệ thống trả về mã Access Token, Refresh Token hợp lệ và điều hướng vào Cổng sinh viên.
  - *Kịch bản 2 (Bị từ chối do sai mật khẩu 5 lần):*
    - **Given:** Tài khoản `sv002` đã nhập sai mật khẩu 4 lần liên tiếp trước đó.
    - **When:** Tiếp tục nhập sai mật khẩu lần thứ 5.
    - **Then:** Hệ thống khóa tài khoản 15 phút, cập nhật lý do `login` và phản hồi lỗi `USER_LOCKED`.

---

### UC-04: Mượn sách trực tiếp tại Quầy lưu thông
- **Tác nhân:** Thủ thư, Quản trị viên (thao tác trực tiếp tại quầy phục vụ bạn đọc).
- **Mục tiêu:** Quét mã vạch cho bạn đọc mượn một hoặc nhiều cuốn sách mang về nhà.
- **Tiền điều kiện:** Bạn đọc có mặt tại quầy, có thẻ thư viện hợp lệ; Sách ở trạng thái sẵn sàng trên kệ.
- **Hậu điều kiện:** Bản sao sách chuyển sang trạng thái "Đang mượn" (`borrowed`); Tạo phiếu mượn `Loan` mới có hạn trả cụ thể; Bản sao không thể cho ai khác mượn.
- **Luồng chính:**
  1. Thủ thư mở giao diện Quầy lưu thông (`CirculationDeskPage`).
  2. Thủ thư quét mã vạch trên thẻ bạn đọc.
  3. Hệ thống hiển thị thông tin sinh viên, số lượng sách đang mượn, hạn ngạch cho phép, các cảnh báo sách quá hạn và tiền phạt (nếu có).
  4. Thủ thư dùng máy quét mã vạch quét lần lượt mã vạch dán trên từng cuốn sách.
  5. Với mỗi cuốn sách, hệ thống kiểm tra toàn bộ các điều kiện nghiệp vụ:
     - Thẻ bạn đọc còn hạn, không bị khóa.
     - Bạn đọc không có sách quá hạn chưa trả và không có nợ phạt chưa nộp.
     - Chưa đạt giới hạn số sách tối đa theo vai trò (SV: 5, GV: 10).
     - Bạn đọc chưa mượn cuốn sách nào khác thuộc cùng đầu sách này.
     - Cuốn sách không phải loại "Chỉ đọc tại chỗ".
     - Cuốn sách đang ở trạng thái sẵn sàng (`available`).
  6. Thủ thư nhấn nút "Xác nhận cho mượn".
  7. Hệ thống tạo phiếu mượn `Loan`, lưu ảnh chụp bất biến các tham số chính sách (ngày mượn, tiền phạt/ngày, giá sách, phí xử lý).
  8. Hệ thống cập nhật bản sao sang trạng thái `borrowed`.
  9. Hệ thống ghi nhật ký kiểm toán và in biên nhận mượn sách cho bạn đọc.
- **Luồng thay thế (Mượn theo diện ngoại lệ có giải trình):**
  - Tại bước 5, nếu bạn đọc có sách trễ hạn hoặc nợ phạt nhưng có văn bản đồng ý cho mượn ngoại lệ của Cán bộ lãnh đạo (`borrow_override_until > now`), hệ thống tạm bỏ qua điều kiện chặn nợ phạt/sách trễ để hoàn tất lượt mượn.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Thẻ hết hạn):* Thẻ bạn đọc đã quá ngày hạn dùng. Báo lỗi nguyên văn: *"Thẻ bạn đọc đã hết hạn sử dụng. Vui lòng liên hệ quầy thư viện để gia hạn thẻ."* (`USER_EXPIRED`).
  - *Ngoại lệ 2 (Đạt giới hạn mượn):* Tổng sách mượn + giữ sách >= hạn mức. Báo lỗi: *"Bạn đọc đã đạt giới hạn số sách được mượn/chờ nhận sách tối đa."* (`LOAN_LIMIT_REACHED`).
  - *Ngoại lệ 3 (Trùng đầu sách):* Đang mượn 1 cuốn cùng tựa đề. Báo lỗi: *"Bạn đọc đang mượn hoặc đang giữ một bản khác của cùng đầu sách này."* (`LOAN_DUPLICATE_BOOK`).
  - *Ngoại lệ 4 (Sách chỉ đọc tại chỗ):* Cuốn sách dán nhãn đọc tại chỗ. Báo lỗi: *"Bản sao này chỉ dành để đọc tại chỗ, không thể mượn về nhà hoặc mượn sách."* (`COPY_READING_ROOM_ONLY`).
  - *Ngoại lệ 5 (Sách đang có người khác mượn hoặc giữ):* Báo lỗi: *"Bản sao này hiện đang được người khác mượn."* (`COPY_ALREADY_BORROWED`) hoặc *"Bản sao này đang chờ một bạn đọc khác đến nhận để mượn."* (`COPY_HELD_FOR_OTHER`).
- **Quy tắc áp dụng:** `BR-01`, `BR-02`, `BR-03`, `BR-09`, `BR-10`, `BR-11`, `BR-12`, `BR-13`, `BR-14`, `BR-15`, `BR-16`, `BR-18`, `BR-42`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Mượn thành công):*
    - **Given:** Sinh viên có thẻ hợp lệ, đang mượn 2 cuốn, không có sách trễ hạn, không nợ phạt.
    - **When:** Thủ thư quét mã vạch bản sao `UTH-CNTT-000001` đang sẵn sàng trên kệ.
    - **Then:** Hệ thống tạo phiếu mượn mới với hạn trả là 23:59:59 sau 14 ngày, bản sao chuyển sang trạng thái `borrowed`.
  - *Kịch bản 2 (Bị từ chối do nợ phạt chưa đóng):*
    - **Given:** Sinh viên đang có 1 khoản phạt 10.000đ chưa thanh toán tại quầy.
    - **When:** Thủ thư quét mã vạch mượn sách mới.
    - **Then:** Hệ thống từ chối xuất sách và hiển thị thông báo lỗi `LOAN_HAS_UNPAID_FINE`.

---

### UC-06: Trả sách và Đánh giá tình trạng tại quầy
- **Tác nhân:** Thủ thư, Quản trị viên.
- **Mục tiêu:** Tiếp nhận lại sách từ bạn đọc, kiểm tra hiện trạng vật lý, thu hồi phiếu mượn và phân phối sách cho người đặt trước (nếu có).
- **Tiền điều kiện:** Cuốn sách đang thuộc một phiếu mượn ở trạng thái `active`.
- **Hậu điều kiện:** Phiếu mượn chuyển sang `returned` hoặc `lost`; Phát sinh khoản phạt nếu trễ hạn/hư hỏng; Sách được chuyển tiếp cho người đặt trước hoặc đưa về kệ sẵn sàng.
- **Luồng chính:**
  1. Thủ thư mở giao diện Trả sách tại quầy lưu thông.
  2. Thủ thư quét mã vạch dán trên cuốn sách cần trả.
  3. Hệ thống hiển thị thông tin phiếu mượn tương ứng, bạn đọc đứng tên mượn và hạn trả chót.
  4. Hệ thống tự động tính số ngày trễ hạn theo công thức: `days_late = max(0, ngày_trả - ngày_hạn)`.
  5. Thủ thư kiểm tra trực tiếp hiện trạng cuốn sách và chọn 1 trong 3 trạng thái:
     - **Bình thường (Normal):** Sách nguyên vẹn, không hư hỏng.
     - **Hư hỏng (Damaged):** Sách bị rách nát, nhòe bẩn -> Chọn mức độ (Hỏng nhẹ 20%, Hỏng vừa 50%, Hỏng nặng 80%).
     - **Mất sách (Lost):** Bạn đọc báo không tìm thấy sách.
  6. Thủ thư nhấn "Xác nhận trả sách".
  7. Hệ thống cập nhật phiếu mượn: ghi nhận `returned_at`, chuyển trạng thái `returned` (hoặc `lost`).
  8. Nếu có trễ hạn, hệ thống tự động sinh khoản phạt quá hạn: `Số ngày trễ × Mức phạt ngày snapshot`.
  9. Nếu sách hỏng, hệ thống sinh thêm khoản phạt bồi thường hư hỏng theo tỷ lệ phần trăm giá sách snapshot; bản sao chuyển sang `damaged`.
  10. Nếu sách bình thường, hệ thống kiểm tra hàng đợi đặt trước của đầu sách này:
      - Nếu có người đang chờ: Chuyển bản sao sang `reserved_hold`, gán cho người đầu hàng, đặt hạn đến nhận 3 ngày và gửi thông báo.
      - Nếu không có ai chờ: Bản sao chuyển về `available`.
  11. Hệ thống ghi nhật ký kiểm toán và xuất phiếu xác nhận trả sách cho bạn đọc.
- **Luồng thay thế (Thủ thư điều chỉnh số tiền bồi thường hư hỏng):**
  - Tại bước 5, nếu tình trạng hư hỏng thực tế cần điều chỉnh số tiền khác với mức tính tự động, thủ thư nhập số tiền mong muốn kèm **bắt buộc phải nhập ghi chú giải thích**. Số tiền không được vượt quá giá sách + phí xử lý.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Sách đã trả trước đó):* Quét mã vạch cuốn sách không có phiếu mượn active nào. Báo lỗi: *"Phiếu mượn này đã được trả hoặc sách đã được ghi nhận trước đó."* (`LOAN_ALREADY_RETURNED`).
  - *Ngoại lệ 2 (Thiếu ghi chú khi sửa tiền phạt hỏng):* Thay đổi số tiền bồi thường mà không nhập lý do. Báo lỗi: *"Bắt buộc phải nhập ghi chú giải thích khi thay đổi số tiền đền bù hư hỏng."* (`DAMAGE_NOTE_REQUIRED`).
  - *Ngoại lệ 3 (Số tiền điều chỉnh không hợp lệ):* Nhập số tiền âm hoặc lớn hơn tổng giá sách + phí gia công. Báo lỗi: *"Số tiền phạt không hợp lệ hoặc vượt quá số tiền cần thu."* (`FINE_AMOUNT_INVALID`).
- **Quy tắc áp dụng:** `BR-17`, `BR-18`, `BR-28`, `BR-32`, `BR-33`, `BR-34`, `BR-35`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Trả sách trễ hạn 3 ngày):*
    - **Given:** Phiếu mượn có hạn trả là ngày 20/11, mức phạt snapshot là 2.000đ/ngày.
    - **When:** Ngày 23/11 thủ thư quét trả sách với tình trạng Bình thường.
    - **Then:** Phiếu mượn chuyển `returned`, hệ thống tự động sinh 1 khoản phạt quá hạn 6.000đ (3 ngày x 2.000đ), bản sao chuyển về `available`.
  - *Kịch bản 2 (Trả sách hư hỏng nhẹ):*
    - **Given:** Phiếu mượn trả đúng hạn, giá sách bìa là 150.000đ.
    - **When:** Thủ thư chọn tình trạng Hư hỏng mức độ Hỏng nhẹ (20%).
    - **Then:** Phiếu mượn chuyển `returned`, sinh khoản phạt hỏng sách 30.000đ (20% của 150.000đ), bản sao chuyển sang trạng thái `damaged`.

---

### UC-07: Gia hạn thời hạn mượn sách trực tuyến
- **Tác nhân:** Sinh viên, Giảng viên.
- **Mục tiêu:** Bạn đọc tự kéo dài thời hạn mượn thêm 7 ngày trực tiếp từ Cổng thông tin bạn đọc.
- **Tiền điều kiện:** Bạn đọc đang đăng nhập hệ thống, có phiếu mượn đang hoạt động.
- **Hậu điều kiện:** Hạn trả chót của phiếu mượn được cộng thêm đúng 7 ngày; Số lần gia hạn tăng lên 1.
- **Luồng chính:**
  1. Bạn đọc truy cập mục "Sách đang mượn" trên Cổng thông tin cá nhân.
  2. Bạn đọc xem danh sách các cuốn sách và nhấn nút "Gia hạn" trên cuốn sách mong muốn.
  3. Hệ thống kiểm tra các điều kiện gia hạn hợp lệ:
     - Thẻ bạn đọc còn hạn và không bị khóa.
     - Bạn đọc không có khoản nợ phạt nào chưa thanh toán.
     - Cuốn sách chưa bị quá hạn trả tính đến thời điểm hiện tại (`due_at >= now`).
     - Cuốn sách chưa vượt quá số lần gia hạn cho phép (chưa từng gia hạn lần nào, `renewal_count < 1`).
     - Đầu sách này không có bất kỳ bạn đọc nào khác đang xếp hàng đặt trước.
  4. Hệ thống cộng thêm 7 ngày vào ngày hạn trả hiện tại, cập nhật mốc giờ chót 23:59:59.
  5. Hệ thống tăng bộ đếm `renewal_count` từ 0 lên 1.
  6. Hệ thống hiển thị thông báo gia hạn thành công kèm ngày hẹn trả mới.
  7. Hệ thống ghi nhật ký kiểm toán giao dịch gia hạn.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Sách đã quá hạn):* Bấm gia hạn khi sách đã trễ hạn dù chỉ 1 ngày. Báo lỗi nguyên văn: *"Không thể gia hạn sách khi sách đã bị quá hạn trả."* (`RENEWAL_OVERDUE`).
  - *Ngoại lệ 2 (Đã hết số lần gia hạn):* Cuốn sách đã được gia hạn 1 lần trước đó. Báo lỗi: *"Sách này đã đạt số lần gia hạn tối đa cho phép."* (`RENEWAL_LIMIT_REACHED`).
  - *Ngoại lệ 3 (Đang có người đặt trước):* Có bạn đọc khác đang xếp hàng chờ mượn cuốn sách này. Báo lỗi: *"Không thể gia hạn vì đầu sách này đang có bạn đọc khác xếp hàng mượn sách."* (`RENEWAL_HAS_RESERVATION`).
  - *Ngoại lệ 4 (Nợ phạt chưa thanh toán):* Bạn đọc có khoản tiền phạt chưa nộp. Báo lỗi: *"Bạn đọc có khoản tiền phạt chưa thanh toán. Vui lòng nộp phạt trước khi gia hạn."* (`LOAN_HAS_UNPAID_FINE`).
- **Quy tắc áp dụng:** `BR-02`, `BR-03`, `BR-19`, `BR-20`, `BR-21`, `BR-22`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Gia hạn thành công):*
    - **Given:** Sinh viên đang mượn sách có hạn trả là ngày 10/12, chưa từng gia hạn, không nợ phạt, không ai đặt trước.
    - **When:** Sinh viên bấm nút "Gia hạn" vào ngày 08/12.
    - **Then:** Hạn trả mới được dời sang ngày 17/12 (cộng thêm 7 ngày), số lần gia hạn cập nhật thành 1.
  - *Kịch bản 2 (Bị từ chối do có người đặt trước):*
    - **Given:** Cuốn sách chưa quá hạn nhưng đang có 1 bạn đọc khác đặt trước ở trạng thái `pending`.
    - **When:** Sinh viên bấm nút "Gia hạn".
    - **Then:** Hệ thống từ chối và hiển thị thông báo lỗi `RENEWAL_HAS_RESERVATION`.

---

### UC-08: Đặt trước tài liệu (Khi còn sách & Khi hết sách)
- **Tác nhân:** Sinh viên, Giảng viên.
- **Mục tiêu:** Giữ chỗ tài liệu mong muốn mượn: giữ sách tại quầy trong 3 ngày nếu đang có sẵn, hoặc xếp hàng chờ khi toàn bộ bản sao đang được người khác mượn.
- **Tiền điều kiện:** Bạn đọc có thẻ hợp lệ, đã đăng nhập hệ thống; Đầu sách có bản sao lưu thông.
- **Hậu điều kiện:** Tạo yêu cầu `Reservation` mới; Nếu có sách sẵn thì bản sao chuyển sang `reserved_hold` và gửi thông báo cho bạn đọc; Nếu hết sách thì xếp vị trí hàng đợi.
- **Luồng chính:**
  1. Bạn đọc tìm kiếm sách trên cổng OPAC và mở trang chi tiết đầu sách.
  2. Bạn đọc nhấn nút "Đặt trước / Mượn sách".
  3. Hệ thống kiểm tra điều kiện bạn đọc:
     - Thẻ bạn đọc còn hạn và không bị khóa.
     - Không có sách quá hạn chưa trả và không có nợ phạt.
     - Chưa mượn cuốn nào của đầu sách này và chưa có yêu cầu đặt trước nào khác trên cùng đầu sách.
     - Đầu sách có bản sao cho mượn về nhà (không phải toàn bộ chỉ đọc tại chỗ).
  4. Hệ thống kiểm tra tình trạng kho sách:
     - **Trường hợp A (Kho còn sách sẵn sàng):**
       - Hệ thống kiểm tra hạn mức mượn (Số sách đang mượn + sách đang giữ < hạn mức mượn tối đa).
       - Hệ thống chọn 1 bản sao sẵn sàng, gán giữ cho bạn đọc (`reserved_hold`), đặt hạn giữ 3 ngày.
       - Tạo yêu cầu đặt trước ở trạng thái `ready`.
       - Gửi thông báo: *"Đặt trước thành công! Sách đang được chuẩn bị và chuyển ra Quầy lưu thông..."*
     - **Trường hợp B (Kho đã hết sách sẵn sàng):**
       - Hệ thống kiểm tra hạn mức số lượng đặt trước đang chờ (SV $< 3$, GV < 5).
       - Hệ thống lấy số thứ tự hàng đợi cao nhất cộng thêm 1 (`queue_position = max + 1`).
       - Tạo yêu cầu đặt trước ở trạng thái `pending`.
       - Hiển thị vị trí xếp hàng chờ đợi của bạn đọc.
  5. Hệ thống ghi nhật ký kiểm toán giao dịch đặt trước.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Đã mượn hoặc đã đặt đầu sách này):* Báo lỗi: *"Bạn đang mượn một bản của đầu sách này rồi."* (`LOAN_DUPLICATE_BOOK`) hoặc *"Bạn đã có một yêu cầu mượn sách hoặc chờ nhận sách cho đầu sách này."* (`RESERVATION_DUPLICATE`).
  - *Ngoại lệ 2 (Đạt giới hạn đặt trước đang chờ):* Đã có 3 yêu cầu pending. Báo lỗi: *"Bạn đã đạt số lượng mượn sách tối đa đang chờ."* (`RESERVATION_LIMIT_REACHED`).
  - *Ngoại lệ 3 (Sách chỉ đọc tại chỗ):* Đầu sách không có bản sao nào cho mượn về. Báo lỗi: *"Đầu sách này chỉ phục vụ đọc tại chỗ, không cho phép mượn về nhà hoặc mượn sách."* (`COPY_READING_ROOM_ONLY`).
- **Quy tắc áp dụng:** `BR-02`, `BR-03`, `BR-09`, `BR-10`, `BR-11`, `BR-12`, `BR-23`, `BR-24`, `BR-25`, `BR-26`, `BR-27`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Đặt trước giữ sách thành công khi kho còn sách):*
    - **Given:** Đầu sách có 1 bản sao sẵn sàng trên kệ; sinh viên chưa đạt hạn mức mượn.
    - **When:** Sinh viên bấm nút "Đặt trước".
    - **Then:** Bản sao được khóa sang trạng thái `reserved_hold`, tạo yêu cầu `ready` với thời hạn giữ 3 ngày, gửi thông báo đến bạn đọc.
  - *Kịch bản 2 (Xếp hàng chờ khi kho hết sách):*
    - **Given:** Toàn bộ bản sao của đầu sách đều đang được người khác mượn; hàng đợi hiện có 2 người.
    - **When:** Sinh viên bấm nút "Đặt trước".
    - **Then:** Tạo yêu cầu `pending` với số thứ tự `queue_position = 3`.

---

### UC-11: Nộp phạt và đóng phí qua Cổng SePay (VietQR)
- **Tác nhân:** Bạn đọc (chuyển khoản ngân hàng), Hệ thống Webhook SePay (tự động đối soát).
- **Mục tiêu:** Thanh toán trực tuyến tiền phạt vi phạm hoặc phí làm thẻ sinh viên bằng mã QR ngân hàng tự động 24/7 không cần qua quầy.
- **Tiền điều kiện:** Bạn đọc có khoản tiền phạt chưa thanh toán hoặc sinh viên cần kích hoạt thẻ thư viện.
- **Hậu điều kiện:** Khoản phạt được gạch nợ thành `paid`; Thẻ thư viện được tự động mở khóa/gia hạn; Hệ thống xuất biên lai điện tử `PaymentTransaction`.
- **Luồng chính:**
  1. Bạn đọc mở mục "Tiền phạt của tôi" hoặc màn hình "Đăng ký cấp thẻ".
  2. Bạn đọc chọn khoản phạt cần thanh toán hoặc chọn nộp toàn bộ nợ phạt.
  3. Hệ thống hiển thị mã VietQR động chứa số tài khoản Ngân hàng Sacombank của Thư viện UTH, số tiền chính xác và cú pháp chuyển khoản chuẩn:
     - Nộp 1 khoản phạt: `UTH <MÃ_THẺ> PHAT <ID_PHẠT>`
     - Nộp toàn bộ nợ phạt: `UTH <MÃ_THẺ> NOP PHAT`
     - Cấp/gia hạn thẻ sinh viên: `UTH <MSSV> DKTHE`
  4. Bạn đọc mở ứng dụng ngân hàng (Mobile Banking) quét mã VietQR và thực hiện chuyển khoản.
  5. Ngân hàng ghi nhận biến động số dư tài khoản thư viện và gọi Webhook sang hệ thống SePay.
  6. Hệ thống SePay bắn Webhook dữ liệu giao dịch sang máy chủ Thư viện UTH (`/api/v1/fines/webhook/sepay`).
  7. Hệ thống Thư viện kiểm tra bảo mật (Idempotent: kiểm tra mã giao dịch ngân hàng đã xử lý trước đó chưa).
  8. Hệ thống trích xuất nội dung bằng biểu thức chính quy (Regex):
     - Khớp cú pháp nộp phạt: Thu nợ khoản phạt tương ứng, chuyển trạng thái sang `paid`.
     - Khớp cú pháp cấp thẻ: Tự động kích hoạt tài khoản sinh viên từ danh sách đào tạo, gia hạn thẻ 365 ngày, tạo biên lai thu phí 100.000đ.
  9. Hệ thống kiểm tra điều kiện mở khóa thẻ tự động: nếu bạn đọc không còn nợ phạt thì tự động chuyển `is_locked = False`.
  10. Hệ thống gửi thông báo xác nhận thanh toán thành công đến tài khoản bạn đọc.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Giao dịch trùng lặp):* Ngân hàng gửi lại Webhook cho giao dịch đã xử lý. Hệ thống kiểm tra thấy mã giao dịch đã tồn tại trong bảng lịch sử thu phí -> Bỏ qua xử lý, trả về thành công an toàn (`Idempotent`).
  - *Ngoại lệ 2 (Nội dung chuyển khoản sai cú pháp):* Bạn đọc tự gõ sai cú pháp chuyển khoản -> Hệ thống lưu vết nhật ký trạng thái `IGNORED` để thủ thư đối soát thủ công bằng tay.
- **Quy tắc áp dụng:** `BR-37`, `BR-41`, `BR-54`, `BR-55`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Tự động gạch nợ phạt và mở khóa thẻ):*
    - **Given:** Sinh viên bị khóa thẻ do nợ phạt 60.000đ (khoản phạt `#15`).
    - **When:** Sinh viên chuyển khoản 60.000đ với nội dung `UTH SV001 PHAT 15`. Webhook ngân hàng bắn về.
    - **Then:** Khoản phạt `#15` chuyển thành `paid`, thẻ sinh viên tự động mở khóa `is_locked=False`, gửi thông báo thanh toán thành công.
  - *Kịch bản 2 (Cấp thẻ sinh viên tự động qua chuyển khoản):*
    - **Given:** Sinh viên có tên trong danh sách đào tạo nhưng chưa được cấp thẻ thư viện.
    - **When:** Sinh viên chuyển khoản 100.000đ với nội dung `UTH 2251120001 DKTHE`.
    - **Then:** Hệ thống tự động tạo tài khoản bạn đọc, cấp mã thẻ, đặt hạn dùng 365 ngày, tạo biên lai thu phí và gửi thông báo kích hoạt thẻ.

---

### UC-14: Phê duyệt biên bản thanh lý tài liệu (Maker-Checker & QĐ BGH)
- **Tác nhân:** Trưởng thư viện / Quản trị viên (`role=admin`).
- **Mục tiêu:** Phê duyệt chính thức việc thanh lọc, rút khỏi lưu thông các bản sao sách hư hỏng, lạc hậu theo Thông tư 02/2020/TT-BVHTTDL.
- **Tiền điều kiện:** Biên bản thanh lý đang ở trạng thái Dự thảo (`draft`) hoặc Chờ duyệt (`pending_approval`); Có Quyết định phê duyệt bằng văn bản của Ban Giám hiệu trường UTH.
- **Hậu điều kiện:** Biên bản chuyển trạng thái "Đã duyệt" (`approved`); Toàn bộ các bản sao trong danh mục chuyển sang "Đã thanh lý" (`withdrawn`); Hồ sơ bị khóa bất biến vĩnh viễn.
- **Luồng chính:**
  1. Trưởng thư viện mở mục "Quản lý Thanh lý Sách" trên giao diện quản trị.
  2. Trưởng thư viện chọn biên bản thanh lý cần thẩm định và nhấn "Xem chi tiết".
  3. Hệ thống hiển thị danh sách các bản sao, nguyên giá, lý do thanh lý và người lập biên bản.
  4. Trưởng thư viện đối chiếu danh mục với Quyết định phê duyệt bằng văn bản giấy của Ban Giám hiệu.
  5. Trưởng thư viện nhấn nút "Phê duyệt biên bản".
  6. Hệ thống yêu cầu nhập các căn cứ pháp lý bắt buộc:
     - Số quyết định phê duyệt của BGH (VD: `125/QĐ-ĐHGTVT-BGH`).
     - Ngày ký quyết định của BGH.
     - Họ tên người ký duyệt thay mặt BGH (VD: `PGS.TS Nguyễn Xuân Phương - Hiệu trưởng`).
     - Phương thức xử lý tài sản (Tiêu hủy phân loại sinh học / Bán phế liệu / Tặng).
  7. Trưởng thư viện nhấn "Xác nhận phê duyệt".
  8. Hệ thống kiểm tra nguyên tắc kiểm soát độc lập (Maker-Checker): Người duyệt bắt buộc phải khác người lập biên bản (`batch.created_by != approved_by`).
  9. Hệ thống chuyển trạng thái toàn bộ các bản sao sang `withdrawn`, ghi nhận số quyết định BGH vào ghi chú của từng bản sao.
  10. Hệ thống chuyển trạng thái biên bản sang `approved`, khóa vĩnh viễn không cho chỉnh sửa hay hủy bỏ.
  11. Hệ thống ghi nhật ký kiểm toán và cho phép in biên bản 3 liên chính thức.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Vi phạm nguyên tắc Maker-Checker):* Người bấm duyệt chính là người đã tạo biên bản thanh lý trước đó. Hệ thống từ chối và báo lỗi nguyên văn: *"Người lập biên bản không được phép tự phê duyệt biên bản thanh lý của chính mình (Nguyên tắc kiểm soát độc lập Maker-Checker theo Thông tư 02/2020/TT-BVHTTDL)."* (`MAKER_CHECKER_VIOLATION`).
  - *Ngoại lệ 2 (Thiếu căn cứ Quyết định BGH):* Bấm duyệt mà để trống Số Quyết định hoặc Ngày ký của BGH. Báo lỗi: *"Bắt buộc phải nhập Số quyết định phê duyệt của Ban Giám hiệu."* hoặc *"Bắt buộc phải nhập Ngày ký quyết định của Ban Giám hiệu."* (`VALIDATION_ERROR`).
  - *Ngoại lệ 3 (Biên bản đã duyệt trước đó):* Cố tình duyệt lại biên bản đã approved. Báo lỗi: *"Biên bản đang ở trạng thái Đã duyệt, không thể duyệt."* (`INVALID_STATUS`).
- **Quy tắc áp dụng:** `BR-45`, `BR-46`, `BR-47`, `BR-55`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Phê duyệt thành công):*
    - **Given:** Biên bản do Thủ thư A lập, có 20 cuốn sách hỏng; Trưởng thư viện B thực hiện thẩm định; có Quyết định BGH số `128/QĐ-ĐHGTVT`.
    - **When:** Trưởng thư viện B nhập đủ thông tin quyết định BGH và xác nhận duyệt.
    - **Then:** Biên bản chuyển `approved`, 20 bản sao chuyển `withdrawn`, ẩn khỏi cổng OPAC, khóa biên bản vĩnh viễn.
  - *Kịch bản 2 (Bị từ chối do vi phạm Maker-Checker):*
    - **Given:** Trưởng thư viện B tự mình lập biên bản thanh lý dự thảo.
    - **When:** Trưởng thư viện B dùng chính tài khoản của mình bấm nút "Phê duyệt".
    - **Then:** Hệ thống từ chối hành động và hiển thị thông báo lỗi `MAKER_CHECKER_VIOLATION`.

---


---

### UC-17: Phê duyệt đề xuất mua sắm tài liệu (Triển khai một phần)
- **Tác nhân:** Thủ thư, Trưởng thư viện / Quản trị viên (Admin).
- **Mục tiêu:** Thẩm định tính cần thiết và ngân sách của các đề xuất tài liệu do bạn đọc gửi lên để ra quyết định mua sắm hoặc từ chối.
- **Tiền điều kiện:** Đề xuất sách đang ở trạng thái Chờ duyệt (`pending`).
- **Hậu điều kiện:** Đề xuất chuyển sang trạng thái Đã duyệt (`approved`) hoặc Bị từ chối (`rejected`); Hệ thống gửi thông báo kết quả đến người gửi và những người đã bấm bình chọn (+1).
- **Trạng thái triển khai:** **Triển khai một phần (Partial Implementation)** — Mã nguồn hiện tại có kiểm tra điều kiện phân tầng phê duyệt qua API (`price >= 2.000.000` hoặc `quantity >= 5` bắt buộc quyền Admin), nhưng trong cấu trúc cơ sở dữ liệu của bảng Đề xuất hiện chưa có các cột lưu trữ giá dự kiến và số lượng mua, đồng thời giao diện gửi đề xuất của bạn đọc chưa thu thập hai thông tin này.
- **Luồng chính:**
  1. Cán bộ thư viện truy cập trang Đề xuất mua sách (`SuggestionsReviewPage`).
  2. Hệ thống hiển thị danh sách các đề xuất đang chờ thẩm định kèm nhan đề, tác giả, chuyên ngành, lý do và số lượt bạn đọc bình chọn.
  3. Cán bộ thư viện chọn đề xuất và nhấn "Phê duyệt" hoặc "Từ chối".
  4. Nếu chọn Phê duyệt:
     - Hệ thống kiểm tra thẩm quyền: Nếu kinh phí dự kiến từ 2.000.000 VNĐ trở lên hoặc số lượng từ 5 bản trở lên thì chỉ Quản trị viên (Admin) mới có quyền duyệt; Thủ thư duyệt các trường hợp này sẽ bị hệ thống từ chối.
     - Cán bộ nhập ghi chú thẩm định (tùy chọn) và nhấn "Xác nhận duyệt".
     - Hệ thống chuyển trạng thái đề xuất sang Đã duyệt (`approved`), ghi nhận cán bộ duyệt và thời điểm duyệt.
     - Hệ thống tự động gửi thông báo đến bạn đọc gửi đề xuất và tất cả những bạn đọc đã bấm bình chọn ủng hộ (+1).
  5. Nếu chọn Từ chối:
     - Cán bộ bắt buộc phải nhập lý do từ chối (giải trình nguyên nhân không mua sắm).
     - Hệ thống chuyển trạng thái đề xuất sang Bị từ chối (`rejected`), gửi thông báo kèm lý do từ chối đến bạn đọc.
  6. Hệ thống ghi nhật ký kiểm toán hành động thẩm định đề xuất.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Vượt thẩm quyền duyệt của Thủ thư):* Thủ thư phê duyệt đề xuất có tổng kinh phí từ 2.000.000 VNĐ hoặc số lượng từ 5 bản trở lên. Hệ thống từ chối và báo lỗi nguyên văn: *"Đề xuất có tổng kinh phí từ 2.000.000đ hoặc số lượng từ 5 bản trở lên, vượt hạn mức duyệt của Thủ thư. Bắt buộc phải do Trưởng thư viện / Quản trị viên phê duyệt."*
  - *Ngoại lệ 2 (Từ chối thiếu lý do):* Cán bộ bấm từ chối nhưng để trống lý do giải trình. Hệ thống báo lỗi: *"Vui lòng nhập lý do từ chối đề xuất mua sách."*
- **Quy tắc áp dụng:** `BR-51`, `BR-55`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Thủ thư duyệt đề xuất thông thường):*
    - **Given:** Một đề xuất mua giáo trình đang chờ duyệt với kinh phí dưới 2.000.000 VNĐ.
    - **When:** Thủ thư thẩm định và bấm "Phê duyệt".
    - **Then:** Hệ thống cập nhật trạng thái đề xuất thành Đã duyệt, gửi thông báo chúc mừng tới người gửi và các bạn đọc đã bình chọn.
  - *Kịch bản 2 (Thủ thư bị chặn khi duyệt kinh phí lớn):*
    - **Given:** Một đề xuất có kinh phí 3.500.000 VNĐ đang chờ thẩm định.
    - **When:** Thủ thư bấm "Phê duyệt".
    - **Then:** Hệ thống từ chối thao tác, giữ nguyên trạng thái chờ duyệt và hiển thị thông báo lỗi vượt thẩm quyền.


### UC-19: Khởi tạo phiên đọc học liệu số có Watermark DRM
- **Tác nhân:** Sinh viên, Giảng viên.
- **Mục tiêu:** Mở xem nội dung tài liệu số (giáo trình điện tử, luận văn) trực tuyến an toàn trên trình duyệt mà không thể tải lén tệp gốc.
- **Tiền điều kiện:** Bạn đọc đã đăng nhập; Tài liệu số đang ở trạng thái "Đã xuất bản" (`published`).
- **Hậu điều kiện:** Khởi tạo phiên đọc `DigitalReadingSession` có hiệu lực 4 giờ; Hiển thị tài liệu kèm lớp phủ Watermark động chứa định danh bạn đọc.
- **Luồng chính:**
  1. Bạn đọc truy cập Cổng Thư viện số UTH (`DigitalLibraryPage`) và tìm kiếm tài liệu mong muốn.
  2. Bạn đọc nhấn nút "Đọc trực tuyến" trên tài liệu.
  3. Hệ thống kiểm tra điều kiện xuất bản và phạm vi phân quyền truy cập:
     - Tài liệu đã xuất bản (`published`).
     - Bạn đọc thuộc Khoa/Ngành được phép đọc (nếu tài liệu giới hạn theo khoa).
     - Thẻ thư viện còn hạn (nếu tài liệu bật cờ `require_active_card`).
  4. Hệ thống kiểm tra phiên đọc dở dang gần nhất của bạn đọc:
     - Nếu đã có phiên còn hạn trong 4 giờ: Tái sử dụng phiên, mở lại đúng trang đang đọc dở.
     - Nếu chưa có phiên: Khởi tạo mã phiên đọc mới (`session_code`), thời hạn 4 giờ, tăng tổng lượt mở đọc thêm 1.
  5. Hệ thống sinh payload Watermark bảo mật động gồm: Họ tên bạn đọc, Mã số bạn đọc/MSSV, Mã phiên, Địa chỉ IP, Thời điểm truy cập.
  6. Trình đọc tích hợp nạp tài liệu và vẽ đè lớp Watermark chéo góc mờ trên từng trang hiển thị.
  7. Định kỳ mỗi 30 giây, trình duyệt gửi tín hiệu Heartbeat cập nhật trang hiện tại và tích lũy thời gian đọc thực tế vào cơ sở dữ liệu.
- **Luồng ngoại lệ:**
  - *Ngoại lệ 1 (Tài liệu chưa xuất bản):* Tài liệu đang ở trạng thái Nháp hoặc Chờ duyệt. Báo lỗi: *"Tài liệu hiện đang ở trạng thái [Trạng thái], chưa được mở đọc."* (`NOT_PUBLISHED`).
  - *Ngoại lệ 2 (Không thuộc phạm vi đối tượng cho phép):* Bạn đọc thuộc khoa khác tài liệu giới hạn. Báo lỗi: *"Tài liệu này chỉ phục vụ bạn đọc thuộc Khoa [Tên Khoa] theo quy định của tác giả và nhà trường."* (`ACCESS_DENIED`).
  - *Ngoại lệ 3 (Thẻ thư viện hết hạn):* Tài liệu yêu cầu thẻ hợp lệ nhưng thẻ bạn đọc đã hết hạn. Báo lỗi: *"Tài liệu yêu cầu thẻ thư viện còn hạn sử dụng để truy cập."* (`ACCESS_DENIED`).
- **Quy tắc áp dụng:** `BR-02`, `BR-52`, `BR-53`, `BR-55`.
- **Tiêu chí chấp nhận (Given/When/Then):**
  - *Kịch bản 1 (Mở đọc thành công kèm Watermark):*
    - **Given:** Sinh viên Khoa CNTT có thẻ hợp lệ mở xem cuốn "Giáo trình Mạng máy tính" dành cho Khoa CNTT.
    - **When:** Sinh viên bấm "Đọc trực tuyến".
    - **Then:** Hệ thống cấp phiên đọc, hiển thị nội dung tài liệu với lớp Watermark in mờ MSSV và IP của sinh viên trên từng trang sách.
  - *Kịch bản 2 (Bị từ chối do trái Khoa đào tạo):*
    - **Given:** Khóa luận tốt nghiệp chuyên ngành Hàng hải chỉ mở cho sinh viên Viện Hàng hải đọc.
    - **When:** Sinh viên Khoa Kinh tế vận tải bấm "Đọc trực tuyến".
    - **Then:** Hệ thống chặn truy cập và hiển thị thông báo lỗi `ACCESS_DENIED`.
