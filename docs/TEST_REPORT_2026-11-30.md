# Báo cáo kiểm thử và hoàn thiện UTH Library

- **Ngày kiểm thử:** 30/11/2026 (Asia/Ho_Chi_Minh)
- **Phạm vi:** Frontend React, Backend Django REST, phân quyền 4 vai trò, UTHie AI, cấu hình triển khai
- **Trạng thái kết luận:** Đạt các cổng kiểm thử tự động và production build

## 1. Kết quả tổng hợp

| Hạng mục | Kết quả | Bằng chứng |
|---|---:|---|
| Frontend unit/integration | **60/60 đạt** | 23 test files, Vitest |
| Backend unit/integration/API | **161/161 đạt** | Pytest + PostgreSQL test database |
| Bộ test AI chuyên biệt | **70/70 đạt** | Assistant + AI document summary |
| Production build | **Đạt** | TypeScript compile + Vite build |
| Django production security check | **Đạt** | Không còn `security.W*` |
| Migration | **Đạt** | Không có migration chưa chạy |
| Conflict marker | **Đạt** | Không còn `<<<<<<<`, `=======`, `>>>>>>>` |
| Git whitespace validation | **Đạt** | `git diff --check` không báo lỗi |

Tổng số test của 2 bộ chính: **221 test đạt**. Bộ 70 test AI là tập con chuyên biệt của backend và không cộng lại vào tổng số 221.

## 2. Ma trận vai trò

| Vai trò | Phạm vi đã kiểm tra |
|---|---|
| Quản trị viên | Dashboard, cấu hình hệ thống, người dùng, báo cáo, audit, kho sách, lưu thông, phạt, đặt trước, thư viện số, AI nghiệp vụ |
| Thủ thư | Quầy lưu thông, tra cứu bạn đọc, khóa/mở thẻ có lý do, mượn/trả/gia hạn, thu phạt, quản lý kho và AI nghiệp vụ |
| Giảng viên | Đăng nhập, chính sách 10 cuốn/30 ngày, tài liệu nghiên cứu, khoản mượn cá nhân, đặt trước, phạt, AI theo vai trò |
| Sinh viên | Đăng nhập/khôi phục mật khẩu, tra cứu, mượn/trả/gia hạn, đặt trước, phạt, đề xuất sách, thông báo, thư viện số và AI cá nhân |

Test phân quyền xác nhận:

- `admin`: được phép thao tác admin-only và staff.
- `librarian`: được phép thao tác staff, không được thay đổi cấu hình admin-only.
- `lecturer` và `student`: được phép dùng chức năng bạn đọc, bị chặn khỏi API staff/admin.
- Người chưa đăng nhập không được đọc bộ nhớ AI hoặc gửi tác vụ nghiệp vụ có quyền.

## 3. Phạm vi kiểm thử UTHie AI

- Phân loại hội thoại thường, thư viện, đời sống quanh cơ sở và nghiệp vụ thủ thư.
- Hiểu tiếng Việt có dấu, không dấu và viết tắt phổ biến như `ntn`, `ko`, `dc`.
- Tách chính sách sinh viên, giảng viên và nhân viên thư viện.
- Tra cứu sách, đề xuất tài liệu và không tự tạo yêu cầu mượn khi người dùng chỉ hỏi quy trình.
- Câu hỏi mượn, trả, gia hạn, quá hạn, phí phạt và trạng thái đặt trước.
- Truy vấn danh sách quá hạn, tài khoản bị khóa và số liệu vận hành dành cho staff.
- Bộ nhớ dài hạn tách theo tài khoản, giới hạn dung lượng, xóa được và không rò dữ liệu giữa người dùng.
- Fallback khi Gemini timeout/mất mạng; giới hạn thời gian và kích thước ngữ cảnh.
- Chuẩn hóa giọng văn tiếng Việt, loại JSON hành động thô và nội dung kỹ thuật khỏi câu trả lời hiển thị.
- Cache tóm tắt tài liệu số; lần gọi thứ hai dùng cache thay vì gọi AI lặp lại.
- Accessibility cho các nút điều khiển cửa sổ AI.
- Lịch sử chat tách theo tài khoản và tạo hội thoại mới sau đăng nhập.
- Đăng xuất rồi đăng nhập lại đúng cùng tài khoản vẫn tạo và chọn một cuộc trò chuyện mới; lịch sử cũ chỉ còn trong sidebar.

## 4. Các lỗi đã sửa trong đợt kiểm tra

1. Xóa conflict marker bị đưa trực tiếp lên GitHub trong frontend và assistant backend.
2. Sửa endpoint cấu hình QR từ `/system-config` sang `/system/config/public`.
3. Bổ sung dependency `xlsx` và `openpyxl` còn thiếu sau khi pull.
4. Sửa nhận diện câu hỏi mượn sách không dấu/viết tắt.
5. Sửa cache AI tự đánh dấu kết quả mới là dữ liệu cũ (`obj_gen_1`).
6. Giữ xác thực API key cho webhook SePay và cập nhật test đúng mô hình bảo mật.
7. Docker backend/cron sử dụng rõ `config.settings.prod`.
8. Bổ sung HTTPS/HSTS/proxy security defaults cho production.
9. Đăng ký Bearer JWT cho OpenAPI/Swagger.
10. Ngăn avatar local đã mất tiếp tục tạo request media 404; frontend dùng trạng thái fallback.
11. Bổ sung accessible name cho các nút icon chính của UTHie AI.
12. Bổ sung test đầy đủ route công khai, bạn đọc và staff.

## 5. Hiệu năng và đóng gói

- Các trang lớn đã được lazy-load theo route.
- AI Chat, PDF reader, camera scanner, báo cáo và thư viện số nằm ở chunk riêng.
- Main bundle gzip khoảng **139 KB**.
- AI Chat chunk gzip khoảng **74 KB**.
- PDF worker khoảng **1.09 MB**, chỉ phục vụ trình đọc tài liệu và không nằm trong main bundle.
- Cảnh báo `eval` đến từ `pdfjs-dist@3.11.174`, không phải mã ứng dụng. Cần đánh giá nâng phiên bản PDF.js trong một đợt riêng vì có nguy cơ thay đổi API worker/viewer.

## 6. Lệnh kiểm thử đã chạy

```powershell
cd frontend
npm.cmd test -- --run
npm.cmd run build

cd ..\backend
.\.venv\Scripts\python.exe -m pytest -q
.\.venv\Scripts\python.exe -m pytest apps\assistant\tests apps\digital_library\tests\test_ai_summarizer.py -q
.\.venv\Scripts\python.exe manage.py check --deploy --settings=config.settings.prod
.\.venv\Scripts\python.exe manage.py showmigrations

cd ..
git diff --check
```

## 7. Giới hạn và kiểm thử cần thực hiện tại môi trường triển khai thật

- Test Gemini bên ngoài dùng mock/fallback để ổn định và không tiêu hao API key. Trước khi phát hành cần chạy smoke test với API key thật và kiểm tra quota/latency.
- SePay đã kiểm tra payload, API key và idempotency bằng integration test; giao dịch ngân hàng thật cần sandbox hoặc một giao dịch giá trị nhỏ có đối soát.
- Chưa thể tự động xác minh email SMTP thật nếu chưa có máy chủ SMTP production.
- Cần smoke test thủ công Chrome/Edge trên máy tính và trình duyệt di động sau khi deploy domain HTTPS, đặc biệt camera barcode, in thẻ, in biên nhận và đọc PDF.
- Docker Compose hiện mặc định phục vụ HTTP local nên ghi đè SSL redirect/cookie secure. Khi triển khai domain thật phải bỏ các override HTTP và đặt reverse proxy HTTPS.

## 8. Tiêu chí phát hành

Code đủ điều kiện đưa lên môi trường staging khi:

1. Cấu hình secret thật qua biến môi trường, không dùng giá trị demo.
2. Domain HTTPS và `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `FRONTEND_URL` được đặt đúng.
3. Có `SEPAY_API_KEY`, SMTP và Gemini API key hợp lệ.
4. Thư mục media/backup được gắn volume bền vững.
5. Chạy lại toàn bộ lệnh ở mục 6 trên staging và thực hiện các smoke test ở mục 7.
