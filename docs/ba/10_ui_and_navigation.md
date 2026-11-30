# 11. KIẾN TRÚC GIAO DIỆN VÀ ĐIỀU HƯỚNG NGƯỜI DÙNG (UI & NAVIGATION)

Tài liệu này tổng hợp cấu trúc các màn hình giao diện người dùng theo vai trò, mục đích nghiệp vụ, thao tác chính, dữ liệu hiển thị và sơ đồ luồng điều hướng tổng thể của Hệ thống Quản lý Thư viện UTH.

---

## 11.1. DANH MỤC MÀN HÌNH GIAO DIỆN THEO VAI TRÒ

### 1. Phân hệ Bạn đọc (Cổng Sinh viên & Giảng viên)

| Tên màn hình | Mục đích nghiệp vụ | Thao tác chính của người dùng | Dữ liệu nghiệp vụ hiển thị |
| :--- | :--- | :--- | :--- |
| **Trang chủ Cổng bạn đọc (`DashboardPage`)** | Điểm tiếp nhận trung tâm của sinh viên/giảng viên sau khi đăng nhập. | - Xem tóm tắt tài khoản<br>- Xem nhanh thông báo sắp đến hạn<br>- Truy cập nhanh 8 chức năng chính. | - Thẻ sinh viên điện tử (ảnh chân dung, họ tên, MSSV, khoa, hạn thẻ)<br>- Lịch tháng đánh dấu ngày hẹn trả sách gần nhất<br>- Thống kê: Số sách đang mượn, sách chờ nhận, nợ phạt. |
| **Tra cứu Sách OPAC (`BookSearchPage`)** | Tìm kiếm ấn phẩm và giáo trình trong kho thư viện trường. | - Nhập từ khóa tìm kiếm tiếng Việt không dấu<br>- Lọc theo Chuyên ngành, Tác giả, Năm xuất bản<br>- Chuyển nhanh sang màn hình Đặt trước. | - Danh sách đầu sách: Ảnh bìa, tên sách, tác giả, chuyên ngành, số lượng bản sao sẵn sàng cho mượn<br>- Nhãn phân loại: Đọc tại chỗ / Cho mượn về. |
| **Chi tiết Sách (`BookDetailPage`)** | Xem chi tiết thư mục và tình trạng các bản sao vật lý. | - Bấm nút "Đặt trước / Mượn sách"<br>- Xem vị trí kệ sách<br>- Đọc bản số hóa trực tuyến (nếu có). | - Tóm tắt trích yếu nội dung, ISBN, NXB, năm xuất bản<br>- Danh sách bản sao: Mã vạch, vị trí giá kệ, trạng thái hiện tại (`available`, `borrowed`, `reserved_hold`). |
| **Sách đang mượn (`MyLoansPage`)** | Theo dõi hạn trả sách và gia hạn thời gian mượn trực tuyến. | - Bấm nút "Gia hạn (+7 ngày)"<br>- Lọc phiếu mượn: Đang mượn, Quá hạn, Đã trả. | - Danh sách phiếu mượn: Mã vạch, tên sách, ngày mượn, ngày đến hạn chót, số lần đã gia hạn, cảnh báo quá hạn và số ngày trễ. |
| **Yêu cầu Đặt trước (`MyReservationsPage`)**| Quản lý các cuốn sách đang chờ nhận tại quầy hoặc đang xếp hàng. | - Bấm nút "Hủy đặt trước"<br>- Xem thứ tự hàng đợi `queue_position`. | - Danh sách đặt trước: Tên sách, trạng thái (`ready` / `pending`), vị trí xếp hàng, thời hạn chót đến quầy nhận sách. |
| **Tiền phạt của tôi (`MyFinesPage`)** | Theo dõi nợ phạt vi phạm và thực hiện thanh toán trực tuyến. | - Xem chi tiết từng khoản phạt<br>- Bấm nút "Thanh toán VietQR SePay"<br>- Quét mã QR ngân hàng để chuyển khoản. | - Tổng nợ phạt hiện tại<br>- Danh sách khoản phạt: Loại lỗi (quá hạn, hỏng, mất), số tiền phạt, số tiền đã nộp, trạng thái, mã QR chuyển khoản động. |
| **Đề xuất mua sách (`MySuggestionsPage`)** | Gửi nguyện vọng bổ sung tài liệu và bình chọn cho đề xuất khác. | - Bấm nút "Gửi đề xuất mới"<br>- Bấm nút "Ủng hộ (+1)" trên Bảng cộng đồng<br>- Theo dõi kết quả thẩm định. | - Đợt khảo sát đang mở<br>- Danh sách đề xuất cá nhân: Tên sách, trạng thái thẩm định, lý do phản hồi của thủ thư<br>- Bảng nguyện vọng cộng đồng xếp theo số lượt vote. |
| **Thư viện số (`DigitalLibraryPage`)** | Khám phá và tiếp cận kho học liệu điện tử, luận văn, giáo trình. | - Tìm kiếm theo 10 loại hình học liệu<br>- Lọc theo Khoa / Chuyên ngành đào tạo<br>- Bấm nút "Đọc trực tuyến" hoặc "Tải về". | - Danh mục tài liệu số: Tên tài liệu, loại hình, tác giả/sinh viên thực hiện, GV hướng dẫn, số trang, dung lượng, nhãn bản quyền. |
| **Đọc học liệu số (`DigitalDocumentDetailPage`)**| Mở xem nội dung tài liệu số an toàn trên trình duyệt. | - Lật trang, chuyển trang<br>- Xem tóm tắt AI Gemini<br>- Đặt câu hỏi học thuật với AI. | - Trình đọc PDF nhúng Watermark động (họ tên, MSSV, IP, mã phiên)<br>- Khung tóm tắt nội dung tự động bằng mô hình AI. |
| **Hồ sơ cá nhân (`ProfilePage`)** | Quản lý thông tin bạn đọc và đổi mật khẩu bảo mật. | - Cập nhật số điện thoại, email<br>- Đổi mật khẩu đăng nhập. | - Thông tin định danh: Mã thẻ bạn đọc, ngày kích hoạt, ngày hết hạn hiệu lực, lịch sử đổi mật khẩu. |

---

### 2. Phân hệ Quản trị & Vận hành (Cán bộ Thư viện & Admin)

| Tên màn hình | Mục đích nghiệp vụ | Thao tác chính của cán bộ | Dữ liệu nghiệp vụ hiển thị |
| :--- | :--- | :--- | :--- |
| **Dashboard Quản trị (`AdminDashboardPage`)**| Trung tâm giám sát toàn bộ hoạt động lưu thông và cảnh báo khẩn cấp. | - Xem các chỉ số KPI thời gian thực<br>- Mở nhanh các tác vụ khẩn cấp (Hàng chờ sách giữ sắp hết hạn, sách quá hạn nặng). | - Thẻ thống kê: Đầu sách, bản sao, phiếu mượn active, nợ phạt, số tài khoản bị khóa<br>- Biểu đồ biến động mượn trả 7 ngày gần nhất<br>- Bảng tác vụ cần xử lý ngay trong ca trực. |
| **Quầy lưu thông (`CirculationDeskPage`)** | Trạm thao tác chính của thủ thư thực hiện mượn và trả sách hàng ngày. | - Quét mã thẻ bạn đọc<br>- Quét mã vạch sách mượn<br>- Quét mã vạch trả sách (chọn Bình thường / Hư hỏng / Mất)<br>- Cấp quyền mượn ngoại lệ có giải trình. | - Thông tin bạn đọc và cảnh báo nợ/khóa thẻ<br>- Giỏ mượn sách thời gian thực<br>- Danh sách sách bạn đọc đang mượn cần trả<br>- Modal tính toán tiền phạt và bồi thường hư hỏng. |
| **Quản lý Đầu sách (`BooksManagementPage`)** | Quản lý danh mục biểu ghi thư mục và biên mục sách mới. | - Thêm, sửa đầu sách<br>- Nhập sách hàng loạt bằng file CSV<br>- Xuất danh mục sách ra CSV<br>- Xóa đầu sách nhập nhầm. | - Bảng dữ liệu đầu sách: Nhan đề, tác giả, ISBN, chuyên ngành, giá bìa, tổng số bản sao, số bản sẵn sàng, cụm nút thao tác. |
| **Quản lý Bản sao (`CopiesManagementPage`)** | Quản lý từng cuốn sách vật lý và in nhãn mã vạch. | - Thêm bản sao lẻ hoặc theo lô<br>- Sinh mã vạch Code128 tự động<br>- In mã vạch (PNG/SVG)<br>- Cập nhật vị trí giá kệ. | - Danh sách bản sao: Mã vạch Code128, đầu sách, vị trí kệ, trạng thái (`available`, `borrowed`, `damaged`, `lost`, `withdrawn`), cờ đọc tại chỗ. |
| **Quản lý Thanh lý (`DeaccessionTab`)** | Lập dự thảo, in ấn và phê duyệt biên bản thanh lý theo Thông tư 02. | - Lập biên bản dự thảo mới<br>- Hủy biên bản dự thảo<br>- Phê duyệt biên bản (nhập Số QĐ BGH)<br>- In biên bản thanh lý 3 liên. | - Danh sách biên bản thanh lý: Mã biên bản, lý do, người lập, số quyết định BGH, tổng số bản, tổng nguyên giá, trạng thái vòng đời. |
| **Quản lý Đặt trước (`AdminReservationsPage`)**| Điều phối hàng đợi đặt trước và quản lý sách lưu quầy. | - Xác nhận đã mang sách ra quầy (`is_placed_at_desk`)<br>- Đẩy ưu tiên hàng chờ lên đầu<br>- Chạy quét hủy quá hạn thủ công. | - Danh sách đặt trước: Tên bạn đọc, tên sách, mã vạch bản sao đã gán, thời hạn giữ quầy, trạng thái tại quầy, vị trí hàng đợi. |
| **Quản lý Tiền phạt (`FinesManagementPage`)** | Quản lý công nợ vi phạm và tiếp nhận nộp phạt tiền mặt. | - Tìm kiếm nợ phạt theo mã bạn đọc<br>- Thu tiền phạt tiền mặt tại quầy<br>- Phê duyệt miễn giảm tiền phạt (Admin). | - Danh sách khoản phạt: Mã bạn đọc, họ tên, lỗi vi phạm, số tiền phạt, số tiền đã thu, số nợ còn lại, trạng thái, người duyệt miễn. |
| **Duyệt Đề xuất sách (`SuggestionsReviewPage`)**| Thẩm định và quản lý các đợt khảo sát nhu cầu mua sắm sách. | - Tạo / Đóng đợt khảo sát<br>- Phê duyệt đề xuất (< 2 triệu hoặc >= 2 triệu)<br>- Từ chối đề xuất (nhập lý do)<br>- Đánh dấu sách đã về nhập kho. | - Danh sách đề xuất: Tên sách, tác giả, khoa, số lượt vote, kinh phí dự kiến, trạng thái thẩm định, cán bộ duyệt. |
| **Quản trị Thư viện số (`AdminDigitalLibraryPage`)**| Biên tập, kiểm duyệt bản quyền và xuất bản học liệu số. | - Đăng tải học liệu số mới<br>- Quản lý các phiên bản file PDF<br>- Phê duyệt xuất bản (nội bộ vs bên thứ 3)<br>- Tạm ngưng phục vụ / Lưu trữ lịch sử. | - Danh sách tài liệu số: Nhan đề, loại tài liệu, tác giả, trạng thái kiểm duyệt, phạm vi truy cập (Khoa/Ngành), số phiên bản. |
| **Quản lý Người dùng & Thẻ (`UsersManagementPage`)**| Quản lý tài khoản bạn đọc, cán bộ và danh sách đào tạo. | - Tra cứu bạn đọc theo mã thẻ<br>- Cấp thẻ 1-click từ danh sách Đào tạo<br>- Gia hạn thẻ, Khóa/Mở khóa thẻ thủ công<br>- Xem lịch sử giao dịch thu phí nạp tiền. | - Danh sách người dùng: Mã thẻ, họ tên, vai trò, khoa, hạn thẻ, trạng thái hoạt động/khóa<br>- Tab danh sách sinh viên Phòng Đào tạo (`StudentRoster`)<br>- Tab nhật ký biên lai thu phí (`PaymentTransactionsTab`). |
| **Báo cáo & Thống kê (`ReportsPage`)** | Kết xuất số liệu báo cáo lưu thông và kiểm định AUN-QA. | - Xem biểu đồ lưu thông tháng và học kỳ<br>- Xem bảng xếp hạng Top sách mượn nhiều<br>- Bấm xuất 6 mẫu báo cáo Excel (.xlsx). | - Bộ lọc năm dương lịch và năm học<br>- Bảng số liệu lưu thông chi tiết theo tháng<br>- Nút tải file Excel chính thức. |
| **Nhật ký Kiểm toán (`AuditLogsPage`)** | Kiểm tra nhật ký hoạt động hệ thống phục vụ an toàn thông tin. | - Lọc nhật ký theo tác nhân, hành động, ngày<br>- Xem chi tiết payload JSON từng thao tác. | - Danh sách sự kiện: Thời gian, người thực hiện, hành động (`action`), đối tượng tác động (`entity_type` + `id`), địa chỉ IP, User-Agent. |
| **Cấu hình Hệ thống (`SystemSettingsPage`)** | Thiết lập tham số thư viện và chính sách lưu thông mượn trả. | - Cập nhật thông tin thư viện (tên, hotline, giờ mở cửa)<br>- Điều chỉnh hạn ngạch mượn, số ngày mượn, tiền phạt/ngày theo từng vai trò (SV, GV). | - Form cấu hình tham số hệ thống đơn bản (`SystemConfig`)<br>- Bảng chính sách lưu thông Append-Only (`Policy`). |

---

## 11.2. SƠ ĐỒ LUỒNG ĐIỀU HƯỚNG TỔNG THỂ (NAVIGATION FLOW)

```mermaid
flowchart TD
    PublicHome[Cổng Tra cứu Công khai OPAC] --> Login[Trang Đăng nhập]
    
    Login --> RoleCheck{Xác thực Vai trò người dùng}
    
    %% Phân hệ Bạn đọc
    RoleCheck -- Sinh viên / Giảng viên --> PatronDashboard[Dashboard Cổng Sinh viên]
    PatronDashboard --> P_Search[Tra cứu Sách OPAC]
    P_Search --> P_Detail[Chi tiết Sách & Bản sao]
    P_Detail --> P_Reserve[Gửi yêu cầu Đặt trước]
    
    PatronDashboard --> P_Loans[Sách đang mượn & Gia hạn trực tuyến]
    PatronDashboard --> P_ResvList[Yêu cầu Đặt trước & Hàng chờ]
    PatronDashboard --> P_Fines[Tiền phạt cá nhân & Thanh toán VietQR SePay]
    PatronDashboard --> P_Sugg[Đề xuất Mua sách & Bảng Bình chọn]
    PatronDashboard --> P_Digital[Cổng Thư viện số & Đọc có Watermark]
    PatronDashboard --> P_Profile[Hồ sơ cá nhân & Đổi mật khẩu]
    
    %% Phân hệ Cán bộ
    RoleCheck -- Thủ thư / Admin --> AdminDashboard[Dashboard Quản trị Thư viện]
    
    AdminDashboard --> S_Circ[Quầy lưu thông: Mượn / Trả / Phạt tại quầy]
    AdminDashboard --> S_Books[Quản lý Đầu sách & Nhập/Xuất CSV]
    AdminDashboard --> S_Copies[Quản lý Bản sao & Sinh mã vạch Code128]
    AdminDashboard --> S_Deacc[Quản lý Thanh lý Sách: Thông tư 02]
    AdminDashboard --> S_Resv[Quản lý Đặt trước & Xác nhận ra quầy]
    AdminDashboard --> S_Fines[Quản lý Tiền phạt & Nộp phạt tại quầy]
    AdminDashboard --> S_Sugg[Duyệt Đề xuất Mua sách & Quản lý đợt]
    AdminDashboard --> S_Digital[Quản trị Thư viện số & Duyệt xuất bản]
    AdminDashboard --> S_Users[Quản lý Người dùng, Cấp thẻ & Hồ sơ Đào tạo]
    AdminDashboard --> S_Reports[Báo cáo Lưu thông & Xuất file Excel]
    AdminDashboard --> S_Audit[Xem Nhật ký Kiểm toán Audit Logs]
    
    %% Độc quyền Admin
    AdminDashboard --> A_Settings[Cấu hình Tham số & Chính sách mượn trả - Chỉ Admin]
```
