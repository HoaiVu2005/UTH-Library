# 10. HỆ THỐNG BÁO CÁO VÀ THỐNG KÊ (REPORTS & ANALYTICS)

Tài liệu này đặc tả chi tiết toàn bộ các báo cáo thống kê, chỉ số hiệu suất vận hành (KPI) và định dạng xuất dữ liệu do Hệ thống Quản lý Thư viện UTH cung cấp.

---

## 10.1. DANH MỤC BÁO CÁO NGHIỆP VỤ

| Tên báo cáo | Đối tượng người xem | Mục đích nghiệp vụ | Các chỉ số & Cột dữ liệu chính | Tiêu chí bộ lọc hỗ trợ | Định dạng xuất |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **1. Bảng điều khiển KPI Tổng quan (Dashboard Summary)** | Thủ thư, Trưởng TV / Admin | Nắm bắt nhanh toàn cảnh tài nguyên và hoạt động lưu thông thời gian thực của thư viện. | - Tổng đầu sách, tổng bản sao<br>- Số bản sao: Sẵn sàng, Đang mượn, Đang giữ tại quầy, Hư hỏng/Mất<br>- Số phiếu mượn Active, số phiếu quá hạn<br>- Tổng nợ phạt chưa thu, tổng tiền phạt đã thu<br>- Phân bổ mượn: Sinh viên vs Giảng viên<br>- Hoạt động trong ngày: Đặt trước mới, Đề xuất mới<br>- Số tài khoản bạn đọc, số tài khoản bị khóa. | Thời gian thực (Snapshot hiện hành) | Web Dashboard, API JSON |
| **2. Báo cáo Hạng mục Khẩn cấp (Action Items)** | Thủ thư, Trưởng TV / Admin | Cảnh báo các tác vụ cần cán bộ thư viện xử lý ngay trong ca trực. | - Đề xuất mua sách đang chờ duyệt mới nhất<br>- Các bản sao giữ tại quầy sắp hết hạn trong 24h<br>- Các khoản mượn quá hạn nghiêm trọng ($> 7$ ngày) cần đôn đốc thu hồi. | Thời gian thực (Cửa sổ 24h và $> 7$ ngày) | Web Dashboard, API JSON |
| **3. Báo cáo Top Sách Mượn nhiều nhất** | Thủ thư, Trưởng TV / Admin | Đánh giá xu hướng đọc và nhu cầu học liệu để phục vụ kế hoạch mua sắm bổ sung. | - Mã đầu sách, Nhan đề sách, Mã ISBN<br>- Tên chuyên ngành quản lý<br>- Tổng số lượt mượn tích lũy trong kỳ. | - Giới hạn số lượng (Top 5, Top 10, Top 20)<br>- Khoảng thời gian khảo sát | Web Table, Excel (.xlsx) |
| **4. Báo cáo Danh mục Sách Quá hạn & Thu hồi Nợ** | Thủ thư, Trưởng TV / Admin | Giám sát tài sản lưu thông quá hạn, lập danh sách bạn đọc vi phạm để gửi Khoa quản lý sinh viên. | - Mã phiếu mượn, Mã vạch sách, Nhan đề<br>- Họ tên bạn đọc, Mã số bạn đọc (MSSV/Mã CB)<br>- Khoa / Đơn vị quản lý<br>- Ngày hẹn trả chót, Số ngày trễ hạn thực tế<br>- Tiền phạt trễ hạn lũy kế ước tính. | - Lọc theo Khoa / Viện<br>- Lọc theo mức độ trễ hạn (1-7 ngày, $> 7$ ngày, $> 30$ ngày) | Web Table, Excel (.xlsx) |
| **5. Báo cáo Kiểm kê Kho theo Chuyên ngành** | Thủ thư, Trưởng TV / Admin | Đối chiếu cơ cấu tài liệu thực tế giữa các Khoa chuyên môn phục vụ công tác thanh lọc và bổ sung. | - Mã khoa, Tên chuyên ngành đào tạo<br>- Tổng số đầu sách hiện có<br>- Tổng số bản sao vật lý<br>- Số bản sao sẵn sàng cho mượn<br>- Số bản sao đang lưu thông<br>- Số bản sao hư hỏng / đề xuất thanh lý. | - Lọc theo từng Chuyên ngành đào tạo | Web Table, Excel (.xlsx) |
| **6. Báo cáo Biến động Mượn sách theo Ngày (Trends)** | Thủ thư, Trưởng TV / Admin | Theo dõi mật độ bạn đọc đến thư viện mượn sách theo từng ngày trong tuần. | - Ngày khảo sát (từng ngày)<br>- Số lượt xuất mượn mới trong ngày<br>- Số lượt hoàn trả sách trong ngày. | - Khoảng thời gian: 7 ngày gần nhất hoặc 30 ngày gần nhất | Recharts Biểu đồ cột/đường, Web |
| **7. Báo cáo Lưu thông Phân tích theo Tháng** | Thủ thư, Trưởng TV / Admin | Tổng kết kết quả phục vụ lưu thông định kỳ hàng tháng nộp Ban Giám hiệu. | - 12 tháng trong năm khảo sát<br>- Số lượt mượn mới theo tháng<br>- Số lượt trả sách đúng hạn / trễ hạn<br>- Số tiền phạt đã thu được trong tháng. | - Chọn Năm dương lịch khảo sát | Web Table, Recharts, Excel (.xlsx) |
| **8. Báo cáo Lưu thông Phân tích theo Học kỳ** | Thủ thư, Trưởng TV / Admin | Đo lường chu kỳ sử dụng tài liệu theo lịch học tập phục vụ Phòng Đào tạo. | - 3 học kỳ: Học kỳ I, Học kỳ II, Học kỳ Hè<br>- Tổng lượt mượn theo từng học kỳ<br>- Cơ cấu bạn đọc: Tỷ lệ Sinh viên và Giảng viên. | - Chọn Năm học (VD: 2024-2025, 2025-2026) | Web Table, Recharts, Excel (.xlsx) |
| **9. Báo cáo Đo lường Học liệu Phục vụ Kiểm định AUN-QA** | Quản trị viên, Tổ Đảm bảo Chất lượng | Thu thập minh chứng mức độ sử dụng tài liệu học tập của sinh viên theo từng CTĐT chuẩn AUN-QA. | - Chuyên ngành đào tạo, Tên học liệu số<br>- Tổng số lượt mở phiên đọc trực tuyến<br>- Tổng thời gian đọc tích lũy (giờ/phút)<br>- Trang đọc sâu nhất đạt được của sinh viên. | - Lọc theo CTĐT, Khoa, Niên khóa | Web Analytics Tab, API JSON |

---

## 10.2. QUY CHUẨN KẾT XUẤT TẬP TIN BÁO CÁO EXCEL (.XLSX)

Hệ thống cung cấp chức năng xuất báo cáo tự động ra tập tin Microsoft Excel (`.xlsx`) tại `ExportReportsExcelView` được định dạng chuẩn văn bản hành chính trường Đại học Giao thông Vận tải TP.HCM:

- **Công nghệ kết xuất:** Thư viện `openpyxl` tạo trực tiếp trên luồng nhớ (`io.BytesIO`), không lưu file rác tạm thời trên ổ cứng máy chủ.
- **Quy chuẩn Header & Font:**
  - Tiêu ngữ chính thức: *"TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM - TRUNG TÂM THÔNG TIN THƯ VIỆN"*.
  - Font chữ: Segoe UI / Arial, phân cấp tiêu đề đậm 16pt, nhãn cột đậm 11pt, dữ liệu 10pt.
  - Bảng màu nhận diện: Hàng tiêu đề phủ nền màu Teal thương hiệu UTH (`#008B8B`), chữ trắng in đậm; Hàng dữ liệu xen kẽ nền trắng và xám nhạt (`#F8FAFC`).
  - Viền khung (Borders): Đường kẻ mảnh thanh lịch (`thin border`) cho toàn bộ các ô dữ liệu.
  - Căn lề chuẩn: Mã số căn giữa, Tên văn bản căn trái, Số lượng/Số tiền căn phải có định dạng dấu phẩy hàng nghìn (`#,##0`).
  - Phần chân bảng: Ghi rõ Người lập báo cáo (kèm mã thẻ), Ngày giờ kết xuất chính thức và vị trí ký tên của Trưởng thư viện.
- **Quy tắc đặt tên tập tin xuất:** `UTH_BaoCao_[LoaiBaoCao]_[YYYYMMDD].xlsx`
  - Ví dụ: `UTH_BaoCao_TongHop_LuuThong_20261128.xlsx`, `UTH_BaoCao_SachQuaHan_ThuHoi_20261128.xlsx`.
