# BÁO CÁO PHÂN TÍCH LUỒNG NGHIỆP VỤ TOÀN BỘ HỆ THỐNG
# BÁO CÁO PHÂN TÍCH LUỒNG NGHIỆP VỤ TOÀN BỘ HỆ THỐNG
# HỆ THỐNG QUẢN LÝ THƯ VIỆN TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM (UTH LIBRARY)

> **Cơ quan chủ quản:** Trường Đại học Giao thông Vận tải TP.HCM (UTH)  
> **Chuyên ngành:** Công nghệ Thông tin / Hệ thống Thông tin Quản lý  
> **Căn cứ pháp lý & tiêu chuẩn:** Thông tư 02/2020/TT-BVHTTDL, Tiêu chuẩn kiểm định chất lượng AUN-QA  
> **Tài liệu phục vụ:** Thuyết minh Báo cáo Đồ án tốt nghiệp / Khóa luận tốt nghiệp  
> **Phương pháp xây dựng:** Suy ngược nghiệp vụ từ 100% mã nguồn thực tế và kiểm thử tự động (137/139 test đạt)  

---

## MỤC LỤC BÁO CÁO LUỒNG NGHIỆP VỤ

1. [Tổng quan Kiến trúc Luồng Nghiệp vụ Hệ thống Thư viện UTH](#1-tong-quan-kien-truc-luong-nghiep-vu)
2. [Lưu đồ Luồng Nghiệp vụ Vĩ mô Toàn hệ thống (Macro End-to-End Workflow)](#2-luu-do-luong-nghiep-vu-vi-mo)
3. [Luồng Nghiệp vụ 1: Quản lý Bạn đọc & Vòng đời Thẻ Thư viện](#3-luong-nghiep-vu-1-quan-ly-ban-doc--the)
4. [Luồng Nghiệp vụ 2: Tiếp nhận Nhu cầu, Đề xuất & Mua sắm Tài liệu Mới](#4-luong-nghiep-vu-2-de-xuat--mua-sam)
5. [Luồng Nghiệp vụ 3: Biên mục Đầu sách & Quản lý Bản sao Mã vạch Code128](#5-luong-nghiep-vu-3-bien-muc--ma-vach)
6. [Luồng Nghiệp vụ 4: Tra cứu Mục lục Trực tuyến (OPAC) & Khai thác Học liệu số DRM](#6-luong-nghiep-vu-4-tra-cuu-opac--drm)
7. [Luồng Nghiệp vụ 5: Mượn Sách tại Quầy Lưu thông & Đóng băng Chính sách](#7-luong-nghiep-vu-5-muon-sach-tai-quay)
8. [Luồng Nghiệp vụ 6: Gia hạn Thời hạn Mượn Sách Trực tuyến Tự phục vụ](#8-luong-nghiep-vu-6-gia-han-truc-tuyen)
9. [Luồng Nghiệp vụ 7: Đặt trước Tài liệu, Điều phối Hàng chờ & Chế tài No-show](#9-luong-nghiep-vu-7-dat-truoc--hang-cho)
10. [Luồng Nghiệp vụ 8: Hoàn trả Sách, Đánh giá Hư hại & Xử lý Bồi hoàn](#10-luong-nghiep-vu-8-tra-sach--danh-gia-hu-hai)
11. [Luồng Nghiệp vụ 9: Quản lý Công nợ Phạt, Thu tiền mặt & Tự động hóa VietQR SePay](#11-luong-nghiep-vu-9-thu-phat--vietqr)
12. [Luồng Nghiệp vụ 10: Thanh lọc & Tiêu hủy Sách theo Thông tư 02/2020/TT-BVHTTDL](#12-luong-nghiep-vu-10-thanh-ly-thong-tu-02)
13. [Luồng Nghiệp vụ 11: Tác vụ Quét Nền Định kỳ & Cảnh báo Tự động](#13-luong-nghiep-vu-11-tac-vu-quet-nen-dinh-ky)
14. [Đánh giá Tính Toàn vẹn, Điểm Nghẽn (Bottlenecks) và Khuyến nghị Tối ưu](#14-danh-gia-toan-vengap-analysis)

---

<a name="1-tong-quan-kien-truc-luong-nghiep-vu"></a>
## 1. TỔNG QUAN KIẾN TRÚC LUỒNG NGHIỆP VỤ

Hệ thống Quản lý Thư viện UTH được thiết kế xoay quanh hai thực thể trung tâm: **Bạn đọc (Patron)** và **Bản sao Sách vật lý (Physical Copy)**.

Toàn bộ các chuỗi tương tác trong hệ thống là sự phối hợp nhịp nhàng giữa:
- **3 Nhóm Tác nhân Con người:** 
  - *Nhóm Bạn đọc:* Sinh viên chính quy, Giảng viên / Nghiên cứu sinh, Khách vãng lai.
  - *Nhóm Cán bộ Nghiệp vụ:* Thủ thư quầy lưu thông, Thủ thư quản lý kho biên mục.
  - *Nhóm Lãnh đạo / Quản trị:* Trưởng thư viện / Quản trị viên hệ thống (Admin). *(Ban Giám hiệu ký Quyết định giấy ngoài đời thực)*.
- **1 Tác nhân Máy móc Tự động (System Background Engine):** 
  - Máy chủ thực thi định kỳ các tiến trình nền (Cron Jobs) và tiếp nhận tín hiệu Webhook tức thời từ cổng thanh toán ngân hàng.

Các luồng nghiệp vụ được thiết kế chặt chẽ theo các nguyên tắc quản trị đại học hiện đại:
1. **Nguyên tắc "Snapshot" chính sách:** Mọi tham số mượn trả (giá sách, phí xử lý, ngày mượn, tiền phạt/ngày) được "đóng băng" tại thời điểm lập phiếu mượn, đảm bảo việc điều chỉnh quy chế sau này không hồi tố gây thiệt hại cho sinh viên.
2. **Nguyên tắc "Maker-Checker" (Bốn mắt):** Bắt buộc người duyệt đợt thanh lý tài sản phải khác với thủ thư lập đợt, loại trừ rủi ro gian lận thất thoát sách nhà nước.
3. **Nguyên tắc "Tự phục vụ kết hợp Tự động hóa" (Self-service & Automation):** Bạn đọc chủ động gia hạn 1-click, đặt trước giữ chỗ, thanh toán tiền phạt và kích hoạt thẻ 24/7 qua mã VietQR mà không phụ thuộc vào giờ hành chính của quầy thủ thư.

---

<a name="2-luu-do-luong-nghiep-vu-vi-mo"></a>
## 2. LƯU ĐỒ LUỒNG NGHIỆP VỤ VĨ MÔ TOÀN HỆ THỐNG (MACRO WORKFLOW)

Sơ đồ dưới đây mô tả đường đi hoàn chỉnh của **Một Bạn đọc** và **Một Cuốn sách** từ khi gia nhập hệ thống đến khi kết thúc vòng đời:

```mermaid
flowchart TD
    %% VÒNG ĐỜI BẠN ĐỌC
    subgraph PATRON_LIFECYCLE["A. VÒNG ĐỜI BẠN ĐỌC"]
        P1["Phòng Đào tạo gửi Danh sách Sinh viên"] --> P2["Hệ thống lưu hồ sơ chờ (StudentRoster)"]
        P2 --> P3{"Sinh viên đóng lệ phí cấp thẻ (100.000 VNĐ)?"}
        P3 -- "Chuyển khoản SePay VietQR" --> P4["Webhook ngân hàng kích hoạt thẻ tự động"]
        P3 -- "Nộp tiền mặt tại quầy" --> P5["Thủ thư bấm Cấp thẻ 1-click tại quầy"]
        P4 --> P6["Thẻ hoạt động (Niên hạn 365 ngày)"]
        P5 --> P6
        P6 --> P7["Đăng nhập Cổng Thư viện (Portal OPAC)"]
        P7 --> P8["Tham gia Lưu thông Mượn / Đọc / Đặt trước"]
        P8 --> P9{"Phát sinh Vi phạm (Trễ hạn / Hỏng / Mất / No-show)?"}
        P9 -- "Có vi phạm" --> P10["Tự động khóa quyền mượn sách & Gửi cảnh báo"]
        P10 --> P11["Bạn đọc hoàn tất nộp phạt / Đền bù"]
        P11 --> P6
        P9 -- "Đúng hạn, thẻ hết niên hạn" --> P12["Đóng phí 100.000 VNĐ gia hạn thêm 1 năm"]
        P12 --> P6
    end

    %% VÒNG ĐỜI BẢN SAO SÁCH
    subgraph BOOK_LIFECYCLE["B. VÒNG ĐỜI BẢN SAO SÁCH VẬT LÝ"]
        B1["Bạn đọc gửi Đề xuất Mua sách mới"] --> B2{"Thẩm định & Phê duyệt Ngân sách"}
        B2 -- "Dưới 2 triệu & < 5 bản" --> B3["Thủ thư thẩm định phê duyệt"]
        B2 -- "Từ 2 triệu hoặc >= 5 bản" --> B4["Trưởng thư viện / Admin phê duyệt"]
        B3 --> B5["Nhà trường mua sắm & Tiếp nhận sách về Thư viện"]
        B4 --> B5
        B5 --> B6["Biên mục đầu sách & Cấp mã vạch Code128 chuẩn UTH"]
        B6 --> B7["Bản sao Sẵn sàng trên kệ (Available)"]
        B7 --> B8["Quét xuất mượn tại quầy (Borrowed)"]
        B8 --> B9{"Bạn đọc hoàn trả sách tại quầy"}
        B9 -- "Nguyên vẹn & Đúng hạn" --> B10{"Có người xếp hàng đặt trước?"}
        B10 -- "Có hàng chờ" --> B11["Khóa bản sao giữ tại quầy 3 ngày (Reserved Hold)"]
        B10 -- "Không ai chờ" --> B7
        B11 --> B8
        B9 -- "Hư hỏng nặng không thể phục chế" --> B12["Chuyển trạng thái Hư hỏng (Damaged)"]
        B9 -- "Mất sách / Quá hạn > 30 ngày" --> B13["Chuyển trạng thái Đã mất (Lost)"]
        B12 --> B14["Gom vào Đợt thanh lý dự thảo (Thông tư 02)"]
        B13 --> B14
        B14 --> B15{"Kiểm tra Maker-Checker & Quyết định Ban Giám hiệu"}
        B15 -- "Có Quyết định BGH" --> B16["Trưởng thư viện duyệt: Xuất sổ Thanh lý vĩnh viễn (Withdrawn)"]
    end

    %% GIAO THOA GIỮA BẠN ĐỌC VÀ SÁCH
    P8 -.-> B8
    B11 -.-> P8
```

---

<a name="3-luong-nghiep-vu-1-quan-ly-ban-doc--the"></a>
## 3. LUỒNG NGHIỆP VỤ 1: QUẢN LÝ BẠN ĐỌC & VÒNG ĐỜI THẺ THƯ VIỆN

### 3.1. Mục tiêu Nghiệp vụ
Quản lý toàn bộ hồ sơ bạn đọc, từ khâu tiếp nhận dữ liệu sinh viên trúng tuyển từ Phòng Đào tạo, thu lệ phí phát hành thẻ thư viện (100.000 VNĐ), kích hoạt mã vạch Code128, gia hạn niên hạn sử dụng thẻ hằng năm, đến việc kiểm soát tạm khóa và tự động mở khóa thẻ theo các chế tài vi phạm.

### 3.2. Các Tác nhân Tham gia
- **Sinh viên / Giảng viên:** Người thụ hưởng quyền lợi mượn sách.
- **Thủ thư quầy lưu thông:** Người tiếp nhận tiền mặt và kích hoạt thẻ trực tiếp.
- **Cổng thanh toán tự động (SePay Webhook):** Tự động đối soát giao dịch chuyển khoản 24/7.
- **Hệ thống tác vụ nền (`auto_suspend_users`):** Tự động khóa và phục hồi quyền lợi thẻ.

### 3.3. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Đồng bộ danh sách sinh viên từ Phòng Đào tạo"] --> B["Hồ sơ lưu tại bảng StudentRoster (Chưa kích hoạt)"]
    B --> C{"Hình thức nộp phí làm thẻ (100.000 VNĐ)?"}
    
    %% Kênh Chuyển khoản VietQR
    C -- "Quét mã VietQR SePay" --> D["Sinh viên chuyển khoản với cú pháp: UTH MSSV DKTHE"]
    D --> E["Ngân hàng thông báo biến động số dư qua Webhook SePay"]
    E --> F{"Đối soát giao dịch có hợp lệ?"}
    F -- "Sai cú pháp / Trùng lặp" --> G["Ghi nhật ký chờ đối soát thủ công"]
    F -- "Đúng số tiền 100k & Đúng MSSV" --> H["Tự động tạo tài khoản User, sinh mã vạch Code128"]
    
    %% Kênh Tiền mặt tại quầy
    C -- "Nộp tiền mặt tại quầy" --> I["Sinh viên xuất trình CCCD / Thẻ SV tạm thời"]
    I --> J["Thủ thư thu 100.000 VNĐ, nhấn nút Cấp thẻ 1-click"]
    J --> H

    H --> K["Cấp niên hạn sử dụng: card_expiry = Ngày cấp + 365 ngày"]
    K --> L["Thẻ ở trạng thái Hoạt động (is_locked = False)"]
    L --> M["Bạn đọc đăng nhập mượn sách bình thường"]
    
    M --> N{"Phát sinh nguyên nhân vi phạm?"}
    N -- "Đăng nhập sai 5 lần liên tiếp" --> O["Hệ thống khóa tạm thời 15 phút (LockReason.LOGIN)"]
    N -- "Có sách trễ hạn > 7 ngày" --> P["Khóa quyền mượn sách (LockReason.OVERDUE_THRESHOLD)"]
    N -- "Tổng tiền nợ phạt > 50.000 VNĐ" --> Q["Khóa quyền mượn sách (LockReason.UNPAID_FINE_THRESHOLD)"]
    N -- "Bỏ nhận sách 3 lần / 90 ngày" --> R["Khóa quyền mượn sách 30 ngày (LockReason.NO_SHOW_THRESHOLD)"]
    N -- "Sách quá hạn > 30 ngày thành mất" --> S["Khóa thẻ do nợ phạt mất sách (LockReason.UNPAID_LOST_FINE)"]
    N -- "Hết niên hạn 365 ngày" --> T["Khóa quyền mượn: Yêu cầu nộp phí gia hạn 100k/năm"]

    O --> U{"Hết thời gian 15 phút?"}
    U -- "Đủ 15 phút" --> L

    P --> V{"Đã trả hết sách trễ & Nợ phạt <= 50.000đ?"}
    Q --> V
    V -- "Đã hoàn thành nghĩa vụ" --> W["Tác vụ tự động mở khóa thẻ & Gửi thông báo chúc mừng"]
    W --> L

    R --> X{"Đủ thời hạn 30 ngày phạt No-show?"}
    X -- "Đã qua 30 ngày" --> W

    S --> Y{"Đã nộp đủ toàn bộ tiền phạt đền mất sách?"}
    Y -- "Nộp đủ 100% tiền phạt" --> W

    T --> Z{"Đóng lệ phí gia hạn 100.000 VNĐ?"}
    Z -- "Đã nộp phí gia hạn" --> AA["Cộng thêm 365 ngày vào niên hạn thẻ"]
    AA --> L
```

### 3.4. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-01`, `BR-02`, `BR-03`:** Kiểm tra điều kiện hiệu lực thẻ và trạng thái khóa khi mượn sách.
- **`BR-04`, `BR-05`:** Cơ chế khóa đăng nhập 15 phút sau 5 lần sai liên tiếp và rate limit 5 yêu cầu/phút/IP.
- **`BR-31`:** Chế tài khóa quyền mượn 30 ngày khi vi phạm bỏ nhận sách 3 lần trong 90 ngày.
- **`BR-39`, `BR-40`:** Ngưỡng tự động khóa thẻ khi sách trễ > 7 ngày hoặc nợ phạt > 50.000 VNĐ.
- **`BR-41`:** Tự động mở khóa thẻ khi hết sách trễ và nợ phạt <= 50.000 VNĐ.
- **`BR-54`:** Tự động hóa đối soát Webhook SePay qua cú pháp `UTH <MSSV> DKTHE`.

---

<a name="4-luong-nghiep-vu-2-de-xuat--mua-sam"></a>
## 4. LUỒNG NGHIỆP VỤ 2: TIẾP NHẬN NHU CẦU, ĐỀ XUẤT & MUA SẮM TÀI LIỆU MỚI

### 4.1. Mục tiêu Nghiệp vụ
Tạo kênh tương tác dân chủ cho phép Giảng viên và Sinh viên đề xuất các giáo trình, tài liệu chuyên khảo phục vụ học tập và nghiên cứu; tổ chức khảo sát nguyện vọng cộng đồng thông qua cơ chế bình chọn (+1 vote); phân tầng thẩm quyền phê duyệt mua sắm theo quy mô kinh phí và số lượng bản sao.

### 4.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Thư viện mở Đợt khảo sát nhu cầu học liệu mới"] --> B["Bạn đọc truy cập Cổng Đề xuất sách (MySuggestionsPage)"]
    B --> C["Nhập Nhan đề sách, Tác giả, Chuyên ngành và Lý do đề xuất"]
    C --> D{"Đợt khảo sát có đang trong thời gian mở?"}
    D -- "Chưa mở / Đã đóng" --> E["Báo lỗi: Thư viện chưa mở đợt tiếp nhận đề xuất bổ sung"]
    D -- "Đang mở đợt" --> F{"Kiểm tra trùng lặp tựa đề trong kho OPAC?"}
    F -- "Đã có sách trong kho" --> G["Báo lỗi: Sách đã có sẵn trong kho Thư viện UTH"]
    F -- "Chưa có trong kho" --> H{"Đã có bạn đọc khác đề xuất tựa này trong đợt?"}
    H -- "Đã có đề xuất trước" --> I["Hệ thống hiển thị thông báo và điều hướng bấm nút Ủng hộ (+1 vote)"]
    H -- "Chưa ai đề xuất" --> J{"Bạn đọc đã đạt giới hạn 3 đề xuất đang chờ?"}
    J -- "Đã có 3 đề xuất pending" --> K["Báo lỗi: Đã đạt hạn mức tối đa 3 đề xuất đang chờ duyệt"]
    J -- "Dưới 3 đề xuất" --> L["Lưu đề xuất ở trạng thái Chờ duyệt (pending), tự động tính 1 vote"]

    I --> M{"Bạn đọc đã vote sách này chưa?"}
    M -- "Đã vote rồi" --> N["Thông báo: Bạn đã bình chọn cho đề xuất này rồi"]
    M -- "Chưa vote" --> O["Tăng số lượt ủng hộ thêm 1 (votes = votes + 1)"]

    L --> P["Cán bộ thư viện mở trang Thẩm định Đề xuất (SuggestionsReviewPage)"]
    O --> P
    P --> Q{"Quy mô kinh phí và số lượng đề xuất?"}
    Q -- "Kinh phí < 2.000.000 VNĐ và Số lượng < 5 bản" --> R["Thủ thư hoặc Quản trị viên thẩm định"]
    Q -- "Kinh phí >= 2.000.000 VNĐ hoặc Số lượng >= 5 bản" --> S["Chỉ Quản trị viên (Admin) mới có quyền duyệt"]
    
    R --> T{"Kết quả thẩm định?"}
    S --> T
    T -- "Từ chối mua sắm" --> U["Bắt buộc nhập lý do giải trình, chuyển trạng thái REJECTED"]
    U --> V["Gửi thông báo nêu rõ nguyên nhân từ chối đến người đề xuất"]
    T -- "Đồng ý mua sắm" --> W["Nhập ghi chú phê duyệt, chuyển trạng thái APPROVED"]
    W --> X["Gửi thông báo chúc mừng đến người đề xuất và toàn bộ người đã vote (+1)"]
    X --> Y["Thư viện thực hiện thủ tục mua sắm ngoài đời thực"]
    Y --> Z["Sách về kho: Chuyển trạng thái RECEIVED, biên mục vào OPAC"]
```

### 4.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-48`:** Bạn đọc chỉ được gửi đề xuất trong khung thời gian hợp lệ của đợt khảo sát.
- **`BR-49`:** Kiểm tra tự động chống trùng lặp với kho OPAC và với các đề xuất khác trong cùng đợt.
- **`BR-50`:** Giới hạn mỗi bạn đọc có tối đa 3 đề xuất ở trạng thái chờ duyệt (`pending`).
- **`BR-51`:** Phân tầng thẩm quyền phê duyệt: dưới 2 triệu / 5 bản thuộc quyền Thủ thư; từ 2 triệu hoặc từ 5 bản trở lên bắt buộc quyền Trưởng thư viện / Admin. *(Ghi nhận: Triển khai một phần do bảng dữ liệu hiện chưa có cột lưu trữ kinh phí và số lượng)*.
- **`UC-15`, `UC-16`, `UC-17`:** Đặc tả use case gửi đề xuất, bình chọn cộng đồng và thẩm định mua sắm.

---

<a name="5-luong-nghiep-vu-3-bien-muc--ma-vach"></a>
## 5. LUỒNG NGHIỆP VỤ 3: BIÊN MỤC ĐẦU SÁCH & QUẢN LÝ BẢN SAO MÃ VẠCH CODE128

### 5.1. Mục tiêu Nghiệp vụ
Quản lý chuẩn hóa danh mục tài liệu xuất bản theo tiêu chuẩn thư mục quốc tế (ISBN, tác giả, nhà xuất bản, năm, chuyên ngành đào tạo UTH); tự động sinh mã vạch chuẩn công nghiệp Code128 cho từng bản sao vật lý phục vụ máy quét quang học; thiết lập phân loại sách đọc tại chỗ hoặc cho mượn về; hỗ trợ nạp dữ liệu hàng loạt từ tệp CSV và kiểm soát chặt chẽ điều kiện xóa đầu sách.

### 5.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Tiếp nhận ấn phẩm mới về kho thư viện"] --> B{"Hình thức nạp dữ liệu vào hệ thống?"}
    B -- "Nhập lẻ từng đầu sách" --> C["Thủ thư nhập Form biên mục: Tựa đề, Tác giả, ISBN, Năm, Giá bìa, Phí xử lý"]
    B -- "Nhập hàng loạt từ tập tin" --> D["Thủ thư tải lên tệp CSV theo mẫu quy định"]
    D --> E["Hệ thống xác thực cấu trúc tệp, kiểm tra chống trùng mã ISBN"]
    E --> F["Tạo hàng loạt đầu sách và lưu vào cơ sở dữ liệu"]
    C --> G["Lưu thông tin đầu sách mới (Book)"]

    G --> H["Thủ thư thực hiện tạo các Bản sao vật lý (Copy)"]
    F --> H
    H --> I["Chọn Chuyên ngành đào tạo phục vụ (ví dụ: CNTT, KTVT, CKT)"]
    I --> J["Hệ thống truy vấn số thứ tự lớn nhất hiện có của chuyên ngành"]
    J --> K["Sinh mã vạch chuẩn UTH: UTH-[MÃ_KHOA]-[6 CHỮ SỐ TĂNG DẦN]"]
    K --> L["Xuất nhãn mã vạch định dạng Code128 (ảnh PNG hoặc vector SVG)"]
    L --> M["Thủ thư in nhãn mã vạch dán lên gáy và trang bìa cuốn sách"]
    M --> N["Thiết lập thuộc tính bản sao: Cho mượn về nhà HOẶC Chỉ đọc tại chỗ (reading_room_only)"]
    N --> O["Ghi nhận vị trí ngăn giá kệ vật lý (shelf_location)"]
    O --> P["Bản sao chuyển sang trạng thái Sẵn sàng (available)"]

    P --> Q{"Yêu cầu Xóa đầu sách khỏi hệ thống?"}
    Q -- "Cán bộ bấm xóa đầu sách" --> R{"Đầu sách có vi phạm ràng buộc bảo toàn dữ liệu?"}
    R -- "Đang có bản sao vật lý trên kệ" --> S["Báo lỗi BOOK_HAS_COPIES: Vui lòng xóa hết bản sao trước"]
    R -- "Đang có phiếu mượn hoạt động" --> T["Báo lỗi BOOK_HAS_ACTIVE_LOANS: Sách đang được mượn"]
    R -- "Đang có người đặt trước" --> U["Báo lỗi BOOK_HAS_ACTIVE_RESERVATIONS: Sách có người chờ"]
    R -- "Đã từng phát sinh lịch sử mượn trả" --> V["Báo lỗi BOOK_HAS_LOAN_HISTORY: Không được xóa sách đã lưu thông"]
    R -- "Đã từng có bản sao bị thanh lý" --> W["Báo lỗi BOOK_HAS_WITHDRAWN_COPIES: Cấm xóa hồ sơ kiểm toán AUN-QA"]
    R -- "Chưa từng có bản sao & Chưa lưu thông" --> X["Chỉ Quản trị viên (Admin) mới có quyền thực hiện xóa hẳn"]
```

### 5.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-43`:** Cấu trúc mã vạch bắt buộc tuân thủ regex `^UTH-([A-Z0-9]{2,10})-(\d{6})$`, sinh tự động tăng dần.
- **`BR-44`:** Quy tắc bảo toàn dữ liệu kiểm toán và hồ sơ kiểm định AUN-QA: Chặn tuyệt đối hành vi xóa đầu sách đã phát sinh lưu thông hoặc có bản sao thanh lý.
- **`BR-13`:** Thiết lập cờ `reading_room_only = True` để ngăn chặn mượn về nhà.

---

<a name="6-luong-nghiep-vu-4-tra-cuu-opac--drm"></a>
## 6. LUỒNG NGHIỆP VỤ 4: TRA CỨU MỤC LỤC TRỰC TUYẾN (OPAC) & KHAI THÁC HỌC LIỆU SỐ DRM

### 6.1. Mục tiêu Nghiệp vụ
Cung cấp công cụ tra cứu mục lục trực tuyến (OPAC) thân thiện, hỗ trợ tìm kiếm toàn văn tiếng Việt không dấu (Unaccent) với tốc độ tức thời; tích hợp Cổng Học liệu số phục vụ 10 loại hình tài liệu điện tử (giáo trình, đề tài NCKH, khóa luận tốt nghiệp...) được bảo vệ bản quyền bằng lớp phủ Watermark động đa thông tin (họ tên, MSSV, IP, mã phiên, dấu thời gian), ngăn chặn triệt để hành vi chụp ảnh màn hình và phát tán trái phép.

### 6.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Người dùng truy cập Cổng Thư viện UTH"] --> B["Nhập từ khóa tìm kiếm trên thanh tra cứu OPAC"]
    B --> C["Hệ thống chuẩn hóa từ khóa: Loại bỏ dấu tiếng Việt (Unaccent), cắt tỉa khoảng trắng"]
    C --> D["Truy vấn cơ sở dữ liệu: So khớp Nhan đề, Tác giả, ISBN, Năm xuất bản, Chuyên ngành"]
    D --> E["Hiển thị danh sách kết quả kèm số lượng bản sao sẵn sàng và vị trí giá kệ"]
    
    E --> F{"Người dùng chọn loại tài liệu muốn khai thác?"}
    
    %% Khai thác Sách vật lý
    F -- "Sách in vật lý" --> G["Xem thông tin chi tiết: Danh sách bản sao, tình trạng còn sách trên kệ"]
    G --> H{"Kho còn sách sẵn sàng cho mượn?"}
    H -- "Còn sách trên kệ" --> I["Bạn đọc ghi nhận vị trí kệ đến lấy hoặc bấm Đặt giữ trước"]
    H -- "Hết sạch sách" --> J["Bạn đọc bấm nút Đặt trước để xếp hàng đợi"]

    %% Khai thác Học liệu số trực tuyến
    F -- "Học liệu số trực tuyến" --> K["Bạn đọc bấm Đọc trực tuyến (Digital Library)"]
    K --> L{"Kiểm tra quyền truy cập của Bạn đọc?"}
    L -- "Chưa đăng nhập" --> M["Yêu cầu đăng nhập tài khoản sinh viên/giảng viên UTH"]
    L -- "Tài liệu yêu cầu thẻ còn hạn mà thẻ đã hết hạn" --> N["Báo lỗi ACCESS_DENIED: Thẻ thư viện đã hết hạn"]
    L -- "Tài liệu giới hạn theo Khoa mà bạn đọc trái Khoa" --> O["Báo lỗi ACCESS_DENIED: Tài liệu chỉ phục vụ Khoa đào tạo tương ứng"]
    L -- "Thỏa mãn đầy đủ điều kiện" --> P{"Kiểm tra phiên đọc hiện hành trong 4 giờ?"}
    
    P -- "Đã có phiên còn hạn trong 4 giờ" --> Q["Tái sử dụng phiên đọc cũ, mở lại đúng trang đang đọc dở"]
    P -- "Chưa có phiên / Phiên cũ đã hết hạn" --> R["Khởi tạo phiên đọc mới (session_code), thời hạn hiệu lực 4 giờ"]
    
    Q --> S["Hệ thống sinh lớp phủ Watermark động thời gian thực"]
    R --> S
    S --> T["Watermark chéo mờ chứa: Họ tên, MSSV, Địa chỉ IP, Mã phiên, Dấu thời gian"]
    T --> U["Trình đọc PDF nạp dữ liệu và vẽ đè lớp Watermark trên từng trang hiển thị"]
    U --> V["Định kỳ mỗi 30 giây: Trình duyệt gửi tín hiệu Heartbeat duy trì phiên & Ghi nhận thời gian đọc"]
    V --> W{"Người dùng có nhu cầu Tải tệp gốc (Download PDF)?"}
    W -- "Tài liệu bật cờ cho phép tải (allow_download = True)" --> X["Cho phép tải tệp PDF về máy tính"]
    W -- "Tài liệu chỉ cho phép đọc trực tuyến" --> Y["Ẩn nút tải và chặn toàn bộ phím tắt in ấn/lưu tệp"]
```

### 6.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-52`:** Thẩm quyền duyệt xuất bản học liệu số: Bản quyền bên thứ ba bắt buộc do Trưởng thư viện / Admin duyệt; Học liệu nội bộ UTH thủ thư được duyệt.
- **`BR-53`:** Thời hạn phiên đọc tối đa 4 giờ, duy trì nhịp tim 30 giây, bắt buộc nhúng Watermark động bảo vệ quyền tác giả.
- **`UC-18`, `UC-19`:** Xuất bản học liệu số và khởi tạo phiên đọc an toàn có Watermark DRM.

---

<a name="7-luong-nghiep-vu-5-muon-sach-tai-quay"></a>
## 7. LUỒNG NGHIỆP VỤ 5: MƯỢN SÁCH TẠI QUẦY LƯU THÔNG & ĐÓNG BĂNG CHÍNH SÁCH

### 7.1. Mục tiêu Nghiệp vụ
Tối ưu hóa tốc độ tác nghiệp quầy lưu thông phục vụ hàng trăm lượt mượn mỗi ngày; hỗ trợ máy quét mã vạch Code128 với cơ chế tự động bắt phím Enter; thực hiện kiểm tra đa tầng điều kiện tư cách bạn đọc trong một giao dịch cơ sở dữ liệu duy nhất; thực hiện đóng băng (snapshot) toàn bộ thông số chính sách tại thời điểm xuất mượn để bảo vệ quyền lợi sinh viên.

### 7.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Bạn đọc mang sách đến quầy lưu thông"] --> B["Thủ thư dùng máy quét mã vạch quét thẻ bạn đọc"]
    B --> C["Hệ thống kiểm tra tư cách bạn đọc (validate_user_can_borrow)"]
    
    C --> D{"Thẻ có bị khóa (is_locked = True)?"}
    D -- "Bị khóa" --> E["Chặn mượn: Tài khoản bạn đọc hiện đang bị khóa"]
    D -- "Không khóa" --> F{"Thẻ có hết hạn sử dụng?"}
    F -- "Hết hạn" --> G["Chặn mượn: Thẻ bạn đọc đã hết hạn sử dụng"]
    F -- "Còn hạn" --> H{"Có sách quá hạn chưa hoàn trả?"}
    H -- "Có sách trễ" --> I{"Có quyền mượn ngoại lệ còn hiệu lực trong ngày?"}
    H -- "Không có sách trễ" --> J{"Có khoản tiền phạt nào chưa thanh toán?"}
    I -- "Không có ngoại lệ" --> K["Chặn mượn: Bạn đọc có sách quá hạn chưa trả"]
    I -- "Có duyệt ngoại lệ" --> L["Bỏ qua lỗi sách trễ/nợ phạt, cho phép tiếp tục"]
    J -- "Có nợ phạt" --> I
    J -- "Không nợ phạt" --> L

    L --> M["Thủ thư lần lượt quét mã vạch từng cuốn sách vào giỏ mượn"]
    M --> N{"Kiểm tra điều kiện của từng cuốn sách vật lý"}
    
    N --> O{"Sách có dán nhãn Chỉ đọc tại chỗ?"}
    O -- "reading_room_only = True" --> P["Từ chối: Bản sao này chỉ dành để đọc tại chỗ"]
    O -- "Sách mượn về" --> Q{"Trạng thái sách có sẵn sàng hoặc giữ đúng người?"}
    Q -- "Đang cho người khác mượn / Giữ cho người khác" --> R["Từ chối: Sách đang được mượn hoặc giữ cho bạn đọc khác"]
    Q -- "Hợp lệ" --> S{"Bạn đọc đã mượn một bản khác của cùng đầu sách này?"}
    S -- "Đã mượn cùng tựa đề" --> T["Từ chối: Bạn đọc đang mượn một bản khác của đầu sách này"]
    S -- "Chưa mượn tựa này" --> U{"Tổng số sách mượn + sách đang giữ vượt hạn mức?"}
    U -- "Vượt trần (Sinh viên: 5 cuốn, Giảng viên: 10 cuốn)" --> V["Từ chối: Đã đạt giới hạn số sách tối đa cho phép"]
    U -- "Trong hạn mức cho phép" --> W["Thêm cuốn sách vào giỏ mượn hợp lệ"]

    W --> X{"Còn cuốn sách nào cần quét tiếp không?"}
    X -- "Còn sách" --> M
    X -- "Đã quét xong giỏ sách" --> Y["Thủ thư nhấn Xác nhận xuất mượn (Checkout)"]
    
    Y --> Z["Hệ thống mở Database Transaction & Khóa bi quan select_for_update"]
    Z --> AA["Tạo bản ghi Phiếu mượn mới (Loan)"]
    AA --> AB["Lưu Snapshot chính sách: loan_days, fine_per_day, book_price, processing_fee"]
    AB --> AC["Tính ngày hạn chót: 23:59:59 của ngày thứ N theo lịch tự nhiên (SV: 14 ngày, GV: 30 ngày)"]
    AC --> AD["Chuyển trạng thái bản sao sang Đang cho mượn (borrowed)"]
    AD --> AE["Nếu sách mượn từ danh sách giữ đặt trước: Chuyển yêu cầu đặt trước sang FULFILLED"]
    AE --> AF["Ghi nhật ký kiểm toán AuditLog, xuất biên nhận mượn sách cho bạn đọc"]
    AF --> AG["Gửi thông báo In-App mượn sách thành công đến tài khoản sinh viên"]
```

### 7.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-09`:** Hạn mức mượn tối đa: Sinh viên 5 cuốn; Giảng viên 10 cuốn (tính tổng cả sách đang mượn và sách đang giữ chờ nhận tại quầy).
- **`BR-10`, `BR-11`:** Chặn mượn khi có sách quá hạn hoặc nợ phạt chưa thanh toán; ngoại lệ qua cơ chế `borrow_override`.
- **`BR-12`:** Mỗi bạn đọc chỉ mượn tối đa 1 bản sao của cùng một đầu sách tại một thời điểm.
- **`BR-16`:** Hạn trả chót luôn là 23:59:59 của ngày thứ N theo lịch tự nhiên, không tự lùi ngày nếu trùng ngày lễ.
- **`BR-18`:** Đóng băng toàn bộ tham số vào các trường `*_snapshot` của bảng phiếu mượn.
- **`BR-42`:** Khóa dòng bi quan chống tranh chấp dữ liệu khi nhiều thủ thư cùng thao tác.

---

<a name="8-luong-nghiep-vu-6-gia-han-truc-tuyen"></a>
## 8. LUỒNG NGHIỆP VỤ 6: GIA HẠN THỜI HẠN MƯỢN SÁCH TRỰC TUYẾN TỰ PHỤC VỤ

### 8.1. Mục tiêu Nghiệp vụ
Cho phép bạn đọc chủ động kéo dài thời hạn mượn sách thêm 7 ngày thông qua cổng trực tuyến mà không cần mang sách đến quầy; đồng thời kiểm soát nghiêm ngặt nguyên tắc công bằng: không gia hạn khi sách đã quá hạn và không gia hạn khi đầu sách đang có bạn đọc khác xếp hàng chờ đợi.

### 8.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Bạn đọc truy cập mục Sách đang mượn (MyLoansPage)"] --> B["Bấm nút Gia hạn trực tuyến trên cuốn sách mong muốn"]
    B --> C["Hệ thống mở Database Transaction kiểm tra các điều kiện gia hạn"]
    
    C --> D{"Phiếu mượn có đang ở trạng thái Hoạt động (active)?"}
    D -- "Không phải active" --> E["Báo lỗi: Phiếu mượn không ở trạng thái hợp lệ để gia hạn"]
    D -- "active" --> F{"Cuốn sách đã bị quá hạn trả (due_at < now)?"}
    F -- "Đã quá hạn dù chỉ 1 ngày" --> G["Báo lỗi RENEWAL_OVERDUE: Không thể gia hạn sách khi sách đã bị quá hạn trả"]
    F -- "Chưa quá hạn" --> H{"Số lần đã gia hạn đạt trần tối đa?"}
    H -- "renewal_count >= 1 (Đã gia hạn 1 lần)" --> I["Báo lỗi RENEWAL_LIMIT_REACHED: Sách này đã đạt số lần gia hạn tối đa cho phép"]
    H -- "Chưa từng gia hạn (renewal_count == 0)" --> J{"Đầu sách có người khác đang xếp hàng đặt trước?"}
    J -- "Có yêu cầu đặt trước pending hoặc ready" --> K["Báo lỗi RENEWAL_HAS_RESERVATION: Đầu sách này đang có bạn đọc khác xếp hàng chờ mượn"]
    J -- "Không ai đặt trước" --> L{"Bạn đọc có bị khóa thẻ hoặc đang nợ phạt?"}
    L -- "Có vi phạm thẻ/nợ phạt" --> M["Báo lỗi: Thẻ không đủ điều kiện thực hiện gia hạn trực tuyến"]
    L -- "Đủ điều kiện" --> N["Thực hiện gia hạn thành công"]

    N --> O["Cộng thêm đúng 7 ngày vào hạn trả hiện tại: due_at = due_at + 7 ngày"]
    O --> P["Tăng số lần gia hạn lên 1: renewal_count = renewal_count + 1"]
    P --> Q["Ghi nhật ký kiểm toán hành động RENEW_LOAN"]
    Q --> R["Gửi thông báo In-App thông báo hạn trả mới (23:59:59 sau 7 ngày) cho sinh viên"]
```

### 8.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-19`:** Chặn gia hạn tuyệt đối khi sách đã bị quá hạn trả (`due_at < now`).
- **`BR-20`:** Mỗi cuốn sách chỉ được gia hạn tối đa 1 lần duy nhất; mỗi lần gia hạn cộng thêm 7 ngày.
- **`BR-21`:** Chặn gia hạn nếu đầu sách đang có bạn đọc khác xếp hàng đặt trước (`pending` hoặc `ready`).
- **`BR-22`:** Chặn gia hạn khi thẻ bạn đọc hết hạn, bị khóa hoặc có tiền phạt chưa thanh toán.

---

<a name="9-luong-nghiep-vu-7-dat-truoc--hang-cho"></a>
## 9. LUỒNG NGHIỆP VỤ 7: ĐẶT TRƯỚC TÀI LIỆU, ĐIỀU PHỐI HÀNG CHỜ & CHẾ TÀI NO-SHOW

### 9.1. Mục tiêu Nghiệp vụ
Giải quyết nhu cầu tiếp cận tài liệu khi toàn bộ bản sao của đầu sách đang được mượn hết thông qua hàng đợi tự động (FIFO); cơ chế thông báo và giữ sách tại quầy trong 3 ngày khi có sách sẵn sàng; áp dụng chế tài kỷ luật No-show để ngăn ngừa hành vi giữ sách ảo gây lãng phí tài nguyên thư viện.

### 9.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Bạn đọc bấm Đặt trước trên trang Chi tiết đầu sách"] --> B["Hệ thống kiểm tra tư cách bạn đọc"]
    B --> C{"Thẻ bạn đọc hợp lệ, không nợ phạt, không sách trễ?"}
    C -- "Không đủ điều kiện" --> D["Từ chối đặt trước: Thẻ không hợp lệ hoặc đang có vi phạm"]
    C -- "Đủ điều kiện" --> E{"Đầu sách có bản sao cho mượn về nhà?"}
    E -- "Toàn bộ chỉ đọc tại chỗ" --> F["Từ chối: Đầu sách này chỉ phục vụ đọc tại chỗ"]
    E -- "Có bản sao mượn về" --> G{"Bạn đọc đã mượn hoặc đã đặt đầu sách này?"}
    G -- "Đã mượn / Đã đặt" --> H["Từ chối: Bạn đọc đã có một yêu cầu mượn hoặc giữ cho đầu sách này"]
    G -- "Chưa mượn/chưa đặt" --> I{"Kho còn bản sao sẵn sàng (available)?"}

    %% Nhánh còn sách: Giữ sách tại quầy
    I -- "Kho còn sách sẵn sàng" --> J{"Số sách mượn + giữ sách >= hạn mức tối đa?"}
    J -- "Vượt hạn mức mượn" --> K["Từ chối: Bạn đọc đã đạt giới hạn số sách mượn/chờ nhận tối đa"]
    J -- "Trong hạn mức" --> L["Khóa 1 bản sao sang trạng thái reserved_hold"]
    L --> M["Tạo yêu cầu đặt trước ở trạng thái Sẵn sàng nhận (ready)"]
    M --> N["Thiết lập thời hạn giữ sách tại quầy: hold_expires_at = now + 3 ngày"]
    N --> O["Gửi thông báo mời bạn đọc đến Quầy lưu thông nhận sách trong vòng 3 ngày"]

    %% Nhánh hết sạch sách: Xếp hàng chờ FIFO
    I -- "Kho hết sạch sách mượn về" --> P{"Số lượng đặt trước đang chờ (pending) >= hạn ngạch?"}
    P -- "Đạt trần (SV: 3 cuốn, GV: 5 cuốn)" --> Q["Từ chối: Đã đạt số lượng mượn sách đang chờ tối đa"]
    P -- "Trong hạn ngạch" --> R["Lấy số thứ tự hàng đợi: queue_position = max + 1"]
    R --> S["Tạo yêu cầu đặt trước ở trạng thái Chờ đợi (pending)"]
    S --> T["Hiển thị vị trí xếp hàng chờ của bạn đọc"]

    %% Xử lý khi Sách về quầy (Trả sách)
    U["Một cuốn sách thuộc đầu sách này được hoàn trả về quầy"] --> V{"Kiểm tra hàng đợi đặt trước của đầu sách"}
    V -- "Có người chờ" --> W["Lấy người có queue_position nhỏ nhất"]
    W --> X{"Người đầu hàng còn đủ tư cách thẻ?"}
    X -- "Mất tư cách (bị khóa/hết hạn)" --> Y["Hủy yêu cầu người này, xét tiếp người kế tiếp trong hàng"]
    Y --> W
    X -- "Đủ tư cách thẻ" --> L

    %% Xử lý Hủy & No-show
    O --> Z{"Sự kiện diễn ra trong thời hạn 3 ngày giữ sách?"}
    Z -- "Bạn đọc đến quầy nhận sách" --> AA["Thủ thư xuất mượn, chuyển đặt trước sang FULFILLED"]
    Z -- "Quá 3 ngày không đến nhận" --> AB["Tác vụ tự động hủy: Chuyển sang EXPIRED, tính 1 vi phạm No-show"]
    Z -- "Bạn đọc chủ động bấm Hủy giữ sách" --> AC{"Thời điểm hủy so với lúc đặt?"}
    AC -- "Hủy trong vòng 1 giờ HOẶC sách chưa ra quầy" --> AD["Hủy yêu cầu thành công, MIỄN PHẠT No-show (0 gậy)"]
    AC -- "Hủy sau 1 giờ VÀ sách đã ra quầy" --> AE["Hủy yêu cầu, GHI NHẬN 1 LẦN VI PHẠM No-show (1 gậy)"]
    
    AB --> AF["Chuyển cuốn sách cho người tiếp theo trong hàng chờ hoặc về kệ sẵn sàng"]
    AE --> AF
    AD --> AF

    AF --> AG{"Kiểm tra tổng số gậy No-show trong 90 ngày gần nhất?"}
    AG -- "Tích lũy đủ 3 lần No-show trong 90 ngày" --> AH["Tự động khóa quyền mượn sách trong thời hạn 30 ngày"]
    AG -- "Dưới 3 lần" --> AI["Ghi nhận vi phạm, duy trì trạng thái thẻ"]
```

### 9.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-23`, `BR-24`:** Cơ chế giữ sách 3 ngày khi còn sách và xếp hàng tăng dần FIFO khi hết sách.
- **`BR-25`:** Giới hạn đặt trước đang chờ: Sinh viên tối đa 3 cuốn; Giảng viên tối đa 5 cuốn.
- **`BR-26`:** Mỗi bạn đọc chỉ được đặt 1 cuốn/tựa; không được đặt cuốn mình đang mượn hoặc đang giữ.
- **`BR-29`:** Quy tắc miễn phạt No-show khi hủy trong 1 giờ hoặc sách chưa ra quầy; phạt 1 gậy nếu hủy muộn.
- **`BR-30`, `BR-31`:** Hết hạn 3 ngày tính 1 No-show; tích lũy 3 lần trong 90 ngày khóa quyền mượn 30 ngày.

---

<a name="10-luong-nghiep-vu-8-tra-sach--danh-gia-hu-hai"></a>
## 10. LUỒNG NGHIỆP VỤ 8: HOÀN TRẢ SÁCH, ĐÁNH GIÁ HƯ HẠI & XỬ LÝ BỒI HOÀN

### 10.1. Mục tiêu Nghiệp vụ
Tiếp nhận sách hoàn trả, tự động tính số ngày quá hạn và tiền phạt theo snapshot; đánh giá khách quan hiện trạng vật lý cuốn sách (bình thường, hỏng nhẹ, hỏng vừa, hỏng nặng, hoặc mất) để lập biên bản bồi thường; tự động điều phối sách hoàn trả cho bạn đọc đang chờ trong hàng đợi.

### 10.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Tiếp nhận sách hoàn trả tại quầy lưu thông"] --> B["Thủ thư dùng máy quét mã vạch quét mã trên cuốn sách"]
    B --> C["Hệ thống truy xuất phiếu mượn hoạt động tương ứng"]
    C --> D["Tính số ngày trễ hạn: days_late = max(0, Ngày trả - Ngày đến hạn)"]
    
    D --> E{"Trả có trễ hạn không (days_late > 0)?"}
    E -- "Có trễ hạn" --> F["Tính phạt quá hạn: days_late x 2.000 VNĐ (theo snapshot)"]
    E -- "Đúng hạn" --> G["Tiền phạt quá hạn = 0 VNĐ"]

    F --> H["Thủ thư kiểm tra trực tiếp hiện trạng vật lý cuốn sách"]
    G --> H

    H --> I{"Tình trạng hiện vật của cuốn sách?"}
    
    %% Nhánh 1: Bình thường
    I -- "Bình thường (Normal)" --> J["Cập nhật phiếu mượn sang Đã trả (returned)"]
    J --> K{"Đầu sách có người xếp hàng đặt trước?"}
    K -- "Có người chờ" --> L["Chuyển bản sao sang reserved_hold, giữ 3 ngày cho người đầu hàng"]
    K -- "Không ai chờ" --> M["Chuyển bản sao về trạng thái Sẵn sàng trên kệ (available)"]

    %% Nhánh 2: Hư hỏng
    I -- "Hư hỏng (Damaged)" --> N["Thủ thư chọn mức độ tổn hại vật chất"]
    N --> O{"Mức độ hư hỏng?"}
    O -- "Hỏng nhẹ" --> P["Phạt bồi hoàn = 20% giá sách snapshot"]
    O -- "Hỏng vừa" --> Q["Phạt bồi hoàn = 50% giá sách snapshot"]
    O -- "Hỏng nặng" --> R["Phạt bồi hoàn = 80% giá sách snapshot"]
    P --> S["Thủ thư có quyền điều chỉnh số tiền phạt nhưng không vượt quá trần và bắt buộc ghi chú"]
    Q --> S
    R --> S
    S --> T["Sinh khoản phạt loại Hư hỏng (FineType.DAMAGE) ở trạng thái unpaid"]
    T --> U["Chuyển bản sao sang trạng thái Hư hỏng (damaged), rút khỏi giá kệ lưu thông"]

    %% Nhánh 3: Báo mất sách tại quầy
    I -- "Báo mất sách (Lost)" --> V["Hệ thống áp dụng công thức phạt mất sách tại quầy"]
    V --> W["Tiền phạt mất = 100% giá sách snapshot + Phí xử lý 20.000 VNĐ"]
    W --> X["Sinh khoản phạt loại Mất sách (FineType.LOST) ở trạng thái unpaid"]
    X --> Y["Phiếu mượn chuyển sang LOST, bản sao chuyển sang LOST"]
    Y --> Z["Tự động khóa thẻ bạn đọc do nợ phạt mất sách (LockReason.UNPAID_LOST_FINE)"]

    %% Tổng hợp tiền phạt
    F --> AA{"Tổng số tiền phạt phát sinh (Quá hạn + Hỏng/Mất)?"}
    T --> AA
    X --> AA
    AA -- "Có phát sinh phạt" --> AB["Gửi thông báo phát sinh tiền phạt đến tài khoản bạn đọc"]
    AA -- "Không phạt (Trả đúng hạn & nguyên vẹn)" --> AC["Hoàn tất trả sách, xuất phiếu xác nhận hoàn tất"]
    AB --> AD["Bạn đọc có thể nộp tiền mặt ngay tại quầy hoặc quét mã VietQR tự nộp"]
```

### 10.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-32`:** Trả sách đúng hạn và nguyên vẹn: hoàn tất phiếu mượn, không phát sinh tiền phạt.
- **`BR-33`:** Phạt quá hạn 2.000 VNĐ / ngày / cuốn (không có ngày ân hạn).
- **`BR-34`:** Phạt bồi hoàn hư hỏng: nhẹ 20%, vừa 50%, nặng 80% giá sách snapshot.
- **`BR-35`:** Phạt mất sách tại quầy: 100% giá sách snapshot + phí xử lý 20.000 VNĐ (bồi thường bằng sách cùng loại chỉ thu phí xử lý).
- **`BR-36`:** Phân biệt rõ với tác vụ tự động quá hạn 30 ngày (phạt 200% giá sách + phí xử lý).

---

<a name="11-luong-nghiep-vu-9-thu-phat--vietqr"></a>
## 11. LUỒNG NGHIỆP VỤ 9: QUẢN LÝ CÔNG NỢ PHẠT, THU TIỀN MẶT & TỰ ĐỘNG HÓA VIETQR SEPAY

### 11.1. Mục tiêu Nghiệp vụ
Quản lý toàn diện các khoản công nợ phạt vi phạm; hỗ trợ thanh toán linh hoạt bằng tiền mặt tại quầy (cho phép nộp từng phần) hoặc thanh toán trực tuyến qua mã VietQR động tích hợp cổng SePay Webhook; tự động đối soát gạch nợ 24/7 và tức thời khôi phục quyền mượn sách cho sinh viên khi hoàn tất nợ; đảm bảo thẩm quyền miễn giảm phạt độc quyền của Lãnh đạo thư viện.

### 11.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Bạn đọc phát sinh khoản phạt vi phạm (Quá hạn / Hỏng / Mất)"] --> B["Khoản phạt lưu ở trạng thái Chưa thanh toán (unpaid)"]
    B --> C{"Hình thức xử lý khoản phạt?"}

    %% Kênh 1: Tiền mặt tại quầy
    C -- "Nộp tiền mặt tại quầy" --> D["Thủ thư mở màn hình Thu phạt (FinesManagementPage)"]
    D --> E["Nhập số tiền bạn đọc nộp (0 < số tiền <= tổng nợ)"]
    E --> F["Tạo bản ghi phiếu thu FinePayment, cập nhật số tiền đã nộp paid_amount"]
    F --> G{"Số tiền nộp đủ toàn bộ khoản nợ?"}
    G -- "Nộp một phần" --> H["Khoản phạt chuyển sang trạng thái Thanh toán một phần (partial)"]
    G -- "Nộp hết toàn bộ" --> I["Khoản phạt chuyển sang trạng thái Đã thanh toán (paid)"]

    %% Kênh 2: Chuyển khoản VietQR SePay tự động
    C -- "Chuyển khoản VietQR SePay" --> J["Bạn đọc mở trang Tiền phạt của tôi (MyFinesPage)"]
    J --> K["Bấm Nộp phạt: Hệ thống hiển thị mã VietQR động chứa số tiền và cú pháp chuyển khoản"]
    K --> L["Cú pháp nộp 1 khoản: UTH [MÃ_THẺ] PHAT [ID_PHẠT] / Nộp hết: UTH [MÃ_THẺ] NOP PHAT"]
    L --> M["Bạn đọc mở App Ngân hàng quét mã VietQR chuyển khoản"]
    M --> N["Cổng SePay ghi nhận biến động số dư tài khoản Thư viện tại Sacombank"]
    N --> O["SePay gửi Webhook dữ liệu thanh toán sang máy chủ Thư viện"]
    O --> P{"Kiểm tra bảo mật và chống trùng lặp giao dịch (Idempotency)?"}
    P -- "Giao dịch đã xử lý trước đó" --> Q["Bỏ qua an toàn, phản hồi thành công (HTTP 200)"]
    P -- "Giao dịch mới hợp lệ" --> R["Trích xuất mã thẻ và ID khoản phạt từ nội dung chuyển khoản"]
    R --> S["Tự động cập nhật paid_amount, chuyển khoản phạt sang PAID"]
    S --> T["Tạo biên lai thu tiền điện tử PaymentTransaction lưu vết"]

    %% Kênh 3: Đơn xin miễn giảm phạt
    C -- "Nộp đơn xin miễn giảm tiền phạt" --> U{"Cán bộ xem xét miễn giảm phạt?"}
    U -- "Thủ thư thao tác" --> V["Từ chối: Thủ thư không có quyền miễn giảm tiền phạt"]
    U -- "Trưởng thư viện / Admin thao tác" --> W["Bắt buộc nhập lý do giải trình miễn giảm (waive_reason)"]
    W --> X["Khoản phạt chuyển sang trạng thái Được miễn giảm (waived), lưu vết người duyệt"]

    %% Tự động mở khóa thẻ
    I --> Y{"Kiểm tra toàn bộ nghĩa vụ nợ của Bạn đọc?"}
    T --> Y
    X --> Y
    H --> Y
    Y -- "Vẫn còn nợ đọng > 50.000đ HOẶC còn sách trễ hạn" --> Z["Duy trì trạng thái khóa thẻ"]
    Y -- "Đã trả hết sách trễ VÀ tổng nợ phạt <= 50.000 VNĐ" --> AA["Hệ thống tự động mở khóa thẻ (is_locked = False)"]
    AA --> AB["Gửi thông báo chúc mừng phục hồi quyền mượn sách đến tài khoản sinh viên"]
```

### 11.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-37`:** Tiền nộp phạt tại quầy phải lớn hơn 0 và không vượt quá số nợ còn lại (`0 < amount <= remaining`).
- **`BR-38`:** Miễn giảm tiền phạt là thẩm quyền độc quyền của Quản trị viên (Admin), bắt buộc ghi lý do giải trình.
- **`BR-41`:** Tự động mở khóa thẻ mượn khi sinh viên hoàn thành nghĩa vụ (không còn sách trễ và nợ <= 50k).
- **`BR-54`:** Tự động hóa gạch nợ qua Webhook SePay với cú pháp chuẩn hóa.

---

<a name="12-luong-nghiep-vu-10-thanh-ly-thong-tu-02"></a>
## 12. LUỒNG NGHIỆP VỤ 10: THANH LỌC & TIÊU HỦY SÁCH THEO THÔNG TƯ 02/2020/TT-BVHTTDL

### 12.1. Mục tiêu Nghiệp vụ
Chuẩn hóa quy trình thanh lọc và tiêu hủy sách theo đúng quy định pháp luật của Bộ Văn hóa, Thể thao và Du lịch (Thông tư 02/2020/TT-BVHTTDL); cấm tuyệt đối hành vi thanh lý đơn lẻ từng cuốn sách; áp dụng cơ chế kiểm soát độc lập Maker-Checker; gắn kết căn cứ pháp lý Quyết định của Ban Giám hiệu Nhà trường; khóa bất biến sổ kiểm toán tài sản phục vụ kiểm định chất lượng AUN-QA.

### 12.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Bắt đầu: Phát hiện sách rách nát không thể phục chế hoặc tài sản mất"] --> B["Thủ thư truy cập Quản lý Thanh lý (DeaccessionTab)"]
    B --> C["Nhấn nút Tạo Đợt thanh lý mới (DeaccessionBatch)"]
    C --> D["Nhập Tên đợt, Căn cứ đề xuất thanh lý, Danh sách thành viên Hội đồng kiểm kê"]
    D --> E["Chọn các bản sao hư hỏng/mất gom vào đợt thanh lý dự thảo (DRAFT)"]
    E --> F["Hệ thống khóa toàn bộ bản sao sang trạng thái Chờ thanh lý (pending_deaccession)"]
    F --> G["Thủ thư hoàn thiện hồ sơ và nhấn nút Trình duyệt đợt thanh lý (PENDING_APPROVAL)"]
    
    G --> H["Lập tờ trình gửi Ban Giám hiệu Nhà trường ngoài đời thực"]
    H --> I["Ban Giám hiệu họp Hội đồng và ban hành Quyết định thanh lý chính thức bằng văn bản giấy"]
    
    I --> J["Trưởng thư viện / Admin mở màn hình Phê duyệt thanh lý (DeaccessionApproveModal)"]
    J --> K{"Kiểm tra nguyên tắc Maker-Checker (Người duyệt có khác người lập?)"}
    K -- "Người duyệt trùng người lập (created_by == approved_by)" --> L["Báo lỗi MAKER_CHECKER_VIOLATION: Người lập không được tự duyệt đợt của mình"]
    K -- "Người duyệt khác người lập" --> M{"Kiểm tra căn cứ pháp lý Quyết định của BGH?"}
    M -- "Bỏ trống Số Quyết định hoặc Ngày ký của BGH" --> N["Báo lỗi: Bắt buộc phải nhập đầy đủ Số QĐ và Ngày ký của Ban Giám hiệu"]
    M -- "Đầy đủ Số QĐ và Ngày ký BGH" --> O{"Trưởng thư viện đưa ra quyết định thẩm định?"}
    
    O -- "Từ chối duyệt (REJECTED)" --> P["Nhập lý do chỉ đạo, trả các bản sao về lại trạng thái hư hỏng ban đầu"]
    O -- "Hủy đợt thanh lý (CANCELLED)" --> Q["Mở khóa toàn bộ bản sao trở lại trạng thái sẵn sàng (available)"]
    O -- "Phê duyệt chính thức (APPROVED)" --> R["Hệ thống cập nhật đợt thanh lý sang APPROVED"]
    
    R --> S["Chuyển toàn bộ các bản sao trong đợt sang trạng thái Đã thanh lý (withdrawn)"]
    S --> T["Khóa sổ bất biến vĩnh viễn đợt thanh lý: Tuyệt đối không thể sửa hay xóa"]
    T --> U["In Biên bản thanh lý tài liệu 3 liên theo mẫu Thông tư 02 lưu hồ sơ kiểm toán"]
    U --> V["Hội đồng thực hiện tiêu hủy / bán phế liệu ngoài đời thực, chuyển trạng thái EXECUTED"]
```

### 12.3. Các Quy tắc Nghiệp vụ (BR) Chi phối
- **`BR-45`:** Cấm tuyệt đối thanh lý đơn lẻ từng bản sao (`DIRECT_WITHDRAW_DEPRECATED`); bắt buộc tạo đợt.
- **`BR-46`:** Nguyên tắc kiểm soát độc lập Maker-Checker (`created_by != approved_by`).
- **`BR-47`:** Bắt buộc nhập đầy đủ Số Quyết định và Ngày ký Quyết định phê duyệt của Ban Giám hiệu UTH.
- **`ST-34` đến `ST-39`:** Vòng đời 6 trạng thái pháp lý của biên bản thanh lý tài liệu.

---

<a name="13-luong-nghiep-vu-11-tac-vu-quet-nen-dinh-ky"></a>
## 13. LUỒNG NGHIỆP VỤ 11: TÁC VỤ QUÉT NỀN ĐỊNH KỲ & CẢNH BÁO TỰ ĐỘNG

### 13.1. Mục tiêu Nghiệp vụ
Tự động hóa toàn bộ công tác đôn đốc thu hồi tài liệu thư viện, quản trị nợ đọng và xử lý quá hạn mà không cần sự can thiệp thủ công của cán bộ; bảo đảm tính nghiêm minh của nội quy thư viện đại học thông qua hệ thống tiến trình chạy ngầm định kỳ (Cron Engine).

### 13.2. Sơ đồ Luồng Nghiệp vụ

```mermaid
flowchart TD
    A["Hệ thống Tác vụ nền (Background Cron Engine)"] --> B{"Lịch trình thực thi tác vụ"}

    %% Tác vụ 1: Nhắc hạn trước 2 ngày
    B -- "07:00 hằng ngày: send_due_reminders" --> C["Quét các phiếu mượn có due_at cách ngày hiện tại đúng 2 ngày"]
    C --> D["Tự động gửi thông báo In-App nhắc nhở bạn đọc chuẩn bị trả sách hoặc gia hạn"]

    %% Tác vụ 2: Quét quá hạn hằng ngày
    B -- "00:05 hằng ngày: auto_overdue_loans" --> E["Quét các phiếu mượn có due_at < now và đang ở trạng thái active"]
    E --> F["Tính số ngày trễ hạn, sinh hoặc cộng dồn khoản phạt quá hạn (2.000 VNĐ/ngày)"]
    F --> G["Gửi thông báo cảnh báo quá hạn hằng ngày đến tài khoản bạn đọc"]

    %% Tác vụ 3: Tự động khóa thẻ vi phạm
    B -- "01:00 hằng ngày: auto_suspend_users" --> H["Quét toàn bộ tài khoản bạn đọc trong hệ thống"]
    H --> I{"Bạn đọc có sách trễ > 7 ngày HOẶC tổng nợ phạt > 50.000 VNĐ?"}
    I -- "Vượt ngưỡng vi phạm" --> J["Tự động khóa quyền mượn sách (is_locked = True), gửi thông báo kỷ luật"]
    I -- "Không vi phạm" --> K["Duy trì trạng thái hoạt động"]

    %% Tác vụ 4: Hủy đặt trước quá 3 ngày
    B -- "Mỗi 15 phút: auto_expire_reservations" --> L["Quét các yêu cầu đặt trước ở trạng thái ready có hold_expires_at <= now"]
    L --> M["Tự động chuyển sang trạng thái Hết hạn (expired), ghi nhận 1 gậy vi phạm No-show"]
    M --> N["Giải phóng cuốn sách, tự động điều phối gán giữ cho người tiếp theo trong hàng chờ"]

    %% Tác vụ 5: Chuyển mất sau 30 ngày quá hạn
    B -- "02:00 hằng ngày: auto_lost_loans" --> O["Quét các phiếu mượn quá hạn trên 30 ngày (due_at < now - 30 ngày)"]
    O --> P["Tự động chuyển phiếu mượn và bản sao sang trạng thái ĐÃ MẤT (lost)"]
    P --> Q["Phạt tiền đền mất sách = 200% giá sách snapshot + Phí xử lý 20.000đ + Phạt trễ 30 ngày (60.000đ)"]
    Q --> R["Tự động khóa toàn bộ thẻ mượn của bạn đọc do nợ phạt mất sách"]

    %% Tác vụ 6: Đóng đợt đề xuất hết hạn
    B -- "00:01 hằng ngày: close_expired_campaigns" --> S["Quét các đợt khảo sát đề xuất sách có end_date < now"]
    S --> T["Tự động chuyển trạng thái đợt từ OPEN sang CLOSED để ngừng nhận đề xuất mới"]
```

---

<a name="14-danh-gia-toan-vengap-analysis"></a>
## 14. ĐÁNH GIÁ TÍNH TOÀN VẸN, ĐIỂM NGHẼN (BOTTLENECKS) VÀ KHUYẾN NGHỊ TỐI ƯU

### 14.1. Đánh giá Tính Toàn vẹn của Hệ thống
Qua khảo sát toàn diện 13 phân hệ, 46 tệp mã nguồn backend và 139 kịch bản kiểm thử, hệ thống thể hiện cấu trúc nghiệp vụ vô cùng chặt chẽ:
- **Tỷ lệ kiểm thử tự động đạt 98.6% (137/139 test đạt):** Bao phủ toàn bộ các quy tắc chặn logic mượn trả, phân quyền, gia hạn, đặt trước, thanh lý và tính phạt.
- **Bảo mật và toàn vẹn dữ liệu xuất sắc:** Cơ chế khóa bi quan khi mượn sách, luân chuyển token an toàn, lưu vết kiểm toán chi tiết đến từng địa chỉ IP và mã phiên.

### 14.2. Các Điểm nghẽn & Khoảng cách Nghiệp vụ Cần Chuẩn hóa (Gap Analysis)

1. **Sự sai khác về mức phạt mất sách (100% tại quầy vs 200% ở tác vụ tự động):**
   - *Hiện trạng:* Khi bạn đọc đến quầy báo mất sách, hệ thống thu 100% giá sách + phí xử lý; khi để quá hạn trên 30 ngày, tác vụ tự động thu 200% giá sách + phí xử lý.
   - *Khuyến nghị:* Cần trình Ban Giám hiệu ban hành Quy chế Thư viện chính thức để chuẩn hóa thống nhất áp dụng mức phạt đền (khuyến nghị áp dụng đồng nhất 100% giá sách bìa + phí kỹ thuật 20.000 VNĐ cộng dồn tiền phạt quá hạn tính đến thời điểm chốt mất).
2. **Thẩm quyền phê duyệt đề xuất sách (BR-51 và UC-17 - Triển khai một phần):**
   - *Hiện trạng:* Logic kiểm tra hạn mức 2.000.000 VNĐ và 5 bản sao đã có ở controller API nhưng bảng dữ liệu `suggestions` chưa có các cột lưu giá và số lượng.
   - *Khuyến nghị:* Bổ sung trường `estimated_price` và `quantity` vào model `Suggestion` và biểu mẫu gửi đề xuất của sinh viên trong phiên bản tiếp theo.
3. **Tích hợp bảng Ngày nghỉ lễ vào thuật toán tính hạn trả:**
   - *Hiện trạng:* Mã nguồn đang tính ngày trả theo ngày lịch tự nhiên thuần túy, bảng `Holiday` mới chỉ đóng vai trò tham khảo.
   - *Khuyến nghị:* Khi vận hành thực tế quy mô lớn, có thể nâng cấp hàm tính hạn trả tự động lùi sang ngày làm việc tiếp theo nếu ngày kết thúc rơi vào ngày nghỉ lễ chính thức của Nhà trường.

---

*Báo cáo Phân tích Luồng Nghiệp vụ Toàn hệ thống Thư viện UTH đã sẵn sàng để dán trực tiếp vào Thuyết minh Báo cáo Đồ án tốt nghiệp.*
