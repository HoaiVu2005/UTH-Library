# PHỤ LỤC A: BẢNG TRUY VẾT YÊU CẦU VÀ MÃ NGUỒN (TRACEABILITY MATRIX)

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
