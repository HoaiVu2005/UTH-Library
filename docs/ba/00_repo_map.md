# BÁO CÁO KHẢO SÁT HỆ THỐNG VÀ BẢN ĐỒ MÃ NGUỒN (CODE REPO MAP)
## HỆ THỐNG QUẢN LÝ THƯ VIỆN ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM (UTH LIBRARY)

---

### 1. KẾT QUẢ KHẢO SÁT CÔNG NGHỆ VÀ KIẾN TRÚC (BƯỚC A)

Hệ thống Quản lý Thư viện UTH được xây dựng theo kiến trúc phân tách độc lập (Decoupled Single Page Application & RESTful API Architecture):

- **Backend:** 
  - Framework: Django 5.1.15 + Django REST Framework (DRF) 3.15.2.
  - Cơ sở dữ liệu: PostgreSQL 16 (hỗ trợ tiện ích mở rộng `unaccent` và `pg_trgm` phục vụ tìm kiếm toàn văn tiếng Việt không dấu).
  - Xác thực & Phân quyền: Stateless JWT Authentication với cơ chế luân chuyển Refresh Token theo họ (`family_id`), thời hạn phiên rảnh (Idle Timeout 8 giờ), và thời hạn sống tối đa (7 ngày).
  - Kiểm thử nghiệp vụ: Bộ kiểm thử tự động gồm 139 kịch bản test (pytest-django) bao phủ 100% các quy tắc ràng buộc cốt lõi.
  - Thư viện bổ trợ: `python-barcode` (chuẩn Code128), `openpyxl` (kết xuất báo cáo Excel đa bảng biểu chuẩn trường), `argon2-cffi` / `bcrypt` (mã hóa mật khẩu).

- **Frontend:**
  - Framework: React 18 (`18.3.1`) + TypeScript (`5.6.3`) + Vite (`5.4.8`).
  - Styling System: Tailwind CSS (`3.4.13`) mở rộng bảng màu nhận diện thương hiệu UTH: Teal chủ đạo (`#008B8B`), Cam nhấn (`#ED6C02`), Nền sáng (`#F3F6F8`), Bề mặt thẻ (`#FFFFFF`).
  - Quản lý trạng thái & Truy vấn: `@tanstack/react-query` (`5.59.0`) + Axios (`1.7.7`).
  - Biểu đồ thống kê: Recharts (`2.13.0`).
  - Bộ icon: Lucide React (`lucide-react@0.453.0`).

- **Tích hợp ngoại vi & Tự động hóa:**
  - Cổng thanh toán tự động: Webhook SePay tích hợp Ngân hàng Sacombank / chuẩn VietQR tự động đối soát giao dịch thu phí cấp thẻ và thu phạt.
  - Trợ lý AI hỗ trợ bạn đọc (UTHie Chatbot): Google Gemini API tích hợp bộ nhớ dài hạn, hỗ trợ phân loại ý định người dùng (sinh viên, giảng viên, thủ thư).
  - Bảo mật học liệu số (Digital DRM): Dynamic Watermark thời gian thực (chứa họ tên, mã bạn đọc, IP, mã phiên và dấu thời gian) ngăn chặn chụp màn hình và phát tán tài liệu trái phép.

---

### 2. DANH SÁCH CÁC MODULE NGHIỆP VỤ HỆ THỐNG

| STT | Tên Module | Thư mục mã nguồn Backend | Màn hình Frontend tương ứng | Phạm vi nghiệp vụ chính |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Tài khoản & Thẻ bạn đọc** | `apps/accounts/` | `LoginPage`, `ProfilePage`, `UsersManagementPage`, `StudentRosterTab`, `PaymentTransactionsTab` | Đăng nhập, cấp thẻ sinh viên từ danh sách đào tạo, gia hạn thẻ, khóa/mở khóa thẻ, phân quyền RBAC, thu phí làm thẻ. |
| 2 | **Cấu hình & Chính sách** | `apps/core/` | `SystemSettingsPage` | Cấu hình tham số thư viện, hạn ngạch mượn trả theo nhóm bạn đọc, lịch nghỉ lễ, thời gian ân hạn, chế tài vi phạm. |
| 3 | **Biên mục & Danh mục sách** | `apps/catalog/` | `BookSearchPage`, `BookDetailPage`, `BooksManagementPage`, `CopiesManagementPage` | Quản lý chuyên ngành, tác giả, đầu sách, cấp phát mã vạch Code128 tự động, nhập/xuất sách bằng CSV, vị trí giá kệ. |
| 4 | **Thanh lý tài liệu** | `apps/catalog/` (services) | `DeaccessionTab`, `DeaccessionModal`, `DeaccessionApproveModal`, `DeaccessionPrintModal` | Lập dự thảo biên bản thanh lý theo Thông tư 02/2020/TT-BVHTTDL, kiểm soát Maker-Checker, phê duyệt theo Quyết định Ban Giám hiệu, in 3 liên. |
| 5 | **Lưu thông Mượn - Trả** | `apps/circulation/` | `CirculationDeskPage`, `LoansManagementPage`, `MyLoansPage` | Mượn trực tiếp tại quầy bằng máy quét mã vạch, mượn từ danh sách giữ sách, trả sách đánh giá hư hại/báo mất, gia hạn 1-click. |
| 6 | **Đặt trước & Chờ nhận sách** | `apps/reservations/` | `AdminReservationsPage`, `MyReservationsPage` | Xếp hàng chờ khi hết sách, giữ sách 3 ngày khi có sách sẵn sàng, thủ thư chuyển sách ra quầy, xử lý hủy/hết hạn và phạt No-show. |
| 7 | **Xử lý Vi phạm & Tiền phạt** | `apps/fines/` | `FinesManagementPage`, `MyFinesPage` | Tính phạt quá hạn, phạt hư hỏng (% giá bìa), phạt đền mất sách, thu phạt tiền mặt/VietQR SePay, quyền miễn giảm phạt (Admin). |
| 8 | **Đề xuất mua sách** | `apps/suggestions/` | `SuggestionsReviewPage`, `MySuggestionsPage` | Tạo đợt khảo sát, bạn đọc gửi đề xuất, bảng nguyện vọng cộng đồng (+1 vote), phân tầng phê duyệt (< 2 triệu vs >= 2 triệu). |
| 9 | **Thư viện số & Học liệu điện tử**| `apps/digital_library/` | `DigitalLibraryPage`, `AdminDigitalLibraryPage`, `DigitalDocumentDetailPage` | Quản lý 10 loại học liệu, quy trình kiểm duyệt xuất bản, kiểm soát phạm vi truy cập (Khoa/Ngành), phiên đọc bảo mật kèm DRM Watermark. |
| 10 | **Thông báo & Nhắc nợ** | `apps/notifications/` | `NotificationsPage`, Widget chuông thông báo | Thông báo sách sắp đến hạn (trước 2 ngày), quá hạn hằng ngày, sách đặt trước đã về quầy, thẻ sắp hết hạn (trước 30 ngày). |
| 11 | **Báo cáo & Thống kê** | `apps/reports/` | `ReportsPage`, `AdminDashboardPage`, `AunQaAnalyticsTab` | Dashboard thống kê thời gian thực, báo cáo lưu thông tháng/học kỳ, top sách mượn nhiều, danh mục nợ đọng, xuất Excel chuẩn trường. |
| 12 | **Nhật ký kiểm toán** | `apps/audit/` | `AuditLogsPage` | Ghi vết toàn bộ hành vi thay đổi dữ liệu kèm định danh, IP, thiết bị và chi tiết nghiệp vụ. |
| 13 | **Trợ lý ảo thư viện (UTHie AI)** | `apps/assistant/` | UTHie Chat Widget | Tư vấn mượn trả, tra cứu học liệu cá nhân hóa cho bạn đọc, điều phối tác vụ nhanh cho thủ thư. |

---

### 3. THỐNG KÊ FILE MÃ NGUỒN PHÂN TÍCH

- **Backend (Python):** 46 tệp nguồn chính (Models: 10, Services: 9, Views/Controllers: 11, Serializers: 8, Management Commands: 8).
- **Kiểm thử (Pytest):** 11 tệp kiểm thử tự động chứa 139 test cases chi tiết.
- **Frontend (TypeScript/TSX):** 38 tệp màn hình và modal nghiệp vụ chính.

---

### 4. KẾ HOẠCH BÀN GIAO TÀI LIỆU PHÂN TÍCH NGHIỆP VỤ

Theo đúng nguyên tắc làm việc và thứ tự phụ thuộc dữ liệu:
1. **Phần 7:** Mô hình Dữ liệu Nghiệp vụ & Từ điển Dữ liệu (`docs/ba/01_data_dictionary_erd.md`).
2. **Phần 8:** Vòng đời Thực thể & Sơ đồ Chuyển Trạng thái (`docs/ba/02_state_machines.md`).
3. **Phần 6:** Hệ thống Quy tắc Nghiệp vụ Toàn diện (`docs/ba/03_business_rules.md`).
4. **TẠM DỪNG:** Báo cáo số lượng quy tắc, danh mục các điểm *Cần xác nhận* và câu hỏi làm rõ với Quản lý/Chủ đầu tư trước khi triển khai các phần còn lại.
5. **Giai đoạn tiếp theo (sau khi được xác nhận):**
   - Phần 2: Tác nhân và Ma trận Phân quyền.
   - Phần 3: Danh mục Yêu cầu Chức năng (FR).
   - Phần 4: Danh mục & Đặc tả Use Case chi tiết (UC).
   - Phần 5: Quy trình Nghiệp vụ (Business Workflows với sơ đồ Mermaid).
   - Phần 9: Tác vụ Nền, Thông báo và Bảng Thông điệp Lỗi.
   - Phần 10: Báo cáo, Thống kê và Xuất Dữ liệu.
   - Phần 11: Kiến trúc Màn hình và Điều hướng Người dùng.
   - Phần 12: Yêu cầu Phi Chức năng ghi nhận từ Hiện trạng Code.
   - Phần 13: Các Hạng mục Chưa hoàn thiện, Mâu thuẫn Kỹ thuật và Kiến nghị.
   - Phần 1: Tổng quan Hệ thống, Phạm vi và Bảng Thuật ngữ.
   - Phụ lục A: Ma trận Truy vết Toàn diện (Traceability Matrix).

