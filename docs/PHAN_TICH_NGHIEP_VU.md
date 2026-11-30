# TÀI LIỆU PHÂN TÍCH NGHIỆP VỤ HỆ THỐNG (BUSINESS ANALYSIS DOCUMENT)
# HỆ THỐNG QUẢN LÝ THƯ VIỆN TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM (UTH LIBRARY)

> **Cơ quan chủ quản:** Trường Đại học Giao thông Vận tải TP.HCM (UTH)  
> **Căn cứ pháp lý:** Thông tư 02/2020/TT-BVHTTDL ngày 25/05/2020 quy định về bảo quản, thanh lọc tài liệu trong thư viện  
> **Phương pháp tiếp cận:** Phân tích suy ngược nghiệp vụ (Reverse Engineering) từ toàn diện hiện trạng mã nguồn Backend, Frontend, Cơ sở dữ liệu và 139 kịch bản kiểm thử tự động.  
> **Văn phong chuẩn hóa:** Tài liệu Phân tích Nghiệp vụ chuẩn BA (Business Analyst), mô tả hệ thống làm gì về mặt nghiệp vụ, phục vụ trực tiếp cho Báo cáo Đồ án tốt nghiệp / Đề án triển khai công nghệ.

---

## MỤC LỤC TỔNG THỂ

1. [Phần 1: Tổng quan Hệ thống và Phạm vi Nghiệp vụ](#1-tổng-quan-hệ-thống-và-phạm-vi-nghiệp-vụ)  
   *(Chi tiết: [docs/ba/13_system_overview.md](./ba/13_system_overview.md))*
2. [Phần 2: Tác nhân và Ma trận Phân quyền (RBAC Matrix)](#2-tác-nhân-và-ma-trận-phân-quyền-rbac-matrix)  
   *(Chi tiết: [docs/ba/04_actors_and_rbac.md](./ba/04_actors_and_rbac.md))*
3. [Phần 3: Danh mục Yêu cầu Chức năng (Functional Requirements)](#3-danh-mục-yêu-cầu-chức-năng-functional-requirements)  
   *(Chi tiết: [docs/ba/05_functional_requirements.md](./ba/05_functional_requirements.md))*
4. [Phần 4: Sơ đồ và Đặc tả Use Case Chi tiết](#4-sơ-đồ-và-đặc-tả-use-case-chi-tiết)  
   *(Chi tiết: [docs/ba/06_use_cases.md](./ba/06_use_cases.md))*
5. [Phần 5: Quy trình Nghiệp vụ Cốt lõi (Business Workflows)](#5-quy-trình-nghiệp-vụ-cốt-lõi-business-workflows)  
   *(Chi tiết: [docs/ba/07_business_processes.md](./ba/07_business_processes.md))*
6. [Phần 6: Hệ thống Quy tắc Nghiệp vụ Toàn diện (Business Rules)](#6-hệ-thống-quy-tắc-nghiệp-vụ-toàn-diện-business-rules)  
   *(Chi tiết: [docs/ba/03_business_rules.md](./ba/03_business_rules.md))*
7. [Phần 7: Mô hình Dữ liệu Nghiệp vụ & Từ điển Dữ liệu (ERD)](#7-mô-hình-dữ-liệu-nghiệp-vụ--từ-điển-dữ-liệu-erd)  
   *(Chi tiết: [docs/ba/01_data_dictionary_erd.md](./ba/01_data_dictionary_erd.md))*
8. [Phần 8: Vòng đời Thực thể & Bảng Chuyển Trạng thái (State Machines)](#8-vòng-đời-thực-thể--bảng-chuyển-trạng-thái-state-machines)  
   *(Chi tiết: [docs/ba/02_state_machines.md](./ba/02_state_machines.md))*
9. [Phần 9: Thông báo và Tác vụ Chạy nền Tự động (Notifications & Cron Jobs)](#9-thông-báo-và-tác-vụ-chạy-nền-tự-động-notifications--cron-jobs)  
   *(Chi tiết: [docs/ba/08_notifications_and_cron.md](./ba/08_notifications_and_cron.md))*
10. [Phần 10: Báo cáo, Thống kê và Xuất Dữ liệu (Reports & Analytics)](#10-báo-cáo-thống-kê-và-xuất-dữ-liệu-reports--analytics)  
    *(Chi tiết: [docs/ba/09_reports_and_analytics.md](./ba/09_reports_and_analytics.md))*
11. [Phần 11: Kiến trúc Giao diện và Điều hướng Người dùng (UI & Navigation)](#11-kiến-trúc-giao-diện-và-điều-hướng-người-dùng-ui--navigation)  
    *(Chi tiết: [docs/ba/10_ui_and_navigation.md](./ba/10_ui_and_navigation.md))*
12. [Phần 12: Yêu cầu Phi Chức năng ghi nhận từ Code (Non-Functional Requirements)](#12-yêu-cầu-phi-chức-năng-ghi-nhận-từ-code-non-functional-requirements)  
    *(Chi tiết: [docs/ba/11_non_functional_requirements.md](./ba/11_non_functional_requirements.md))*
13. [Phần 13: Các Hạng mục Chưa Hoàn thiện, Mâu thuẫn và Điểm Xác nhận](#13-các-hạng-mục-chưa-hoàn-thiện-mâu-thuẫn-và-điểm-xác-nhận)  
    *(Chi tiết: [docs/ba/12_incomplete_and_clarifications.md](./ba/12_incomplete_and_clarifications.md))*
14. [Phụ lục A: Ma trận Truy vết Yêu cầu và Mã nguồn (Traceability Matrix)](#phụ-lục-a-ma-trận-truy-vết-yêu-cầu-và-mã-nguồn-traceability-matrix)  
    *(Chi tiết: [docs/ba/14_traceability_matrix.md](./ba/14_traceability_matrix.md))*

---

## 1. TỔNG QUAN HỆ THỐNG VÀ PHẠM VI NGHIỆP VỤ

### 1.1. Mục tiêu hệ thống
Hệ thống Quản lý Thư viện UTH là nền tảng quản trị thông tin học thuật và phục vụ lưu thông sách tập trung cho Trường Đại học Giao thông Vận tải TP.HCM. Hệ thống hướng đến mục tiêu tối ưu hóa tốc độ phục vụ tại Quầy lưu thông bằng máy quét mã vạch Code128, cung cấp cổng tự phục vụ thông minh cho sinh viên/giảng viên, chuẩn hóa quy trình thanh lọc tài liệu theo Thông tư 02/2020/TT-BVHTTDL, bảo vệ bản quyền học liệu số qua lớp phủ Watermark động (DRM) và cung cấp số liệu minh chứng kiểm định chất lượng giáo dục chuẩn AUN-QA.

### 1.2. Bảng thuật ngữ nghiệp vụ (Glossary)
- **Đầu sách (Book / Title):** Tác phẩm xuất bản (biểu ghi thư mục) trong kho thư viện.
- **Bản sao (Copy):** Cuốn sách vật lý cụ thể trên giá kệ, mang mã vạch duy nhất `UTH-[KHOA]-[6 SỐ]`.
- **Phiếu mượn (Loan):** Hợp đồng ghi nhận việc xuất kho một bản sao sách cho một bạn đọc. Hạn trả chót luôn chốt vào mốc **23:59:59** của ngày đến hạn.
- **Snapshot chính sách:** Lưu ảnh chụp bất biến các tham số chính sách (ngày mượn, tiền phạt/ngày, giá sách, phí xử lý) vào phiếu mượn tại thời điểm xuất sách, không hồi tố khi chính sách sau này thay đổi.
- **Đặt trước / Chờ nhận sách (Reservation):** Bạn đọc đăng ký giữ sách qua mạng: giữ sách 3 ngày tại quầy nếu kho còn sách (`ready`), hoặc xếp hàng đợi nếu kho hết sách (`pending`).
- **Vi phạm giữ sách (No-show):** Bạn đọc không đến nhận sách đặt trước sau 3 ngày hoặc hủy sau khi sách đã mang ra quầy quá 1 giờ. Tích lũy 3 lần No-show trong 90 ngày sẽ bị khóa mượn 30 ngày.
- **Thanh lý tài liệu (Deaccession):** Rút hẳn tài liệu hư hỏng/mất/lạc hậu ra khỏi lưu thông theo Thông tư 02. Áp dụng nguyên tắc Bốn mắt (Maker-Checker: người duyệt khác người lập) và bắt buộc có Quyết định phê duyệt của Ban Giám hiệu.
- **Quyền mượn ngoại lệ (Borrow Override):** Quyết định của Cán bộ thư viện cấp quyền tạm thời cho bạn đọc đang nợ phạt hoặc trễ hạn được mượn sách khẩn cấp có thời hạn và văn bản giải trình.

*(Xem tài liệu chi tiết: [docs/ba/13_system_overview.md](./ba/13_system_overview.md))*

---

## 2. TÁC NHÂN VÀ MA TRẬN PHÂN QUYỀN (RBAC MATRIX)

Hệ thống phân định rõ 5 nhóm tác nhân chính:
1. **Khách vãng lai (`guest`):** Chỉ tra cứu OPAC công khai, không thể mượn sách hay đặt trước.
2. **Sinh viên (`student`):** Hạn mức mượn 5 cuốn trong 14 ngày, gia hạn 1 lần 7 ngày, đặt trước 3 cuốn.
3. **Giảng viên (`lecturer`):** Hạn mức mượn 10 cuốn trong 30 ngày, gia hạn 1 lần 7 ngày, đặt trước 5 cuốn.
4. **Thủ thư (`librarian`):** Thao tác mượn/trả quầy, thu tiền phạt tiền mặt, cấp thẻ sinh viên, lập dự thảo biên bản thanh lý, duyệt đề xuất mua sách < 2 triệu và < 5 bản.
5. **Trưởng thư viện / Admin (`admin`):** Thẩm quyền cao nhất: duyệt biên bản thanh lý kèm QĐ BGH, xóa đầu sách nhập nhầm, miễn giảm tiền phạt vi phạm, duyệt đề xuất sách >= 2 triệu, quản trị nhân sự và cấu hình chính sách.
6. **Hệ thống tự động (`system`):** Tác nhân chạy nền (Cron jobs nhắc hạn, quét quá hạn, quét No-show, chuyển mất sau 30 ngày) và xử lý Webhook SePay VietQR.

> **Nguyên tắc độc quyền dữ liệu cá nhân (`IsOwnerOrAdmin`):** Bạn đọc chỉ được xem và thao tác trên dữ liệu của chính mình (phiếu mượn, yêu cầu đặt trước, khoản phạt, đề xuất sách, thông báo cá nhân). Mọi hành vi thao túng mã định danh trên URL (IDOR) đều bị chặn ở tầng phân quyền. Thủ thư chỉ xem nhật ký kiểm toán do chính mình thực hiện; Admin xem toàn bộ nhật ký hệ thống.

*(Xem tài liệu chi tiết: [docs/ba/04_actors_and_rbac.md](./ba/04_actors_and_rbac.md))*

---

## 3. DANH MỤC YÊU CẦU CHỨC NĂNG (FUNCTIONAL REQUIREMENTS)

Hệ thống bao gồm **13 phân hệ chức năng** với 35 mã yêu cầu chuẩn hóa (`FR-ACC-xx` đến `FR-CFG-xx`):
- **Tài khoản & Thẻ:** Đăng nhập, duy trì phiên, đổi mật khẩu, cấp thẻ sinh viên 1-click từ danh sách đào tạo, gia hạn thẻ, khóa/mở thẻ thủ công, cấp quyền mượn ngoại lệ.
- **Biên mục & Kho sách:** Tra cứu OPAC không dấu, lọc đa diện (Facets), gợi ý tức thì, quản lý chuyên ngành, tác giả, đầu sách, sinh mã vạch Code128 tự động, nhập/xuất CSV, xóa đầu sách an toàn.
- **Thanh lý tài liệu:** Lập dự thảo biên bản thanh lý theo Thông tư 02, hủy dự thảo, duyệt thanh lý kèm QĐ BGH (Maker-Checker), in biên bản 3 liên.
- **Lưu thông Mượn - Trả:** Mượn trực tiếp tại quầy, mượn từ danh sách giữ sách, trả sách đánh giá hư hại/mất, xem lịch sử mượn.
- **Gia hạn & Đặt trước:** Tự gia hạn sách 1-click trực tuyến, đặt trước khi còn/hết sách, xác nhận sách ra quầy, hủy đặt trước & xử phạt No-show.
- **Tiền phạt & Tài chính:** Thu phạt tiền mặt tại quầy, nộp phạt tự động qua VietQR SePay, miễn giảm tiền phạt (Admin).
- **Đề xuất mua sách:** Mở/đóng đợt khảo sát, gửi đề xuất mới (tối đa 3 pending), bảng nguyện vọng cộng đồng (+1 vote), phân tầng phê duyệt (< 2 triệu vs >= 2 triệu).
- **Thư viện số (DRM):** Đăng tải 10 loại học liệu, quản lý phiên bản PDF, duyệt xuất bản theo loại bản quyền, phiên đọc trực tuyến gắn Watermark DRM động, tóm tắt AI Gemini.
- **Báo cáo, Thông báo & Kiểm toán:** Dashboard KPI thời gian thực, báo cáo tháng/học kỳ, top sách mượn nhiều, xuất 6 mẫu Excel (.xlsx), tự động ghi nhật ký kiểm toán `AuditLog`.

*(Xem tài liệu chi tiết: [docs/ba/05_functional_requirements.md](./ba/05_functional_requirements.md))*

---

## 4. SƠ ĐỒ VÀ ĐẶC TẢ USE CASE CHI TIẾT

Hệ thống xác lập **21 Use Case nghiệp vụ trọng yếu** (`UC-01` đến `UC-21`), được mô tả chi tiết theo mẫu chuẩn BA:
- **UC-01: Đăng nhập hệ thống** (Kiểm tra khóa tài khoản, khóa 15 phút sau 5 lần sai liên tiếp, rate limit 5 req/phút).
- **UC-02: Cấp thẻ bạn đọc mới** (Đồng bộ danh sách đào tạo `StudentRoster`, thu lệ phí 100k, cấp mã Code128 hạn 365 ngày).
- **UC-03: Tra cứu tài liệu (OPAC)** (Tìm kiếm toàn văn không dấu tiếng Việt `unaccent`, bộ lọc chuyên ngành, NXB, năm).
- **UC-04: Mượn sách trực tiếp tại quầy** (Quét mã thẻ + quét mã sách, kiểm tra 6 điều kiện chặn, hạn trả 23:59:59 ngày thứ N).
- **UC-05: Mượn từ danh sách giữ đặt trước** (Tiếp nhận bạn đọc nhận sách giữ tại quầy, đối chiếu khớp mã vạch).
- **UC-06: Trả sách & Đánh giá hiện trạng** (Quét mã vạch trả sách, tính số ngày trễ, phân loại Bình thường / Hư hỏng 20-80% / Mất sách, tự động luân chuyển sách cho người chờ).
- **UC-07: Gia hạn thời hạn mượn trực tuyến** (Cộng thêm 7 ngày, kiểm tra chưa quá hạn, chưa hết lượt và không ai đặt trước).
- **UC-08: Đặt trước tài liệu** (Giữ sách tại quầy 3 ngày nếu còn sách, xếp hàng đợi nếu hết sách, kiểm tra trần 3 cuốn chờ).
- **UC-09: Hủy yêu cầu đặt trước** (Hủy trong 1h hoặc chưa ra quầy miễn phạt; hủy sau khi sách ra quầy quá 1h phạt 1 No-show).
- **UC-10: Thu tiền phạt tại quầy** (Thu tiền mặt, lập phiếu thu `FinePayment`, tự động mở khóa thẻ khi hết nợ).
- **UC-11: Thanh toán SePay VietQR** (Quét mã QR ngân hàng, Webhook Sacombank tự động gạch nợ và cấp thẻ 24/7).
- **UC-12: Miễn giảm tiền phạt** (Chỉ Admin, bắt buộc nhập văn bản giải trình lý do).
- **UC-13: Lập dự thảo biên bản thanh lý** (Chọn sách hỏng đưa vào biên bản theo Thông tư 02, khóa bản sao sang `pending_deaccession`).
- **UC-14: Phê duyệt biên bản thanh lý** (Bắt buộc Maker-Checker người duyệt khác người lập, bắt buộc Số QĐ và Ngày ký BGH).
- **UC-15: Gửi đề xuất mua sắm tài liệu** (Chỉ trong đợt mở, kiểm tra trùng kho OPAC, chống trùng trong đợt).
- **UC-16: Bình chọn nguyện vọng (+1 vote)** (Tăng độ ưu tiên cho ấn phẩm trên Bảng nguyện vọng cộng đồng).
- **UC-17: Phê duyệt đề xuất mua sắm** (Thủ thư duyệt < 2 triệu; Admin duyệt >= 2 triệu hoặc \ge 5 bản).
- **UC-18: Xuất bản học liệu số** (Thẩm định bản quyền: nội bộ do Thủ thư duyệt, bản quyền bên thứ 3 do Admin duyệt).
- **UC-19: Khởi tạo phiên đọc số có Watermark** (Cấp phiên 4 giờ, nhúng Watermark động họ tên/MSSV/IP/thời gian, nhịp tim 30s).
- **UC-20: Cấp quyền mượn ngoại lệ** (Thủ thư/Admin cấp phép tạm thời bỏ qua nợ phạt/trễ hạn để sinh viên mượn sách khẩn cấp).
- **UC-21: Xuất báo cáo lưu thông ra Excel** (Kết xuất 6 mẫu file `.xlsx` chuẩn UTH bằng thư viện `openpyxl`).

*(Xem tài liệu chi tiết: [docs/ba/06_use_cases.md](./ba/06_use_cases.md))*

---

## 5. QUY TRÌNH NGHIỆP VỤ CỐT LÕI (BUSINESS WORKFLOWS)

Tài liệu cung cấp **10 sơ đồ luồng nghiệp vụ Mermaid có các điểm rẽ nhánh quyết định chi tiết**:
1. Quy trình Mượn sách trực tiếp tại Quầy lưu thông (Quét thẻ -> Kiểm tra điều kiện -> Quét sách -> Lưu snapshot -> Giao sách).
2. Quy trình Trả sách, Đánh giá hiện trạng và Xử lý Vi phạm (Quét sách -> Tính trễ hạn -> Đánh giá Bình thường / Hỏng / Mất -> Phạt nợ -> Phân phối người chờ).
3. Quy trình Đặt trước, Xếp hàng chờ và Nhận sách tại Quầy (Kiểm tra kho -> Nhánh còn sách giữ 3 ngày / Nhánh hết sách vào hàng đợi -> Thăng hạng khi trả -> Quản lý No-show).
4. Quy trình Thanh lý Tài liệu Thư viện theo Thông tư 02 (Lập dự thảo -> Thẩm định thực tế -> Trình BGH ký QĐ -> Admin duyệt Maker-Checker -> Xuất in 3 liên).
5. Quy trình Thu thập và Phê duyệt Đề xuất Mua sách (Mở đợt -> Bạn đọc gửi -> Bình chọn cộng đồng -> Phân tầng duyệt theo hạn mức -> Nhập kho).
6. Quy trình Kiểm duyệt và Phục vụ Học liệu Số có Watermark DRM (Tải lên PDF -> Thẩm định bản quyền -> Cấp phiên đọc 4h -> Nhúng Watermark -> Gửi Heartbeat).
7. Quy trình Quét Quá hạn Tự động và Khóa/Mở Thẻ Bạn đọc (Nhắc hạn trước 2 ngày -> Phạt quá hạn hàng ngày -> Tự khóa mượn khi trễ > 7 ngày hoặc nợ > 50k -> Chốt mất sau 30 ngày -> Tự mở khóa khi hết nợ).

*(Xem tài liệu chi tiết: [docs/ba/07_business_processes.md](./ba/07_business_processes.md))*

---

## 6. HỆ THỐNG QUY TẮC NGHIỆP VỤ TOÀN DIỆN (BUSINESS RULES)

Toàn bộ logic chặn và tính toán được chuẩn hóa thành **55 Quy tắc nghiệp vụ (`BR-01` đến `BR-55`)**:
- `BR-01` đến `BR-08`: Ràng buộc tài khoản, thẻ hết hạn, khóa tài khoản, brute-force 5 lần khóa 15 phút, rate limit 5 req/phút IP, luân chuyển refresh token 7 ngày/rảnh 8h, ân hạn 60s, thu hồi token khi đổi mật khẩu.
- `BR-09` đến `BR-15`: Ràng buộc mượn: hạn ngạch 5 cuốn (SV) / 10 cuốn (GV), chặn khi có sách quá hạn hoặc nợ phạt, mỗi đầu sách chỉ mượn 1 cuốn, cấm mượn về sách đọc tại chỗ, chỉ mượn sách available hoặc giữ cho mình, áp dụng chính sách theo bạn đọc.
- `BR-16` đến `BR-18`: Tính ngày và hạn trả: tính theo ngày lịch tự nhiên, hạn trả chót 23:59:59 của ngày thứ N, tính trễ `days_late = max(0, ngày_trả - ngày_hạn)`, snapshot bất biến tham số chính sách vào phiếu mượn.
- `BR-19` đến `BR-22`: Gia hạn: chỉ gia hạn khi sách chưa quá hạn, tối đa 1 lần (+7 ngày), từ chối khi có người đặt trước hoặc bạn đọc nợ phạt/thẻ hết hạn.
- `BR-23` đến `BR-31`: Đặt trước và No-show: giữ quầy 3 ngày khi còn sách, vào hàng đợi khi hết sách, tối đa 3 pending (SV) / 5 (GV), mỗi đầu sách chỉ đặt 1 cuốn, hủy sau 1h khi sách đã ra quầy phạt 1 No-show, quá 3 ngày không lấy tự động hủy phạt 1 No-show, tích lũy 3 No-show trong 90 ngày khóa quyền mượn 30 ngày.
- `BR-32` đến `BR-38`: Trả sách và Tiền phạt: trả đúng hạn không phạt; phạt trễ 2.000đ/ngày; phạt hỏng 20%, 50%, 80% giá bìa; báo mất phạt toàn diện giá sách + phí xử lý 20.000đ; quá 30 ngày tự động chuyển mất; thu tiền phạt <= số nợ còn lại; miễn giảm phạt độc quyền của Admin.
- `BR-39` đến `BR-41`: Tự động khóa/mở thẻ: có sách trễ > 7 ngày hoặc nợ phạt > 50.000đ tự động khóa thẻ; hoàn tất nghĩa vụ tự động mở khóa thẻ.
- `BR-42` đến `BR-47`: Toàn vẹn kho và Thanh lý: mỗi bản sao chỉ có 1 loan active (khóa bi quan `select_for_update`), mã vạch chuẩn `UTH-[KHOA]-[6 SỐ]`, cấm xóa đầu sách đã có bản sao hoặc lịch sử lưu thông, cấm thanh lý lẻ (phải lập biên bản Thông tư 02), Maker-Checker người duyệt khác người lập, bắt buộc Số QĐ và Ngày ký BGH.
- `BR-48` đến `BR-51`: Đề xuất sách: chỉ gửi trong đợt mở, kiểm tra trùng kho OPAC và trùng trong đợt, tối đa 3 pending, Thủ thư duyệt < 2 triệu, Admin duyệt >= 2 triệu hoặc \ge 5 bản.
- `BR-52` đến `BR-55`: Thư viện số, Cổng SePay và Kiểm toán: tài liệu bản quyền ngoài do Admin duyệt; phiên đọc số 4 giờ nhúng Watermark động; Webhook SePay khớp lệnh nộp phạt và cấp thẻ 100k; ghi nhật ký `AuditLog` toàn bộ thao tác trọng yếu.

*(Xem tài liệu chi tiết: [docs/ba/03_business_rules.md](./ba/03_business_rules.md))*

---

## 7. MÔ HÌNH DỮ LIỆU NGHIỆP VỤ & TỪ ĐIỂN DỮ LIỆU (ERD)

Cơ sở dữ liệu hệ thống được thiết kế chuẩn hóa và toàn vẹn cao:
- Sơ đồ quan hệ thực thể Mermaid ERD biểu diễn mối liên kết giữa 13 thực thể chính: `User`, `StudentRoster`, `PaymentTransaction`, `Category`, `Book`, `Copy`, `DeaccessionBatch`, `Loan`, `Reservation`, `Fine`, `FinePayment`, `Suggestion`, `DigitalDocument`.
- Từ điển dữ liệu nghiệp vụ đặc tả chi tiết 13 thực thể: Tên trường, Ý nghĩa nghiệp vụ, Tính bắt buộc, Ràng buộc (Khóa chính, Khóa ngoại, Ràng buộc duy nhất, Khóa lạc quan `version`, Check constraints) và Giá trị mặc định.
- Định nghĩa ngữ nghĩa của 11 danh mục liệt kê (Enums): `UserRole`, `CopyStatus`, `LoanStatus`, `ReturnCondition`, `DamageLevel`, `ReservationStatus`, `FineType`, `FineStatus`, `LockReason`, `DocumentType`, `DocumentStatus`.

*(Xem tài liệu chi tiết: [docs/ba/01_data_dictionary_erd.md](./ba/01_data_dictionary_erd.md))*

---

## 8. VÒNG ĐỜI THỰC THỂ & BẢNG CHUYỂN TRẠNG THÁI (STATE MACHINES)

Hệ thống quản lý chặt chẽ vòng đời của 8 thực thể nghiệp vụ cốt lõi, bao gồm sơ đồ `stateDiagram-v2` và bảng chuyển đổi trạng thái đánh mã `ST-01` đến `ST-57`:
- Bản sao sách vật lý (`Copy`): `available` <-> `borrowed` <-> `reserved_hold` -> `damaged` / `lost` -> `pending_deaccession` -> `withdrawn` (Khóa vĩnh viễn sổ kiểm toán).
- Phiếu mượn (`Loan`): `active` (gia hạn +7 ngày) -> `returned` hoặc `lost`.
- Yêu cầu đặt trước (`Reservation`): `pending` / `ready` -> `fulfilled` (mượn thành công), `expired` (quá 3 ngày tính No-show) hoặc `cancelled`.
- Khoản phạt vi phạm (`Fine`): `unpaid` -> `partial` -> `paid` (hoàn tất) hoặc `waived` (miễn giảm).
- Đề xuất mua sách (`Suggestion`): `pending` -> `approved` / `rejected` -> `received` (nhập kho).
- Biên bản thanh lý (`DeaccessionBatch`): `draft` -> `pending_approval` -> `approved` (có QĐ BGH) -> `executed`.
- Học liệu số (`DigitalDocument`): `draft` -> `pending_approval` -> `published` <-> `disabled` -> `archived`.
- Tài khoản bạn đọc (`User`): Hoạt động <-> Bị khóa (đăng nhập sai, quá hạn > 7 ngày, nợ > 50k, No-show 3 lần, mất sách).

*(Xem tài liệu chi tiết: [docs/ba/02_state_machines.md](./ba/02_state_machines.md))*

---

## 9. THÔNG BÁO VÀ TÁC VỤ CHẠY NỀN TỰ ĐỘNG (NOTIFICATIONS & CRON JOBS)

- **13 loại thông báo tự động:** Nhắc sắp đến hạn (trước 2 ngày), thông báo quá hạn kèm tiền phạt lũy kế, sách đặt trước đã về quầy (giữ 3 ngày), cảnh báo thẻ sắp hết hạn (trước 30 ngày), thông báo khoản phạt mới/đã nộp, thông báo kết quả duyệt đề xuất sách và thông báo kỷ luật khóa/mở thẻ.
- **6 tác vụ chạy nền định kỳ (Cron Commands):**
  - `send_due_reminders` (07:00 hàng ngày): Nhắc hạn trả trước 2 ngày.
  - `send_overdue_notices` (07:00 hàng ngày): Nhắc quá hạn và báo tiền phạt lũy kế hàng ngày.
  - `expire_reservations` (Mỗi 30 phút): Hủy yêu cầu giữ sách quá hạn 3 ngày tại quầy, tính lỗi No-show và luân chuyển sách cho người tiếp theo.
  - `auto_lost_loans` (01:00 hàng ngày): Chuyển sách quá hạn > 30 ngày thành mất, phạt đền sách và khóa thẻ.
  - `auto_suspend_users` (06:00 hàng ngày): Quét khóa quyền mượn nếu trễ > 7 ngày hoặc nợ > 50k; tự động mở khóa thẻ khi hết vi phạm.
  - `notify_card_expiring` (08:00 sáng thứ Hai): Thông báo thẻ sắp hết hạn trong vòng 30 ngày.
- **Bảng tra cứu 40 mã lỗi nghiệp vụ nguyên văn:** Ánh xạ chính xác thông điệp lỗi trả về cho người dùng và quy tắc BR tương ứng.

*(Xem tài liệu chi tiết: [docs/ba/08_notifications_and_cron.md](./ba/08_notifications_and_cron.md))*

---

## 10. BÁO CÁO, THỐNG KÊ VÀ XUẤT DỮ LIỆU (REPORTS & ANALYTICS)

Hệ thống cung cấp **9 mẫu báo cáo lưu thông và phân tích học thuật**:
1. Bảng điều khiển KPI Tổng quan thời gian thực (Dashboard KPI Summary).
2. Báo cáo Hạng mục Cần xử lý khẩn cấp trong ca trực (Dashboard Action Items).
3. Báo cáo Bảng xếp hạng Top sách mượn nhiều nhất.
4. Báo cáo Tình hình Sách quá hạn và Thu hồi Nợ đọng.
5. Báo cáo Kiểm kê Kho theo từng Chuyên ngành đào tạo.
6. Báo cáo Xu hướng Mượn sách theo Ngày (7 ngày và 30 ngày).
7. Báo cáo Phân tích Lưu thông theo Tháng trong năm.
8. Báo cáo Biến động Lưu thông theo Học kỳ (Học kỳ I, II, Hè).
9. Báo cáo Đo lường Học liệu phục vụ Kiểm định chất lượng giáo dục chuẩn AUN-QA.
- **Quy chuẩn xuất file Excel (.xlsx):** Sử dụng thư viện `openpyxl` kết xuất trực tiếp trên bộ nhớ với 6 mẫu xuất chuẩn biểu mẫu văn bản trường UTH (tiêu ngữ, tiêu đề xanh Teal UTH, font Segoe UI, border thanh mảnh, định dạng số tiền hàng nghìn).

*(Xem tài liệu chi tiết: [docs/ba/09_reports_and_analytics.md](./ba/09_reports_and_analytics.md))*

---

## 11. KIẾN TRÚC GIAO DIỆN VÀ ĐIỀU HƯỚNG NGƯỜI DÙNG (UI & NAVIGATION)

- **Phân hệ Bạn đọc (Cổng Sinh viên & Giảng viên):** 10 màn hình chức năng: Trang chủ Dashboard, Tra cứu OPAC, Chi tiết Sách, Sách đang mượn & Gia hạn, Yêu cầu Đặt trước, Tiền phạt & Nộp VietQR, Đề xuất sách & Bảng bình chọn, Cổng Thư viện số, Trình đọc số Watermark DRM, Hồ sơ cá nhân.
- **Phân hệ Cán bộ Thư viện & Quản trị:** 13 màn hình quản trị: Dashboard Quản trị, Quầy lưu thông (Circulation Desk), Quản lý Đầu sách, Quản lý Bản sao & Mã vạch Code128, Quản lý Thanh lý Thông tư 02, Quản lý Đặt trước, Quản lý Tiền phạt, Duyệt Đề xuất mua sách, Quản trị Thư viện số, Quản lý Người dùng & Thẻ, Báo cáo & Thống kê, Nhật ký Kiểm toán (Audit Logs), Cấu hình Hệ thống & Chính sách.
- **Sơ đồ luồng điều hướng tổng thể (Navigation Flow):** Phân luồng đăng nhập tự động rẽ nhánh giao diện theo vai trò người dùng.

*(Xem tài liệu chi tiết: [docs/ba/10_ui_and_navigation.md](./ba/10_ui_and_navigation.md))*

---

## 12. YÊU CẦU PHI CHỨC NĂNG GHI NHẬN TỪ CODE (NON-FUNCTIONAL REQUIREMENTS)

- **Xác thực & Phiên:** Stateless JWT HS256, Access Token 15 phút, Refresh Token 7 ngày / rảnh 8 giờ, luân chuyển token theo họ (`family_id`), cửa sổ ân hạn đồng thời 60 giây, thu hồi toàn bộ phiên khi đổi mật khẩu.
- **Mã hóa mật khẩu:** Đa tầng giải thuật với `Argon2` làm chủ đạo, dự phòng `bcrypt` và `PBKDF2`.
- **Giới hạn tần suất & Chống Brute-force:** Tối đa 5 request đăng nhập/phút từ 1 IP (`RATE_LIMITED`); Khóa tài khoản 15 phút khi sai liên tiếp 5 lần (`LockReason.LOGIN`).
- **Tập tin tải lên:** Dung lượng tối đa 5MB; kiểm tra định dạng ảnh JPG/PNG/WebP; Đọc tệp PDF theo luồng khối 64KB an toàn chống tràn bộ nhớ (OOM).
- **Giao dịch & Đồng thời:** toàn diện nghiệp vụ bọc trong `transaction.atomic()`; Khóa bi quan `select_for_update()` trên Copy, Loan, Reservation, Fine, Deaccession; Khóa lạc quan `version` trên Copy; Ràng buộc cơ sở dữ liệu duy nhất ngăn chặn 2 người mượn cùng 1 bản sao.
- **Tìm kiếm tiếng Việt:** Kích hoạt tiện ích mở rộng PostgreSQL `unaccent` và `pg_trgm`, tìm kiếm không phân biệt dấu và chữ hoa/thường.
- **Phân trang & Múi giờ:** Phân trang chuẩn 20 bản ghi/trang (tối đa 100); Múi giờ chuẩn `Asia/Ho_Chi_Minh` (UTC+7); Tiền tệ VNĐ số nguyên.
- **Nhật ký kiểm toán:** Bảng `audit_logs` lưu vết chi tiết người dùng, hành động, IP, User-Agent và payload JSON.
- **Sao lưu dữ liệu:** Chưa triển khai tự động trong mã nguồn ứng dụng (Cần thực hiện qua giải pháp hạ tầng DevOps/DBA).

*(Xem tài liệu chi tiết: [docs/ba/11_non_functional_requirements.md](./ba/11_non_functional_requirements.md))*

---

## 13. CÁC HẠNG MỤC CHƯA HOÀN THIỆN, MÂU THUẪN VÀ ĐIỂM XÁC NHẬN

- **Tính năng viết dở:**
  - Bảng `Holiday` đã thiết kế nhưng service tính hạn mượn chưa gọi đối chiếu (Đã xác nhận: giữ nguyên tính theo ngày lịch tự nhiên).
  - Các trường quản lý phòng đọc tại chỗ (`reading_room_hours`, `reading_room_grace_minutes`, `reading_room_max_per_day`) có trong `Policy` nhưng chưa có giao diện quản lý phiên đọc phòng đọc vật lý.
  - Model `DigitalResource` và `ReadingSession` cũ trong app `catalog` là tàn dư kỹ thuật của phiên bản trước (đã được thay thế hoàn toàn bằng app `digital_library`).
- **Mâu thuẫn mã nguồn & Kết quả xác nhận chính thức:**
  - *Về mức phạt mất sách khi quá hạn 30 ngày:* Công thức phạt đền gấp đôi giá sách (`200% giá sách + phí xử lý 20k`) trong `auto_lost_loans.py` **chỉ là công thức đề xuất nội bộ của đội ngũ phát triển** trong giai đoạn thử nghiệm; cần trình Ban Giám hiệu phê duyệt chính thức trước khi áp dụng thực tế.
  - *Về dữ liệu duyệt đề xuất:* View duyệt đề xuất kiểm tra giá tiền và số lượng từ request, nhưng model `Suggestion` chưa có 2 cột này trong bảng cơ sở dữ liệu.
- **Giá trị cứng nên đưa vào cấu hình:** Lệ phí cấp thẻ (100k), phí xử lý kỹ thuật (20k), thời gian miễn phạt hủy đặt trước (1h), ngưỡng tự động khóa mượn (trễ 7 ngày, nợ 50k), hạn mức duyệt đề xuất của thủ thư (2 triệu, 5 bản).

*(Xem tài liệu chi tiết: [docs/ba/12_incomplete_and_clarifications.md](./ba/12_incomplete_and_clarifications.md))*

---

## PHỤ LỤC A: MA TRẬN TRUY VẾT YÊU CẦU VÀ MÃ NGUỒN (TRACEABILITY MATRIX)

Ma trận truy vết ánh xạ đầy đủ hai chiều giữa:
- **55 Quy tắc nghiệp vụ (`BR-01` đến `BR-55`)** -> Tệp mã nguồn Backend, Hàm xử lý, Số dòng và Tên kịch bản kiểm thử tự động tương ứng (toàn diện quy tắc cốt lõi đều có test bảo chứng trong bộ 139 Pytest cases).
- **35 Mã yêu cầu chức năng (`FR`) & 21 Mã Use Case (`UC`)** -> Tệp Controller/View Backend và Tệp Màn hình Frontend (TSX).

*(Xem tài liệu chi tiết: [docs/ba/14_traceability_matrix.md](./ba/14_traceability_matrix.md))*
