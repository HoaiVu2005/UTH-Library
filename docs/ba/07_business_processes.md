# 5. QUY TRÌNH NGHIỆP VỤ HỆ THỐNG (BUSINESS PROCESSES)

Tài liệu này mô tả chi tiết 10 quy trình nghiệp vụ cốt lõi của Hệ thống Quản lý Thư viện UTH. Mỗi quy trình bao gồm mục tiêu, tác nhân, điều kiện khởi phát, các bước thực hiện tuần tự, kết quả, các nhánh ngoại lệ và sơ đồ luồng nghiệp vụ Mermaid có các điểm rẽ nhánh quyết định.

---

## 5.1. QUY TRÌNH MƯỢN SÁCH TRỰC TIẾP TẠI QUẦY LƯU THÔNG

### 1. Thông tin quy trình
- **Mục tiêu:** Thực hiện kiểm tra điều kiện quy chế và quét mã vạch xuất kho cho bạn đọc mượn một hoặc nhiều cuốn sách mang về nhà.
- **Tác nhân tham gia:** Bạn đọc (xuất trình thẻ), Thủ thư (thao tác quầy), Hệ thống Thư viện (kiểm tra tự động).
- **Điều kiện bắt đầu:** Bạn đọc có mặt tại Quầy lưu thông cùng các cuốn sách cần mượn lấy từ giá kệ; Thủ thư đã đăng nhập vào phần mềm.
- **Kết quả:** Phiếu mượn `Loan` được tạo thành công với ngày hẹn trả chót 23:59:59 của ngày thứ N; Bản sao sách chuyển sang trạng thái `borrowed`.
- **Ngoại lệ xử lý:** Thẻ hết hạn, tài khoản bị khóa, nợ phạt chưa nộp, có sách quá hạn, đạt trần số lượng mượn, trùng đầu sách, hoặc sách chỉ đọc tại chỗ -> Hệ thống từ chối xuất mượn và thông báo lý do cụ thể.

### 2. Các bước thực hiện
1. Bạn đọc mang sách đến quầy và xuất trình Thẻ bạn đọc (thẻ cứng hoặc mã vạch trên điện thoại).
2. Thủ thư sử dụng máy quét mã vạch quét mã thẻ bạn đọc.
3. Hệ thống tra cứu thông tin bạn đọc và kiểm tra các điều kiện tiên quyết (thẻ còn hạn, không bị khóa, không nợ phạt, không có sách trễ hạn).
4. Nếu vi phạm và không có quyền mượn ngoại lệ: Thủ thư thông báo lý do từ chối mượn sách cho bạn đọc. Quy trình kết thúc.
5. Nếu đủ điều kiện: Thủ thư lần lượt dùng máy quét mã vạch quét mã dán trên gáy từng cuốn sách.
6. Với mỗi cuốn sách, hệ thống kiểm tra: tính khả dụng (`available`), loại sách (không phải đọc tại chỗ), kiểm tra hạn mức mượn còn lại, và kiểm tra bạn đọc chưa mượn cuốn sách nào khác thuộc cùng đầu sách này.
7. Nếu cuốn sách hợp lệ, hệ thống thêm cuốn sách vào giỏ mượn tại quầy.
8. Thủ thư kiểm tra lại danh sách sách và nhấn nút "Xác nhận cho mượn".
9. Hệ thống khởi tạo giao dịch cơ sở dữ liệu có khóa bi quan (`select_for_update`):
   - Tạo phiếu mượn `Loan` mới, ghi nhận hạn trả chót và lưu ảnh chụp các tham số chính sách (Snapshot).
   - Chuyển trạng thái bản sao từ `available` sang `borrowed`.
   - Nếu bạn đọc từng có yêu cầu đặt trước đầu sách này, hệ thống tự động hoàn tất yêu cầu đặt trước đó.
10. Hệ thống xuất biên nhận mượn sách, thủ thư bàn giao sách cho bạn đọc.

### 3. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    Start([Bắt đầu: Bạn đọc mang sách đến quầy]) --> Q1[Thủ thư quét mã thẻ bạn đọc]
    Q1 --> D1{Tài khoản hợp lệ?<br>Thẻ còn hạn & Không bị khóa?}
    
    D1 -- Không --> D1_Alt{Có quyền mượn ngoại lệ<br>Borrow Override?}
    D1_Alt -- Không --> Reject1[Từ chối: Thông báo thẻ hết hạn / bị khóa] --> End1([Kết thúc])
    D1_Alt -- Có --> Q2[Tiến hành quét mã vạch sách]
    
    D1 -- Có --> D2{Có sách quá hạn<br>HOẶC Có nợ phạt?}
    D2 -- Có --> D1_Alt
    D2 -- Không --> Q2

    Q2 --> D3{Kiểm tra bản sao:<br>Sẵn sàng & Cho mượn về?}
    D3 -- Không --> Reject2[Từ chối: Sách đọc tại chỗ / Đang có người giữ] --> End2[Chọn cuốn khác]
    
    D3 -- Có --> D4{Kiểm tra hạn mức:<br>Đạt trần số lượng mượn?}
    D4 -- Có --> Reject3[Từ chối: Đạt giới hạn mượn 5 cuốn SV / 10 cuốn GV] --> End1
    
    D4 -- Không --> D5{Đã mượn bản khác<br>của cùng đầu sách?}
    D5 -- Có --> Reject4[Từ chối: Mỗi đầu sách chỉ mượn 1 cuốn] --> End2
    
    D5 -- Không --> AddCart[Thêm sách vào giỏ mượn quầy]
    AddCart --> D6{Còn quét tiếp sách khác?}
    D6 -- Có --> Q2
    D6 -- Không --> Confirm[Thủ thư bấm Xác nhận Cho mượn]
    
    Confirm --> Atomic[Hệ thống khóa bi quan & Lưu giao dịch]
    Atomic --> CreateLoan[Tạo phiếu mượn: Hạn 23:59:59 ngày N<br>Lưu Snapshot tham số chính sách]
    CreateLoan --> UpdateCopy[Bản sao chuyển sang trạng thái BORROWED]
    UpdateCopy --> Success([Thành công: In phiếu mượn & Bàn giao sách])
```

---

## 5.2. QUY TRÌNH TRẢ SÁCH, ĐÁNH GIÁ HIỆN TRẠNG VÀ XỬ LÝ VI PHẠM

### 1. Thông tin quy trình
- **Mục tiêu:** Tiếp nhận lại sách lưu thông từ bạn đọc, kiểm tra tình trạng vật chất, thu hồi phiếu mượn, tính phạt vi phạm (nếu có) và luân chuyển tài liệu đến người chờ kế tiếp.
- **Tác nhân tham gia:** Bạn đọc, Thủ thư, Hệ thống Thư viện.
- **Điều kiện bắt đầu:** Bạn đọc mang sách đến trả tại Quầy lưu thông.
- **Kết quả:** Phiếu mượn chuyển thành `returned` (hoặc `lost`); Bản sao chuyển thành `available`, `reserved_hold` (nếu có người chờ), hoặc `damaged`; Sinh khoản phạt nợ nếu có trễ hạn hoặc hư hỏng.
- **Ngoại lệ xử lý:** Sách bị hư hỏng hoặc mất mát -> Phạt bồi hoàn theo tỷ lệ % hoặc đền bù giá sách + phí xử lý kỹ thuật.

### 2. Các bước thực hiện
1. Bạn đọc mang cuốn sách đến trả tại Quầy lưu thông.
2. Thủ thư quét mã vạch trên gáy cuốn sách.
3. Hệ thống tìm kiếm phiếu mượn đang hoạt động (`status=active`) gắn với mã vạch cuốn sách.
4. Hệ thống tính toán số ngày trễ hạn: `days_late = max(0, ngày_trả - ngày_hạn)`.
5. Thủ thư kiểm tra trực tiếp hiện trạng vật lý cuốn sách và chọn phân loại:
   - **Nhánh 1 (Bình thường):** Sách nguyên vẹn, không rách nát hay vẽ bẩn.
   - **Nhánh 2 (Hư hỏng):** Sách bị rách, gãy gáy, ố nước -> Đánh giá mức độ: Hỏng nhẹ (20%), Hỏng vừa (50%), Hỏng nặng (80%).
   - **Nhánh 3 (Báo mất):** Bạn đọc làm mất sách và báo không thể tìm thấy.
6. Thủ thư nhấn nút "Xác nhận trả sách".
7. Hệ thống cập nhật phiếu mượn `Loan`: ghi nhận `returned_at` (hoặc `lost_at`).
8. Nếu có trễ hạn: Hệ thống tự động tạo khoản phạt quá hạn `days_late * fine_per_day_snapshot`.
9. Nếu sách hỏng: Hệ thống tạo khoản phạt hư hỏng theo tỷ lệ % giá sách; Bản sao chuyển sang `damaged`.
10. Nếu sách mất: Hệ thống tạo khoản phạt đền sách (`100% giá sách + phí xử lý 20.000đ`); Bản sao chuyển sang `lost`.
11. Nếu sách bình thường: Hệ thống kiểm tra hàng đợi đặt trước của đầu sách này:
    - Nếu có bạn đọc đang xếp hàng chờ: Chuyển bản sao sang `reserved_hold`, gán giữ cho người đầu hàng, hẹn 3 ngày đến lấy và gửi thông báo.
    - Nếu không có ai chờ: Bản sao chuyển về `available` để đưa lên giá kệ.
12. Nếu phát sinh tiền phạt: Thủ thư thông báo số tiền phạt cho bạn đọc (bạn đọc có thể nộp ngay tiền mặt hoặc quét mã VietQR SePay để thanh toán trực tuyến).

### 3. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    Start([Bắt đầu: Bạn đọc mang sách đến trả]) --> Scan[Thủ thư quét mã vạch sách]
    Scan --> FindLoan{Tìm thấy phiếu mượn<br>đang Active?}
    FindLoan -- Không --> Err1[Báo lỗi: Phiếu mượn đã trả hoặc không tồn tại] --> EndErr([Dừng])
    
    FindLoan -- Có --> CalcLate[Hệ thống tính số ngày trễ: days_late]
    CalcLate --> Inspect{Thủ thư kiểm tra<br>hiện trạng sách}
    
    Inspect -- "1. Bình thường" --> CondNormal[Tình trạng: NORMAL]
    Inspect -- "2. Hư hỏng" --> CondDamage[Tình trạng: DAMAGED<br>Chọn mức độ: 20% / 50% / 80%]
    Inspect -- "3. Mất sách" --> CondLost[Tình trạng: LOST<br>100% giá sách + phí xử lý 20k]
    
    CondNormal --> CloseLoan1[Đóng phiếu mượn: RETURNED]
    CondDamage --> CloseLoan1
    CondLost --> CloseLoan2[Đóng phiếu mượn: LOST]

    CloseLoan1 --> CheckOverdue{days_late > 0?}
    CheckOverdue -- Có --> CreateOverdueFine[Tạo khoản phạt quá hạn:<br>days_late * mức phạt/ngày]
    CheckOverdue -- Không --> SkipOverdue[Không phạt quá hạn]
    
    CondDamage --> CreateDamageFine[Tạo khoản phạt bồi thường hư hỏng]
    CreateDamageFine --> CopyDamaged[Bản sao chuyển sang DAMAGED]
    
    CondLost --> CreateLostFine[Tạo khoản phạt mất sách]
    CreateLostFine --> CopyLost[Bản sao chuyển sang LOST]

    SkipOverdue --> CheckQueue{Đầu sách có người<br>đang đặt trước?}
    CreateOverdueFine --> CheckQueue
    
    CheckQueue -- Có người chờ --> PromoteResv[Gán bản sao cho người đầu hàng<br>Bản sao chuyển RESERVED_HOLD<br>Hẹn hạn nhận sách 3 ngày]
    PromoteResv --> NotifyResv[Gửi thông báo sách đã về quầy cho bạn đọc]
    
    CheckQueue -- Không ai chờ --> CopyAvail[Bản sao chuyển AVAILABLE<br>Đưa sách trở lại giá kệ]
    
    CopyDamaged --> CheckTotalFine{Có phát sinh<br>tiền phạt?}
    CopyLost --> CheckTotalFine
    NotifyResv --> CheckTotalFine
    CopyAvail --> CheckTotalFine
    
    CheckTotalFine -- Có --> CollectFine[Thủ thư thông báo số tiền phạt<br>Thu tiền mặt HOẶC Bạn đọc quét VietQR]
    CheckTotalFine -- Không --> Done([Hoàn tất trả sách])
    CollectFine --> Done
```

---

## 5.3. QUY TRÌNH ĐẶT TRƯỚC, XẾP HÀNG CHỜ VÀ NHẬN SÁCH TẠI QUẦY

### 1. Thông tin quy trình
- **Mục tiêu:** Cung cấp cơ chế tự phục vụ giữ sách khi còn bản sao hoặc xếp hàng chờ khi sách đang được người khác mượn; Quản lý thời hạn giữ sách tại quầy lưu thông và chế tài No-show.
- **Tác nhân tham gia:** Bạn đọc, Thủ thư, Hệ thống nền tự động (Cron Job).
- **Điều kiện bắt đầu:** Bạn đọc tìm kiếm sách trên cổng OPAC và nhấn nút Đặt trước.
- **Kết quả:** Tạo yêu cầu đặt trước; Nếu có sách thì bản sao chuyển sang `reserved_hold` (giữ trong 3 ngày); Nếu hết sách thì xếp vị trí hàng đợi `pending`.
- **Ngoại lệ xử lý:** Thẻ hết hạn, nợ phạt, đang mượn cuốn sách đó, vượt hạn ngạch 3 cuốn chờ -> Từ chối tiếp nhận; Không đến nhận sau 3 ngày -> Hủy tự động và tính 1 điểm phạt No-show.

### 2. Các bước thực hiện
1. Bạn đọc tra cứu sách trên OPAC, xem chi tiết và nhấn "Đặt trước / Mượn sách".
2. Hệ thống kiểm tra điều kiện bạn đọc (thẻ còn hạn, không bị khóa, không nợ phạt, chưa mượn cuốn sách này).
3. Hệ thống kiểm tra tình trạng bản sao trong kho:
   - **Nhánh A (Kho còn bản sao sẵn sàng cho mượn về):**
     - Hệ thống kiểm tra hạn mức mượn (đang mượn + đang giữ < hạn mức mượn tối đa).
     - Bản sao được khóa sang `reserved_hold`, gán giữ riêng cho bạn đọc.
     - Tạo yêu cầu đặt trước ở trạng thái `ready`, hạn chót đến lấy là 23:59:59 sau 3 ngày.
     - Thủ thư nhận thông báo danh sách sách cần lấy, vào kho nhặt sách và mang ra quầy, bấm xác nhận `is_placed_at_desk = True`.
     - Hệ thống gửi thông báo cho bạn đọc đến quầy nhận sách.
   - **Nhánh B (Kho đã hết sạch bản sao có thể mượn về):**
     - Hệ thống kiểm tra hạn ngạch số yêu cầu chờ (SV $< 3$, GV < 5).
     - Hệ thống xếp bạn đọc vào cuối hàng đợi (`queue_position = max + 1`), trạng thái `pending`.
4. Khi có sách hoàn trả về kho: Hệ thống tự động xét duyệt người đầu hàng; nếu người đầu hàng đủ điều kiện thẻ thì thăng hạng sang `ready`, gán bản sao và hẹn 3 ngày.
5. Khi bạn đọc đến quầy nhận sách: Thủ thư quét mã thẻ và quét mã bản sao -> Hệ thống hoàn tất yêu cầu đặt trước (`fulfilled`) và chuyển thành phiếu mượn chính thức.
6. Nếu bạn đọc không đến nhận sau 3 ngày: Tác vụ nền tự động quét hủy yêu cầu (`expired`), tính 1 lần vi phạm No-show và chuyển tiếp sách cho người chờ kế tiếp (nếu tích lũy 3 lần No-show trong 90 ngày thì tự động khóa mượn 30 ngày).

### 3. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    Start([Bắt đầu: Bạn đọc nhấn Đặt trước trên OPAC]) --> Validate[Kiểm tra điều kiện: Thẻ hợp lệ & Không nợ phạt]
    Validate --> PassValid{Đạt điều kiện?}
    PassValid -- Không --> Reject1[Từ chối: Thông báo lý do vi phạm] --> End1([Dừng])
    
    PassValid -- Có --> CheckCopies{Kho còn bản sao<br>Available cho mượn về?}
    
    %% Nhánh kho hết sách
    CheckCopies -- Không còn bản sao --> CheckPendQuota{Số yêu cầu Pending<br>< Hạn ngạch (SV: 3, GV: 5)?}
    CheckPendQuota -- Không --> Reject2[Từ chối: Đạt giới hạn số lượng đặt trước chờ] --> End1
    CheckPendQuota -- Có --> AddQueue[Xếp vào cuối hàng đợi: PENDING<br>Gán queue_position = max + 1]
    AddQueue --> WaitReturn[Chờ có bạn đọc khác trả sách về quầy]
    WaitReturn --> AutoPromote[Tự động xét duyệt thăng hạng người đầu hàng]
    AutoPromote --> HoldBook
    
    %% Nhánh kho còn sách
    CheckCopies -- Còn bản sao sẵn sàng --> CheckLoanQuota{Đang mượn + Đang giữ<br>< Hạn mức mượn tối đa?}
    CheckLoanQuota -- Không --> Reject3[Từ chối: Đạt giới hạn mượn và giữ sách tối đa] --> End1
    CheckLoanQuota -- Có --> HoldBook[Gán bản sao: Chuyển RESERVED_HOLD<br>Tạo yêu cầu: READY (Hẹn 3 ngày)]
    
    HoldBook --> DeskAction[Thủ thư vào kho nhặt sách<br>Đem ra quầy & Bấm Xác nhận tại quầy]
    DeskAction --> NotifyPatron[Gửi thông báo: Mời bạn đọc đến quầy nhận sách]
    
    NotifyPatron --> PickupDecision{Bạn đọc đến nhận<br>trong vòng 3 ngày?}
    
    %% Nhánh đến nhận
    PickupDecision -- Có đến nhận --> DeskCheckout[Thủ thư quét mã thẻ & mã vạch sách]
    DeskCheckout --> Fulfill[Yêu cầu chuyển FULFILLED<br>Tạo phiếu mượn LOAN chính thức] --> EndSuccess([Hoàn tất mượn])
    
    %% Nhánh không đến nhận / hủy
    PickupDecision -- Không đến nhận<br>(Quá 3 ngày) --> ExpireCron[Tác vụ nền tự động hủy: EXPIRED]
    PickupDecision -- Chủ động bấm Hủy --> CancelAction[Xét điều kiện hủy]
    
    CancelAction --> CancelCheck{Đã ra quầy VÀ<br>Quá 1 giờ?}
    CancelCheck -- Có --> StrikeNoShow[Tính 1 lần vi phạm No-show]
    CancelCheck -- Không --> FreeNoShow[Miễn phạt vi phạm No-show]
    
    ExpireCron --> StrikeNoShow
    StrikeNoShow --> CheckLockout{Tích lũy 3 lần No-show<br>trong 90 ngày?}
    CheckLockout -- Có --> LockBorrow[Khóa toàn bộ quyền mượn trong 30 ngày]
    CheckLockout -- Chưa đủ 3 lần --> ReAssign[Giải phóng bản sao]
    LockBorrow --> ReAssign
    FreeNoShow --> ReAssign
    
    ReAssign --> HasNext{Còn người khác<br>chờ trong hàng đợi?}
    HasNext -- Có --> AutoPromote
    HasNext -- Không --> SetAvailable[Bản sao trả về AVAILABLE trên giá kệ] --> End1
```

---

## 5.4. QUY TRÌNH THANH LÝ TÀI LIỆU THƯ VIỆN (THÔNG TƯ 02/2020/TT-BVHTTDL)

### 1. Thông tin quy trình
- **Mục tiêu:** Thực hiện thanh lọc tài liệu hư hỏng không thể phục hồi, tài liệu mất không tìm thấy hoặc lạc hậu nội dung theo đúng quy định pháp luật và chuẩn kiểm toán tài sản Nhà nước.
- **Tác nhân tham gia:** Thủ thư quản lý kho (lập đợt), Hội đồng thanh lý, Trưởng thư viện / Admin (thẩm định duyệt), Ban Giám hiệu (ban hành Quyết định phê duyệt).
- **Điều kiện bắt đầu:** Phát hiện các bản sao hư hỏng nặng sau kiểm kê hoặc phục chế không thành công; Sách không ai đang mượn.
- **Kết quả:** Biên bản thanh lý chuyển sang `approved` và khóa vĩnh viễn; Các bản sao chuyển sang `withdrawn`, ẩn khỏi OPAC nhưng lưu sổ kiểm toán tài sản; Xuất in biên bản 3 liên chính thức.
- **Ngoại lệ xử lý:** Người duyệt trùng người lập biên bản (vi phạm Maker-Checker) hoặc thiếu Số Quyết định/Ngày ký của BGH -> Chặn phê duyệt.

### 2. Các bước thực hiện
1. Thủ thư kiểm tra danh mục sách hư hỏng, chọn các bản sao đủ tiêu chuẩn thanh lý và mở chức năng "Lập biên bản thanh lý".
2. Hệ thống kiểm tra: các bản sao không có cuốn nào đang mượn (`borrowed`) hoặc đã thanh lý trước đó (`withdrawn`).
3. Thủ thư nhập Số biên bản dự thảo, lý do thanh lý, danh sách thành viên Hội đồng thanh lý và ghi chú.
4. Hệ thống tạo biên bản `DeaccessionBatch` ở trạng thái Dự thảo (`draft`), tự động tính tổng số bản và tổng nguyên giá; Toàn bộ các bản sao được chuyển sang `pending_deaccession` (bị khóa không thể mượn hay đặt trước).
5. Thủ thư in dự thảo biên bản để Hội đồng thanh lý họp thẩm định thực tế.
6. Thư viện làm Tờ trình và chuyển hồ sơ lên Ban Giám hiệu trường UTH.
7. Ban Giám hiệu xem xét và ban hành Quyết định phê duyệt thanh lý tài sản bằng văn bản giấy có chữ ký và đóng dấu.
8. Trưởng thư viện / Admin mở phần mềm, chọn biên bản thanh lý và nhấn "Phê duyệt biên bản".
9. Hệ thống yêu cầu Trưởng thư viện nhập: Số Quyết định BGH, Ngày ký QĐ, Tên lãnh đạo BGH ký duyệt và phương thức xử lý tài sản.
10. Hệ thống kiểm tra nguyên tắc độc lập Maker-Checker (`batch.created_by != approved_by`). Nếu trùng người lập thì báo lỗi và chặn duyệt.
11. Hệ thống chuyển toàn bộ bản sao sang trạng thái `withdrawn`, ghi nhận số quyết định BGH vào từng bản sao; Biên bản chuyển sang `approved` và khóa bất biến vĩnh viễn.
12. Hệ thống xuất in 3 bản chính thức: (1) Lưu Thư viện, (2) Gửi Phòng Kế hoạch - Tài chính giảm trừ sổ tài sản, (3) Báo cáo Ban Giám hiệu.

### 3. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    Start([Bắt đầu: Phát hiện sách hỏng / nát / lạc hậu]) --> SelectCopies[Thủ thư chọn danh sách bản sao cần thanh lý]
    SelectCopies --> CheckStatus{Có bản sao nào<br>đang mượn hoặc đã thanh lý?}
    CheckStatus -- Có --> Reject1[Từ chối: Cuốn sách đang mượn không thể thanh lý] --> EndErr([Dừng])
    
    CheckStatus -- Hợp lệ --> CreateDraft[Thủ thư tạo Biên bản thanh lý dự thảo: DRAFT<br>Nhập lý do & Thành viên hội đồng]
    CreateDraft --> LockCopies[Toàn bộ bản sao chuyển: PENDING_DEACCESSION<br>Khóa hoàn toàn khỏi mượn và đặt trước]
    
    LockCopies --> CouncilInspect[Hội đồng thanh lý thẩm định hiện vật ngoài đời thực]
    CouncilInspect --> DecisionMeeting{Đạt tiêu chuẩn thanh lọc?}
    
    DecisionMeeting -- Không đồng ý --> CancelDraft[Thủ thư hủy biên bản dự thảo]
    CancelDraft --> FreeCopies[Toàn bộ bản sao hoàn trả về AVAILABLE / DAMAGED] --> EndErr
    
    DecisionMeeting -- Đồng ý thanh lý --> SubmitBGH[Lập tờ trình gửi Ban Giám hiệu trường UTH]
    SubmitBGH --> BGHReview[Ban Giám hiệu ký Quyết định phê duyệt bằng văn bản giấy]
    
    BGHReview --> AdminApprove[Trưởng thư viện / Admin mở duyệt trên phần mềm]
    AdminApprove --> InputLegal[Bắt buộc nhập: Số QĐ BGH & Ngày ký QĐ & Tên người ký]
    
    InputLegal --> MakerCheckerCheck{Người duyệt KHÁC<br>Người lập dự thảo?}
    MakerCheckerCheck -- Trùng người lập --> RejectMaker[Chặn duyệt: Vi phạm kiểm soát độc lập Maker-Checker<br>Thông tư 02/2020/TT-BVHTTDL] --> EndErr
    
    MakerCheckerCheck -- Hợp lệ --> ApproveBatch[Hệ thống cập nhật Biên bản: APPROVED<br>Khóa bất biến vĩnh viễn không thể hủy]
    ApproveBatch --> WithdrawCopies[Toàn bộ bản sao chuyển: WITHDRAWN<br>Ẩn khỏi OPAC, lưu vĩnh viễn sổ kiểm toán]
    
    WithdrawCopies --> Print3Copies[Kết xuất in ấn 3 bản chính thức:<br>1. Lưu Thư viện<br>2. Gửi Phòng Tài chính giảm tài sản<br>3. Báo cáo Ban Giám hiệu] --> Success([Hoàn tất thanh lý])
```

---

## 5.5. QUY TRÌNH THU THẬP VÀ PHÊ DUYỆT ĐỀ XUẤT MUA SẮM TÀI LIỆU

### 1. Thông tin quy trình
- **Mục tiêu:** Tiếp nhận nguyện vọng bổ sung giáo trình, học liệu từ Bạn đọc; Tổ chức bình chọn cộng đồng và phân tầng phê duyệt mua sắm theo định mức kinh phí.
- **Tác nhân tham gia:** Sinh viên, Giảng viên, Thủ thư, Trưởng thư viện / Admin.
- **Điều kiện bắt đầu:** Thư viện đang mở đợt khảo sát đề xuất sách (`CampaignStatus.OPEN`).
- **Kết quả:** Đề xuất được duyệt mua sắm hoặc từ chối có lý do; Khi sách nhập kho, tự động gửi thông báo đến người đề xuất và toàn bộ người đã bình chọn ủng hộ.
- **Ngoại lệ xử lý:** Sách đã có trong kho OPAC, sách đã được người khác đề xuất trong cùng đợt, hoặc vượt trần 3 đề xuất pending -> Chặn tiếp nhận.

### 2. Các bước thực hiện
1. Cán bộ thư viện tạo đợt khảo sát đề xuất sách theo khung thời gian (`start_date` đến `end_date`).
2. Bạn đọc đăng nhập Cổng thông tin, mở mục "Đề xuất mua sách" và nhập nhan đề, tác giả, chuyên ngành, lý do đề xuất.
3. Hệ thống tự động kiểm tra:
   - Đợt khảo sát đang mở.
   - Bạn đọc chưa vượt trần 3 đề xuất đang chờ duyệt (`pending`).
   - Sách chưa có trong kho OPAC.
   - Sách chưa được ai khác đề xuất trong cùng đợt.
4. Nếu hợp lệ, hệ thống tạo đề xuất ở trạng thái `pending`, tự động gán 1 lượt ủng hộ (+1 vote) từ chính người đề xuất.
5. Đề xuất được hiển thị trên "Bảng nguyện vọng cộng đồng". Các bạn đọc khác có thể bấm nút "Ủng hộ (+1)" để tăng độ ưu tiên.
6. Cán bộ thẩm định mở danh sách đề xuất để duyệt mua sắm:
   - **Đề xuất quy mô nhỏ (< 2.000.000đ và < 5 bản):** Thủ thư có thẩm quyền bấm duyệt trực tiếp (`approved`).
   - **Đề xuất quy mô lớn (>= 2.000.000đ hoặc >= 5 bản):** Vượt hạn mức thủ thư, bắt buộc Trưởng thư viện / Admin phê duyệt.
7. Nếu từ chối đề xuất: Cán bộ bắt buộc phải nhập lý do giải trình (`review_note`). Hệ thống chuyển sang `rejected` và gửi thông báo lý do đến bạn đọc.
8. Khi đề xuất được duyệt mua sắm thành công: Hệ thống gửi thông báo đến người đề xuất và tất cả các bạn đọc đã bấm vote.
9. Sau khi mua sắm và biên mục vào kho OPAC: Cán bộ bấm "Đã nhập kho" (`received`), hệ thống tự động gửi thông báo mời các bạn đọc quan tâm đến mượn sách.

### 3. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    Start([Bắt đầu: Thư viện mở đợt khảo sát đề xuất]) --> InputSugg[Bạn đọc nhập thông tin sách đề xuất & lý do]
    InputSugg --> CheckActiveCamp{Đợt khảo sát<br>đang Mở & Còn hạn?}
    CheckActiveCamp -- Đã đóng / Chưa mở --> Reject1[Từ chối: Hiện tại chưa mở đợt khảo sát bổ sung sách] --> EndErr([Dừng])
    
    CheckActiveCamp -- Đang mở --> CheckUserPending{Số đề xuất Pending<br>của bạn đọc < 3?}
    CheckUserPending -- Đã đủ 3 --> Reject2[Từ chối: Đã đạt hạn mức 3 đề xuất chờ duyệt] --> EndErr
    
    CheckUserPending -- Hợp lệ --> CheckOpac{Sách đã có sẵn<br>trong kho OPAC?}
    CheckOpac -- Đã có trong kho --> Reject3[Từ chối: Sách đã có sẵn trong kho, mời tra cứu mượn trực tiếp] --> EndErr
    
    CheckOpac -- Chưa có --> CheckDupCamp{Đã có ai đề xuất<br>trong cùng đợt này?}
    CheckDupCamp -- Đã được đề xuất --> GuideVote[Từ chối tạo trùng: Hướng dẫn bạn đọc sang Bảng cộng đồng bấm Ủng hộ +1] --> EndErr
    
    CheckDupCamp -- Chưa có --> CreateSugg[Tạo đề xuất mới: PENDING<br>Tự động gán 1 lượt vote của chính bạn đọc]
    CreateSugg --> CommunityBoard[Hiển thị lên Bảng nguyện vọng cộng đồng]
    CommunityBoard --> UpvoteAction[Các bạn đọc khác có thể bấm nút Ủng hộ +1]
    
    CommunityBoard --> ReviewAction[Cán bộ thư viện tiến hành thẩm định mua sắm]
    ReviewAction --> Decision{Quyết định phê duyệt?}
    
    Decision -- Từ chối --> InputReason[Bắt buộc nhập lý do từ chối giải trình]
    InputReason --> RejectSugg[Chuyển trạng thái: REJECTED<br>Gửi thông báo nêu rõ lý do cho người đề xuất] --> EndErr
    
    Decision -- Phê duyệt --> CheckThreshold{Kinh phí >= 2 triệu<br>HOẶC Số lượng >= 5 bản?}
    CheckThreshold -- Đúng --> AdminOnlyCheck{Người duyệt là<br>Trưởng TV / Admin?}
    AdminOnlyCheck -- Không (Thủ thư bấm) --> RejectRole[Từ chối: Vượt hạn mức duyệt của Thủ thư, chuyển Admin duyệt] --> ReviewAction
    AdminOnlyCheck -- Đúng (Admin duyệt) --> ApproveSugg[Chuyển trạng thái: APPROVED]
    CheckThreshold -- Sai (Dưới 2 triệu) --> ApproveSugg
    
    ApproveSugg --> NotifyApproved[Gửi thông báo duyệt mua sắm đến người đề xuất & người đã vote]
    NotifyApproved --> Purchasing[Phòng Mua sắm tiến hành đặt mua & biên mục vào kho]
    Purchasing --> MarkReceived[Cán bộ bấm: ĐÃ NHẬP KHO - RECEIVED]
    MarkReceived --> NotifyArrival[Tự động gửi thông báo: Sách đã về kho, mời bạn đọc đến mượn] --> Success([Hoàn tất quy trình])
```

---

## 5.6. QUY TRÌNH KIỂM DUYỆT VÀ PHỤC VỤ HỌC LIỆU SỐ (DRM WATERMARK)

### 1. Thông tin quy trình
- **Mục tiêu:** Đăng tải, thẩm định bản quyền, cấp phép và phục vụ học liệu số (luận văn, giáo trình, bài báo khoa học) trực tuyến an toàn, chống sao chép và phát tán trái phép.
- **Tác nhân tham gia:** Thủ thư / Cán bộ số (tải lên), Trưởng thư viện / Admin (duyệt bản quyền bên thứ ba), Bạn đọc (xem trực tuyến).
- **Điều kiện bắt đầu:** Có tệp tài liệu số định dạng PDF cần phát hành; Bạn đọc có tài khoản đăng nhập.
- **Kết quả:** Học liệu được xuất bản (`published`) theo phạm vi phân quyền; Phiên đọc trực tuyến được cấp kèm lớp phủ Watermark động chứa thông tin bạn đọc.
- **Ngoại lệ xử lý:** Tài liệu bản quyền bên thứ ba do thủ thư duyệt -> Chặn; Bạn đọc không thuộc Khoa/Ngành được phân quyền hoặc tài liệu chưa xuất bản -> Chặn truy cập.

### 2. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    Start([Bắt đầu: Tải lên học liệu số PDF]) --> Upload[Cán bộ tải lên file PDF & Khai báo metadata<br>Tự động đếm số trang theo luồng an toàn]
    Upload --> SaveDraft[Lưu tài liệu: DRAFT, Phiên bản 1]
    SaveDraft --> SubmitApproval[Gửi hồ sơ kiểm duyệt xuất bản: PENDING_APPROVAL]
    
    SubmitApproval --> CheckThirdParty{Nguồn gốc tài liệu có<br>bản quyền bên thứ ba?}
    CheckThirdParty -- Có bản quyền ngoài --> AdminReview{Chỉ Admin mới có<br>thẩm quyền phê duyệt?}
    AdminReview -- Thủ thư duyệt --> BlockApprove[Báo lỗi: Chỉ Admin mới được duyệt tài liệu bên thứ ba] --> SubmitApproval
    AdminReview -- Admin duyệt --> PublishDoc[Chuyển trạng thái: PUBLISHED]
    CheckThirdParty -- Nội bộ UTH / Luận văn --> StaffApprove[Thủ thư hoặc Admin phê duyệt] --> PublishDoc

    PublishDoc --> PatronAccess[Bạn đọc bấm Xem trực tuyến trên Cổng Thư viện số]
    PatronAccess --> CheckDocStatus{Tài liệu đang<br>PUBLISHED?}
    CheckDocStatus -- Đã ngưng / Đã lưu trữ --> BlockRead1[Báo lỗi: Tài liệu tạm ngưng phục vụ] --> EndRead([Dừng])
    
    CheckDocStatus -- Đã xuất bản --> CheckScope{Kiểm tra Access Scope:<br>Đúng Khoa / Ngành / Đối tượng?}
    CheckScope -- Không đúng phạm vi --> BlockRead2[Báo lỗi: Tài liệu giới hạn chuyên ngành] --> EndRead
    
    CheckScope -- Thỏa mãn điều kiện --> InitSession[Khởi tạo phiên đọc bảo mật: SES-YYYYMMDD-XXX<br>Hiệu lực trong 4 giờ liên tục]
    InitSession --> GenWatermark[Tạo lớp phủ Dynamic DRM Watermark:<br>Họ tên + MSSV + Mã phiên + IP + Dấu thời gian]
    GenWatermark --> StreamPdf[Stream dữ liệu PDF hiển thị lớp Watermark chéo góc]
    StreamPdf --> HeartbeatLoop[Trình duyệt gửi Heartbeat mỗi 30s:<br>Lưu trang hiện tại, trang tối đa & tổng thời gian đọc]
    HeartbeatLoop --> EndSuccess([Hoàn tất phiên đọc an toàn])
```

---

## 5.7. QUY TRÌNH QUÉT QUÁ HẠN TỰ ĐỘNG, CHUYỂN MẤT VÀ KHÓA THẺ BẠN ĐỌC

### 1. Thông tin quy trình
- **Mục tiêu:** Tự động hóa công tác nhắc nợ, đôn đốc thu hồi tài liệu, phát hiện vi phạm và áp dụng chế tài kỷ luật công bằng theo quy chế mà không phụ thuộc vào thao tác thủ công của cán bộ.
- **Tác nhân tham gia:** Hệ thống nền tự động (Cron Commands: `auto_lost_loans`, `auto_suspend_users`, `send_due_reminders`, `send_overdue_notices`).
- **Điều kiện bắt đầu:** Máy chủ kích hoạt định kỳ hàng ngày theo lịch trình thời gian thực.
- **Kết quả:** Gửi thông báo nhắc hạn trước 2 ngày, thông báo phạt quá hạn hàng ngày; Tự động khóa quyền mượn nếu quá hạn $> 7$ ngày hoặc nợ phạt $> 50.000$đ; Tự động chuyển mất sau 30 ngày quá hạn; Tự động mở khóa thẻ khi hết vi phạm.

### 2. Sơ đồ quy trình (Mermaid)
```mermaid
flowchart TD
    StartCron([Kích hoạt Cron Job hàng ngày]) --> Task1[Lệnh 1: Quét sách sắp đến hạn - Trước 2 ngày]
    Task1 --> SendDueSoon[Gửi thông báo DUE_SOON nhắc chuẩn bị trả sách / gia hạn]
    
    SendDueSoon --> Task2[Lệnh 2: Quét sách quá hạn hàng ngày]
    Task2 --> SendOverdueNotice[Gửi thông báo OVERDUE: Nêu rõ số ngày trễ & tiền phạt lũy kế]
    
    SendOverdueNotice --> Task3[Lệnh 3: Quét kiểm tra vi phạm ngưỡng - auto_suspend_users]
    Task3 --> CheckOverride{Bạn đọc có văn bản<br>Borrow Override còn hạn?}
    CheckOverride -- Có ngoại lệ --> SkipSuspend[Tạm bỏ qua khóa thẻ để tạo điều kiện học tập]
    
    CheckOverride -- Không có ngoại lệ --> CheckThresholds{Kiểm tra vi phạm ngưỡng:<br>Có sách quá hạn > 7 ngày<br>HOẶC Nợ phạt > 50.000đ?}
    
    CheckThresholds -- Vi phạm --> SuspendCard[Tự động khóa thẻ mượn: is_locked = True<br>Cập nhật lock_reason tương ứng<br>Gửi thông báo kỷ luật đến bạn đọc]
    
    CheckThresholds -- Không vi phạm --> CheckWasSuspended{Trước đó đang bị khóa<br>do vi phạm ngưỡng?}
    CheckWasSuspended -- Đúng, đã khắc phục --> AutoUnsuspend[Tự động mở khóa thẻ: is_locked = False<br>Gửi thông báo khôi phục quyền mượn sách]
    CheckWasSuspended -- Không bị khóa --> NormalKeep[Giữ nguyên trạng thái bình thường]
    
    SuspendCard --> Task4[Lệnh 4: Quét quá hạn nghiêm trọng - auto_lost_loans]
    AutoUnsuspend --> Task4
    SkipSuspend --> Task4
    NormalKeep --> Task4
    
    Task4 --> Check30Days{Có khoản mượn nào<br>quá hạn > 30 ngày?}
    Check30Days -- Không có --> EndCron([Hoàn tất chu trình quét tự động])
    
    Check30Days -- Có quá hạn > 30 ngày --> MarkLostAuto[Tự động chốt mất sách:<br>1. Phiếu mượn & Bản sao chuyển LOST<br>2. Phạt quá hạn 30 ngày: 60.000đ<br>3. Phạt đền sách 200% giá sách + phí 20k<br>4. Khóa thẻ bạn đọc: unpaid_lost_fine<br>5. Gửi thông báo yêu cầu bồi hoàn tài sản] --> EndCron
```
