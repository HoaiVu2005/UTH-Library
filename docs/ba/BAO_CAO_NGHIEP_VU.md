# BÁO CÁO PHÂN TÍCH NGHIỆP VỤ HỆ THỐNG (BUSINESS ANALYSIS REPORT)
# HỆ THỐNG QUẢN LÝ THƯ VIỆN TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM (UTH LIBRARY)

> **Cơ quan chủ quản:** Trường Đại học Giao thông Vận tải TP.HCM (UTH)  
> **Căn cứ pháp lý:** Thông tư 02/2020/TT-BVHTTDL quy định về bảo quản, thanh lọc tài liệu trong thư viện  
> **Tài liệu tham chiếu:** Tiêu chuẩn đánh giá chất lượng chương trình đào tạo AUN-QA  
> **Phương pháp tiếp cận:** Suy ngược nghiệp vụ từ mã nguồn thực tế (Reverse-Engineering BA Documentation)  
> **Trạng thái hệ thống:** Đã hoàn thiện lập trình và tích hợp kiểm thử tự động (137/139 kiểm thử đạt, tỷ lệ 98.6%)  

---

## MỤC LỤC

1. [Chương 1: Tổng quan Hệ thống và Bối cảnh Nghiệp vụ](#chuong-1-tong-quan-he-thong-va-boi-canh-nghiep-vu)
2. [Chương 2: Mô hình Tác nhân và Ma trận Phân quyền (RBAC)](#chuong-2-mo-hinh-tac-nhan-va-ma-tran-phan-quyen-rbac)
3. [Chương 3: Danh mục Yêu cầu Chức năng (35 FR)](#chuong-3-danh-muc-yeu-cau-chuc-nang-35-fr)
4. [Chương 4: Mô hình và Đặc tả Chi tiết Use Case (21 UC)](#chuong-4-mo-hinh-va-dac-ta-chi-tiet-use-case-21-uc)
5. [Chương 5: Quy trình Luồng Nghiệp vụ Cốt lõi (10 Quy trình)](#chuong-5-quy-trinh-luong-nghiep-vu-cot-loi-10-quy-trinh)
6. [Chương 6: Bảng Quy tắc Nghiệp vụ Hệ thống (55 BR)](#chuong-6-bang-quy-tac-nghiep-vu-he-thong-55-br)
7. [Chương 7: Mô hình Dữ liệu và Từ điển Thực thể Nghiệp vụ](#chuong-7-mo-hinh-du-lieu-va-tu-dien-thuc-the-nghiep-vu)
8. [Chương 8: Vòng đời và Máy trạng thái Thực thể (57 ST)](#chuong-8-vong-doi-va-may-trang-thai-thuc-the-57-st)
9. [Chương 9: Hệ thống Thông báo và Tác vụ Định kỳ](#chuong-9-he-thong-thong-bao-va-tac-vu-dinh-ky)
10. [Chương 10: Báo cáo Thống kê và Chỉ số KPI Lưu thông](#chuong-10-bao-cao-thong-ke-va-chi-so-kpi-luu-thong)
11. [Chương 11: Bản đồ Điều hướng và Danh mục Giao diện](#chuong-11-ban-do-dieu-huong-va-danh-muc-giao-dien)
12. [Chương 12: Yêu cầu Phi chức năng và Tiêu chuẩn Vận hành](#chuong-12-yeu-cau-phi-chuc-nang-va-tieu-chuan-van-hanh)
13. [Chương 13: Đánh giá Khoảng cách Nghiệp vụ và Khuyến nghị](#chuong-13-danh-gia-khoang-cach-nghiep-vu-va-khuyen-nghi)
14. [Phụ lục: Ma trận Truy vết và Kết quả Kiểm thử Tự động](#phu-luc-ma-tran-truy-vet-va-ket-qua-kiem-thu-tu-dong)

---

<a name="chuong-1-tong-quan-he-thong-va-boi-canh-nghiep-vu"></a>
## CHƯƠNG 1: TỔNG QUAN HỆ THỐNG VÀ BỐI CẢNH NGHIỆP VỤ

### 1.1. Mục tiêu Hệ thống
Hệ thống Quản lý Thư viện Trường Đại học Giao thông Vận tải TP.HCM (UTH Library) là nền tảng quản trị thư viện đại học hiện đại, phục vụ đồng thời hai nhóm đối tượng:
- **Nhóm Bạn đọc (Sinh viên, Học viên, Giảng viên):** Cung cấp cổng thông tin tự phục vụ nhanh chóng để tra cứu mục lục trực tuyến (OPAC), đặt trước tài liệu khi hết sách, gia hạn sách trực tuyến 1-click, theo dõi công nợ phạt và thanh toán tự động qua mã VietQR, đề xuất mua sắm học liệu mới, và tiếp cận kho học liệu điện tử an toàn với lớp phủ bản quyền động (DRM Watermark).
- **Nhóm Cán bộ Quản lý (Thủ thư, Trưởng thư viện):** Cung cấp công cụ tác nghiệp quầy lưu thông với tốc độ cao hỗ trợ máy quét mã vạch chuyên dụng Code128, xử lý mượn trả giỏ sách số lượng lớn, đánh giá mức độ tổn hại vật chất và lập biên lai bồi hoàn, thực hiện quy trình thanh lọc tài liệu nghiêm ngặt theo Thông tư 02/2020/TT-BVHTTDL với cơ chế kiểm soát độc lập (Maker-Checker), quản lý danh sách sinh viên đào tạo và xuất báo cáo kiểm định AUN-QA.

### 1.2. Phạm vi Nghiệp vụ Hiện hữu (13 Phân hệ)
Hệ thống bao gồm 13 phân hệ nghiệp vụ đã được xây dựng và kết nối đồng bộ:
1. **Phân hệ Tài khoản & Thẻ bạn đọc:** Quản lý hồ sơ người dùng, phân quyền vai trò (RBAC), cấp thẻ sinh viên từ danh sách Phòng Đào tạo, thu phí làm thẻ 100.000 VNĐ qua cổng thanh toán tự động, khóa và mở khóa thẻ tự động theo chế tài vi phạm.
2. **Phân hệ Cấu hình & Chính sách:** Quản trị các tham số vận hành, hạn mức mượn sách, thời hạn mượn, biểu phí phạt quá hạn, thời gian giữ sách và lịch ngày lễ.
3. **Phân hệ Tra cứu & Biên mục Sách (OPAC):** Tìm kiếm toàn văn tiếng Việt không dấu, tra cứu theo chuyên ngành, tác giả, nhà xuất bản, xem vị trí giá kệ thực tế trong thư viện.
4. **Phân hệ Bản sao & Mã vạch Code128:** Quản lý từng cuốn sách vật lý với mã vạch duy nhất theo định dạng chuẩn trường (tiền tố UTH kết hợp mã chuyên ngành và 6 chữ số), in nhãn mã vạch Code128 dạng ảnh hoặc vector SVG.
5. **Phân hệ Quầy Lưu thông & Mượn sách:** Tác nghiệp quét mã vạch mượn trực tiếp tại quầy, kiểm tra điều kiện thẻ thời gian thực, cơ chế đóng băng (snapshot) chính sách mượn để không hồi tố khi thay đổi quy chế.
6. **Phân hệ Trả sách & Đánh giá Hư hại:** Tiếp nhận sách hoàn trả, tự động tính số ngày quá hạn và tiền phạt quá hạn, biên bản đánh giá mức độ hư hỏng (20%, 50%, 80%) hoặc báo mất sách.
7. **Phân hệ Gia hạn Mượn sách:** Bạn đọc chủ động gia hạn trực tuyến thêm 7 ngày, kiểm soát tối đa 1 lần, tự động chặn gia hạn nếu sách đã quá hạn hoặc có người khác đang xếp hàng chờ.
8. **Phân hệ Đặt trước & Hàng chờ Nhận sách:** Xếp hàng đợi tự động khi kho hết sách, tự động giữ sách tại quầy trong 3 ngày khi sách về kho, cơ chế xử lý bỏ nhận sách (No-show) với chế tài khóa mượn 30 ngày khi vi phạm 3 lần trong 90 ngày.
9. **Phân hệ Xử lý Vi phạm & Tiền phạt:** Quản lý công nợ phạt quá hạn, bồi thường hư hại/mất sách, thu tiền mặt tại quầy hoặc thanh toán chuyển khoản SePay VietQR tự động gạch nợ, quyền miễn giảm phạt độc quyền của Trưởng thư viện.
10. **Phân hệ Thanh lý Tài liệu (Thông tư 02/2020/TT-BVHTTDL):** Cấm tuyệt đối thanh lý đơn lẻ từng cuốn, bắt buộc lập Đợt thanh lý, áp dụng nguyên tắc Bốn mắt (Maker-Checker - người lập không được tự duyệt), phê duyệt dựa trên Số Quyết định và Ngày ký của Ban Giám hiệu.
11. **Phân hệ Đề xuất Mua sắm Tài liệu:** Mở đợt khảo sát, tiếp nhận đề xuất bổ sung từ bạn đọc, bảng nguyện vọng cộng đồng (+1 lượt ủng hộ), kiểm tra trùng kho OPAC, phân tầng thẩm quyền phê duyệt.
12. **Phân hệ Thư viện số & Bảo vệ Bản quyền (DRM):** Quản lý 10 loại hình học liệu điện tử, quy trình thẩm định xuất bản, kiểm soát đối tượng truy cập theo Khoa/Ngành, phiên đọc trực tuyến an toàn tối đa 4 giờ với lớp Watermark động chống sao chép.
13. **Phân hệ Báo cáo Thống kê & Kiểm toán:** Dashboard giám sát trực quan, kết xuất báo cáo lưu thông ra tập tin Excel đa bảng biểu, ghi nhật ký kiểm toán toàn diện mọi hành vi thay đổi dữ liệu.

### 1.3. Phạm vi Ngoài Hệ thống (Out of Scope)
Để đảm bảo tính xác thực, hệ thống không bao gồm các chức năng sau:
- Không có cổng giao tiếp trực tuyến trực tiếp dành cho Ban Giám hiệu (Ban Giám hiệu chỉ ký văn bản giấy ngoài đời thực).
- Không quản lý lưu thông tài sản trang thiết bị ngoài sách và học liệu số (như máy tính phòng đọc, bàn ghế, tủ đồ cá nhân).
- Không hỗ trợ giao nhận sách tận nhà qua bưu điện (toàn bộ việc nhận và trả sách vật lý thực hiện trực tiếp tại quầy thư viện).
- Không tự động trừ tiền qua tài khoản học phí của sinh viên (chỉ thu qua tiền mặt hoặc cổng chuyển khoản ngân hàng SePay VietQR).

### 1.4. Bảng Thuật ngữ Nghiệp vụ

| Thuật ngữ | Khái niệm và Ý nghĩa Nghiệp vụ |
| :--- | :--- |
| **Đầu sách (Book / Title)** | Tác phẩm trí tuệ hoặc ấn phẩm xuất bản nói chung (chứa thông tin Nhan đề, Tác giả, ISBN, Năm xuất bản, Chuyên ngành). |
| **Bản sao vật lý (Copy / Item)** | Từng cuốn sách cụ thể hiện diện trên giá kệ thư viện, có mã vạch Code128 duy nhất để theo dõi vòng đời độc lập. |
| **Chỉ đọc tại chỗ (Reading Room Only)** | Thuộc tính của bản sao quý hiếm, giáo trình tra cứu nhanh chỉ phục vụ xem tại thư viện, cấm mượn mang về nhà. |
| **Phiếu mượn (Loan)** | Bản ghi giao dịch mượn một bản sao sách của bạn đọc, xác định thời hạn trả, trạng thái lưu thông và các tham số phạt đền. |
| **Snapshot Chính sách (Policy Snapshot)** | Bản sao lưu giá trị tham số (giá sách, tiền phạt/ngày, phí xử lý, ngày mượn) tại thời điểm xuất sách, đảm bảo không hồi tố. |
| **Yêu cầu Đặt trước (Reservation / Hold)** | Giao dịch xếp hàng giữ sách khi kho hết tài liệu hoặc giữ sách sẵn sàng tại quầy trong thời hạn 3 ngày chờ bạn đọc đến nhận. |
| **Bỏ nhận sách (No-show)** | Hành vi bạn đọc đặt trước nhưng không đến nhận sách sau 3 ngày hoặc hủy giữ sách muộn sau 1 giờ khi sách đã ra quầy. |
| **Biên bản Thanh lý (Deaccession Batch)** | Hồ sơ pháp lý tập hợp danh mục các bản sao sách hư hỏng, lạc hậu cần thanh lọc theo Thông tư 02/2020/TT-BVHTTDL. |
| **Maker-Checker** | Nguyên tắc kiểm soát độc lập: Người lập biên bản dự thảo không được phép tự phê duyệt biên bản của chính mình. |
| **Lớp phủ Bản quyền (DRM Watermark)** | Dòng chữ in mờ bảo mật chạy chéo trên từng trang tài liệu số hiển thị trên trình duyệt, chứa định danh bạn đọc, IP và thời gian. |
| **Mã vạch Code128** | Chuẩn mã vạch công nghiệp 1D độ nét cao in trên nhãn dán gáy sách phục vụ máy quét quầy lưu thông. |

---

<a name="chuong-2-mo-hinh-tac-nhan-va-ma-tran-phan-quyen-rbac"></a>
## CHƯƠNG 2: MÔ HÌNH TÁC NHÂN VÀ MA TRẬN PHÂN QUYỀN (RBAC)

### 2.1. Danh sách 6 Tác nhân Hệ thống

1. **Khách vãng lai (Guest):** Người dùng chưa đăng nhập. Được phép tra cứu danh mục sách OPAC công khai, xem thông tin giới thiệu thư viện, nội quy và vị trí giá kệ. Không có quyền mượn sách hay đọc tài liệu số nội bộ.
2. **Sinh viên chính quy (Student):** Bạn đọc tiêu chuẩn của Trường ĐH Giao thông Vận tải TP.HCM. Quyền hạn: mượn tối đa 5 cuốn trong 14 ngày, gia hạn trực tuyến 1 lần (+7 ngày), đặt trước tối đa 3 cuốn khi hết sách, đọc học liệu số có Watermark, gửi đề xuất mua sách, nộp phạt trực tuyến qua VietQR.
3. **Giảng viên & Nghiên cứu sinh (Lecturer):** Bạn đọc ưu tiên phục vụ giảng dạy và nghiên cứu khoa học. Quyền hạn: mượn tối đa 10 cuốn trong 30 ngày, gia hạn trực tuyến 1 lần (+7 ngày), đặt trước tối đa 5 cuốn, tiếp cận học liệu số chuyên sâu theo khoa/viện.
4. **Thủ thư quầy lưu thông (Librarian):** Cán bộ nghiệp vụ vận hành hằng ngày: quét mã vạch cho mượn và trả sách tại quầy, kiểm tra hư hại và lập biên bản phạt, thu tiền phạt tiền mặt, biên mục sách và in mã vạch Code128, kiểm kê kho, lập dự thảo đợt thanh lý tài liệu (Thông tư 02), sơ duyệt đề xuất sách thông thường.
5. **Trưởng thư viện / Quản trị viên (Admin):** Người có thẩm quyền cao nhất trong phần mềm thư viện. Chịu trách nhiệm: phê duyệt chính thức đợt thanh lý tài liệu (khi có Quyết định Ban Giám hiệu), xóa đầu sách nhập nhầm, miễn giảm tiền phạt vi phạm, duyệt đề xuất mua sắm quy mô lớn, duyệt xuất bản học liệu số bản quyền bên thứ ba, quản lý người dùng, cấu hình tham số hệ thống và chính sách lưu thông.
6. **Hệ thống tự động (System / Background Worker):** Tác nhân ngầm định thực thi các tiến trình nền tự động theo thời gian thực: quét gửi thông báo nhắc hạn mượn (trước 2 ngày), thông báo quá hạn hằng ngày, tự động hủy đặt trước quá hạn 3 ngày tại quầy và ghi nhận điểm phạt No-show, tự động chuyển sách quá hạn trên 30 ngày sang mất và khóa thẻ, đối soát giao dịch ngân hàng từ cổng SePay Webhook.

> [!NOTE]
> **Vị trí của Ban Giám hiệu (BGH):** Ban Giám hiệu Nhà trường không có tài khoản đăng nhập trực tiếp trên phần mềm. BGH phê duyệt chủ trương thanh lý hoặc mua sắm lớn bằng **Văn bản Quyết định giấy ngoài đời thực**. Trưởng thư viện là người tiếp nhận văn bản, nhập **Số Quyết định**, **Ngày ký** và **Họ tên người ký duyệt của BGH** vào phần mềm khi bấm nút phê duyệt chính thức.

### 2.2. Nguyên tắc Bảo mật & Độc quyền Dữ liệu Cá nhân
- **Nguyên tắc phân định chủ quyền dữ liệu:** Bạn đọc (sinh viên, giảng viên) chỉ có quyền xem lịch sử mượn trả, danh sách đặt trước, các khoản phạt và đề xuất của chính mình. Mọi hành vi cố tình truy xuất dữ liệu của bạn đọc khác đều bị hệ thống chặn đứng với mã lỗi từ chối truy cập (HTTP 403 Forbidden).
- **Thẩm quyền của Cán bộ thư viện:** Thủ thư và Quản trị viên được quyền tra cứu hồ sơ bạn đọc tại quầy để thực hiện nghiệp vụ mượn trả và thu phạt. Tuy nhiên, nhật ký thao tác kiểm toán của thủ thư chỉ hiển thị các hành vi do chính thủ thư đó thực hiện; chỉ Quản trị viên (Admin) mới có quyền giám sát toàn bộ nhật ký hệ thống.

### 2.3. Ma trận Phân quyền Kiểm soát Truy cập (RBAC Matrix)

Ký hiệu: ✔ Được phép toàn quyền | ✖ Không được phép | ◐ Có điều kiện ràng buộc.

| Nhóm Nghiệp vụ | Chức năng chi tiết | Khách | Sinh viên | Giảng viên | Thủ thư | Quản trị viên | Ghi chú điều kiện ràng buộc |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Xác thực & Tài khoản** | Đăng nhập hệ thống (Mật khẩu / Mã thẻ) | ✖ | ✔ | ✔ | ✔ | ✔ | Tự động khóa 15 phút nếu sai liên tiếp 5 lần |
| | Đổi mật khẩu cá nhân | ✖ | ✔ | ✔ | ✔ | ✔ | Thu hồi toàn bộ phiên đăng nhập trên thiết bị khác |
| | Cấp thẻ bạn đọc mới từ danh sách Đào tạo | ✖ | ✖ | ✖ | ✔ | ✔ | Thu phí 100.000 VNĐ, hạn sử dụng 365 ngày |
| | Gia hạn hạn dùng thẻ bạn đọc | ✖ | ✖ | ✖ | ✔ | ✔ | Nộp lệ phí gia hạn 100.000 VNĐ / năm |
| | Khóa / Mở khóa thẻ bạn đọc thủ công | ✖ | ✖ | ✖ | ✔ | ✔ | Bắt buộc phải nhập lý do giải trình |
| | Cấp quyền mượn ngoại lệ tạm thời | ✖ | ✖ | ✖ | ✔ | ✔ | Bắt buộc giải trình, có hiệu lực trong ngày |
| **Tra cứu & Biên mục** | Tra cứu danh mục sách OPAC | ✔ | ✔ | ✔ | ✔ | ✔ | Tìm kiếm tiếng Việt không dấu |
| | Thêm mới, chỉnh sửa thông tin đầu sách | ✖ | ✖ | ✖ | ✔ | ✔ | Cập nhật thông tin biên mục, vị trí kệ |
| | Sinh mã vạch Code128 cho bản sao | ✖ | ✖ | ✖ | ✔ | ✔ | Sinh tự động theo định dạng chuẩn UTH |
| | Nhập danh mục sách hàng loạt từ file CSV | ✖ | ✖ | ✖ | ✔ | ✔ | Kiểm tra cấu trúc trường và chống trùng |
| | Xóa hẳn đầu sách khỏi hệ thống | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Chỉ xóa khi chưa từng phát sinh bản sao/lưu thông |
| **Thanh lý Tài liệu** | Lập dự thảo Đợt thanh lý (Thông tư 02)| ✖ | ✖ | ✖ | ✔ | ✔ | Gom các bản sao hỏng/mất vào danh mục đợt |
| | Hủy dự thảo Đợt thanh lý | ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư chỉ được hủy đợt do chính mình tạo |
| | Phê duyệt Đợt thanh lý chính thức | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Bắt buộc tuân thủ Maker-Checker & có QĐ BGH |
| **Quầy Lưu thông** | Mượn sách trực tiếp bằng máy quét mã vạch| ✖ | ✖ | ✖ | ✔ | ✔ | Quét mã vạch thẻ bạn đọc và mã vạch sách |
| | Mượn sách từ danh sách giữ đặt trước | ✖ | ✖ | ✖ | ✔ | ✔ | Sách đang giữ sẵn sàng tại quầy đúng bạn đọc |
| | Trả sách và đánh giá tình trạng vật lý | ✖ | ✖ | ✖ | ✔ | ✔ | Chọn mức độ hư hỏng (20%, 50%, 80%) hoặc mất |
| | Xem lịch sử mượn trả cá nhân | ✖ | ◐ | ◐ | ✖ | ✖ | Chỉ xem lịch sử của chính mình |
| | Gia hạn thời hạn mượn sách trực tuyến | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Chưa quá hạn, chưa vượt số lần, không ai chờ |
| **Đặt trước & Hàng chờ** | Gửi yêu cầu đặt trước sách | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Thẻ hợp lệ, không nợ phạt, đúng hạn mức |
| | Hủy yêu cầu đặt trước đang chờ | ✖ | ◐ | ◐ | ✔ | ✔ | Đang chờ trong hàng đợi hủy không bị phạt |
| | Hủy yêu cầu giữ sách đã về quầy | ✖ | ◐ | ◐ | ✔ | ✔ | Hủy sau 1 giờ và sách đã ra quầy tính 1 No-show |
| | Xác nhận đã xếp sách giữ ra quầy lưu thông| ✖ | ✖ | ✖ | ✔ | ✔ | Đánh dấu sách đã sẵn sàng ở quầy chờ nhận |
| **Xử lý Vi phạm & Phạt** | Xem danh sách khoản phạt cá nhân | ✖ | ◐ | ◐ | ✖ | ✖ | Chỉ xem các khoản phạt của chính mình |
| | Thu tiền phạt trực tiếp bằng tiền mặt tại quầy | ✖ | ✖ | ✖ | ✔ | ✔ | Xuất phiếu thu tiền phạt, giảm trừ nợ đọng |
| | Nộp phạt trực tuyến qua Cổng SePay (VietQR)| ✖ | ✔ | ✔ | ✖ | ✖ | Quét mã QR, tự động gạch nợ qua Webhook |
| | Phê duyệt miễn giảm tiền phạt vi phạm | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Bắt buộc phải nhập lý do giải trình |
| **Đề xuất Mua sách** | Gửi đề xuất mua sắm tài liệu mới | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Trong đợt khảo sát, tối đa 3 pending, sách chưa có |
| | Bình chọn ủng hộ (+1 vote) cộng đồng | ✖ | ◐ | ◐ | ✖ | ✖ | ◐: Trong đợt khảo sát, mỗi bạn đọc 1 vote/sách |
| | Tạo và đóng đợt khảo sát đề xuất | ✖ | ✖ | ✖ | ✔ | ✔ | Thiết lập khung ngày bắt đầu và kết thúc |
| | Phê duyệt đề xuất mua sắm thông thường | ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư duyệt đề xuất dưới 2 triệu và dưới 5 bản |
| | Phê duyệt đề xuất mua sắm quy mô lớn | ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Đề xuất từ 2 triệu hoặc từ 5 bản trở lên |
| **Thư viện số & DRM** | Tra cứu danh mục học liệu số phát hành | ✔ | ✔ | ✔ | ✔ | ✔ | Khách chỉ xem trích yếu thông tin mô tả |
| | Đọc tài liệu số trực tuyến có Watermark DRM| ✖ | ◐ | ◐ | ✔ | ✔ | ◐: Thuộc Khoa/Ngành cho phép, thẻ thư viện còn hạn |
| | Đăng tải học liệu số và quản lý phiên bản | ✖ | ✖ | ✖ | ✔ | ✔ | Tải file PDF, tự động nhận diện số trang |
| | Phê duyệt xuất bản học liệu số nội bộ | ✖ | ✖ | ✖ | ✔ | ✔ | Giáo trình UTH, khóa luận, đồ án tốt nghiệp |
| | Phê duyệt xuất bản tài liệu bản quyền bên thứ 3| ✖ | ✖ | ✖ | ✖ | ✔ | **Chỉ Admin**: Thẩm định bản quyền thương mại ngoài |
| **Báo cáo & Kiểm toán** | Xem Dashboard chỉ số lưu thông tổng hợp | ✖ | ✖ | ✖ | ✔ | ✔ | Giám sát lượt mượn, sách quá hạn, tiền phạt |
| | Xuất báo cáo lưu thông ra tập tin Excel | ✖ | ✖ | ✖ | ✔ | ✔ | Kết xuất 6 mẫu báo cáo chuẩn phục vụ AUN-QA |
| | Xem nhật ký kiểm toán hệ thống | ✖ | ✖ | ✖ | ◐ | ✔ | ◐: Thủ thư xem nhật ký cá nhân; Admin xem toàn bộ |
| **Cấu hình Hệ thống** | Cập nhật tham số hệ thống và chính sách lưu thông| ✖ | ✖ | ✖ | ✖ | ✔ | Độc quyền của Trưởng thư viện / Quản trị viên |


---

<a name="chuong-3-danh-muc-yeu-cau-chuc-nang-35-fr"></a>
## CHƯƠNG 3: DANH MỤC YÊU CẦU CHỨC NĂNG (35 FR)

Tài liệu này tổng hợp toàn bộ các yêu cầu chức năng (Functional Requirements - FR) của Hệ thống Quản lý Thư viện UTH, được phân loại theo các module nghiệp vụ và liên kết trực tiếp với các Quy tắc nghiệp vụ (`BR-xx`).

---

## 3.1. BẢNG DANH MỤC YÊU CẦU CHỨC NĂNG

| Mã yêu cầu | Phân hệ / Module | Tên chức năng | Tác nhân chính | Mô tả nghiệp vụ chi tiết | Quy tắc liên quan |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **FR-ACC-01** | Tài khoản & Thẻ | Đăng nhập hệ thống | Bạn đọc, Cán bộ | Hệ thống cho phép người dùng đăng nhập bằng Tên đăng nhập (`username`), Mã thẻ (`card_code`) hoặc Email kèm mật khẩu. Kiểm tra khóa tài khoản và đếm số lần sai. | `BR-01`, `BR-03`, `BR-04`, `BR-05` |
| **FR-ACC-02** | Tài khoản & Thẻ | Duy trì & Luân chuyển phiên | Bạn đọc, Cán bộ | Hệ thống tự động cấp phát cặp Access Token (15 phút) và Refresh Token (7 ngày, rảnh 8 giờ). Luân chuyển token an toàn, hỗ trợ cửa sổ ân hạn 60 giây khi đa tab tải lại trang. | `BR-06`, `BR-07` |
| **FR-ACC-03** | Tài khoản & Thẻ | Đăng xuất & Thu hồi phiên | Bạn đọc, Cán bộ | Người dùng chủ động kết thúc phiên làm việc. Hệ thống thu hồi Refresh Token hiện tại, đảm bảo không thể tái sử dụng để truy cập lại. | `BR-06` |
| **FR-ACC-04** | Tài khoản & Thẻ | Đổi mật khẩu cá nhân | Bạn đọc, Cán bộ | Người dùng đổi mật khẩu với xác nhận mật khẩu cũ. Khi đổi thành công, hệ thống tự động thu hồi toàn bộ các phiên đăng nhập trên mọi thiết bị. | `BR-08` |
| **FR-ACC-05** | Tài khoản & Thẻ | Cấp thẻ bạn đọc mới | Thủ thư, Admin | Cán bộ tra cứu hồ sơ sinh viên từ danh sách đào tạo (`StudentRoster`), thu lệ phí 100.000đ và kích hoạt thẻ bạn đọc chuẩn Code128 với thời hạn 365 ngày. | `BR-02`, `BR-54` |
| **FR-ACC-06** | Tài khoản & Thẻ | Gia hạn thẻ bạn đọc | Thủ thư, Admin | Cán bộ tiếp nhận yêu cầu gia hạn tại quầy, thu lệ phí 100.000đ và cộng thêm 365 ngày vào ngày hạn thẻ hiện tại. | `BR-02`, `BR-54` |
| **FR-ACC-07** | Tài khoản & Thẻ | Khóa / Mở khóa thẻ bạn đọc | Thủ thư, Admin | Cán bộ chủ động khóa hoặc mở khóa quyền mượn sách của bạn đọc. Thủ thư chỉ được thao tác trên tài khoản sinh viên/giảng viên; bắt buộc ghi rõ lý do. | `BR-01`, `BR-03`, `BR-41` |
| **FR-ACC-08** | Tài khoản & Thẻ | Cấp quyền mượn ngoại lệ | Thủ thư, Admin | Cán bộ cấp quyền cho bạn đọc đang bị nợ phạt hoặc có sách trễ hạn được mượn sách tạm thời đến một mốc thời gian cụ thể; bắt buộc có văn bản giải trình. | `BR-03`, `BR-10`, `BR-11` |
| **FR-ACC-09** | Tài khoản & Thẻ | Quản lý người dùng thư viện | Admin | Quản trị viên thực hiện thêm, sửa, xem chi tiết và xóa mềm tài khoản người dùng. Chặn xóa nếu người dùng đang có sách mượn hoặc nợ tiền phạt. | `BR-01`, `BR-55` |
| **FR-ACC-10** | Tài khoản & Thẻ | Import danh sách đào tạo | Admin | Quản trị viên nạp danh sách sinh viên chính quy từ file Excel/CSV do Phòng Đào tạo cung cấp vào bảng `StudentRoster` làm căn cứ cấp thẻ. | `BR-05`, `BR-55` |
| **FR-CAT-01** | Biên mục & Sách | Tra cứu tài liệu (OPAC) | Mọi tác nhân | Tra cứu tài liệu theo từ khóa không dấu (`unaccent`), tựa sách, tác giả, nhà xuất bản, năm, chuyên ngành hoặc quét trực tiếp mã vạch/ISBN. | `BR-43` |
| **FR-CAT-02** | Biên mục & Sách | Lọc đa diện (Facets) | Mọi tác nhân | Cung cấp bộ lọc đa diện gồm: Chuyên ngành kèm số lượng sách, danh sách các Nhà xuất bản phổ biến, khoảng thời gian năm xuất bản (từ năm đến năm). | `BR-44` |
| **FR-CAT-03** | Biên mục & Sách | Gợi ý tìm kiếm tức thì | Mọi tác nhân | Tự động hiển thị danh sách gợi ý tối đa 10 đầu sách phù hợp nhất ngay khi người dùng gõ từ khóa tìm kiếm. | `BR-44` |
| **FR-CAT-04** | Biên mục & Sách | Quản lý chuyên ngành | Thủ thư, Admin | Thêm mới, chỉnh sửa và sắp xếp thứ tự hiển thị các Khoa / Chuyên ngành đào tạo với mã viết tắt 2-10 ký tự in hoa (VD: `CNTT`, `GTVT`). | `BR-43` |
| **FR-CAT-05** | Biên mục & Sách | Quản lý tác giả | Thủ thư, Admin | Quản lý danh mục tác giả trong và ngoài trường, tiểu sử, năm sinh, năm mất và quốc tịch. | `BR-44` |
| **FR-CAT-06** | Biên mục & Sách | Quản lý đầu sách (Biên mục) | Thủ thư, Admin | Thêm mới, cập nhật thông tin mô tả biên mục đầu sách: Nhan đề, ISBN, giá bìa, phí xử lý mất sách, ảnh bìa, tóm tắt và từ khóa. | `BR-18`, `BR-44` |
| **FR-CAT-07** | Biên mục & Sách | Sinh mã vạch bản sao Code128 | Thủ thư, Admin | Tự động sinh mã vạch chuẩn `UTH-[KHOA]-[6 SỐ]` tăng dần không trùng lặp và kết xuất hình ảnh mã vạch Code128 (PNG/SVG) để in nhãn gáy sách. | `BR-42`, `BR-43` |
| **FR-CAT-08** | Biên mục & Sách | Quản lý bản sao vật lý | Thủ thư, Admin | Quản lý từng cuốn sách cụ thể: Cập nhật vị trí giá kệ, thiết lập sách chỉ đọc tại chỗ, cập nhật đơn giá mua thực tế và nguồn bổ sung. | `BR-13`, `BR-14`, `BR-42` |
| **FR-CAT-09** | Biên mục & Sách | Nhập danh mục sách bằng CSV | Thủ thư, Admin | Nạp sách và sinh bản sao hàng loạt từ tập tin CSV. Tự động nhận diện dấu phân cách, chuẩn hóa tiêu đề cột và báo cáo lỗi chi tiết từng dòng. | `BR-43`, `BR-44` |
| **FR-CAT-10** | Biên mục & Sách | Xuất danh mục sách ra CSV | Thủ thư, Admin | Kết xuất toàn bộ danh mục đầu sách, số lượng bản sao, số bản sẵn sàng và vị trí kệ ra tập tin CSV có hỗ trợ UTF-8 BOM hiển thị chuẩn tiếng Việt. | `BR-44` |
| **FR-CAT-11** | Biên mục & Sách | Xóa đầu sách | Admin | Cho phép xóa hẳn đầu sách nhập nhầm chưa từng sinh bản sao và chưa có lịch sử lưu thông. Chặn xóa tuyệt đối nếu sách đã từng lưu thông hoặc có bản sao. | `BR-44`, `BR-55` |
| **FR-DEA-01** | Thanh lý tài liệu | Lập dự thảo biên bản thanh lý| Thủ thư, Admin | Thủ thư chọn các bản sao hư hỏng/mất/lạc hậu để đưa vào danh mục biên bản thanh lý dự thảo theo Thông tư 02. Các bản sao chuyển sang `pending_deaccession`. | `BR-45`, `BR-55` |
| **FR-DEA-02** | Thanh lý tài liệu | Hủy biên bản thanh lý dự thảo| Thủ thư, Admin | Cho phép hủy biên bản khi đang ở trạng thái Dự thảo (`draft`). Toàn bộ các bản sao trong biên bản được tự động giải phóng trở lại trạng thái sẵn sàng. | `BR-45` |
| **FR-DEA-03** | Thanh lý tài liệu | Phê duyệt biên bản thanh lý | Admin | Trưởng thư viện phê duyệt thanh lý. Bắt buộc kiểm tra Maker-Checker (người duyệt khác người lập) và bắt buộc nhập Số QĐ, Ngày ký QĐ của Ban Giám hiệu. | `BR-46`, `BR-47`, `BR-55` |
| **FR-DEA-04** | Thanh lý tài liệu | Xuất in biên bản thanh lý 3 liên| Thủ thư, Admin | Xuất định dạng in ấn biên bản thanh lý tài liệu thành 3 bản chính thức có đầy đủ chữ ký hội đồng và căn cứ Quyết định BGH. | `BR-47` |
| **FR-CIR-01** | Lưu thông | Mượn sách trực tiếp tại quầy | Thủ thư, Admin | Thủ thư quét mã thẻ bạn đọc, kiểm tra các điều kiện quy chế và quét mã vạch từng cuốn sách. Tạo phiếu mượn `Loan` với hạn trả 23:59:59 của ngày thứ N. | `BR-09`, `BR-10`, `BR-11`, `BR-12`, `BR-13`, `BR-14`, `BR-15`, `BR-16`, `BR-18`, `BR-42` |
| **FR-CIR-02** | Lưu thông | Mượn từ danh sách giữ đặt trước| Thủ thư, Admin | Tiếp nhận bạn đọc đến nhận sách đã đặt trước. Quét mã vạch khớp với bản sao đang giữ để xuất phiếu mượn và hoàn tất yêu cầu đặt trước. | `BR-09`, `BR-14`, `BR-15`, `BR-16`, `BR-18` |
| **FR-CIR-03** | Lưu thông | Trả sách tại quầy lưu thông | Thủ thư, Admin | Thủ thư quét mã vạch sách nhận trả, kiểm tra hiện trạng vật lý (Bình thường / Hư hỏng / Mất). Tự động tính phạt quá hạn và chuyển giao sách cho người chờ. | `BR-17`, `BR-32`, `BR-33`, `BR-34`, `BR-35`, `BR-28` |
| **FR-CIR-04** | Lưu thông | Xem danh sách phiếu mượn | Bạn đọc, Cán bộ | Bạn đọc xem danh sách các cuốn sách đang mượn và lịch sử đã trả của chính mình; Thủ thư và Admin xem và tìm kiếm phiếu mượn trên toàn thư viện. | `BR-01`, `BR-55` |
| **FR-REN-01** | Gia hạn | Tự gia hạn sách trực tuyến | Bạn đọc | Bạn đọc tự bấm gia hạn cuốn sách đang mượn trên cổng cá nhân. Hệ thống cộng thêm 7 ngày vào hạn trả nếu sách chưa quá hạn, chưa hết lượt và không ai chờ. | `BR-02`, `BR-03`, `BR-19`, `BR-20`, `BR-21`, `BR-22` |
| **FR-REN-02** | Gia hạn | Thủ thư gia hạn tại quầy | Thủ thư, Admin | Thủ thư hỗ trợ gia hạn sách cho bạn đọc tại quầy lưu thông khi bạn đọc có yêu cầu trực tiếp. | `BR-19`, `BR-20`, `BR-21`, `BR-22` |
| **FR-RES-01** | Đặt trước | Gửi yêu cầu đặt trước sách | Bạn đọc | Bạn đọc gửi yêu cầu đặt sách trên OPAC. Nếu còn sách thì chuyển sang giữ sách quầy (hẹn 3 ngày); nếu hết sách thì đưa vào hàng đợi chờ người khác trả. | `BR-02`, `BR-03`, `BR-10`, `BR-11`, `BR-12`, `BR-23`, `BR-24`, `BR-25`, `BR-26`, `BR-27` |
| **FR-RES-02** | Đặt trước | Xác nhận mang sách ra quầy | Thủ thư, Admin | Thủ thư tìm sách trong kho và xác nhận đã mang ra Quầy lưu thông đặt chờ bạn đọc (`is_placed_at_desk=True`). Bắt đầu tính mốc xét vi phạm No-show. | `BR-29` |
| **FR-RES-03** | Đặt trước | Hủy yêu cầu đặt trước | Bạn đọc, Cán bộ | Cho phép hủy yêu cầu. Nếu hủy sách đang giữ tại quầy trong vòng 1 giờ hoặc chưa mang ra quầy thì miễn phạt; nếu quá 1 giờ và sách đã ra quầy thì phạt 1 No-show. | `BR-29`, `BR-31` |
| **FR-RES-04** | Đặt trước | Điều phối hàng chờ đặt trước | Admin | Quản trị viên chủ động điều chỉnh đưa một yêu cầu đặt trước lên vị trí đầu hàng đợi trong các trường hợp ưu tiên học thuật đặc biệt. | `BR-24`, `BR-55` |
| **FR-FIN-01** | Tiền phạt | Xem danh sách khoản phạt | Bạn đọc, Cán bộ | Bạn đọc xem các khoản nợ phạt và lịch sử thanh toán của chính mình; Thủ thư tra cứu danh sách nợ phạt theo mã bạn đọc tại quầy lưu thông. | `BR-11`, `BR-40` |
| **FR-FIN-02** | Tiền phạt | Thu tiền phạt tiền mặt tại quầy | Thủ thư, Admin | Thủ thư tiếp nhận tiền nộp phạt trực tiếp của bạn đọc, lập phiếu thu `FinePayment`, giảm trừ nợ và tự động mở khóa thẻ nếu đã hết nợ. | `BR-37`, `BR-41`, `BR-55` |
| **FR-FIN-03** | Tiền phạt | Thanh toán trực tuyến VietQR | Bạn đọc | Hệ thống hiển thị mã VietQR kèm số tài khoản Sacombank và cú pháp chuyển khoản chính xác để bạn đọc quét mã nộp phạt từ ứng dụng ngân hàng. | `BR-37`, `BR-54` |
| **FR-FIN-04** | Tiền phạt | Webhook SePay khớp lệnh nộp tiền| Hệ thống tự động | Tiếp nhận biến động số dư từ SePay/Sacombank, tự động gạch nợ từng khoản hoặc phân bổ toàn bộ nợ phạt, gửi thông báo và tự động mở khóa thẻ. | `BR-37`, `BR-41`, `BR-54` |
| **FR-FIN-05** | Tiền phạt | Miễn giảm tiền phạt vi phạm | Admin | Trưởng thư viện xem xét đơn giải trình và phê duyệt miễn thu khoản tiền phạt; bắt buộc nhập lý do miễn giảm vào hệ thống. | `BR-38`, `BR-41`, `BR-55` |
| **FR-SUG-01** | Đề xuất sách | Mở / Đóng đợt khảo sát đề xuất | Thủ thư, Admin | Tạo đợt khảo sát lấy ý kiến bạn đọc theo khung ngày (`start_date` đến `end_date`). Hệ thống tự động đóng khi hết hạn hoặc cán bộ đóng thủ công. | `BR-48`, `BR-55` |
| **FR-SUG-02** | Đề xuất sách | Gửi đề xuất mua sách mới | Bạn đọc | Bạn đọc gửi thông tin ấn phẩm cần mua (tựa sách, tác giả, khoa, lý do). Kiểm tra trùng kho OPAC, chống trùng lặp trong đợt và khống chế tối đa 3 đề xuất pending. | `BR-48`, `BR-49`, `BR-50` |
| **FR-SUG-03** | Đề xuất sách | Bình chọn (+1) nguyện vọng | Bạn đọc | Bạn đọc duyệt danh sách các sách được đề xuất trong đợt và bấm nút Ủng hộ (+1) để tăng điểm ưu tiên mua sắm cho ấn phẩm đó. | `BR-49` |
| **FR-SUG-04** | Đề xuất sách | Phê duyệt đề xuất mua sắm (Triển khai một phần) | Thủ thư, Admin | Thẩm định đề xuất: Thủ thư duyệt đề xuất dưới 2 triệu và dưới 5 bản; Admin duyệt đề xuất từ 2 triệu hoặc từ 5 bản trở lên. (Hiện bảng đề xuất chưa lưu trường giá và số lượng). Gửi thông báo đến toàn bộ người đã vote. | `BR-51`, `BR-55` |
| **FR-SUG-05** | Đề xuất sách | Từ chối đề xuất mua sắm | Thủ thư, Admin | Từ chối đề xuất không phù hợp định hướng đào tạo; bắt buộc cung cấp lý do từ chối để phản hồi cho bạn đọc. | `BR-51`, `BR-55` |
| **FR-SUG-06** | Đề xuất sách | Tiếp nhận nhập kho sách đề xuất | Thủ thư, Admin | Đánh dấu sách đã về kho thư viện (`received`), hệ thống tự động gửi thông báo ưu tiên mượn sách đến người đề xuất và những người đã cùng bình chọn. | `BR-55` |
| **FR-DIG-01** | Thư viện số | Đăng tải học liệu số & Quản lý file| Thủ thư, Admin | Tải lên tệp PDF học liệu thuộc 10 loại hình, tự động đếm số trang theo luồng an toàn, khai báo nguồn gốc và phạm vi quyền công bố. | `BR-52`, `BR-55` |
| **FR-DIG-02** | Thư viện số | Quản lý phiên bản tài liệu số | Thủ thư, Admin | Khi cập nhật tài liệu, hệ thống tự động sinh số phiên bản mới (`version_number + 1`), lưu vết lý do thay đổi và bảo toàn nguyên vẹn các tệp PDF cũ. | `BR-52` |
| **FR-DIG-03** | Thư viện số | Phê duyệt xuất bản học liệu số | Thủ thư, Admin | Thủ thư duyệt xuất bản tài liệu nội bộ; Trưởng thư viện / Admin phê duyệt tài liệu bản quyền mua từ bên thứ ba. | `BR-52`, `BR-55` |
| **FR-DIG-04** | Thư viện số | Thu hồi / Tạm ngưng học liệu | Thủ thư, Admin | Tạm ngưng phục vụ tài liệu khi có khiếu nại bản quyền hoặc yêu cầu chỉnh sửa; tự động thu hồi ngay các phiên đọc đang hoạt động của sinh viên. | `BR-52`, `BR-53` |
| **FR-DIG-05** | Thư viện số | Khởi tạo phiên đọc bảo mật DRM | Bạn đọc | Kiểm tra phạm vi phân quyền theo Khoa/Ngành và hạn thẻ bạn đọc. Cấp mã phiên đọc có hiệu lực 4 giờ và nạp lớp phủ Watermark động chống chụp ảnh. | `BR-02`, `BR-53` |
| **FR-DIG-06** | Thư viện số | Theo dõi nhịp tim tiến độ đọc | Bạn đọc | Trình duyệt định kỳ gửi tín hiệu nhịp tim (Heartbeat) cập nhật trang hiện tại, trang tối đa đã xem và tích lũy tổng thời gian đọc thực tế phục vụ kiểm định AUN-QA. | `BR-53` |
| **FR-DIG-07** | Thư viện số | Tóm tắt học liệu bằng AI | Bạn đọc, Cán bộ | Tích hợp mô hình Gemini AI hỗ trợ trích xuất bản tóm tắt trích yếu nội dung tài liệu số và trả lời các câu hỏi học thuật trọng tâm trong ấn phẩm. | `BR-53` |
| **FR-NOT-01** | Thông báo | Thông báo sách sắp đến hạn | Hệ thống tự động | Quét tự động mỗi ngày: Gửi thông báo đến bạn đọc có sách mượn sẽ hết hạn trong vòng 2 ngày tới để đôn đốc chuẩn bị trả sách hoặc gia hạn. | `BR-16`, `BR-19` |
| **FR-NOT-02** | Thông báo | Thông báo sách quá hạn | Hệ thống tự động | Quét tự động mỗi ngày: Gửi thông báo đến bạn đọc có sách quá hạn trả, nêu rõ số ngày trễ và số tiền phạt ước tính lũy kế đến ngày hiện tại. | `BR-17`, `BR-33` |
| **FR-NOT-03** | Thông báo | Thông báo sách đặt trước đã về | Hệ thống tự động | Tự động gửi thông báo khi sách đặt trước đã được thủ thư mang ra Quầy lưu thông, nêu rõ hạn chót đến nhận trước 23:59 sau 3 ngày. | `BR-23`, `BR-28` |
| **FR-NOT-04** | Thông báo | Cảnh báo thẻ sắp hết hạn | Hệ thống tự động | Quét tự động mỗi ngày: Gửi thông báo đến bạn đọc có thẻ thư viện sẽ hết hiệu lực trong vòng 30 ngày tới để hướng dẫn làm thủ tục gia hạn. | `BR-02` |
| **FR-REP-01** | Báo cáo | Dashboard chỉ số lưu thông KPI | Thủ thư, Admin | Hiển thị bảng điều khiển trực quan thời gian thực: Tổng đầu sách, tổng bản sao, tỷ lệ sẵn sàng/đang mượn/đang giữ/hư hỏng, tổng nợ phạt, cảnh báo quá hạn. | `BR-55` |
| **FR-REP-02** | Báo cáo | Báo cáo lưu thông theo Tháng | Thủ thư, Admin | Phân tích số lượt mượn, trả, gia hạn, tỷ lệ đúng hạn/trễ hạn và cơ cấu mượn trả theo từng tháng trong năm. | `BR-55` |
| **FR-REP-03** | Báo cáo | Báo cáo lưu thông theo Học kỳ | Thủ thư, Admin | Phân tích biến động lưu thông theo Học kỳ I, Học kỳ II và Học kỳ Hè của từng năm học chuẩn phục vụ Phòng Đào tạo. | `BR-55` |
| **FR-REP-04** | Báo cáo | Báo cáo Top sách mượn nhiều nhất| Thủ thư, Admin | Bảng xếp hạng các đầu sách có tần suất lưu thông cao nhất trong kỳ kèm thông tin chuyên ngành và số lượt mượn. | `BR-55` |
| **FR-REP-05** | Báo cáo | Báo cáo thu hồi nợ sách quá hạn | Thủ thư, Admin | Danh mục chi tiết các bạn đọc đang nợ sách quá hạn nghiêm trọng (> 7 ngày) kèm thông tin liên lạc và số tiền phạt lũy kế. | `BR-39`, `BR-40` |
| **FR-REP-06** | Báo cáo | Xuất báo cáo lưu thông ra Excel | Thủ thư, Admin | Xuất 6 tập tin báo cáo Excel (.xlsx) chuẩn biểu mẫu trường UTH có định dạng tiêu đề, border, font màu và ngày lập bảng chính thức. | `BR-55` |
| **FR-AUD-01** | Kiểm toán | Ghi nhật ký thao tác tự động | Hệ thống | Tự động ghi vết toàn bộ các hành vi tạo, sửa, xóa, duyệt tài chính, lưu thông và kiểm duyệt kèm định danh người thực hiện, thời gian, IP và User-Agent. | `BR-55` |
| **FR-AUD-02** | Kiểm toán | Tra cứu nhật ký kiểm toán | Thủ thư, Admin | Phân quyền tra cứu nhật ký: Thủ thư chỉ xem nhật ký của chính mình; Quản trị viên xem toàn bộ nhật ký hệ thống kèm bộ lọc theo tác nhân, hành động và ngày. | `BR-55` |
| **FR-CFG-01** | Cấu hình | Cấu hình tham số thư viện | Admin | Thiết lập thông tin thư viện (tên, hotline, giờ mở cửa), các ngưỡng ngày quá hạn thành mất (30 ngày), ngày nhắc hạn (2 ngày), ngưỡng vi phạm no-show (3 lần). | `BR-17`, `BR-31`, `BR-36` |
| **FR-CFG-02** | Cấu hình | Cấu hình chính sách mượn trả | Admin | Cấu hình hạn mức số sách mượn tối đa, số ngày mượn, số lần gia hạn, tiền phạt/ngày và tỷ lệ bồi thường hư hỏng theo từng nhóm đối tượng (SV, GV). | `BR-09`, `BR-16`, `BR-20`, `BR-33`, `BR-34` |


---

<a name="chuong-4-mo-hinh-va-dac-ta-chi-tiet-use-case-21-uc"></a>
## CHƯƠNG 4: MÔ HÌNH VÀ ĐẶC TẢ CHI TIẾT USE CASE (21 UC)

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
       - Hệ thống kiểm tra hạn mức số lượng đặt trước đang chờ (SV < 3, GV < 5).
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


---

<a name="chuong-5-quy-trinh-luong-nghiep-vu-cot-loi-10-quy-trinh"></a>
## CHƯƠNG 5: QUY TRÌNH LUỒNG NGHIỆP VỤ CỐT LÕI (10 QUY TRÌNH)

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
     - Hệ thống kiểm tra hạn ngạch số yêu cầu chờ (SV < 3, GV < 5).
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
- **Kết quả:** Gửi thông báo nhắc hạn trước 2 ngày, thông báo phạt quá hạn hàng ngày; Tự động khóa quyền mượn nếu quá hạn > 7 ngày hoặc nợ phạt > 50.000đ; Tự động chuyển mất sau 30 ngày quá hạn; Tự động mở khóa thẻ khi hết vi phạm.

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


---

<a name="chuong-6-bang-quy-tac-nghiep-vu-he-thong-55-br"></a>
## CHƯƠNG 6: BẢNG QUY TẮC NGHIỆP VỤ HỆ THỐNG (55 BR)

Tài liệu này tổng hợp toàn bộ các quy tắc nghiệp vụ (Business Rules), điều kiện ràng buộc logic, phép tính toán, ngưỡng kiểm tra và thông điệp cảnh báo được trích xuất trực tiếp từ mã nguồn Hệ thống Quản lý Thư viện UTH.

**Bảng mã chuẩn:** `BR-01` đến `BR-55`.  
**Mức chắc chắn:**
- **Rõ ràng:** Logic chặn tường minh trong mã nguồn backend, có kiểm thử tự động (Unit/Integration Test) hoặc ràng buộc mức cơ sở dữ liệu.
- **Suy ra:** Suy luận logic hợp lý từ sự kết hợp của nhiều khối mã nguồn, schema cơ sở dữ liệu và dữ liệu mẫu khởi tạo.
- **Cần xác nhận:** Phát hiện sự mâu thuẫn giữa các vị trí trong code, quy định chưa có cơ chế kiểm soát chặt chẽ ở backend, hoặc cần thống nhất với chủ đầu tư.

---

| Mã quy tắc | Phân nhóm nghiệp vụ | Quy tắc nghiệp vụ (Nếu... thì...) | Giá trị cụ thể trích xuất từ mã nguồn | Hệ quả & Thông báo nguyên văn hiển thị cho người dùng | Ngoại lệ nghiệp vụ | Mức chắc chắn |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **BR-01** | Xác thực & Thẻ | Nếu tài khoản bạn đọc bị vô hiệu hóa (`is_active=False`) hoặc đã bị xóa mềm (`deleted_at is not None`) thì hệ thống từ chối mọi yêu cầu đăng nhập và giao dịch mượn sách. | `is_active = False` hoặc `deleted_at != NULL` | Báo lỗi: *"Tài khoản bạn đọc không hoạt động hoặc đã bị xóa."* (`USER_LOCKED`) | Không có | **Rõ ràng** |
| **BR-02** | Xác thực & Thẻ | Nếu thẻ bạn đọc đã quá hạn hiệu lực (`card_expiry < ngày_hiện_tại`) thì hệ thống chặn thực hiện mượn sách mới, chặn gia hạn sách và chặn gửi yêu cầu đặt trước sách. | `card_expiry < timezone.localdate()` | Báo lỗi: *"Thẻ bạn đọc đã hết hạn sử dụng. Vui lòng liên hệ quầy thư viện để gia hạn thẻ."* (`USER_EXPIRED`) | Bạn đọc vẫn được phép đăng nhập tra cứu OPAC và trả các cuốn sách đang mượn | **Rõ ràng** |
| **BR-03** | Xác thực & Thẻ | Nếu tài khoản đang ở trạng thái bị tạm khóa (`is_locked=True` hoặc `locked_until > hiện_tại`) thì hệ thống từ chối quyền mượn sách và đặt trước sách. | `is_locked = True` hoặc `locked_until > now()` | Báo lỗi: *"Tài khoản hiện đang bị tạm khóa. Vui lòng liên hệ thủ thư hoặc thử lại sau."* (`USER_LOCKED`) | Cán bộ thư viện cấp quyền mượn ngoại lệ tạm thời (`borrow_override_until`) | **Rõ ràng** |
| **BR-04** | Xác thực & Thẻ | Nếu người dùng nhập sai mật khẩu đăng nhập liên tiếp 5 lần thì hệ thống tự động khóa tài khoản tạm thời trong vòng 15 phút. | `failed_login_count >= 5`<br>Khóa: `15 phút` | Báo lỗi: *"Thông tin đăng nhập không chính xác. Vui lòng kiểm tra lại tên đăng nhập hoặc mật khẩu."* (`AUTH_INVALID_CREDENTIALS`), kèm thời điểm mở khóa | Đăng nhập thành công trước lần thứ 5 sẽ đặt lại bộ đếm sai về 0 | **Rõ ràng** |
| **BR-05** | Xác thực & Thẻ | Nếu một địa chỉ IP gửi quá 5 yêu cầu đăng nhập trong vòng 1 phút thì hệ thống chặn các yêu cầu tiếp theo và yêu cầu chờ 60 giây. | `count >= 5` trong cửa sổ `60 giây` | Báo lỗi: *"Quá nhiều yêu cầu đăng nhập từ IP này. Vui lòng chờ 1 phút."* (`RATE_LIMITED`) | Không có | **Rõ ràng** |
| **BR-06** | Xác thực & Thẻ | Mã thông báo truy cập (Access Token) có thời hạn hiệu lực tối đa 15 phút; Mã làm mới (Refresh Token) có thời hạn sống tối đa 7 ngày và thời hạn rảnh (Idle Timeout) là 8 giờ. | Access: `15 phút`<br>Refresh: `7 ngày`<br>Idle: `8 giờ` | Hết hạn báo: *"Phiên đăng nhập đã hết hạn. Vui lòng làm mới phiên hoặc đăng nhập lại."* (`AUTH_TOKEN_EXPIRED`) | Không có | **Rõ ràng** |
| **BR-07** | Xác thực & Thẻ | Khi một Refresh Token cũ được sử dụng lại ngoài khoảng thời gian ân hạn đồng thời 60 giây thì hệ thống coi là hành vi xâm phạm bảo mật và thu hồi toàn bộ họ token (`family_id`). | Grace period: `60 giây` | Báo lỗi: *"Phiên đăng nhập đã bị thu hồi vì lý do bảo mật. Vui lòng đăng nhập lại."* (`AUTH_REFRESH_REVOKED`) | Yêu cầu gửi lại trong vòng 60 giây do mạng lag/F5 đa tab được cấp phát tiếp phiên hiện hành | **Rõ ràng** |
| **BR-08** | Xác thực & Thẻ | Khi người dùng thực hiện đổi mật khẩu thành công thì toàn bộ các phiên làm việc và Refresh Token hiện có trên mọi thiết bị đều bị thu hồi ngay lập tức. | Thu hồi toàn bộ các phiên làm việc và mã xác thực của người dùng | Buộc người dùng phải đăng nhập lại trên tất cả các trình duyệt và thiết bị | Không có | **Rõ ràng** |
| **BR-09** | Điều kiện mượn | Bạn đọc chỉ được mượn sách trong định mức cho phép: Tổng số sách đang mượn (`active loans`) cộng với số sách đang giữ tại quầy (`ready holds`) không được vượt quá hạn mức tối đa theo vai trò. | Sinh viên: `5 cuốn`<br>Giảng viên: `10 cuốn` | Báo lỗi: *"Bạn đọc đã đạt giới hạn số sách được mượn/chờ nhận sách tối đa."* (`LOAN_LIMIT_REACHED`) | Không có | **Rõ ràng** |
| **BR-10** | Điều kiện mượn | Nếu bạn đọc đang có ít nhất một cuốn sách bị quá hạn trả chưa hoàn trả thì hệ thống không cho phép mượn thêm sách mới và không cho phép đặt trước sách. | `Loan.status = active`<br>và `due_at < now()` | Báo lỗi: *"Bạn đọc hiện có sách quá hạn chưa trả. Vui lòng trả sách trước khi thực hiện mượn hoặc chờ nhận sách."* (`LOAN_HAS_OVERDUE`) | Có quyền mượn ngoại lệ bằng văn bản giải trình của Thủ thư (`borrow_override`) | **Rõ ràng** |
| **BR-11** | Điều kiện mượn | Nếu bạn đọc đang có bất kỳ khoản tiền phạt nào chưa thanh toán (`unpaid` hoặc `partial`) thì hệ thống chặn thực hiện giao dịch mượn sách mới. | `Fine.status in [unpaid, partial]` | Báo lỗi: *"Bạn đọc có khoản tiền phạt chưa thanh toán. Vui lòng hoàn tất nộp phạt tại quầy."* (`LOAN_HAS_UNPAID_FINE`) | Có quyền mượn ngoại lệ bằng văn bản giải trình của Thủ thư (`borrow_override`) | **Rõ ràng** |
| **BR-12** | Điều kiện mượn | Mỗi bạn đọc chỉ được phép mượn tối đa 1 bản sao của cùng một đầu sách tại một thời điểm (chống độc quyền chiếm giữ giáo trình). | Ràng buộc duy nhất cặp `(user_id, book_id)` trên các phiếu mượn `active` | Báo lỗi: *"Bạn đọc đang mượn hoặc đang giữ một bản khác của cùng đầu sách này."* (`LOAN_DUPLICATE_BOOK`) | Không có | **Rõ ràng** |
| **BR-13** | Điều kiện mượn | Bản sao sách được thiết lập thuộc tính "Chỉ đọc tại chỗ" (`reading_room_only=True`) thì tuyệt đối không được phép cho mượn mang về nhà và không được đặt trước mang về. | `reading_room_only = True` | Báo lỗi: *"Bản sao này chỉ dành để đọc tại chỗ, không thể mượn về nhà hoặc mượn sách."* (`COPY_READING_ROOM_ONLY`) | Được phép đọc tại chỗ trong phòng đọc (tối đa 2 lượt/ngày, 2 giờ/lượt) | **Rõ ràng** |
| **BR-14** | Điều kiện mượn | Bản sao sách chỉ được phép cho mượn khi đang ở trạng thái "Sẵn sàng" (`available`) hoặc đang được giữ riêng cho chính bạn đọc đó (`reserved_hold` với `held_for_user_id == user.id`). | `status = available` hoặc khớp bạn đọc giữ | Báo lỗi: *"Bản sao này hiện đang được người khác mượn."* (`COPY_ALREADY_BORROWED`) hoặc *"Bản sao này đang chờ một bạn đọc khác đến nhận để mượn."* (`COPY_HELD_FOR_OTHER`) | Không có | **Rõ ràng** |
| **BR-15** | Điều kiện mượn | Khi Thủ thư hoặc Quản trị viên thực hiện mượn sách thay cho bạn đọc tại quầy, chính sách hạn ngạch áp dụng là chính sách của bạn đọc chứ không phải chính sách của người thao tác. | Áp dụng chính sách theo `patron.role` | Lưu vết: `user = patron`, `created_by = librarian` | Không có | **Rõ ràng** |
| **BR-16** | Tính ngày & Hạn trả| Thời hạn mượn sách tiêu chuẩn được tính bằng số ngày theo lịch tự nhiên; Hạn trả chót luôn rơi vào mốc 23 giờ 59 phút 59 giây của ngày kết thúc thời hạn mượn. | Sinh viên: `14 ngày`<br>Giảng viên: `30 ngày` | Mốc thời gian chốt sổ: `23:59:59` ngày đến hạn | Không có | **Rõ ràng** |
| **BR-17** | Tính ngày & Hạn trả| Số ngày quá hạn được tính bằng số ngày chênh lệch giữa ngày thực tế trả sách và ngày đến hạn trừ đi số ngày ân hạn (mặc định hệ thống không áp dụng ngày ân hạn). | `days_late = max(0, ngày_trả - ngày_hạn - overdue_grace_days)` (`grace_days = 0`) | Ngày tính theo lịch thực tế của múi giờ địa phương (`Asia/Ho_Chi_Minh`) | Không có | **Rõ ràng** |
| **BR-18** | Tính ngày & Hạn trả| Mọi tham số chính sách (số ngày mượn, mức phạt/ngày, hạn mức gia hạn, giá sách, phí xử lý) đều được lưu ảnh chụp (Snapshot) bất biến vào phiếu mượn tại thời điểm xuất sách. | Lưu vết cố định vào các trường `*_snapshot` của bảng phiếu mượn | Việc cập nhật chính sách hệ thống sau này không có giá trị hồi tố lên các phiếu đang mượn | Không có | **Rõ ràng** |
| **BR-19** | Gia hạn | Bạn đọc chỉ được gia hạn khi cuốn sách đang mượn chưa bị quá hạn trả. Nếu đã quá hạn dù chỉ 1 ngày thì không thể gia hạn trực tuyến. | `due_at >= timezone.now()` | Báo lỗi: *"Không thể gia hạn sách khi sách đã bị quá hạn trả."* (`RENEWAL_OVERDUE`) | Không có | **Rõ ràng** |
| **BR-20** | Gia hạn | Mỗi cuốn sách chỉ được phép gia hạn tối đa 1 lần duy nhất trong suốt một chu kỳ mượn; Mỗi lần gia hạn cộng thêm đúng 7 ngày vào ngày hạn trả hiện tại. | `renewal_count < renewal_limit_snapshot` (`limit = 1`)<br>Cộng thêm: `7 ngày` | Báo lỗi: *"Sách này đã đạt số lần gia hạn tối đa cho phép."* (`RENEWAL_LIMIT_REACHED`) | Không có | **Rõ ràng** |
| **BR-21** | Gia hạn | Nếu đầu sách đang có ít nhất một bạn đọc khác xếp hàng đặt trước (`pending` hoặc `ready`) thì hệ thống từ chối quyền gia hạn để đảm bảo công bằng tiếp cận tài liệu. | Tồn tại yêu cầu đặt trước khác bạn đọc mượn | Báo lỗi: *"Không thể gia hạn vì đầu sách này đang có bạn đọc khác xếp hàng mượn sách."* (`RENEWAL_HAS_RESERVATION`) | Không có | **Rõ ràng** |
| **BR-22** | Gia hạn | Bạn đọc có thẻ hết hạn, tài khoản đang bị khóa hoặc đang có bất kỳ khoản tiền phạt nào chưa thanh toán thì không được phép gia hạn sách. | Kiểm tra thẻ, khóa và nợ phạt | Báo lỗi tương ứng: `USER_EXPIRED`, `USER_LOCKED` hoặc `LOAN_HAS_UNPAID_FINE` | Không có | **Rõ ràng** |
| **BR-23** | Đặt trước | Khi kho còn bản sao sẵn sàng cho mượn về, yêu cầu đặt trước được chuyển ngay sang trạng thái "Sẵn sàng" (`ready`), gán giữ bản sao vật lý tại quầy trong thời hạn 3 ngày. | Thời hạn giữ: `3 ngày` (`hold_days = 3`) | Cuốn sách chuyển sang `reserved_hold`, bạn đọc nhận được thông báo đến quầy nhận sách | Không có | **Rõ ràng** |
| **BR-24** | Đặt trước | Khi kho đã hết sạch bản sao có thể mượn về, yêu cầu đặt trước được đưa vào hàng đợi (`pending`), xếp vào vị trí cuối cùng của hàng chờ (`queue_position = max + 1`). | Tự động tăng `queue_position` theo thứ tự thời gian | Bạn đọc theo dõi số thứ tự hàng đợi trên giao diện cá nhân | Không có | **Rõ ràng** |
| **BR-25** | Đặt trước | Số lượng yêu cầu đặt trước ở trạng thái chờ (`pending`) của mỗi bạn đọc không được vượt quá hạn ngạch quy định theo vai trò. | Sinh viên: tối đa `3 cuốn`<br>Giảng viên: tối đa `5 cuốn` | Báo lỗi: *"Bạn đã đạt giới hạn số lượng mượn sách đang chờ tối đa."* (`RESERVATION_LIMIT_REACHED`) | Không có | **Rõ ràng** |
| **BR-26** | Đặt trước | Mỗi bạn đọc chỉ được phép gửi tối đa 1 yêu cầu đặt trước trên cùng một đầu sách; Không được đặt trước cuốn sách mà chính mình đang mượn hoặc đã có sách giữ tại quầy. | Kiểm tra duy nhất cặp `(user, book)` trên trạng thái `pending` và `ready` | Báo lỗi: *"Bạn đọc đã có một yêu cầu mượn sách hoặc chờ nhận sách cho đầu sách này."* (`RESERVATION_DUPLICATE`) | Không có | **Rõ ràng** |
| **BR-27** | Đặt trước | Đầu sách chỉ có toàn bộ các bản sao đọc tại chỗ (`reading_room_only=True`) thì hệ thống từ chối tiếp nhận yêu cầu đặt trước mượn về. | `home_copies.count() == 0` | Báo lỗi: *"Đầu sách này chỉ phục vụ đọc tại chỗ, không cho phép mượn về nhà hoặc mượn sách."* (`COPY_READING_ROOM_ONLY`) | Không có | **Rõ ràng** |
| **BR-28** | Đặt trước | Khi một cuốn sách được trả về quầy và có hàng đợi đặt trước, hệ thống tự động xét duyệt người đầu hàng: nếu người đầu hàng không đủ điều kiện thẻ thì tự động hủy và xét người tiếp theo. | Người nhận phải: `is_active=True`, thẻ còn hạn, không bị khóa | Người đủ điều kiện được chuyển sang `ready`, hẹn 3 ngày; người không đủ điều kiện bị `cancelled` | Không có | **Rõ ràng** |
| **BR-29** | Đặt trước | Khi hủy yêu cầu giữ sách đã sẵn sàng tại quầy (`ready`): Nếu hủy trong vòng 1 giờ HOẶC thủ thư chưa mang sách ra quầy thì không tính vi phạm; Nếu quá 1 giờ VÀ sách đã ra quầy thì tính 1 lần vi phạm No-show. | Cửa sổ miễn phạt: `1 giờ`<br>Điều kiện: `is_placed_at_desk` | Ghi nhận `no_show_counted = True`, giải phóng bản sao chuyển người tiếp theo | Hủy yêu cầu khi đang chờ trong hàng đợi (`pending`) không bao giờ bị phạt | **Rõ ràng** |
| **BR-30** | Đặt trước | Nếu bạn đọc không đến nhận sách giữ tại quầy sau 3 ngày (`hold_expires_at <= now`), hệ thống tự động hủy yêu cầu và ghi nhận 1 lần vi phạm No-show. | Quá hạn giữ: `3 ngày` | Chuyển trạng thái sang `expired`, tính vi phạm No-show, chuyển sách cho người tiếp theo | Không có | **Rõ ràng** |
| **BR-31** | Chế tài No-show| Nếu bạn đọc tích lũy đủ 3 lần vi phạm No-show trong vòng 90 ngày thì hệ thống tự động khóa toàn bộ quyền mượn sách và đặt trước sách trong thời gian 30 ngày. | Ngưỡng vi phạm: `3 lần`<br>Cửa sổ: `90 ngày`<br>Thời hạn phạt: `30 ngày` | Tài khoản chuyển sang `is_locked=True`, `lock_reason=no_show_threshold`, gửi thông báo kỷ luật | Hết thời hạn 30 ngày hệ thống tự động mở khóa quyền mượn | **Rõ ràng** |
| **BR-32** | Trả sách | Trả sách đúng hạn và tình trạng nguyên vẹn (`condition=normal`): Phiếu mượn hoàn tất, không phát sinh tiền phạt, bản sao chuyển về trạng thái sẵn sàng hoặc gán cho người chờ. | `condition = normal`<br>và `days_late == 0` | Phiếu mượn chuyển `returned`, không sinh bản ghi phạt | Không có | **Rõ ràng** |
| **BR-33** | Phạt quá hạn | Trả sách trễ hạn: Hệ thống tự động tính tiền phạt quá hạn theo công thức: `Số ngày trễ × Mức phạt ngày theo snapshot`. | Mức phạt: `2.000 VNĐ / ngày / cuốn` | Sinh bản ghi phạt `Fine` loại `overdue`, trạng thái `unpaid` | Được miễn trừ nếu Trưởng thư viện duyệt văn bản miễn giảm | **Rõ ràng** |
| **BR-34** | Phạt hư hỏng | Trả sách bị hư hỏng: Hệ thống tính tiền phạt bồi hoàn theo tỷ lệ phần trăm giá bìa sách snapshot: Hỏng nhẹ 20%, Hỏng vừa 50%, Hỏng nặng 80%. | Nhẹ: `20%`<br>Vừa: `50%`<br>Nặng: `80%` | Bản sao chuyển trạng thái `damaged`, sinh khoản phạt loại `damage` | Thủ thư có quyền ghi đè số tiền phạt nhưng bắt buộc phải có ghi chú và không vượt quá giá sách + phí xử lý | **Rõ ràng** |
| **BR-35** | Phạt mất sách tại quầy | Báo mất sách tại quầy lưu thông: Hệ thống tính tiền bồi hoàn gồm: 100% giá sách snapshot + Lệ phí xử lý kỹ thuật (mặc định 20.000 VNĐ). Đồng thời nếu có trễ hạn thì cộng dồn tiền phạt quá hạn tính đến ngày báo mất. | Giá sách snapshot + 20.000 VNĐ | Phiếu mượn chuyển sang Đã mất, bản sao chuyển Đã mất, phát sinh khoản phạt loại Mất sách | Bồi hoàn bằng sách cùng loại chỉ thu phí xử lý 20.000đ | **Rõ ràng** |
| **BR-36** | Phạt mất sách tự động | Tự động chuyển mất sau 30 ngày quá hạn: Khi khoản mượn quá hạn trên 30 ngày, hệ thống tác vụ định kỳ tự động chuyển sang Đã mất; tính phạt tiền đền bằng 200% giá sách snapshot cộng phí xử lý (20.000 VNĐ), cộng thêm tiền phạt quá hạn 30 ngày (60.000 VNĐ) và khóa thẻ bạn đọc. (Hành vi thực tế trong mã nguồn: có sự chênh lệch giữa mức phạt 100% tại quầy và 200% ở tác vụ tự động). | Quá hạn: > 30 ngày<br>Phạt: 200% giá sách + 20.000 VNĐ | Bản sao chuyển Đã mất, khóa thẻ bạn đọc do nợ phạt mất sách. (Hành vi code hiện tại) | Khóa cho đến khi bạn đọc nộp phạt đủ | **Rõ ràng** |
| **BR-37** | Thu tiền phạt | Tiền nộp phạt tại quầy phải lớn hơn 0 và không được vượt quá số tiền còn nợ (`remaining_amount`). Nộp một phần chuyển sang `partial`; nộp đủ chuyển sang `paid`. | 0 < số tiền nộp <= số tiền còn nợ | Xuất phiếu thu `FinePayment`, giảm trừ nợ đọng | Không có | **Rõ ràng** |
| **BR-38** | Miễn giảm phạt | Chỉ duy nhất Trưởng thư viện hoặc Quản trị viên (`role=admin`) mới có thẩm quyền phê duyệt miễn giảm tiền phạt vi phạm; Bắt buộc phải nhập đầy đủ lý do miễn giảm vào hệ thống. | Giới hạn quyền: `IsAdminOnlyRole` | Khoản phạt chuyển sang trạng thái `waived`, ghi nhận người duyệt và lý do | Thủ thư không có quyền miễn giảm | **Rõ ràng** |
| **BR-39** | Tự động khóa | Nếu bạn đọc có ít nhất một cuốn sách quá hạn trả trên 7 ngày thì hệ thống tự động khóa quyền mượn sách (`lock_reason=overdue_threshold`). | Sách trễ hạn: `> 7 ngày` | Khóa quyền mượn, gửi thông báo đôn đốc thu hồi tài liệu | Có văn bản cấp quyền mượn ngoại lệ tạm thời | **Rõ ràng** |
| **BR-40** | Tự động khóa | Nếu bạn đọc có tổng số tiền nợ phạt chưa thanh toán vượt quá 50.000 VNĐ thì hệ thống tự động khóa quyền mượn sách (`lock_reason=unpaid_fine_threshold`). | Tổng nợ phạt: `> 50.000 VNĐ` | Khóa quyền mượn, gửi thông báo yêu cầu hoàn tất nộp phạt | Có văn bản cấp quyền mượn ngoại lệ tạm thời | **Rõ ràng** |
| **BR-41** | Tự mở khóa | Khi bạn đọc đã hoàn thành nghĩa vụ (trả hết sách trễ hạn và tổng nợ phạt giảm xuống \le 50.000 VNĐ hoặc nộp hết tiền phạt mất sách), hệ thống tự động mở khóa thẻ mượn và gửi thông báo khôi phục quyền lợi. | Không còn sách trễ > 7 ngày và nợ \le 50.000đ | Tài khoản tự động chuyển `is_locked=False`, gửi thông báo phục hồi quyền mượn | Khóa do thủ công (`manual`) bắt buộc phải do cán bộ mở khóa bằng tay kèm lý do | **Rõ ràng** |
| **BR-42** | Toàn vẹn dữ liệu| Mỗi bản sao vật lý chỉ được phép gắn với tối đa một phiếu mượn đang hoạt động (`status=active`) tại một thời điểm (Ràng buộc toàn vẹn cơ sở dữ liệu `unique_active_loan_per_copy`). | Cơ chế khóa bi quan `select_for_update` | Ngăn chặn triệt để nguy cơ tranh chấp dữ liệu đồng thời khi hai thủ thư cùng quét một cuốn sách | Không có | **Rõ ràng** |
| **BR-43** | Mã vạch sách | Mã vạch bản sao phải tuân thủ nghiêm ngặt định dạng chuẩn của Thư viện UTH: `UTH-[MÃ_KHOA]-[6 SỐ]` (VD: `UTH-CNTT-000001`). Hệ thống tự động cấp phát số thứ tự tăng dần theo từng Chuyên ngành. | Mẫu Regex: `^UTH-([A-Z0-9]{2,10})-(\d{6})$` | Mã vạch được xuất dạng chuẩn Code128 (ảnh PNG hoặc vector SVG) để in dán nhãn | Không có | **Rõ ràng** |
| **BR-44** | Xóa đầu sách | Tuyệt đối không cho phép xóa đầu sách khỏi hệ thống nếu: (1) Đang có bản sao vật lý trên kệ/trong kho; (2) Đang có bạn đọc mượn; (3) Đang có người xếp hàng đặt trước; (4) Đã từng phát sinh lịch sử lưu thông hoặc có bản sao đã thanh lý. | Ràng buộc bảo toàn số liệu kiểm kê tài sản và hồ sơ kiểm định AUN-QA | Báo lỗi tương ứng: `BOOK_HAS_COPIES`, `BOOK_HAS_ACTIVE_LOANS`, `BOOK_HAS_ACTIVE_RESERVATIONS`, `BOOK_HAS_LOAN_HISTORY`, `BOOK_HAS_WITHDRAWN_COPIES` | Chỉ cho phép xóa khi đầu sách do cán bộ nhập nhầm, chưa từng sinh bản sao và chưa từng lưu thông | **Rõ ràng** |
| **BR-45** | Thanh lý sách | Tuyệt đối không cho phép thanh lý lẻ từng bản sao trực tiếp; Mọi hoạt động thanh lý bắt buộc phải được tập hợp trong Biên bản thanh lý (`DeaccessionBatch`) theo quy chuẩn Thông tư 02/2020/TT-BVHTTDL. | Chặn hành vi thanh lý lẻ (`CopyWithdrawView` chặn lỗi `DIRECT_WITHDRAW_DEPRECATED`) | Toàn bộ bản sao thanh lý chuyển sang `pending_deaccession` chờ phê duyệt | Không có | **Rõ ràng** |
| **BR-46** | Thanh lý sách | Quy trình phê duyệt thanh lý bắt buộc phải tuân thủ nguyên tắc kiểm soát độc lập (Maker-Checker): Người phê duyệt biên bản bắt buộc phải khác với người lập biên bản dự thảo (`created_by != approved_by`). | Kiểm tra tính độc lập tài chính: `batch.created_by != approved_by` | Báo lỗi: *"Người lập biên bản không được phép tự phê duyệt biên bản thanh lý của chính mình."* (`MAKER_CHECKER_VIOLATION`) | Không có | **Rõ ràng** |
| **BR-47** | Thanh lý sách | Biên bản thanh lý chỉ được phê duyệt khi đã có đầy đủ căn cứ pháp lý: Bắt buộc phải nhập Số Quyết định và Ngày ký Quyết định phê duyệt của Ban Giám hiệu trường UTH. | `bgh_decision_number` và `bgh_decision_date` là bắt buộc | Sau khi duyệt, bản sao chuyển `withdrawn`, biên bản bị khóa bất biến vĩnh viễn không thể hủy hay sửa | Không có | **Rõ ràng** |
| **BR-48** | Đề xuất mua sách| Bạn đọc chỉ được phép gửi đề xuất mua sách bổ sung khi Thư viện đang mở đợt khảo sát thu thập ý kiến (`CampaignStatus.OPEN` và `start_date <= hôm_nay <= end_date`). | Trạng thái đợt: `open`, trong khung ngày | Báo lỗi: *"Hiện tại Thư viện UTH chưa mở đợt khảo sát đề xuất bổ sung học liệu mới."* | Có thể bypass nếu quản trị viên cho phép | **Rõ ràng** |
| **BR-49** | Đề xuất mua sách| Hệ thống tự động kiểm tra trùng lặp: Nếu sách đã có trong kho OPAC thì từ chối tiếp nhận; Nếu sách đã được bạn đọc khác đề xuất trong cùng đợt thì từ chối tạo mới và hướng dẫn bấm nút Ủng hộ (+1). | Kiểm tra theo tựa đề sách không phân biệt hoa thường (`iexact`) | Báo lỗi: *"Sách đã có sẵn trong kho Thư viện UTH"* hoặc *"Đầu sách đã được bạn đọc khác đề xuất trong đợt này rồi!"* | Không có | **Rõ ràng** |
| **BR-50** | Đề xuất mua sách| Mỗi bạn đọc chỉ được phép có tối đa 3 đề xuất mua sách đang ở trạng thái Chờ duyệt (`status=pending`) cùng một lúc. | Giới hạn: `3 đề xuất pending` | Báo lỗi: *"Bạn đang có 3 đề xuất mua sách đang chờ duyệt (hạn mức tối đa)."* | Không có | **Rõ ràng** |
| **BR-51** | Đề xuất mua sách | Phân tầng thẩm quyền phê duyệt: Thủ thư duyệt đề xuất dưới 2 triệu và dưới 5 bản; Đề xuất từ 2 triệu hoặc từ 5 bản trở lên bắt buộc do Admin duyệt. | Ngưỡng: 2.000.000 VNĐ hoặc 5 bản | Vượt thẩm quyền báo lỗi: *"Đề xuất có tổng kinh phí từ 2.000.000đ hoặc số lượng từ 5 bản trở lên, vượt hạn mức duyệt của Thủ thư. Bắt buộc phải do Trưởng thư viện / Quản trị viên phê duyệt."* | Hiện tại bảng Đề xuất trong cơ sở dữ liệu chưa lưu giá và số lượng | **Triển khai một phần (thiếu dữ liệu giá/số lượng)** |
| **BR-52** | Thư viện số | Tài liệu số có nguồn gốc bản quyền bên thứ ba (mua bản quyền ngoài, NXB thương mại) bắt buộc phải do Trưởng thư viện / Admin phê duyệt xuất bản; Tài liệu nội bộ UTH và biểu ghi OPAC thủ thư được duyệt trực tiếp. | Kiểm tra `source_license` bên thứ ba | Thủ thư duyệt tài liệu bản quyền ngoài báo: *"Chỉ Quản trị viên mới có quyền phê duyệt xuất bản tài liệu bản quyền bên thứ ba."* | Tài liệu nội bộ trường UTH | **Rõ ràng** |
| **BR-53** | Thư viện số | Phiên đọc học liệu số trực tuyến có thời hạn hiệu lực tối đa 4 giờ; Mọi trang tài liệu hiển thị đều được nhúng lớp phủ Watermark động bảo mật chứa: Họ tên bạn đọc, Mã bạn đọc, Mã phiên, Địa chỉ IP và Dấu thời gian. | Thời hạn phiên: `4 giờ`<br>Watermark DRM động | Ngăn chặn hành vi chụp ảnh màn hình, in ấn hoặc phát tán tài liệu học tập trái phép | Cán bộ quản trị (admin/librarian) xem toàn quyền | **Rõ ràng** |
| **BR-54** | Thanh toán SePay| Cổng thanh toán trực tuyến SePay tự động khớp lệnh nạp tiền ngân hàng: Nội dung chuyển khoản theo cú pháp `UTH <MSSV> DKTHE` tự động cấp/gia hạn thẻ 365 ngày; Cú pháp `UTH <MÃ> PHAT <ID>` tự động gạch nợ đúng khoản phạt. | Phí thẻ: `100.000 VNĐ`<br>Khớp lệnh chống trùng mã giao dịch | Cấp mã biên lai `RC-YYYY-XXXXX`, tự động mở khóa thẻ mượn cho sinh viên ngay tức thì | Giao dịch đã xử lý trước đó bị bỏ qua (Idempotent) | **Rõ ràng** |
| **BR-55** | Nhật ký kiểm toán | Toàn bộ các thao tác nghiệp vụ trọng yếu (mượn, trả, gia hạn, thu tiền, miễn phạt, khóa thẻ, cấp thẻ, duyệt thanh lý, duyệt đề xuất, xuất bản học liệu số) đều phải được ghi nhật ký kiểm toán `AuditLog` kèm IP và thiết bị. | Ghi nhận chi tiết: Actor, Action, Entity, IP, User-Agent, Detail JSON | Thủ thư chỉ được xem nhật ký do chính mình thực hiện; Quản trị viên (Admin) xem toàn bộ nhật ký hệ thống | Thao tác tự động của hệ thống ghi nhận Actor là `Hệ thống` hoặc `NULL` | **Rõ ràng** |

---

## 6.1. KẾT QUẢ XÁC NHẬN VÀ LÀM RÕ NGHIỆP VỤ TỪ MÃ NGUỒN

Dưới đây là kết quả làm rõ và chuẩn hóa nghiệp vụ sau khi đã đối chiếu mã nguồn và xác nhận chính thức:

1. **Về cách tính ngày hết hạn mượn và ngày nghỉ lễ (Đã xác nhận):**
   - **Xác nhận từ Chủ quản:** Giữ nguyên cơ chế tính ngày theo **ngày lịch tự nhiên** như mã nguồn backend đang chạy (cộng dồn số ngày theo lịch thực tế).
   - **Quy tắc chuẩn hóa:** Hạn trả chót luôn là 23 giờ 59 phút 59 giây của ngày thứ N theo lịch tự nhiên, không tự động lùi sang ngày làm việc tiếp theo nếu trùng Chủ nhật hoặc Ngày lễ. Bảng Ngày lễ (`Holiday`) hiện tại đóng vai trò tham khảo thông tin hoạt động của thư viện, chưa can thiệp vào thuật toán tính hạn trả tự động.

2. **Về mức phạt mất sách (Làm rõ sự sai khác giữa mức 100% và 200% trong mã nguồn):**
   - **Hành vi 1 (Tại quầy lưu thông):** Khi bạn đọc báo mất sách tại quầy hoặc thủ thư tiếp nhận trả sách bị mất, mã nguồn (`LoanService.return_loan`) tính tiền phạt đền mất sách bằng **100% giá sách snapshot** cộng với **phí xử lý kỹ thuật (20.000 VNĐ)**.
   - **Hành vi 2 (Tác vụ nền tự động quá hạn 30 ngày):** Trong tác vụ định kỳ tự động quét sách quá hạn trên 30 ngày (`auto_lost_loans`), mã nguồn hiện tại đang tính tiền phạt đền mất sách là **200% giá sách snapshot** cộng với **phí xử lý (20.000 VNĐ)** và cộng dồn tiền phạt quá hạn 30 ngày (60.000 VNĐ).
   - **Khuyến nghị BA:** Hai luồng xử lý trên đang có sự chênh lệch trong mã nguồn hiện hữu. Khi ban hành quy chế chính thức, Nhà trường cần ra văn bản thống nhất áp dụng chung một khung phạt (khuyến nghị áp dụng đồng nhất 100% giá sách + phí xử lý, hoặc có quyết định chế tài riêng đối với trường hợp chiếm dụng tài sản quá 30 ngày).

3. **Về thẩm quyền duyệt đề xuất sách (BR-51 - Triển khai một phần):**
   - Mã nguồn kiểm tra điều kiện kinh phí từ 2.000.000 VNĐ trở lên hoặc số lượng từ 5 bản trở lên thì chỉ Quản trị viên mới được duyệt. Tuy nhiên, bảng dữ liệu Đề xuất sách hiện tại chưa có cột lưu trữ kinh phí dự kiến và số lượng bản sao mua sắm, nên quy tắc này được xếp loại **Triển khai một phần (thiếu dữ liệu giá/số lượng)**.


---

<a name="chuong-7-mo-hinh-du-lieu-va-tu-dien-thuc-the-nghiep-vu"></a>
## CHƯƠNG 7: MÔ HÌNH DỮ LIỆU VÀ TỪ ĐIỂN THỰC THỂ NGHIỆP VỤ

Tài liệu này mô tả chi tiết mô hình thực thể - quan hệ (ERD), từ điển dữ liệu và định nghĩa toàn bộ các giá trị danh mục liệt kê (Enums) của Hệ thống Quản lý Thư viện UTH, được trích xuất trực tiếp từ cấu trúc cơ sở dữ liệu thực tế.

---

## 7.1. SƠ ĐỒ THỰC THỂ - QUAN HỆ (ERD)

```mermaid
erDiagram
    SYSTEM_CONFIG ||--|| POLICY : "cấu hình chung"
    USER ||--o{ REFRESH_TOKEN : "sở hữu"
    USER ||--o{ PAYMENT_TRANSACTION : "nộp tiền"
    USER ||--o| STUDENT_ROSTER : "liên kết hồ sơ đào tạo"
    USER ||--o{ LOAN : "mượn sách"
    USER ||--o{ RESERVATION : "đặt trước"
    USER ||--o{ FINE : "bị phạt"
    USER ||--o{ SUGGESTION : "gửi đề xuất"
    USER ||--o{ SUGGESTION_VOTE : "bình chọn"
    USER ||--o{ NOTIFICATION : "nhận"
    USER ||--o{ AUDIT_LOG : "ghi vết"
    USER ||--o{ DIGITAL_READING_SESSION : "tham gia đọc"

    CATEGORY ||--o{ BOOK : "phân loại"
    CATEGORY ||--|| BARCODE_SEQUENCE : "quản lý dải mã vạch"
    BOOK }o--o{ AUTHOR : "đồng tác giả"
    BOOK ||--o{ COPY : "chứa các bản sao"
    BOOK ||--o{ RESERVATION : "nhận đặt trước"
    BOOK ||--o{ SUGGESTION : "liên kết nếu có"

    DEACCESSION_BATCH ||--o{ COPY : "thanh lý theo lô"

    COPY ||--o{ LOAN : "phát sinh giao dịch mượn"
    COPY ||--o{ RESERVATION : "gán giữ cho bạn đọc"

    LOAN ||--o{ FINE : "phát sinh tiền phạt"
    FINE ||--o{ FINE_PAYMENT : "thanh toán từng phần"

    SUGGESTION_CAMPAIGN ||--o{ SUGGESTION : "thuộc đợt khảo sát"
    SUGGESTION ||--o{ SUGGESTION_VOTE : "nhận ủng hộ"

    DIGITAL_DOCUMENT ||--o{ DIGITAL_DOCUMENT_VERSION : "quản lý các phiên bản"
    DIGITAL_DOCUMENT ||--o{ APPROVAL_LOG : "lịch sử kiểm duyệt"
    DIGITAL_DOCUMENT ||--o| BOOK : "liên kết đầu sách in"
    DIGITAL_DOCUMENT_VERSION ||--o{ DIGITAL_READING_SESSION : "phục vụ đọc"
```

---

## 7.2. TỪ ĐIỂN DỮ LIỆU NGHIỆP VỤ THEO THỰC THỂ

### 1. Thực thể: Người dùng & Bạn đọc (`User`)
*Đại diện cho tất cả các đối tượng tương tác với hệ thống, bao gồm Sinh viên, Giảng viên, Thủ thư và Quản trị viên.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh người dùng nội bộ | Có | Khóa chính tự tăng | Tự sinh |
| `username` | Tên đăng nhập hệ thống (thường trùng MSSV/Mã CB) | Có | Duy nhất, phân biệt hoa thường | Không |
| `password` | Mật khẩu tài khoản đã mã hóa | Có | Thuật toán Argon2/PBKDF2 | Không |
| `full_name` | Họ và tên đầy đủ | Có | Tối đa 255 ký tự | Không |
| `email` | Địa chỉ thư điện tử liên hệ | Không | Định dạng email hợp lệ | `NULL` |
| `phone` | Số điện thoại liên lạc | Không | Tối đa 20 ký tự | `NULL` |
| `avatar` | Đường dẫn ảnh chân dung / ảnh thẻ | Không | Định dạng URL ảnh | `NULL` |
| `dob` | Ngày tháng năm sinh | Không | Ngày sinh thực tế | `NULL` |
| `address` | Địa chỉ cư trú / liên hệ | Không | Tối đa 500 ký tự | `NULL` |
| `role` | Phân loại vai trò trong thư viện | Có | Thuộc danh mục `UserRole` | `student` |
| `card_code` | Mã thẻ thư viện (chuẩn Code128) | Có | Duy nhất trên toàn hệ thống | Không |
| `department` | Khoa / Viện / Phòng ban trực thuộc | Không | Tối đa 255 ký tự | `NULL` |
| `card_expiry` | Ngày hết hạn hiệu lực của thẻ bạn đọc | Không | Kiểm tra điều kiện mượn | `NULL` |
| `is_locked` | Trạng thái khóa tài khoản / khóa thẻ mượn | Có | Boolean | `False` |
| `lock_reason` | Nguyên nhân khóa tài khoản | Không | Thuộc danh mục `LockReason` | `NULL` |
| `locked_until` | Mốc thời gian mở khóa tự động (nếu có) | Không | Dành cho khóa tạm thời | `NULL` |
| `failed_login_count` | Số lần đăng nhập sai mật khẩu liên tiếp | Có | Số nguyên không âm | `0` |
| `last_failed_login_at` | Thời điểm lần đăng nhập thất bại gần nhất | Không | Dấu thời gian | `NULL` |
| `borrow_override_until`| Thời hạn miễn trừ kiểm tra vi phạm để mượn | Không | Cán bộ cấp quyền ngoại lệ | `NULL` |
| `borrow_override_reason`| Lý do cấp quyền mượn ngoại lệ | Không | Văn bản giải trình bắt buộc | `NULL` |
| `must_change_password` | Yêu cầu đổi mật khẩu trong lần đầu đăng nhập | Có | Boolean | `False` |
| `is_active` | Trạng thái hoạt động của tài khoản | Có | Boolean | `True` |
| `deleted_at` | Mốc thời gian xóa mềm tài khoản | Không | Bảo toàn lịch sử lưu thông | `NULL` |

---

### 2. Thực thể: Hồ sơ Sinh viên Đào tạo (`StudentRoster`)
*Dữ liệu sinh viên chính quy được đồng bộ từ Phòng Đào tạo UTH làm căn cứ cấp thẻ thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh hồ sơ sinh viên | Có | Khóa chính tự tăng | Tự sinh |
| `student_code` | Mã số sinh viên (MSSV) | Có | Duy nhất trên toàn trường | Không |
| `full_name` | Họ và tên sinh viên | Có | Tối đa 255 ký tự | Không |
| `department` | Khoa / Viện quản lý đào tạo | Có | Tối đa 255 ký tự | Không |
| `major` | Chuyên ngành học | Không | Tối đa 255 ký tự | `NULL` |
| `class_name` | Lớp sinh hoạt chính quy | Không | Tối đa 100 ký tự | `NULL` |
| `email` | Hòm thư điện tử do trường cấp | Không | Tên miền `@sv.ut.edu.vn` | `NULL` |
| `phone` | Số điện thoại cá nhân | Không | Tối đa 20 ký tự | `NULL` |
| `academic_year`| Niên khóa học tập | Có | Tối đa 50 ký tự | `K22 (2022 - 2026)` |
| `status` | Tình trạng đào tạo của sinh viên | Có | Thuộc danh mục `StudentStatus` | `enrolled` |
| `avatar` | Ảnh chân dung sinh viên chuẩn hồ sơ | Không | Định dạng URL ảnh | `NULL` |
| `is_card_issued` | Đã được kích hoạt thẻ thư viện hay chưa | Có | Boolean | `False` |
| `user_id` | Tài khoản người dùng thư viện liên kết | Không | Khóa ngoại 1-1 tới `User` | `NULL` |

---

### 3. Thực thể: Giao dịch Thu phí & Biên lai (`PaymentTransaction`)
*Lưu trữ biên lai thu phí làm thẻ, gia hạn thẻ và phí dịch vụ tại thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh giao dịch | Có | Khóa chính tự tăng | Tự sinh |
| `transaction_code` | Mã tra cứu giao dịch tài chính | Có | Duy nhất (VD: `PAY-2026-00001`) | Không |
| `receipt_code` | Số biên lai thu phí chính thức | Có | Duy nhất (VD: `RC-2026-00001`) | Không |
| `transaction_type` | Nội dung khoản phí thu | Có | Thuộc danh mục `TransactionType` | `card_issuance` |
| `user_id` | Bạn đọc nộp tiền | Có | Khóa ngoại tới `User` | Không |
| `student_code` | Mã số sinh viên / Mã bạn đọc nộp tiền | Có | Lưu vết đối soát | Không |
| `payer_name` | Họ tên người nộp thực tế | Có | Tối đa 255 ký tự | Không |
| `amount` | Số tiền thu thực tế (VNĐ) | Có | Số nguyên dương | `100.000` |
| `payment_method` | Phương thức thanh toán | Có | Thuộc `PaymentMethod` | `cash` |
| `status` | Trạng thái xử lý giao dịch | Có | Thuộc `TransactionStatus` | `success` |
| `collected_by_id` | Thủ thư hoặc Quản trị viên tiếp nhận tiền | Có | Khóa ngoại tới `User` | Không |
| `collected_at` | Thời điểm thu tiền và xuất biên lai | Có | Dấu thời gian | Thời điểm tạo |
| `note` | Ghi chú hoặc mã đối soát ngân hàng | Không | Văn bản chi tiết giao dịch | `NULL` |

---

### 4. Thực thể: Chuyên ngành & Dãy mã vạch (`Category` & `BarcodeSequence`)
*Quản lý danh mục khoa chuyên ngành và quy tắc sinh mã vạch sách Code128.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `code` | Mã viết tắt chuyên ngành (VD: `CNTT`, `GTVT`) | Có | Duy nhất, viết hoa từ 2 đến 10 ký tự | Không |
| `name` | Tên đầy đủ của Chuyên ngành / Khoa | Có | Duy nhất trên toàn hệ thống | Không |
| `description` | Mô tả phạm vi chuyên môn | Không | Văn bản | `NULL` |
| `display_order` | Thứ tự hiển thị ưu tiên trên cổng tra cứu | Có | Số nguyên không âm | `0` |
| `last_value` *(Sequence)* | Giá trị số thứ tự mã vạch cao nhất đã cấp | Có | Số nguyên không âm, cập nhật có khóa bi quan | `0` |

---

### 5. Thực thể: Đầu sách Thư mục (`Book`)
*Biểu ghi mô tả ấn phẩm xuất bản (tác phẩm) trong kho thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh đầu sách | Có | Khóa chính tự tăng | Tự sinh |
| `isbn` | Mã số tiêu chuẩn quốc tế cho sách (ISBN) | Không | Chuỗi 10 hoặc 13 chữ số | `NULL` |
| `title` | Nhan đề / Tên chính thức của ấn phẩm | Có | Tối đa 500 ký tự | Không |
| `category_id` | Chuyên ngành quản lý đầu sách | Có | Khóa ngoại tới `Category` | Không |
| `publisher` | Nhà xuất bản ấn hành | Không | Tối đa 255 ký tự | `NULL` |
| `year` | Năm xuất bản | Không | Số nguyên 4 chữ số hợp lệ | `NULL` |
| `edition` | Lần tái bản / Phiên bản ấn hành | Không | Tối đa 50 ký tự | `NULL` |
| `price` | Giá bìa chính thức của sách (VNĐ) | Có | Căn cứ bồi hoàn khi mất/hỏng | `100.000` |
| `processing_fee`| Chi phí gia công, dán nhãn, bảo quản (VNĐ)| Có | Căn cứ cộng thêm khi mất sách | `20.000` |
| `language` | Ngôn ngữ thể hiện nội dung | Có | Tối đa 50 ký tự | `Tiếng Việt` |
| `page_count` | Tổng số trang sách | Không | Số nguyên dương | `NULL` |
| `cover_image` | Đường dẫn ảnh bìa sách | Không | Tối đa 500 ký tự | `NULL` |
| `description` | Tóm tắt trích yếu nội dung sách | Không | Văn bản mô tả | `NULL` |
| `keywords` | Từ khóa chỉ mục tìm kiếm | Không | Hỗ trợ tìm kiếm toàn văn | `NULL` |
| `deleted_at` | Mốc thời gian xóa mềm đầu sách | Không | Chỉ cho phép xóa khi chưa có bản sao/lưu thông | `NULL` |

---

### 6. Thực thể: Bản sao Vật lý (`Copy`)
*Từng cuốn sách cụ thể hiện diện trên giá kệ với mã vạch Code128 duy nhất.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh bản sao | Có | Khóa chính tự tăng | Tự sinh |
| `book_id` | Đầu sách mà bản sao này thuộc về | Có | Khóa ngoại tới `Book` | Không |
| `barcode` | Mã vạch định danh dán trên gáy sách | Có | Duy nhất, mẫu `UTH-[MÃ_KHOA]-[6 SỐ]` | Không |
| `shelf_location`| Vị trí sắp đặt trên giá kệ kho sách | Có | Định dạng Phòng/Kệ/Ngăn | `Kệ 01` |
| `status` | Tình trạng lưu thông của bản sao | Có | Thuộc danh mục `CopyStatus` | `available` |
| `reading_room_only`| Ràng buộc chỉ đọc tại chỗ, không cho mượn về | Có | Boolean | `False` |
| `held_for_user_id`| Bạn đọc đang được giữ cuốn sách này | Không | Khóa ngoại tới `User` | `NULL` |
| `hold_expires_at`| Hạn chót giữ sách tại quầy lưu thông | Không | Sau hạn này chuyển người kế tiếp | `NULL` |
| `purchase_price`| Giá mua thực tế vào sổ tài sản (VNĐ) | Không | Số nguyên dương | Giá bìa sách |
| `source` | Nguồn bổ sung tài liệu | Có | Tối đa 100 ký tự | `Trường cấp` |
| `supplier` | Nhà cung cấp / Đơn vị tài trợ | Không | Tối đa 255 ký tự | `NULL` |
| `note` | Ghi chú tình trạng vật lý đặc thù | Không | Văn bản mô tả | `NULL` |
| `deaccession_batch_id`| Đợt thanh lý mà bản sao thuộc về (nếu có)| Không | Khóa ngoại tới `DeaccessionBatch` | `NULL` |
| `version` | Khóa lạc quan kiểm soát xung đột dữ liệu | Có | Tăng tự động khi cập nhật | `1` |
| `deleted_at` | Mốc thời gian xóa mềm bản sao | Không | Phục vụ bảo tồn kiểm toán | `NULL` |

---

### 7. Thực thể: Biên bản Thanh lý Sách (`DeaccessionBatch`)
*Hồ sơ thanh lọc tài liệu thư viện theo quy định Thông tư 02/2020/TT-BVHTTDL.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh biên bản thanh lý | Có | Khóa chính tự tăng | Tự sinh |
| `code` | Số hiệu biên bản thanh lý nội bộ | Có | Duy nhất (VD: `BBTL-2026-001`) | Không |
| `decision_number`| Số quyết định thành lập hội đồng thanh lý | Có | Tối đa 100 ký tự | Không |
| `decision_date` | Ngày ký quyết định thành lập hội đồng | Có | Định dạng ngày tháng | Không |
| `reason` | Lý do thanh lý tài liệu | Có | `damaged`, `lost`, `outdated`, `other` | `damaged` |
| `status` | Trạng thái xử lý biên bản | Có | `draft`, `pending_approval`, `approved`, `executed`, `rejected`, `cancelled` | `draft` |
| `committee` | Danh sách thành viên Hội đồng thẩm định | Không | Văn bản chi tiết chức danh | Không |
| `total_copies` | Tổng số lượng bản sao đưa vào danh mục | Có | Số nguyên không âm | `0` |
| `total_value` | Tổng nguyên giá tài sản thanh lý (VNĐ) | Có | Tổng giá mua các bản sao | `0` |
| `created_by_id` | Thủ thư lập danh mục đề xuất thanh lý | Có | Khóa ngoại tới `User` | Không |
| `approved_by_id`| Trưởng thư viện / Admin phê duyệt | Không | Bắt buộc khác `created_by_id` | `NULL` |
| `approved_at` | Thời điểm phê duyệt biên bản | Không | Dấu thời gian | `NULL` |
| `bgh_decision_number`| Số Quyết định phê duyệt của Ban Giám hiệu | Không | Bắt buộc khi duyệt chính thức | `NULL` |
| `bgh_decision_date` | Ngày ký Quyết định phê duyệt của BGH | Không | Bắt buộc khi duyệt chính thức | `NULL` |
| `bgh_approver_name` | Họ tên người ký thay mặt Ban Giám hiệu | Không | Tối đa 150 ký tự | `NULL` |
| `disposal_method`| Phương thức xử lý vật chất sau thanh lý | Có | Tối đa 100 ký tự | `Tiêu hủy phân loại sinh học` |
| `note` | Ý kiến chỉ đạo hoặc lý do hủy biên bản | Không | Văn bản chi tiết | `NULL` |

---

### 8. Thực thể: Phiếu Mượn Lưu thông (`Loan`)
*Ghi nhận hợp đồng giao dịch mượn một cuốn sách vật lý giữa Thư viện và Bạn đọc.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã phiếu mượn lưu thông | Có | Khóa chính tự tăng | Tự sinh |
| `user_id` | Bạn đọc đứng tên mượn sách | Có | Khóa ngoại tới `User` | Không |
| `copy_id` | Cuốn sách cụ thể được xuất kho | Có | Duy nhất trong số các phiếu đang mượn | Không |
| `book_id` | Đầu sách tương ứng (phi chuẩn hóa kiểm tra trùng)| Có | Mỗi bạn đọc chỉ mượn 1 bản/đầu sách | Không |
| `borrowed_at` | Thời điểm quét mã vạch giao sách | Có | Dấu thời gian | Thời điểm mượn |
| `due_at` | Hạn chót trả sách (mặc định 23:59:59) | Có | Tính theo chính sách tại thời điểm mượn | Không |
| `returned_at` | Thời điểm quét mã nhận lại sách tại quầy | Không | Dấu thời gian thực tế trả | `NULL` |
| `renewal_count` | Số lần đã thực hiện gia hạn thời gian mượn | Có | Giới hạn tối đa theo chính sách | `0` |
| `created_by_id` | Thủ thư thực hiện quét lệnh cho mượn | Không | Khóa ngoại tới `User` | `NULL` |
| `status` | Trạng thái hiện tại của phiếu mượn | Có | Thuộc danh mục `LoanStatus` | `active` |
| `lost_at` | Thời điểm xác nhận sách bị mất | Không | Dấu thời gian | `NULL` |
| `return_condition`| Tình trạng vật lý khi nhận trả sách | Có | Thuộc danh mục `ReturnCondition` | `normal` |
| `handled_by_id` | Thủ thư tiếp nhận xử lý trả sách | Không | Khóa ngoại tới `User` | `NULL` |
| `fine_per_day_snapshot`| Mức phạt trễ hạn áp dụng cho lượt mượn | Có | Snapshot bất biến theo chính sách (VNĐ) | `2.000` |
| `loan_days_snapshot` | Số ngày mượn tiêu chuẩn ban đầu | Có | Snapshot bất biến theo chính sách (ngày) | 14 (SV) / 30 (GV) |
| `renewal_limit_snapshot`| Hạn mức số lần gia hạn được phép | Có | Snapshot bất biến theo chính sách | `1` |
| `book_price_snapshot` | Giá trị đền bù gốc của cuốn sách (VNĐ) | Có | Snapshot giá bìa tại thời điểm mượn | `100.000` |
| `processing_fee_snapshot`| Lệ phí xử lý khi phát sinh sự cố mất (VNĐ) | Có | Snapshot phí gia công | `20.000` |
| `last_overdue_notification_date`| Ngày gần nhất đã gửi thông báo quá hạn | Không | Chống gửi thông báo lặp trong ngày | `NULL` |
| `due_soon_notified`| Đã gửi thông báo nhắc sắp đến hạn hay chưa | Có | Boolean, chống gửi thông báo lặp | `False` |

---

### 9. Thực thể: Đặt trước & Chờ nhận Sách (`Reservation`)
*Quản lý hàng đợi khi sách hết hoặc giữ sách tại quầy lưu thông trong 3 ngày.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã yêu cầu đặt trước | Có | Khóa chính tự tăng | Tự sinh |
| `user_id` | Bạn đọc gửi yêu cầu đặt trước | Có | Khóa ngoại tới `User` | Không |
| `book_id` | Đầu sách mong muốn tiếp cận | Có | Duy nhất 1 yêu cầu pending/đầu sách | Không |
| `copy_id` | Bản sao vật lý được giữ tại quầy | Không | Khóa ngoại tới `Copy` khi chuyển Ready | `NULL` |
| `status` | Trạng thái của yêu cầu | Có | Thuộc danh mục `ReservationStatus` | `pending` |
| `type` | Mục đích tiếp cận tài liệu | Có | Mượn về nhà (`borrow`) hoặc Đọc tại chỗ | `borrow` |
| `ready_at` | Mốc thời gian sách có sẵn tại quầy | Không | Dấu thời gian | `NULL` |
| `hold_expires_at`| Hạn chót đến quầy nhận sách (sau 3 ngày) | Không | Sau thời hạn này sẽ tính vi phạm No-show | `NULL` |
| `queue_position`| Vị trí thứ tự xếp hàng chờ đợi | Có | Số nguyên dương \ge 1 | `1` |
| `is_placed_at_desk`| Thủ thư đã chuyển sách ra quầy lưu thông | Có | Căn cứ xét vi phạm No-show khi hủy | `False` |
| `desk_placed_at`| Thời điểm thủ thư đem sách đặt ra quầy | Không | Dấu thời gian | `NULL` |
| `no_show_counted`| Đã bị tính điểm phạt không đến nhận hay chưa | Có | Boolean | `False` |
| `cancel_reason` | Lý do hủy bỏ yêu cầu hoặc lý do hết hạn | Không | Văn bản mô tả | `NULL` |

---

### 10. Thực thể: Khoản phạt & Thanh toán (`Fine` & `FinePayment`)
*Quản lý nghĩa vụ tài chính do vi phạm quy chế mượn trả tài liệu thư viện.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã khoản phạt vi phạm | Có | Khóa chính tự tăng | Tự sinh |
| `loan_id` | Phiếu mượn phát sinh vi phạm | Không | Khóa ngoại tới `Loan` | `NULL` |
| `user_id` | Bạn đọc chịu trách nhiệm nộp phạt | Có | Khóa ngoại tới `User` | Không |
| `type` | Tính chất lỗi vi phạm | Có | Thuộc danh mục `FineType` | `overdue` |
| `amount` | Tổng số tiền phạt phải nộp (VNĐ) | Có | Số nguyên \ge 0 | Không |
| `paid_amount` | Số tiền đã nộp vào quỹ thư viện (VNĐ) | Có | 0 <= paid_amount <= amount | `0` |
| `status` | Trạng thái hoàn thành nghĩa vụ nộp phạt | Có | Thuộc danh mục `FineStatus` | `unpaid` |
| `damage_level` | Mức độ tổn hại vật chất của sách | Không | Thuộc danh mục `DamageLevel` | `NULL` |
| `note` | Ghi chú diễn giải chi tiết vi phạm | Không | Bắt buộc khi thủ thư sửa đổi mức phạt | `NULL` |
| `waive_reason` | Lý do được Ban Giám đốc / Admin miễn phạt | Không | Bắt buộc khi thực hiện miễn giảm | `NULL` |
| `waived_by_id` | Cán bộ lãnh đạo phê duyệt miễn giảm | Không | Khóa ngoại tới `User` (Chỉ Admin) | `NULL` |
| `amount` *(Payment)*| Số tiền thanh toán trong lần thu (VNĐ) | Có | Khóa ngoại từ `FinePayment`, số tiền > 0| Không |
| `collected_by_id`| Thủ thư thu tiền hoặc Bạn đọc chuyển khoản | Có | Khóa ngoại tới `User` | Không |

---

### 11. Thực thể: Đề xuất Sách & Bình chọn (`Suggestion`, `Campaign`, `Vote`)
*Thu thập nhu cầu tài liệu từ Giảng viên, Sinh viên để xây dựng kế hoạch mua sắm.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `title` *(Campaign)*| Tên đợt khảo sát thu thập đề xuất | Có | Tối đa 255 ký tự | Không |
| `start_date` / `end_date`| Khung thời gian mở đợt khảo sát | Có | Định dạng ngày tháng, tự đóng khi hết hạn | Không |
| `status` *(Campaign)*| Trạng thái tiếp nhận ý kiến của đợt | Có | Thuộc danh mục `CampaignStatus` | `open` |
| `book_title` *(Sugg)* | Nhan đề tác phẩm đề xuất mua sắm | Có | Tối đa 500 ký tự, không trùng sách đã có | Không |
| `author` *(Sugg)* | Tên tác giả ấn phẩm | Không | Tối đa 255 ký tự | `NULL` |
| `department` *(Sugg)*| Khoa / Ngành đề xuất phục vụ giảng dạy | Không | Tối đa 150 ký tự | `NULL` |
| `reason` *(Sugg)* | Giải trình tính cần thiết của tài liệu | Có | Văn bản chi tiết | Không |
| `status` *(Sugg)* | Kết quả thẩm định của Thư viện | Có | Thuộc danh mục `SuggestionStatus` | `pending` |
| `review_note` *(Sugg)*| Ý kiến phản hồi / Lý do từ chối của thủ thư | Không | Bắt buộc khi từ chối đề xuất | `NULL` |
| `reviewed_by_id`| Cán bộ thẩm định duyệt đề xuất | Không | Thủ thư (< 2 triệu) / Admin (>= 2 triệu)| `NULL` |
| `votes` *(Vote)* | Số lượt bạn đọc khác đồng tình ủng hộ | Có | Tự động tăng khi bạn đọc bấm (+1) | `1` |

---

### 12. Thực thể: Học liệu Số & Phiên đọc An toàn (`DigitalDocument` & `Session`)
*Quản lý và phục vụ tài liệu số trực tuyến chống sao chép trái phép.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Mã định danh tài liệu số | Có | Khóa chính tự tăng | Tự sinh |
| `title` | Tên đề tài, luận văn hoặc tên giáo trình điện tử | Có | Tối đa 500 ký tự | Không |
| `document_type` | Loại hình tài liệu số | Có | Thuộc danh mục `DocumentType` (10 loại) | `learning_material`|
| `status` | Trạng thái phát hành | Có | Thuộc danh mục `DocumentStatus` | `draft` |
| `access_scope` | Phạm vi đối tượng được phép truy cập | Có | Thuộc danh mục `AccessScope` | `all_university` |
| `allowed_departments`| Danh sách khoa được phép tiếp cận tài liệu | Có | Mảng JSON các mã khoa | `[]` |
| `allowed_majors` | Danh sách chuyên ngành được phép đọc | Có | Mảng JSON các mã ngành | `[]` |
| `require_active_card`| Ràng buộc bạn đọc phải có thẻ thư viện còn hạn| Có | Boolean | `False` |
| `allow_download` | Cho phép tải tập tin PDF gốc về máy tính | Có | Mặc định cấm tải để bảo vệ bản quyền | `False` |
| `session_code` *(Session)*| Mã phiên đọc bảo mật (VD: `SES-20261128-ABC`)| Có | Duy nhất trên hệ thống | Tự sinh |
| `current_page` | Trang sách bạn đọc đang mở xem dở dang | Có | Số nguyên dương | `1` |
| `max_page_reached`| Trang sách sâu nhất bạn đọc đã xem tới | Có | Phục vụ kiểm định học thuật AUN-QA | `1` |
| `total_reading_seconds`| Tổng thời gian tương tác đọc tài liệu (giây) | Có | Tích lũy qua nhịp tim định kỳ (Heartbeat)| `0` |
| `expires_at` *(Session)*| Thời điểm hết hạn hiệu lực của phiên đọc | Có | Có giá trị trong 4 giờ liên tục | Sau 4 giờ |

---

### 13. Thực thể: Tham số Cấu hình & Chính sách Thư viện (`SystemConfig` & `Policy`)
*Bảng cấu hình đơn bản (`id=1`) và bảng phân quyền hạn ngạch mượn trả theo nhóm đối tượng.*

| Trường dữ liệu | Ý nghĩa nghiệp vụ | Bắt buộc | Ràng buộc nghiệp vụ | Giá trị mặc định |
| :--- | :--- | :---: | :--- | :--- |
| `overdue_grace_days`| Số ngày ân hạn sau ngày hết hạn chưa tính tiền | Có | Số nguyên không âm | `0` (Không ân hạn) |
| `overdue_lost_days` | Số ngày quá hạn tự động chuyển thành sách mất | Có | Quá thời gian này đền 200% giá sách | `30` ngày |
| `reminder_days` | Số ngày gửi thông báo trước khi đến hạn trả | Có | Gửi nhắc nhở tự động qua ứng dụng | `2` ngày trước |
| `card_expiring_days`| Số ngày gửi cảnh báo thẻ thư viện sắp hết hạn | Có | Gửi nhắc nhở gia hạn thẻ | `30` ngày trước |
| `noshow_limit` | Giới hạn số lần vi phạm không nhận sách đặt trước| Có | Đạt ngưỡng này sẽ bị khóa quyền mượn | `3` lần |
| `noshow_window_days`| Khung thời gian theo dõi cộng dồn vi phạm no-show| Có | Tính lùi từ thời điểm hiện tại | `90` ngày |
| `noshow_lock_days` | Thời gian áp dụng chế tài khóa quyền mượn sách | Có | Thời gian bị tước quyền mượn | `30` ngày |
| `login_max_attempts`| Số lần đăng nhập sai tối đa trước khi khóa tài khoản| Có | Chống tấn công dò mật khẩu Brute-force | `5` lần |
| `login_lock_minutes`| Thời gian tạm khóa chức năng đăng nhập | Có | Khóa tài khoản tạm thời | `15` phút |
| `upload_max_size` | Dung lượng tập tin tải lên tối đa cho phép | Có | Tính theo đơn vị Bytes | `5.242.880` (5MB) |
| `role` *(Policy)* | Nhóm đối tượng thụ hưởng chính sách | Có | Sinh viên (`student`) hoặc Giảng viên (`lecturer`)| Không |
| `max_loans` *(Policy)*| Số lượng đầu sách tối đa được mượn cùng một lúc | Có | Quy định trần hạn mức | 5 (SV) / 10 (GV) |
| `loan_days` *(Policy)*| Thời gian mượn tiêu chuẩn cho một lượt xuất kho | Có | Quy định chu kỳ mượn | 14 (SV) / 30 (GV) |
| `renewal_limit` | Số lần tối đa được phép xin gia hạn thời gian | Có | Giới hạn số lần quay vòng | `1` lần |
| `renewal_days` | Số ngày cộng thêm vào hạn trả khi gia hạn hợp lệ | Có | Số ngày gia hạn thêm | `7` ngày |
| `fine_per_day` | Số tiền phạt tính trên mỗi ngày quá hạn một cuốn| Có | Căn cứ phạt chậm nộp (VNĐ/ngày/cuốn) | `2.000` VNĐ |
| `hold_days` | Số ngày thư viện giữ cuốn sách chờ bạn đọc đến lấy| Có | Thời hạn giữ sách tại quầy lưu thông | `3` ngày |
| `max_reservations_pending`| Hạn ngạch số cuốn sách được xếp hàng đặt trước | Có | Số lượng đặt trước đang chờ tối đa | 3 (SV) / 5 (GV) |
| `damage_light_pct` | Tỷ lệ bồi thường thiệt hại đối với sách hỏng nhẹ | Có | % tính trên giá bìa sách | `20%` |
| `damage_medium_pct`| Tỷ lệ bồi thường thiệt hại đối với sách hỏng vừa | Có | % tính trên giá bìa sách | `50%` |
| `damage_heavy_pct` | Tỷ lệ bồi thường thiệt hại đối với sách hỏng nặng | Có | % tính trên giá bìa sách | `80%` |

---

## 7.3. TỪ ĐIỂN DANH MỤC GIÁ TRỊ LIỆT KÊ (ENUMS)

### 1. Vai trò Người dùng (`UserRole`)
- `student`: **Sinh viên chính quy** — Bạn đọc tiêu chuẩn, hạn mức mượn 5 cuốn trong 14 ngày.
- `lecturer`: **Giảng viên & Nhà nghiên cứu** — Bạn đọc ưu tiên học thuật, hạn mức 10 cuốn trong 30 ngày.
- `librarian`: **Thủ thư quầy lưu thông** — Cán bộ vận hành mượn trả, biên mục, lập biên bản thanh lý và kiểm kê.
- `admin`: **Trưởng thư viện / Quản trị viên** — Phê duyệt thanh lý, xóa sách, miễn phạt, quản trị hệ thống.

### 2. Tình trạng Bản sao Sách (`CopyStatus`)
- `available`: **Sẵn sàng** — Sách đang nằm trên giá kệ, sẵn sàng phục vụ mượn về nhà hoặc đọc tại chỗ.
- `borrowed`: **Đang mượn** — Cuốn sách đang do bạn đọc nắm giữ lưu thông bên ngoài thư viện.
- `reserved_hold`: **Chờ nhận để mượn** — Cuốn sách đã được đem ra quầy lưu thông và đang giữ riêng cho bạn đọc đặt trước (tối đa 3 ngày).
- `reading_room`: **Đọc tại chỗ** — Ấn phẩm đặc biệt, giáo trình mẫu chỉ được đọc trong phòng đọc thư viện.
- `damaged`: **Bị hỏng** — Bản sao bị rách bìa, nhòe mực, bung gáy; đang chờ phục chế hoặc lập biên bản thanh lý.
- `lost`: **Đã mất** — Bản sao được ghi nhận mất mát do bạn đọc làm mất hoặc mất khi kiểm kê kho.
- `pending_deaccession`: **Chờ thanh lý** — Đã đưa vào danh mục biên bản thanh lý dự thảo, khóa không cho mượn.
- `withdrawn`: **Đã thanh lý** — Đã được Ban Giám hiệu ký duyệt thanh lý; ẩn khỏi tra cứu nhưng lưu sổ kiểm toán.

### 3. Trạng thái Phiếu Mượn (`LoanStatus`)
- `active`: **Đang mượn** — Giao dịch mượn đang diễn ra, sách chưa được hoàn trả về quầy.
- `returned`: **Đã trả** — Bạn đọc đã mang sách đến quầy và được thủ thư quét mã xác nhận tiếp nhận.
- `lost`: **Đã báo mất** — Bạn đọc hoặc hệ thống xác nhận không thể hoàn trả sách vật lý, chuyển sang nộp phạt đền bù.

### 4. Tình trạng Sách khi Hoàn trả (`ReturnCondition`)
- `normal`: **Bình thường** — Sách nguyên vẹn, trang ruột sạch đẹp, không phát sinh chi phí bồi hoàn.
- `damaged`: **Hư hỏng** — Sách bị tổn hại cơ học/hóa học, phát sinh khoản phạt bồi thường theo % giá bìa.
- `lost`: **Mất sách** — Bạn đọc làm mất sách, phát sinh khoản phạt đền giá bìa và chi phí xử lý.

### 5. Mức độ Tổn hại Sách (`DamageLevel`)
- `light`: **Hỏng nhẹ** — Quăn góc mép, ố bẩn nhẹ mép trang, bồi hoàn 20% giá trị sách.
- `medium`: **Hỏng vừa** — Rách vài trang không ảnh hưởng chữ, gãy gáy nhẹ, bồi hoàn 50% giá trị sách.
- `heavy`: **Hỏng nặng** — Ướt toàn bộ, mất trang nội dung, rách nát bìa ruột, bồi hoàn 80% giá trị sách.

### 6. Trạng thái Yêu cầu Đặt trước (`ReservationStatus`)
- `pending`: **Chờ có sách** — Toàn bộ bản sao đang được người khác mượn; bạn đọc xếp hàng chờ người khác trả.
- `ready`: **Sẵn sàng để nhận** — Đã có sách sẵn sàng tại quầy; hệ thống giữ riêng trong vòng 3 ngày.
- `fulfilled`: **Đã nhận sách** — Bạn đọc đã đến quầy nhận sách và hoàn tất thủ tục lập phiếu mượn.
- `expired`: **Hết hạn nhận sách** — Bạn đọc không đến nhận sau 3 ngày; hủy lượt giữ và tính 1 lần vi phạm No-show.
- `cancelled`: **Đã hủy** — Bạn đọc tự bấm hủy hoặc bị hủy tự động do tài khoản vi phạm quy chế.

### 7. Phân loại Khoản phạt (`FineType`)
- `overdue`: **Phạt trễ hạn** — Tiền phạt tính lũy tiến theo số ngày trả chậm sau ngày hết hạn mượn.
- `damage`: **Bồi thường hư hỏng** — Tiền phạt đền bù do làm rách nát, hư hại tài sản thư viện.
- `lost`: **Bồi thường mất sách** — Tiền bồi hoàn tài sản thư viện bao gồm giá sách và chi phí gia công.

### 8. Trạng thái Khoản phạt (`FineStatus`)
- `unpaid`: **Chưa thanh toán** — Khoản tiền phạt chưa được nộp đồng nào vào quỹ thư viện.
- `partial`: **Thanh toán một phần** — Bạn đọc đã nộp một phần tiền phạt tại quầy, vẫn còn nợ đọng.
- `paid`: **Đã thanh toán đủ** — Bạn đọc đã hoàn tất 100% nghĩa vụ nộp phạt (tiền mặt hoặc chuyển khoản).
- `waived`: **Được miễn giảm** — Trưởng thư viện / Admin phê duyệt miễn thu tiền có lý do chính đáng.

### 9. Nguyên nhân Khóa Tài khoản (`LockReason`)
- `manual`: **Khóa thủ công** — Thủ thư hoặc Quản trị viên chủ động khóa bằng tay theo yêu cầu nghiệp vụ.
- `login`: **Khóa do đăng nhập sai** — Nhập sai mật khẩu liên tiếp 5 lần; hệ thống tạm khóa bảo vệ 15 phút.
- `unpaid_lost_fine`: **Khóa do mất sách chưa bồi thường** — Quá hạn quá 30 ngày chuyển thành mất sách.
- `overdue_threshold`: **Khóa do có sách quá hạn > 7 ngày** — Hệ thống tự động tước quyền mượn để đôn đốc thu hồi.
- `unpaid_fine_threshold`: **Khóa do nợ phạt vượt ngưỡng** — Tổng nợ tiền phạt chưa nộp > 50.000 VNĐ.
- `no_show_threshold`: **Khóa do vi phạm giữ sách** — Có 3 lần không đến nhận sách đặt trước trong vòng 90 ngày.

### 10. Loại Học liệu Số (`DocumentType`)
Bao gồm 10 loại hình: `ebook` (Sách điện tử), `textbook` (Giáo trình), `thesis` (Khóa luận tốt nghiệp), `capstone` (Đồ án tốt nghiệp), `project` (Đồ án môn học), `internship_report` (Báo cáo thực tập), `research_project` (Đề tài NCKH), `journal_paper` (Bài báo khoa học), `lecture_slide` (Slide bài giảng), `learning_material` (Tài liệu học tập & tham khảo).

### 11. Trạng thái Kiểm duyệt Học liệu Số (`DocumentStatus`)
- `draft`: **Bản nháp** — Tài liệu do cán bộ/giảng viên tải lên, chưa gửi kiểm duyệt.
- `pending_approval`: **Chờ phê duyệt** — Đã gửi hồ sơ lên Admin để thẩm định bản quyền và nội dung.
- `published`: **Đã xuất bản** — Đã phát hành chính thức lên Cổng thư viện số cho bạn đọc học tập.
- `rejected`: **Từ chối duyệt** — Không đạt tiêu chuẩn học thuật hoặc có tranh chấp bản quyền; nêu rõ lý do.
- `disabled`: **Tạm ngưng phục vụ** — Thu hồi tạm thời khi có yêu cầu kiểm tra hoặc hiệu chỉnh tài liệu.
- `archived`: **Lưu trữ lịch sử** — Chuyển vào kho lưu trữ nội bộ, không còn phục vụ rộng rãi.


---

<a name="chuong-8-vong-doi-va-may-trang-thai-thuc-the-57-st"></a>
## CHƯƠNG 8: VÒNG ĐỜI VÀ MÁY TRẠNG THÁI THỰC THỂ (57 ST)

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
| **ST-27** | `unpaid` | `partial` | Thu một phần tiền phạt | Số tiền nộp > 0 và < tổng nợ khoản phạt | Ghi nhận phiếu thu `FinePayment`, giảm trừ nợ | Thủ thư tại quầy |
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
| **ST-50** | `Hoạt động` | `Khóa quyền mượn` | Vi phạm ngưỡng trễ / nợ phạt| Có sách trễ hạn > 7 ngày HOẶC Nợ phạt > 50.000đ | Tước quyền mượn sách, gửi thông báo cảnh báo | Hệ thống quét tự động |
| **ST-51** | `Khóa quyền mượn`| `Hoạt động` | Tự động khôi phục thẻ | Đã trả hết sách trễ hạn VÀ Nợ phạt \le 50.000đ | Phục hồi quyền mượn sách, gửi thông báo chúc mừng| Hệ thống quét tự động |
| **ST-52** | `Hoạt động` | `Khóa vi phạm giữ sách`| Chế tài No-show giữ sách | Tích lũy 3 lần vi phạm No-show trong 90 ngày | Khóa quyền mượn sách trong thời hạn 30 ngày | Hệ thống quét tự động |
| **ST-53** | `Khóa No-show` | `Hoạt động` | Hết hạn phạt No-show | Đã qua đủ 30 ngày chịu chế tài khóa mượn | Khôi phục quyền mượn sách cho bạn đọc | Hệ thống tự động |
| **ST-54** | `Hoạt động` | `Khóa do mất sách` | Quá hạn chuyển mất sách | Khoản mượn quá hạn trên 30 ngày chưa trả | Tự động phạt đền 200% giá sách, khóa toàn bộ thẻ | Tác vụ tự động |
| **ST-55** | `Khóa mất sách`| `Hoạt động` | Đền bù mất sách hoàn tất | Bạn đọc thanh toán đủ 100% tiền phạt mất sách | Tự động mở khóa thẻ mượn cho bạn đọc | Hệ thống / Thủ thư |
| **ST-56** | `Hoạt động` | `Hết hạn thẻ` | Thẻ hết niên hạn | Ngày hiện tại vượt quá mốc `card_expiry` | Chặn mượn sách mới, chỉ cho phép hoàn trả sách | Thời gian tự nhiên |
| **ST-57** | `Hết hạn thẻ` | `Hoạt động` | Gia hạn thẻ thư viện | Nộp lệ phí gia hạn 100.000đ (tiền mặt / VietQR) | Cộng thêm 365 ngày vào hạn thẻ hiện tại | Thủ thư / Cổng SePay |


---

<a name="chuong-9-he-thong-thong-bao-va-tac-vu-dinh-ky"></a>
## CHƯƠNG 9: HỆ THỐNG THÔNG BÁO VÀ TÁC VỤ ĐỊNH KỲ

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


---

<a name="chuong-10-bao-cao-thong-ke-va-chi-so-kpi-luu-thong"></a>
## CHƯƠNG 10: BÁO CÁO THỐNG KÊ VÀ CHỈ SỐ KPI LƯU THÔNG

Tài liệu này đặc tả chi tiết toàn bộ các báo cáo thống kê, chỉ số hiệu suất vận hành (KPI) và định dạng xuất dữ liệu do Hệ thống Quản lý Thư viện UTH cung cấp.

---

## 10.1. DANH MỤC BÁO CÁO NGHIỆP VỤ

| Tên báo cáo | Đối tượng người xem | Mục đích nghiệp vụ | Các chỉ số & Cột dữ liệu chính | Tiêu chí bộ lọc hỗ trợ | Định dạng xuất |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **1. Bảng điều khiển KPI Tổng quan (Dashboard Summary)** | Thủ thư, Trưởng TV / Admin | Nắm bắt nhanh toàn cảnh tài nguyên và hoạt động lưu thông thời gian thực của thư viện. | - Tổng đầu sách, tổng bản sao<br>- Số bản sao: Sẵn sàng, Đang mượn, Đang giữ tại quầy, Hư hỏng/Mất<br>- Số phiếu mượn Active, số phiếu quá hạn<br>- Tổng nợ phạt chưa thu, tổng tiền phạt đã thu<br>- Phân bổ mượn: Sinh viên vs Giảng viên<br>- Hoạt động trong ngày: Đặt trước mới, Đề xuất mới<br>- Số tài khoản bạn đọc, số tài khoản bị khóa. | Thời gian thực (Snapshot hiện hành) | Web Dashboard, API JSON |
| **2. Báo cáo Hạng mục Khẩn cấp (Action Items)** | Thủ thư, Trưởng TV / Admin | Cảnh báo các tác vụ cần cán bộ thư viện xử lý ngay trong ca trực. | - Đề xuất mua sách đang chờ duyệt mới nhất<br>- Các bản sao giữ tại quầy sắp hết hạn trong 24h<br>- Các khoản mượn quá hạn nghiêm trọng (> 7 ngày) cần đôn đốc thu hồi. | Thời gian thực (Cửa sổ 24h và > 7 ngày) | Web Dashboard, API JSON |
| **3. Báo cáo Top Sách Mượn nhiều nhất** | Thủ thư, Trưởng TV / Admin | Đánh giá xu hướng đọc và nhu cầu học liệu để phục vụ kế hoạch mua sắm bổ sung. | - Mã đầu sách, Nhan đề sách, Mã ISBN<br>- Tên chuyên ngành quản lý<br>- Tổng số lượt mượn tích lũy trong kỳ. | - Giới hạn số lượng (Top 5, Top 10, Top 20)<br>- Khoảng thời gian khảo sát | Web Table, Excel (.xlsx) |
| **4. Báo cáo Danh mục Sách Quá hạn & Thu hồi Nợ** | Thủ thư, Trưởng TV / Admin | Giám sát tài sản lưu thông quá hạn, lập danh sách bạn đọc vi phạm để gửi Khoa quản lý sinh viên. | - Mã phiếu mượn, Mã vạch sách, Nhan đề<br>- Họ tên bạn đọc, Mã số bạn đọc (MSSV/Mã CB)<br>- Khoa / Đơn vị quản lý<br>- Ngày hẹn trả chót, Số ngày trễ hạn thực tế<br>- Tiền phạt trễ hạn lũy kế ước tính. | - Lọc theo Khoa / Viện<br>- Lọc theo mức độ trễ hạn (1-7 ngày, > 7 ngày, > 30 ngày) | Web Table, Excel (.xlsx) |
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


---

<a name="chuong-11-ban-do-dieu-huong-va-danh-muc-giao-dien"></a>
## CHƯƠNG 11: BẢN ĐỒ ĐIỀU HƯỚNG VÀ DANH MỤC GIAO DIỆN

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


---

<a name="chuong-12-yeu-cau-phi-chuc-nang-va-tieu-chuan-van-hanh"></a>
## CHƯƠNG 12: YÊU CẦU PHI CHỨC NĂNG VÀ TIÊU CHUẨN VẬN HÀNH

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


---

<a name="chuong-13-danh-gia-khoang-cach-nghiep-vu-va-khuyen-nghi"></a>
## CHƯƠNG 13: ĐÁNH GIÁ KHOẢNG CÁCH NGHIỆP VỤ VÀ KHUYẾN NGHỊ

Tài liệu này đóng vai trò là Báo cáo Đánh giá Kỹ thuật & Khoảng cách Nghiệp vụ (Gap Analysis) từ góc nhìn của Chuyên viên Phân tích Nghiệp vụ (BA). Tài liệu phân loại rõ các tính năng viết dở, quy tắc chỉ kiểm tra ở giao diện, mâu thuẫn trong code, các giá trị bị gán cứng và kết quả xác nhận chính thức từ Chủ quản hệ thống.

---

## 13.1. CÁC TÍNH NĂNG CHƯA HOÀN THIỆN HOẶC MÃ NGUỒN KHÔNG ĐƯỢC GỌI TỚI (DEAD / UNUSED CODE)

1. **Bảng Ngày nghỉ lễ (`Holiday`) chưa được tích hợp vào thuật toán tính hạn trả:**
   - *Hiện trạng:* Model `Holiday` (`apps/core/models.py:95`) đã được tạo schema trong cơ sở dữ liệu và có trang quản trị. Tuy nhiên, hàm tính ngày đến hạn mượn (`borrow_direct`) và hạn gia hạn (`renew_loan`) tại `apps/circulation/services.py` hoàn toàn **chưa gọi đối chiếu bảng này** mà chỉ cộng số ngày lịch tự nhiên thuần túy (`timezone.localdate() + timedelta(days=loan_days)`).
   - *Đánh giá:* Tính năng này đang ở trạng thái viết dở ở tầng dịch vụ lưu thông.
   - *Quyết định của Chủ quản:* Chấp nhận giữ nguyên cơ chế tính ngày theo ngày lịch tự nhiên như code đang chạy; bảng `Holiday` chỉ dùng để hiển thị tham khảo lịch hoạt động.

2. **Các tham số Quản lý Phòng đọc tại chỗ trong Chính sách (`Policy`):**
   - *Hiện trạng:* Model `Policy` có định nghĩa 4 trường: `reading_room_hours` (2 giờ), `reading_room_grace_minutes` (30 phút), `reading_room_overstay_lock_days` (7 ngày), `reading_room_max_per_day` (2 lượt).
   - *Đánh giá:* Trong toàn bộ mã nguồn backend và frontend, **chưa có bất kỳ màn hình hoặc API nào quản lý phiên đọc tại chỗ vật lý** của sinh viên tại phòng đọc (chỉ có kiểm tra cờ `reading_room_only` để chặn không cho mượn mang về nhà). Các trường này hiện tại là cấu hình thừa/chưa sử dụng.

3. **Mô hình Tài liệu số cũ (`DigitalResource` & `ReadingSession` trong `catalog`):**
   - *Hiện trạng:* Trong `apps/catalog/models.py:179-225` có tồn tại 2 model `DigitalResource` và `ReadingSession`. Trong khi đó, hệ thống đã phát triển một phân hệ Thư viện số độc lập, hoàn chỉnh và hiện đại hơn rất nhiều tại `apps/digital_library/` (`DigitalDocument`, `DigitalDocumentVersion`, `DigitalReadingSession`).
   - *Đánh giá:* 2 model cũ trong app `catalog` là tàn dư kỹ thuật (Legacy Code) trong quá trình phát triển phiên bản trước, không còn đóng vai trò nghiệp vụ chính.

---

## 13.2. CÁC QUY TẮC NGHIỆP VỤ CHỈ KIỂM TRA Ở GIAO DIỆN (FRONTEND-ONLY VALIDATION)

1. **Khống chế số lượng sách chọn trong giỏ mượn quầy:**
   - *Hiện trạng:* Trên màn hình `CirculationDeskPage.tsx`, giao diện kiểm tra số lượng sách quét không vượt quá số lượng mượn tối đa của sinh viên. Tuy nhiên, nếu gọi trực tiếp API mượn đơn lẻ nhiều lần liên tiếp trong một khoảng thời gian cực ngắn thì kiểm tra hạn mức phụ thuộc vào tính toàn vẹn của transaction backend.
   - *Đánh giá:* Cần duy trì kiểm tra trần hạn mức chặt chẽ ở cả `validate_user_can_borrow` tại Backend (hiện tại backend đã có kiểm tra nhưng nên bọc đồng bộ trong toàn bộ quy trình checkout).

2. **Kiểm tra định dạng số điện thoại sinh viên:**
   - *Hiện trạng:* Giao diện kiểm tra định dạng đầu số di động Việt Nam (10 số, bắt đầu bằng 03, 05, 07, 08, 09), trong khi Backend (`apps/accounts/models.py`) chỉ lưu trường chuỗi `CharField(max_length=20)` mà chưa áp dụng Regex Validator ở tầng Model.

---

## 13.3. CÁC MÂU THUẪN NGHIỆP VỤ TRONG MÃ NGUỒN (INTERNAL CONFLICTS)

1. **Mâu thuẫn về công thức tính tiền phạt đền sách mất:**
   - *Mâu thuẫn:*
     - Khi bạn đọc **chủ động đến quầy báo mất sách** (`circulation/services.py:389`): Tiền phạt = `100% giá sách snapshot + Phí xử lý 20.000đ`.
     - Khi để **tự động quá hạn trên 30 ngày** (`auto_lost_loans.py:65`): Tiền phạt = `200% giá sách snapshot + Phí xử lý 20.000đ` (+ 60.000đ tiền phạt trễ hạn).
   - *Làm rõ từ Chủ quản:* Mức phạt 200% là công thức đề xuất nội bộ của đội ngũ phát triển nhằm mục đích răn đe kỹ thuật trong giai đoạn demo, chưa phải là văn bản pháp quy chính thức được Ban Giám hiệu UTH phê duyệt.

2. **Mâu thuẫn giữa Dữ liệu Form duyệt đề xuất và Cơ sở dữ liệu:**
   - *Mâu thuẫn:* Trong `ApproveSuggestionView` (`apps/suggestions/views.py:555`), code kiểm tra thẩm quyền phân tầng dựa trên `price` (ngưỡng 2.000.000đ) và `quantity` (ngưỡng 5 bản) gửi lên từ request. Tuy nhiên, bảng `suggestions` trong cơ sở dữ liệu lại **không có hai cột `estimated_price` và `quantity`** mà chỉ có `book_title`, `author`, `department`, `reason`.
   - *Đánh giá:* Dữ liệu về đơn giá và số lượng dự kiến mua hiện chỉ tồn tại trong payload gửi lên của lượt duyệt, chưa được lưu trữ bền vững vào bản ghi đề xuất.

---

## 13.4. CÁC GIÁ TRỊ CỐ ĐỊNH (HARDCODED VALUES) NÊN CHUYỂN VÀO BẢNG CẤU HÌNH

Để tăng tính linh hoạt khi Nhà trường thay đổi biểu phí hoặc quy chế, các giá trị sau đang bị gán cứng trong mã nguồn cần được chuyển vào bảng `SystemConfig`:

| Giá trị bị gán cứng | Vị trí xuất hiện trong code | Giá trị hiện tại | Đề xuất giải pháp cấu hình |
| :--- | :--- | :---: | :--- |
| **Lệ phí cấp thẻ / gia hạn thẻ sinh viên** | `apps/accounts/models.py:223`<br>`apps/fines/views.py:384` | `100.000 VNĐ` | Thêm trường `card_issuance_fee` vào bảng `SystemConfig` để quản trị viên có thể điều chỉnh khi nhà trường đổi biểu phí. |
| **Lệ phí xử lý kỹ thuật khi mất sách** | `apps/catalog/models.py:54`<br>`apps/circulation/services.py:390` | `20.000 VNĐ` | Thêm trường `default_processing_fee` vào `SystemConfig` thay vì gán mặc định trên từng đầu sách. |
| **Cửa sổ thời gian miễn phạt No-show khi hủy đặt trước**| `apps/reservations/services.py:233` | `1 giờ` (`hours=1`) | Thêm trường `noshow_cancel_grace_hours` vào cấu hình chính sách đặt trước. |
| **Ngưỡng tự động khóa thẻ do quá hạn** | `apps/accounts/services.py:197` | `7 ngày` | Thêm trường `auto_lock_overdue_days` vào `SystemConfig`. |
| **Ngưỡng tự động khóa thẻ do nợ tiền phạt** | `apps/accounts/services.py:198` | `50.000 VNĐ` | Thêm trường `auto_lock_fine_threshold` vào `SystemConfig`. |
| **Hạn mức kinh phí phân tầng duyệt đề xuất** | `apps/suggestions/views.py:564` | `2.000.000 VNĐ` và `5 bản` | Thêm trường `suggestion_librarian_max_value` và `suggestion_librarian_max_quantity` vào cấu hình. |

---

## 13.5. CÁC QUY TẮC NGHIỆP VỤ CHƯA CÓ KIỂM THỬ TỰ ĐỘNG (UNTESTED RULES)

Mặc dù hệ thống có bộ kiểm thử tự động ấn tượng gồm **139 test cases** bao phủ hầu hết các ràng buộc cốt lõi, vẫn còn một số luồng nghiệp vụ phụ chưa được viết test case tự động:
1. **Gửi thông báo qua Thư điện tử (Email Channel):** Model có hỗ trợ `NotificationChannel.EMAIL`, nhưng toàn bộ các test hiện tại chỉ kiểm tra thông báo nội bộ In-App (`NotificationChannel.IN_APP`), chưa có test case mock gửi email qua máy chủ SMTP.
2. **Luồng Hủy biên bản thanh lý (`cancel_deaccession_batch`):** Chưa có kịch bản test kiểm tra việc hoàn trả các bản sao từ `pending_deaccession` về `available` khi thủ thư hủy dự thảo biên bản thanh lý.
3. **Quy trình Khôi phục Học liệu số sau khi Tạm ngưng (`restore action`):** Chưa có test case kiểm thử chuyển trạng thái từ `disabled` trở lại `published`.

---

## 13.6. TỔNG KẾT KẾT QUẢ XÁC NHẬN TỪ CHỦ QUẢN HỆ THỐNG

| Hạng mục cần xác nhận | Hiện trạng trong code | Phản hồi chính thức từ Chủ quản | Kết luận & Định hướng tài liệu |
| :--- | :--- | :--- | :--- |
| **1. Thuật toán tính ngày hết hạn mượn và ngày nghỉ lễ** | Code cộng số ngày tự nhiên (`localdate() + loan_days`), chưa gọi đối chiếu bảng `Holiday`. | **Xác nhận giữ nguyên ngày lịch tự nhiên như mã nguồn đang chạy.** | Hạn trả chót luôn là 23:59:59 của ngày thứ N theo lịch tự nhiên. Không tự động lùi sang ngày làm việc kế tiếp. Bảng `Holiday` giữ vai trò thông tin tham khảo. |
| **2. Mức phạt đền 200% giá sách khi quá hạn 30 ngày** | `auto_lost_loans.py` phạt gấp đôi giá sách (200%), trong khi chủ động báo mất chỉ phạt 100%. | **Xác nhận đây chỉ là công thức đề xuất nội bộ của đội ngũ phát triển.** | Ghi nhận rõ tính chất kỹ thuật thử nghiệm. Khuyến nghị Nhà trường ban hành văn bản chính thức trước khi áp dụng vào thực tế vận hành. |


---

<a name="phu-luc-ma-tran-truy-vet-va-ket-qua-kiem-thu-tu-dong"></a>
## PHỤ LỤC: MA TRẬN TRUY VẾT VÀ KẾT QUẢ KIỂM THỬ TỰ ĐỘNG

Tài liệu này cung cấp ma trận ánh xạ đối chiếu hai chiều (Bi-directional Traceability Matrix) giữa các Mã Yêu cầu Chức năng (`FR`), Mã Use Case (`UC`), Mã Quy tắc Nghiệp vụ (`BR`), Mã Chuyển trạng thái (`ST`) với các tệp mã nguồn Backend, Frontend và tình trạng kiểm thử tự động (Pytest / Integration Tests).

---

## A.1. TRUY VẾT QUY TẮC NGHIỆP VỤ (`BR-01` ĐẾN `BR-55`)

| Mã quy tắc | Tên tệp mã nguồn Backend › Hàm / Phương thức (Dòng) | Có kiểm thử tự động? | Tên kiểm thử tương ứng (Pytest Case) |
| :---: | :--- | :---: | :--- |
| **BR-01** | `apps/circulation/services.py` › `validate_user_can_borrow` (L47) | Có | `test_borrow_br01_locked_user_rejected` |
| **BR-02** | `apps/accounts/models.py` › `User.is_card_valid` (L86)<br>`apps/circulation/services.py` › `validate_user_can_borrow` (L50) | Có | `test_borrow_br01_expired_card_rejected` |
| **BR-03** | `apps/accounts/models.py` › `User.is_currently_locked` (L92)<br>`apps/circulation/services.py` › `validate_user_can_borrow` (L53) | Có | `test_borrow_br01_locked_user_rejected` |
| **BR-04** | `apps/accounts/services.py` › `authenticate_user` (L89) | Có | `test_login_lockout_after_5_failures` |
| **BR-05** | `apps/accounts/services.py` › `check_ip_rate_limit` (L50) | Có | `test_login_rate_limiting` |
| **BR-06** | `apps/accounts/services.py` › `create_access_token` (L17)<br>`apps/accounts/services.py` › `create_refresh_token` (L31) | Có | `test_refresh_token_rotation` |
| **BR-07** | `apps/accounts/services.py` › `rotate_refresh_token` (L121) | Có | `test_refresh_token_reuse_within_grace_period_returns_current_session` |
| **BR-08** | `apps/accounts/services.py` › `revoke_all_user_tokens` (L170)<br>`apps/accounts/views.py` › `ChangePasswordView.post` (L158) | Có | `test_change_password_and_revoke_all_sessions` |
| **BR-09** | `apps/circulation/services.py` › `validate_user_can_borrow` (L77) | Có | `test_borrow_br02_limit_reached` |
| **BR-10** | `apps/circulation/services.py` › `validate_user_can_borrow` (L61) | Có | `test_borrow_br03_has_overdue_rejected` |
| **BR-11** | `apps/circulation/services.py` › `validate_user_can_borrow` (L70) | Có | `test_borrow_br03_has_unpaid_fine_rejected` |
| **BR-12** | `apps/circulation/models.py` › `unique_active_loan_per_user_book` (L74)<br>`apps/circulation/services.py` › `validate_user_can_borrow` (L91) | Có | `test_borrow_br04_duplicate_book_rejected` |
| **BR-13** | `apps/circulation/services.py` › `borrow_direct` (L117) | Có | `test_borrow_br08_reading_room_only_rejected` |
| **BR-14** | `apps/circulation/services.py` › `borrow_direct` (L122-L129) | Có | `test_borrow_direct_success` |
| **BR-15** | `apps/circulation/services.py` › `borrow_direct` (L134) | Có | `test_borrow_br22_admin_applies_patron_policy` |
| **BR-16** | `apps/circulation/services.py` › `borrow_direct` (L137-L143) | Có | `test_borrow_direct_success` |
| **BR-17** | `apps/circulation/services.py` › `return_loan` (L279-L286) | Có | `test_return_br06_br13_overdue_fine_calculated` |
| **BR-18** | `apps/circulation/models.py` › `Loan` snapshot fields (L46-L51)<br>`apps/circulation/services.py` › `borrow_direct` (L152-L157) | Có | `test_borrow_direct_success` |
| **BR-19** | `apps/circulation/services.py` › `renew_loan` (L441) | Có | `test_renew_br05_success_and_limits` |
| **BR-20** | `apps/circulation/services.py` › `renew_loan` (L445) | Có | `test_renew_br05_success_and_limits` |
| **BR-21** | `apps/circulation/services.py` › `renew_loan` (L449) | Có | `test_renew_br05_success_and_limits` |
| **BR-22** | `apps/circulation/services.py` › `renew_loan` (L435-L463) | Có | `test_renew_br05_success_and_limits` |
| **BR-23** | `apps/reservations/services.py` › `create_reservation` (L85-L145) | Có | `test_create_reservation_ready_when_copy_available` |
| **BR-24** | `apps/reservations/services.py` › `create_reservation` (L147-L182) | Có | `test_create_reservation_pending_when_all_copies_borrowed` |
| **BR-25** | `apps/reservations/services.py` › `create_reservation` (L150) | Có | `test_create_reservation_pending_when_all_copies_borrowed` |
| **BR-26** | `apps/reservations/models.py` › `unique_pending_reservation_per_user_book` (L42)<br>`apps/reservations/services.py` › `create_reservation` (L65) | Có | `test_create_reservation_duplicate_rejected` |
| **BR-27** | `apps/reservations/services.py` › `create_reservation` (L79) | Có | `test_create_reservation_duplicate_rejected` |
| **BR-28** | `apps/circulation/services.py` › `process_reservation_queue_for_copy` (L491) | Có | `test_reservation_queue_promoted_on_return` |
| **BR-29** | `apps/reservations/services.py` › `cancel_reservation` (L233-L245) | Có | `test_cancel_ready_reservation_counts_noshow` |
| **BR-30** | `apps/reservations/services.py` › `expire_stale_reservations` (L337) | Có | `test_expire_reservations_cron` |
| **BR-31** | `apps/reservations/services.py` › `record_no_show_and_check_lockout` (L184) | Có | `test_noshow_lockout_after_3_strikes` |
| **BR-32** | `apps/circulation/services.py` › `return_loan` (L289-L311) | Có | `test_return_br06_br13_on_time_no_fine` |
| **BR-33** | `apps/circulation/services.py` › `return_loan` (L298-L307) | Có | `test_return_br06_br13_overdue_fine_calculated` |
| **BR-34** | `apps/circulation/services.py` › `return_loan` (L312-L365) | Có | `test_return_br15_damaged` |
| **BR-35** | `apps/circulation/services.py` › `return_loan` (L367-L404) | Có | `test_return_br07_br14_mark_lost` |
| **BR-36** | `apps/core/management/commands/auto_lost_loans.py` › `handle` (L26) | Có | `test_return_br07_br14_mark_lost` |
| **BR-37** | `apps/fines/services.py` › `collect_fine` (L21) | Có | `test_fine_partial_and_full_payment` |
| **BR-38** | `apps/fines/services.py` › `waive_fine` (L67)<br>`apps/fines/views.py` › `WaiveFineView` (L271) | Có | `test_fine_waive_requires_reason` |
| **BR-39** | `apps/accounts/services.py` › `check_and_suspend_user` (L197, L210) | Có | `test_borrow_br03_has_overdue_rejected` |
| **BR-40** | `apps/accounts/services.py` › `check_and_suspend_user` (L198, L216) | Có | `test_borrow_br03_has_unpaid_fine_rejected` |
| **BR-41** | `apps/accounts/services.py` › `check_and_suspend_user` (L255-L276)<br>`apps/fines/services.py` › `check_auto_unlock_user` (L8) | Có | `test_fine_partial_and_full_payment` |
| **BR-42** | `apps/circulation/models.py` › `unique_active_loan_per_copy` (L68)<br>`apps/circulation/services.py` › `borrow_direct` (L109) | Có | `test_borrow_br12_concurrency_race_condition` |
| **BR-43** | `apps/catalog/services.py` › `normalize_barcode` (L15)<br>`apps/catalog/services.py` › `generate_barcodes_for_category` (L21) | Có | `test_barcode_generation_format_and_sequence` |
| **BR-44** | `apps/catalog/services.py` › `delete_book` (L205-L265) | Có | `test_book_delete_with_active_loans_rejected`<br>`test_book_delete_with_physical_copies_rejected` |
| **BR-45** | `apps/catalog/views.py` › `CopyWithdrawView.post` (L295)<br>`apps/catalog/services.py` › `create_deaccession_batch` (L548) | Có | `test_catalog.py` (deaccession creation) |
| **BR-46** | `apps/catalog/services.py` › `approve_deaccession_batch` (L621-L626) | Có | `test_catalog.py` (maker-checker validation) |
| **BR-47** | `apps/catalog/services.py` › `approve_deaccession_batch` (L631-L645) | Có | `test_catalog.py` (legal validation) |
| **BR-48** | `apps/suggestions/views.py` › `MySuggestionsView.post` (L370-L383) | Có | `test_patron_create_suggestion` |
| **BR-49** | `apps/suggestions/views.py` › `MySuggestionsView.post` (L396-L415) | Có | `test_patron_create_suggestion` |
| **BR-50** | `apps/suggestions/views.py` › `MySuggestionsView.post` (L384-L389) | Có | `test_patron_create_suggestion` |
| **BR-51** | `apps/suggestions/views.py` › `ApproveSuggestionView.post` | Triển khai 1 phần | `test_admin_approve_suggestion` |
| **BR-52** | `apps/digital_library/views.py` › `DigitalDocumentWorkflowActionView.post` (L444-L454) | Có | `test_digital_document_ai_summary_api` |
| **BR-53** | `apps/digital_library/views.py` › `StartReadingSessionView.post` (L528-L650) | Có | `test_digital_document_ai_summary_api` |
| **BR-54** | `apps/fines/views.py` › `SepayWebhookView.post` (L350-L574) | Có | `test_sepay_webhook_single_fine_payment`<br>`test_sepay_webhook_pay_all_fines` |
| **BR-55** | `apps/audit/services.py` › `log_action` (L3)<br>`apps/audit/views.py` › `AuditLogListView.get` (L15) | Có | `test_reports.py` / `test_circulation.py` |

---

## A.2. TRUY VẾT YÊU CẦU CHỨC NĂNG (`FR`) VÀ USE CASE (`UC`)

| Mã FR / UC | Tên chức năng / Use Case | Tệp Controller / View Backend | Tệp Màn hình Frontend (TSX) | Kiểm thử tự động? |
| :---: | :--- | :--- | :--- | :---: |
| **FR-ACC-01 / UC-01** | Đăng nhập hệ thống | `apps/accounts/views.py` › `LoginView` | `frontend/src/pages/LoginPage.tsx` | Có (`test_auth.py`) |
| **FR-ACC-02** | Duy trì phiên làm việc | `apps/accounts/views.py` › `RefreshTokenView` | `frontend/src/lib/axios.ts` | Có (`test_auth.py`) |
| **FR-ACC-05 / UC-02** | Cấp thẻ bạn đọc mới | `apps/accounts/views.py` › `IssueStudentCardView` | `pages/admin/students/IssueStudentCardModal.tsx` | Có (`test_auth.py`) |
| **FR-ACC-06** | Gia hạn thẻ bạn đọc | `apps/accounts/views.py` › `UserCardExtendView` | `pages/admin/UsersManagementPage.tsx` | Có (`test_auth.py`) |
| **FR-ACC-07** | Khóa/Mở khóa thẻ | `apps/accounts/views.py` › `UserLockToggleView` | `pages/admin/UsersManagementPage.tsx` | Có (`test_auth.py`) |
| **FR-ACC-08 / UC-20** | Cấp quyền mượn ngoại lệ | `apps/circulation/views.py` › `BorrowOverrideReviewView` | `pages/admin/CirculationDeskPage.tsx` | Có (`test_circulation.py`) |
| **FR-CAT-01 / UC-03** | Tra cứu sách (OPAC) | `apps/catalog/views.py` › `BookSearchCatalogView` | `pages/BookSearchPage.tsx` | Có (`test_catalog.py`) |
| **FR-CAT-06** | Quản lý đầu sách | `apps/catalog/views.py` › `BookAdminCreateView` | `pages/admin/BooksManagementPage.tsx` | Có (`test_catalog.py`) |
| **FR-CAT-07** | Sinh mã vạch Code128 | `apps/catalog/views.py` › `BarcodeGenerationView` | `pages/admin/CopiesManagementPage.tsx` | Có (`test_catalog.py`) |
| **FR-CAT-09** | Nhập sách từ file CSV | `apps/catalog/views.py` › `BookCsvImportView` | `pages/admin/BooksManagementPage.tsx` | Có (`test_catalog.py`) |
| **FR-CAT-11** | Xóa hẳn đầu sách | `apps/catalog/views.py` › `BookAdminUpdateDeleteView` | `pages/admin/BooksManagementPage.tsx` | Có (`test_catalog.py`) |
| **FR-DEA-01 / UC-13** | Lập dự thảo thanh lý | `apps/catalog/views.py` › `DeaccessionBatchListCreateView`| `pages/admin/deaccession/DeaccessionModal.tsx` | Có (`test_catalog.py`) |
| **FR-DEA-03 / UC-14** | Phê duyệt thanh lý | `apps/catalog/views.py` › `ApproveDeaccessionBatchView` | `pages/admin/deaccession/DeaccessionApproveModal.tsx`| Có (`test_catalog.py`) |
| **FR-CIR-01 / UC-04** | Mượn sách trực tiếp | `apps/circulation/views.py` › `BatchCheckoutView` | `pages/admin/CirculationDeskPage.tsx` | Có (`test_circulation.py`) |
| **FR-CIR-02 / UC-05** | Mượn từ sách giữ đặt trước| `apps/circulation/views.py` › `BorrowFromReservationView`| `pages/admin/CirculationDeskPage.tsx` | Có (`test_circulation.py`) |
| **FR-CIR-03 / UC-06** | Trả sách & Đánh giá hỏng | `apps/circulation/views.py` › `ReturnLoanView` | `pages/admin/CirculationDeskPage.tsx` | Có (`test_circulation.py`) |
| **FR-REN-01 / UC-07** | Gia hạn sách trực tuyến | `apps/circulation/views.py` › `RenewLoanView` | `pages/patron/MyLoansPage.tsx` | Có (`test_circulation.py`) |
| **FR-RES-01 / UC-08** | Gửi yêu cầu đặt trước | `apps/reservations/views.py` › `CreateReservationView` | `pages/BookDetailPage.tsx` | Có (`test_reservations.py`) |
| **FR-RES-02** | Xác nhận sách đã ra quầy | `apps/reservations/views.py` › `ConfirmDeskPlacementView` | `pages/admin/AdminReservationsPage.tsx` | Có (`test_reservations.py`) |
| **FR-RES-03 / UC-09** | Hủy yêu cầu đặt trước | `apps/reservations/views.py` › `CancelReservationView` | `pages/patron/MyReservationsPage.tsx` | Có (`test_reservations.py`) |
| **FR-FIN-02 / UC-10** | Thu tiền phạt tiền mặt | `apps/fines/views.py` › `CollectFineView` | `pages/admin/FinesManagementPage.tsx` | Có (`test_circulation.py`) |
| **FR-FIN-04 / UC-11** | Nộp phạt SePay VietQR | `apps/fines/views.py` › `SepayWebhookView` | `pages/patron/MyFinesPage.tsx` | Có (`test_fines_webhook.py`) |
| **FR-FIN-05 / UC-12** | Miễn giảm tiền phạt | `apps/fines/views.py` › `WaiveFineView` | `pages/admin/FinesManagementPage.tsx` | Có (`test_circulation.py`) |
| **FR-SUG-02 / UC-15** | Gửi đề xuất mua sách | `apps/suggestions/views.py` › `MySuggestionsView` | `pages/patron/MySuggestionsPage.tsx` | Có (`test_suggestions.py`) |
| **FR-SUG-03 / UC-16** | Bình chọn nguyện vọng (+1)| `apps/suggestions/views.py` › `VoteSuggestionView` | `pages/patron/MySuggestionsPage.tsx` | Có (`test_suggestions.py`) |
| **FR-SUG-04 / UC-17** | Phê duyệt đề xuất mua (Triển khai một phần) | `apps/suggestions/views.py` › `ApproveSuggestionView` | `pages/admin/SuggestionsReviewPage.tsx` | Có (`test_suggestions.py`) |
| **FR-DIG-03 / UC-18** | Xuất bản học liệu số | `apps/digital_library/views.py` › `DigitalDocumentWorkflowActionView`| `pages/admin/digital/ApprovalRejectModal.tsx` | Có (`test_ai_summarizer.py`) |
| **FR-DIG-05 / UC-19** | Phiên đọc số có Watermark | `apps/digital_library/views.py` › `StartReadingSessionView` | `pages/digital/DigitalDocumentDetailPage.tsx` | Có (`test_ai_summarizer.py`) |
| **FR-REP-06 / UC-21** | Xuất báo cáo Excel | `apps/reports/views.py` › `ExportReportsExcelView` | `pages/admin/ReportsPage.tsx` | Có (`test_reports.py`) |
| **FR-AUD-02** | Xem nhật ký kiểm toán | `apps/audit/views.py` › `AuditLogListView` | `pages/admin/AuditLogsPage.tsx` | Có (`test_reports.py`) |
| **FR-CFG-01 / CFG-02**| Cấu hình tham số & chính sách| `apps/core/views.py` › `PolicyUpdateView` | `pages/admin/SystemSettingsPage.tsx` | Có (`test_health_and_docs.py`) |
