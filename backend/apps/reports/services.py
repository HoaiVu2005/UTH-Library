from datetime import timedelta, date, datetime
import io
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from django.db.models import Count, Sum, F, Q
from django.utils import timezone

from apps.catalog.models import Book, Copy, Category
from apps.circulation.models import Loan
from apps.reservations.models import Reservation
from apps.fines.models import Fine, FinePayment
from apps.suggestions.models import Suggestion
from apps.accounts.models import User
from apps.core.enums import (
    CopyStatus,
    LoanStatus,
    ReservationStatus,
    FineStatus,
    SuggestionStatus,
)

def get_dashboard_summary():
    now = timezone.now()

    total_books = Book.objects.filter(deleted_at__isnull=True).count()
    total_copies = Copy.objects.count()
    available_copies = Copy.objects.filter(status=CopyStatus.AVAILABLE).count()
    borrowed_copies = Copy.objects.filter(status=CopyStatus.BORROWED).count()
    reserved_copies = Copy.objects.filter(status=CopyStatus.RESERVED_HOLD).count()
    damaged_lost_copies = Copy.objects.filter(status__in=[CopyStatus.DAMAGED, CopyStatus.LOST]).count()

    active_loans = Loan.objects.filter(status=LoanStatus.ACTIVE).count()
    overdue_loans = Loan.objects.filter(status=LoanStatus.ACTIVE, due_at__lt=now).count()

    unpaid_fines_agg = Fine.objects.filter(
        status__in=[FineStatus.UNPAID, FineStatus.PARTIAL]
    ).aggregate(
        total_debt=Sum(F('amount') - F('paid_amount'))
    )
    total_unpaid_fines = unpaid_fines_agg['total_debt'] or 0

    collected_fines_agg = Fine.objects.aggregate(total_collected=Sum('paid_amount'))
    total_collected_fines = collected_fines_agg['total_collected'] or 0

    student_loans = Loan.objects.filter(status=LoanStatus.ACTIVE, user__role='student').count()
    lecturer_loans = Loan.objects.filter(status=LoanStatus.ACTIVE, user__role='lecturer').count()
    total_lifetime_borrows = Loan.objects.count()

    pending_reservations = Reservation.objects.filter(status=ReservationStatus.PENDING).count()
    ready_reservations = Reservation.objects.filter(status=ReservationStatus.READY).count()
    pending_suggestions = Suggestion.objects.filter(status=SuggestionStatus.PENDING).count()

    # Activity today (since 00:00:00 today)
    start_of_today = now.replace(hour=0, minute=0, second=0, microsecond=0)
    today_reservations = Reservation.objects.filter(created_at__gte=start_of_today).count()
    today_pending_reservations = Reservation.objects.filter(created_at__gte=start_of_today, status=ReservationStatus.PENDING).count()
    today_suggestions = Suggestion.objects.filter(created_at__gte=start_of_today).count()
    today_pending_suggestions = Suggestion.objects.filter(created_at__gte=start_of_today, status=SuggestionStatus.PENDING).count()

    total_users = User.objects.filter(deleted_at__isnull=True).count()
    locked_users = User.objects.filter(is_locked=True, deleted_at__isnull=True).count()

    return {
        'total_books': total_books,
        'total_copies': total_copies,
        'available_copies': available_copies,
        'borrowed_copies': borrowed_copies,
        'reserved_copies': reserved_copies,
        'damaged_lost_copies': damaged_lost_copies,
        'active_loans': active_loans,
        'overdue_loans': overdue_loans,
        'total_unpaid_fines': total_unpaid_fines,
        'total_collected_fines': total_collected_fines,
        'student_loans': student_loans,
        'lecturer_loans': lecturer_loans,
        'total_lifetime_borrows': total_lifetime_borrows,
        'pending_reservations': pending_reservations,
        'ready_reservations': ready_reservations,
        'pending_suggestions': pending_suggestions,
        'today_reservations': today_reservations,
        'today_pending_reservations': today_pending_reservations,
        'today_suggestions': today_suggestions,
        'today_pending_suggestions': today_pending_suggestions,
        'total_users': total_users,
        'locked_users': locked_users,
    }

def get_dashboard_action_items():
    now = timezone.now()
    soon_threshold = now + timedelta(hours=24)

    # 1. Pending Suggestions
    pending_suggestions = list(
        Suggestion.objects.filter(status=SuggestionStatus.PENDING)
        .select_related('user')
        .order_by('-created_at')[:5]
        .values('id', 'book_title', 'user__full_name', 'created_at')
    )

    # 2. Ready Holds expiring within 24h
    expiring_holds = list(
        Reservation.objects.filter(
            status=ReservationStatus.READY,
            hold_expires_at__lte=soon_threshold,
            hold_expires_at__gt=now,
        )
        .select_related('user', 'book', 'copy')
        .order_by('hold_expires_at')[:5]
        .values('id', 'book__title', 'user__full_name', 'copy__barcode', 'hold_expires_at')
    )

    # 3. Severely Overdue Loans (> 7 days)
    severe_threshold = now - timedelta(days=7)
    severe_overdue = list(
        Loan.objects.filter(
            status=LoanStatus.ACTIVE,
            due_at__lte=severe_threshold,
        )
        .select_related('user', 'copy__book')
        .order_by('due_at')[:5]
        .values('id', 'copy__book__title', 'user__full_name', 'user__card_code', 'due_at')
    )

    return {
        'pending_suggestions': pending_suggestions,
        'expiring_holds': expiring_holds,
        'severe_overdue': severe_overdue,
    }

def get_top_borrowed_report(limit=10):
    top_books = (
        Loan.objects.values('book_id', 'book__title', 'book__isbn', 'book__category__name')
        .annotate(total_borrows=Count('id'))
        .order_by('-total_borrows')[:limit]
    )

    results = []
    for item in top_books:
        results.append({
            'book_id': item['book_id'],
            'title': item['book__title'],
            'isbn': item['book__isbn'] or '---',
            'category': item['book__category__name'] or 'Chung',
            'total_borrows': item['total_borrows'],
        })
    return results

def get_overdue_report():
    now = timezone.now()
    overdue_loans = (
        Loan.objects.filter(status=LoanStatus.ACTIVE, due_at__lt=now)
        .select_related('user', 'copy__book')
        .order_by('due_at')
    )

    results = []
    for loan in overdue_loans:
        days_late = loan.days_late
        est_fine = days_late * loan.fine_per_day_snapshot
        results.append({
            'loan_id': loan.id,
            'book_title': loan.copy.book.title,
            'barcode': loan.copy.barcode,
            'user_name': loan.user.full_name,
            'card_code': loan.user.card_code,
            'borrowed_at': loan.borrowed_at.isoformat(),
            'due_at': loan.due_at.isoformat(),
            'days_late': days_late,
            'estimated_fine': est_fine,
        })
    return results

def get_inventory_report():
    categories = Category.objects.all().order_by('name')
    results = []

    for cat in categories:
        copies = Copy.objects.filter(book__category=cat)
        total = copies.count()
        available = copies.filter(status=CopyStatus.AVAILABLE).count()
        borrowed = copies.filter(status=CopyStatus.BORROWED).count()
        reserved = copies.filter(status=CopyStatus.RESERVED_HOLD).count()
        damaged = copies.filter(status=CopyStatus.DAMAGED).count()
        lost = copies.filter(status=CopyStatus.LOST).count()
        withdrawn = copies.filter(status=CopyStatus.WITHDRAWN).count()

        results.append({
            'category_id': cat.id,
            'category_name': cat.name,
            'category_code': cat.code,
            'total_copies': total,
            'available': available,
            'borrowed': borrowed,
            'reserved': reserved,
            'damaged': damaged,
            'lost': lost,
            'withdrawn': withdrawn,
        })
    return results

def get_borrow_trends(days=7):
    today = timezone.localdate()
    results = []

    for i in range(days - 1, -1, -1):
        target_date = today - timedelta(days=i)
        borrows_count = Loan.objects.filter(borrowed_at__date=target_date).count()
        returns_count = Loan.objects.filter(returned_at__date=target_date).count()

        results.append({
            'date': target_date.strftime('%d/%m'),
            'borrows': borrows_count,
            'returns': returns_count,
        })
    return results


# ==============================================================================
# BÁO CÁO THỐNG KÊ LƯU THÔNG THEO THÁNG & HỌC KỲ (PHỤC VỤ XUẤT EXCEL / CSV)
# ==============================================================================

def get_monthly_circulation_stats(year: int = None) -> list:
    """
    Thống kê lưu thông mượn trả theo từng tháng trong năm (Tháng 1 - 12)
    cho Ban Giám hiệu và Phòng Đào tạo.
    """
    now = timezone.now()
    current_year = year or timezone.localdate().year
    results = []

    for m in range(1, 13):
        start_dt = timezone.make_aware(datetime(current_year, m, 1, 0, 0, 0))
        if m == 12:
            end_dt = timezone.make_aware(datetime(current_year + 1, 1, 1, 0, 0, 0))
        else:
            end_dt = timezone.make_aware(datetime(current_year, m + 1, 1, 0, 0, 0))

        borrows = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt).count()
        returns = Loan.objects.filter(returned_at__gte=start_dt, returned_at__lt=end_dt).count()
        student_borrows = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt, user__role='student').count()
        lecturer_borrows = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt, user__role='lecturer').count()
        overdue_loans = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt, status=LoanStatus.ACTIVE, due_at__lt=now).count()

        # Tiền phạt thu được trong tháng
        payment_agg = FinePayment.objects.filter(collected_at__gte=start_dt, collected_at__lt=end_dt).aggregate(total=Sum('amount'))
        fines_collected = payment_agg['total'] or 0
        if not fines_collected:
            fine_upd_agg = Fine.objects.filter(updated_at__gte=start_dt, updated_at__lt=end_dt, paid_amount__gt=0).aggregate(total=Sum('paid_amount'))
            fines_collected = fine_upd_agg['total'] or 0

        active_patrons = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt).values('user_id').distinct().count()
        return_rate = round((returns / borrows * 100), 1) if borrows > 0 else 100.0

        results.append({
            'month': m,
            'month_label': f"Tháng {m:02d}/{current_year}",
            'borrows': borrows,
            'returns': returns,
            'net_change': borrows - returns,
            'student_borrows': student_borrows,
            'lecturer_borrows': lecturer_borrows,
            'overdue_loans': overdue_loans,
            'return_rate': return_rate,
            'fines_collected': fines_collected,
            'active_patrons': active_patrons,
        })

    return results


def get_semester_circulation_stats(academic_year: str = None) -> list:
    """
    Thống kê lưu thông mượn trả theo từng học kỳ (HK1, HK2, HK Hè)
    theo quy chuẩn năm học UTH.
    """
    now = timezone.now()
    cur_year = timezone.localdate().year

    # Mặc định niên khóa gần nhất
    if not academic_year:
        if timezone.localdate().month >= 9:
            y1 = cur_year
            y2 = cur_year + 1
        else:
            y1 = cur_year - 1
            y2 = cur_year
    else:
        try:
            parts = academic_year.replace(' ', '').split('-')
            y1 = int(parts[0])
            y2 = int(parts[1])
        except Exception:
            y1 = cur_year - 1
            y2 = cur_year

    semesters_def = [
        {
            'key': 'hk1',
            'semester_name': f"Học kỳ 1 (Niên khóa {y1} - {y2})",
            'short_name': 'Học kỳ 1',
            'period_label': f"01/09/{y1} – 31/01/{y2}",
            'start_date': date(y1, 9, 1),
            'end_date': date(y2, 2, 1),
        },
        {
            'key': 'hk2',
            'semester_name': f"Học kỳ 2 (Niên khóa {y1} - {y2})",
            'short_name': 'Học kỳ 2',
            'period_label': f"01/02/{y2} – 30/06/{y2}",
            'start_date': date(y2, 2, 1),
            'end_date': date(y2, 7, 1),
        },
        {
            'key': 'hk_summer',
            'semester_name': f"Học kỳ hè (Niên khóa {y1} - {y2})",
            'short_name': 'Học kỳ hè',
            'period_label': f"01/07/{y2} – 31/08/{y2}",
            'start_date': date(y2, 7, 1),
            'end_date': date(y2, 9, 1),
        },
    ]

    results = []
    for sem in semesters_def:
        start_dt = timezone.make_aware(datetime.combine(sem['start_date'], datetime.min.time()))
        end_dt = timezone.make_aware(datetime.combine(sem['end_date'], datetime.min.time()))

        borrows = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt).count()
        returns = Loan.objects.filter(returned_at__gte=start_dt, returned_at__lt=end_dt).count()
        student_borrows = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt, user__role='student').count()
        lecturer_borrows = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt, user__role='lecturer').count()
        overdue_loans = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt, status=LoanStatus.ACTIVE, due_at__lt=now).count()

        # Tiền phạt thu được trong kỳ
        payment_agg = FinePayment.objects.filter(collected_at__gte=start_dt, collected_at__lt=end_dt).aggregate(total=Sum('amount'))
        fines_collected = payment_agg['total'] or 0
        if not fines_collected:
            fine_upd_agg = Fine.objects.filter(updated_at__gte=start_dt, updated_at__lt=end_dt, paid_amount__gt=0).aggregate(total=Sum('paid_amount'))
            fines_collected = fine_upd_agg['total'] or 0

        active_patrons = Loan.objects.filter(borrowed_at__gte=start_dt, borrowed_at__lt=end_dt).values('user_id').distinct().count()
        return_rate = round((returns / borrows * 100), 1) if borrows > 0 else 100.0
        overdue_rate = round((overdue_loans / borrows * 100), 1) if borrows > 0 else 0.0

        results.append({
            'semester_key': sem['key'],
            'semester_name': sem['semester_name'],
            'short_name': sem['short_name'],
            'period_label': sem['period_label'],
            'total_borrows': borrows,
            'total_returns': returns,
            'student_borrows': student_borrows,
            'lecturer_borrows': lecturer_borrows,
            'overdue_loans': overdue_loans,
            'overdue_rate': overdue_rate,
            'return_rate': return_rate,
            'fines_collected': fines_collected,
            'active_patrons': active_patrons,
        })

    return results


def generate_circulation_excel_bytes(
    report_type: str = 'master',
    year: int = None,
    user_name: str = 'Quản trị viên Thư viện UTH'
) -> bytes:
    """
    Sinh tập tin bảng tính Microsoft Excel (.xlsx) chuẩn nghiệp vụ UTH.
    Thiết kế định dạng nhận diện thương hiệu Teal UTH (#008B8B), phân chia nhiều sheet
    phục vụ nộp báo cáo cho Ban Giám hiệu hoặc Phòng Đào tạo.
    """
    today_date = timezone.localdate()
    today_str = today_date.strftime('%d/%m/%Y')
    current_year = year or today_date.year

    wb = openpyxl.Workbook()
    wb.remove(wb.active)  # Xóa sheet mặc định rỗng

    # --------------------------------------------------------------------------
    # THƯ VIỆN STYLES CHUẨN DOANH NGHIỆP & BỘ NHẬN DIỆN UTH
    # --------------------------------------------------------------------------
    font_org = Font(name='Segoe UI', size=11, bold=True, color='006F70')
    font_title = Font(name='Segoe UI', size=14, bold=True, color='008B8B')
    font_subtitle = Font(name='Segoe UI', size=9.5, italic=True, color='64748B')
    font_header = Font(name='Segoe UI', size=10, bold=True, color='FFFFFF')
    font_data = Font(name='Segoe UI', size=9.5, color='1E293B')
    font_data_bold = Font(name='Segoe UI', size=9.5, bold=True, color='1E293B')
    font_total = Font(name='Segoe UI', size=10, bold=True, color='006F70')
    font_sig_title = Font(name='Segoe UI', size=10, bold=True, color='1E293B')
    font_sig_sub = Font(name='Segoe UI', size=9, italic=True, color='64748B')
    font_sig_name = Font(name='Segoe UI', size=10, bold=True, color='006F70')

    fill_header = PatternFill(start_color='008B8B', end_color='008B8B', fill_type='solid')
    fill_header_red = PatternFill(start_color='DC2626', end_color='DC2626', fill_type='solid')
    fill_zebra = PatternFill(start_color='F8FAFC', end_color='F8FAFC', fill_type='solid')
    fill_total = PatternFill(start_color='E6F4F3', end_color='E6F4F3', fill_type='solid')

    align_center = Alignment(horizontal='center', vertical='center', wrap_text=True)
    align_left = Alignment(horizontal='left', vertical='center', wrap_text=True)
    align_right = Alignment(horizontal='right', vertical='center')

    border_cell = Border(
        left=Side(style='thin', color='E2E8F0'),
        right=Side(style='thin', color='E2E8F0'),
        top=Side(style='thin', color='E2E8F0'),
        bottom=Side(style='thin', color='E2E8F0')
    )
    border_total = Border(
        left=Side(style='thin', color='E2E8F0'),
        right=Side(style='thin', color='E2E8F0'),
        top=Side(style='thin', color='008B8B'),
        bottom=Side(style='double', color='008B8B')
    )

    def apply_sheet_banner(ws, title_text: str, total_cols: int, accent_red: bool = False):
        """Tạo khối tiêu đề hành chính merge cells, căn giữa chuẩn đẹp."""
        ws.views.sheetView[0].showGridLines = True

        # Dòng 1: Tên Trường
        ws.row_dimensions[1].height = 24
        ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=total_cols)
        c1 = ws.cell(row=1, column=1, value='TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM (UTH)')
        c1.font = font_org
        c1.alignment = align_center

        # Dòng 2: Tên Báo Cáo
        ws.row_dimensions[2].height = 32
        ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=total_cols)
        c2 = ws.cell(row=2, column=1, value=title_text)
        c2.font = Font(name='Segoe UI', size=14, bold=True, color='DC2626' if accent_red else '008B8B')
        c2.alignment = align_center

        # Dòng 3: Thông tin phê duyệt
        ws.row_dimensions[3].height = 22
        ws.merge_cells(start_row=3, start_column=1, end_row=3, end_column=total_cols)
        sub_info = f"Đơn vị tiếp nhận: Ban Giám hiệu & Phòng Đào tạo | Ngày xuất báo cáo: {today_str} | Người lập: {user_name}"
        c3 = ws.cell(row=3, column=1, value=sub_info)
        c3.font = font_subtitle
        c3.alignment = align_center

        # Dòng 4: Dòng đệm
        ws.row_dimensions[4].height = 12

    def apply_sheet_signature(ws, last_row: int, total_cols: int):
        """Tạo khối chữ ký 3 bên chuẩn văn bản hành chính UTH."""
        sig_date_row = last_row + 2
        ws.row_dimensions[sig_date_row].height = 22
        c_date = ws.cell(
            row=sig_date_row,
            column=total_cols,
            value=f"TP. Hồ Chí Minh, ngày {today_date.day:02d} tháng {today_date.month:02d} năm {today_date.year}"
        )
        c_date.font = Font(name='Segoe UI', size=9.5, italic=True, color='475569')
        c_date.alignment = Alignment(horizontal='right', vertical='center')

        # Dòng tiêu đề chức vụ
        sig_title_row = sig_date_row + 1
        ws.row_dimensions[sig_title_row].height = 24

        # 1. Người lập báo cáo
        c_p = ws.cell(row=sig_title_row, column=2, value="NGƯỜI LẬP BÁO CÁO")
        c_p.font = font_sig_title
        c_p.alignment = align_center
        c_p_sub = ws.cell(row=sig_title_row + 1, column=2, value="(Ký và ghi rõ họ tên)")
        c_p_sub.font = font_sig_sub
        c_p_sub.alignment = align_center

        # 2. Thủ thư trưởng quầy
        mid_col = max(4, total_cols // 2)
        c_l = ws.cell(row=sig_title_row, column=mid_col, value="THỦ THƯ TRƯỞNG QUẦY")
        c_l.font = font_sig_title
        c_l.alignment = align_center
        c_l_sub = ws.cell(row=sig_title_row + 1, column=mid_col, value="(Ký và ghi rõ họ tên)")
        c_l_sub.font = font_sig_sub
        c_l_sub.alignment = align_center

        # 3. Ban Giám hiệu / Phòng Đào tạo
        right_col = total_cols - 1 if total_cols > 4 else total_cols
        c_a = ws.cell(row=sig_title_row, column=right_col, value="BAN GIÁM HIỆU / PHÒNG ĐÀO TẠO")
        c_a.font = font_sig_title
        c_a.alignment = align_center
        c_a_sub = ws.cell(row=sig_title_row + 1, column=right_col, value="(Ký tên và đóng dấu)")
        c_a_sub.font = font_sig_sub
        c_a_sub.alignment = align_center

        ws.row_dimensions[sig_title_row + 1].height = 18

        # Họ tên người lập ở dưới
        name_row = sig_title_row + 5
        ws.row_dimensions[name_row].height = 24
        c_name = ws.cell(row=name_row, column=2, value=user_name)
        c_name.font = font_sig_name
        c_name.alignment = align_center

    def format_column_widths(ws, data_start_row: int, data_end_row: int, min_widths: dict):
        """
        Tính toán độ rộng cột thông minh:
        - Bỏ qua dòng 1..4 (tiêu đề đã merge) để Cột A (STT) không bị phình to!
        - Cột A (STT) luôn cố định 7-8 ký tự.
        - Các cột khác tự động co giãn vừa vặn.
        """
        for col_idx, col in enumerate(ws.iter_cols(min_row=data_start_row, max_row=data_end_row), start=1):
            col_letter = get_column_letter(col_idx)
            if col_idx == 1:
                ws.column_dimensions[col_letter].width = 7.5
                continue

            max_len = 0
            for cell in col:
                val = str(cell.value or '')
                if val:
                    # Nếu có ngắt dòng \n, chỉ lấy dòng dài nhất
                    lines = val.split('\n')
                    max_len = max(max_len, max(len(ln) for ln in lines))

            target_min = min_widths.get(col_idx, 14)
            computed_w = min(max_len + 4, 48)
            ws.column_dimensions[col_letter].width = max(computed_w, target_min)

    # --------------------------------------------------------------------------
    # SHEET 1: THỐNG KÊ LƯU THÔNG THEO THÁNG
    # --------------------------------------------------------------------------
    if report_type in ['master', 'monthly']:
        ws1 = wb.create_sheet(title='LuuThong_TheoThang')
        headers_m = [
            'STT', 'Tháng / Năm', 'Lượt mượn mới (lượt)', 'Lượt trả sách (lượt)',
            'Chênh lệch (Mượn - Trả)', 'Sinh viên mượn (lượt)', 'Giảng viên mượn (lượt)',
            'Sách quá hạn (cuốn)', 'Tỷ lệ hoàn trả (%)', 'Tiền phạt thu được (VNĐ)', 'Bạn đọc tích cực (người)'
        ]
        apply_sheet_banner(ws1, f'BÁO CÁO THỐNG KÊ LƯU THÔNG MƯỢN TRẢ THEO TỪNG THÁNG — NĂM {current_year}', len(headers_m))

        # Header bảng (Dòng 5)
        ws1.append(headers_m)
        h_row = 5
        ws1.row_dimensions[h_row].height = 32
        for col_idx in range(1, len(headers_m) + 1):
            cell = ws1.cell(row=h_row, column=col_idx)
            cell.font = font_header
            cell.fill = fill_header
            cell.alignment = align_center
            cell.border = border_cell

        monthly_data = get_monthly_circulation_stats(year=current_year)
        total_borrows = 0
        total_returns = 0
        total_sv = 0
        total_gv = 0
        total_overdue = 0
        total_fines = 0

        for idx, row in enumerate(monthly_data, 1):
            cur_r = h_row + idx
            r_vals = [
                idx,
                row['month_label'],
                row['borrows'],
                row['returns'],
                row['net_change'],
                row['student_borrows'],
                row['lecturer_borrows'],
                row['overdue_loans'],
                f"{row['return_rate']}%",
                row['fines_collected'],
                row['active_patrons'],
            ]
            ws1.append(r_vals)
            total_borrows += row['borrows']
            total_returns += row['returns']
            total_sv += row['student_borrows']
            total_gv += row['lecturer_borrows']
            total_overdue += row['overdue_loans']
            total_fines += row['fines_collected']

            for c_idx in range(1, len(r_vals) + 1):
                c = ws1.cell(row=cur_r, column=c_idx)
                c.font = font_data
                c.border = border_cell
                if idx % 2 == 0:
                    c.fill = fill_zebra
                if c_idx in [1, 2, 9]:
                    c.alignment = align_center
                elif c_idx == 10:
                    c.alignment = align_right
                    c.number_format = '#,##0'
                else:
                    c.alignment = align_right
                    c.number_format = '#,##0'
            ws1.row_dimensions[cur_r].height = 22

        # Dòng tổng cộng
        tot_r = h_row + len(monthly_data) + 1
        overall_ret_rate = round((total_returns / total_borrows * 100), 1) if total_borrows > 0 else 100.0
        tot_vals = [
            'TỔNG', f'Cả năm {current_year}', total_borrows, total_returns,
            total_borrows - total_returns, total_sv, total_gv, total_overdue,
            f"{overall_ret_rate}%", total_fines, '—'
        ]
        ws1.append(tot_vals)
        for c_idx in range(1, len(tot_vals) + 1):
            c = ws1.cell(row=tot_r, column=c_idx)
            c.font = font_total
            c.fill = fill_total
            c.border = border_total
            if c_idx in [1, 2, 9, 11]:
                c.alignment = align_center
            elif c_idx == 10:
                c.alignment = align_right
                c.number_format = '#,##0'
            else:
                c.alignment = align_right
                c.number_format = '#,##0'
        ws1.row_dimensions[tot_r].height = 26

        # Căn chỉnh độ rộng cột chuẩn
        format_column_widths(
            ws1,
            data_start_row=h_row,
            data_end_row=tot_r,
            min_widths={2: 18, 3: 16, 4: 16, 5: 16, 6: 15, 7: 15, 8: 14, 9: 14, 10: 20, 11: 16}
        )

        # Chữ ký hành chính
        apply_sheet_signature(ws1, tot_r, len(headers_m))

    # --------------------------------------------------------------------------
    # SHEET 2: THỐNG KÊ LƯU THÔNG THEO HỌC KỲ
    # --------------------------------------------------------------------------
    if report_type in ['master', 'semester']:
        ws2 = wb.create_sheet(title='LuuThong_TheoHocKy')
        headers_s = [
            'STT', 'Học kỳ đào tạo', 'Giai đoạn áp dụng', 'Tổng lượt mượn (lượt)',
            'Tổng lượt trả (lượt)', 'Sinh viên mượn (lượt)', 'Giảng viên mượn (lượt)',
            'Sách quá hạn (cuốn)', 'Tỷ lệ quá hạn (%)', 'Tỷ lệ hoàn trả (%)', 'Tiền phạt thu được (VNĐ)'
        ]
        apply_sheet_banner(ws2, 'BÁO CÁO THỐNG KÊ LƯU THÔNG THEO TỪNG HỌC KỲ ĐÀO TẠO UTH', len(headers_s))

        ws2.append(headers_s)
        h_row_s = 5
        ws2.row_dimensions[h_row_s].height = 32
        for col_idx in range(1, len(headers_s) + 1):
            cell = ws2.cell(row=h_row_s, column=col_idx)
            cell.font = font_header
            cell.fill = fill_header
            cell.alignment = align_center
            cell.border = border_cell

        semester_data = get_semester_circulation_stats()
        s_tot_borrows = 0
        s_tot_returns = 0
        s_tot_sv = 0
        s_tot_gv = 0
        s_tot_overdue = 0
        s_tot_fines = 0

        for idx, row in enumerate(semester_data, 1):
            cur_r = h_row_s + idx
            r_vals = [
                idx,
                row['semester_name'],
                row['period_label'],
                row['total_borrows'],
                row['total_returns'],
                row['student_borrows'],
                row['lecturer_borrows'],
                row['overdue_loans'],
                f"{row['overdue_rate']}%",
                f"{row['return_rate']}%",
                row['fines_collected'],
            ]
            ws2.append(r_vals)
            s_tot_borrows += row['total_borrows']
            s_tot_returns += row['total_returns']
            s_tot_sv += row['student_borrows']
            s_tot_gv += row['lecturer_borrows']
            s_tot_overdue += row['overdue_loans']
            s_tot_fines += row['fines_collected']

            for c_idx in range(1, len(r_vals) + 1):
                c = ws2.cell(row=cur_r, column=c_idx)
                c.font = font_data
                c.border = border_cell
                if idx % 2 == 0:
                    c.fill = fill_zebra
                if c_idx in [1, 3, 9, 10]:
                    c.alignment = align_center
                elif c_idx == 2:
                    c.alignment = align_left
                elif c_idx == 11:
                    c.alignment = align_right
                    c.number_format = '#,##0'
                else:
                    c.alignment = align_right
                    c.number_format = '#,##0'
            ws2.row_dimensions[cur_r].height = 22

        tot_r_s = h_row_s + len(semester_data) + 1
        s_ret_rate = round((s_tot_returns / s_tot_borrows * 100), 1) if s_tot_borrows > 0 else 100.0
        s_ovd_rate = round((s_tot_overdue / s_tot_borrows * 100), 1) if s_tot_borrows > 0 else 0.0
        tot_vals_s = [
            'TỔNG', 'Toàn bộ năm học', 'Cả niên khóa', s_tot_borrows, s_tot_returns,
            s_tot_sv, s_tot_gv, s_tot_overdue, f"{s_ovd_rate}%", f"{s_ret_rate}%", s_tot_fines
        ]
        ws2.append(tot_vals_s)
        for c_idx in range(1, len(tot_vals_s) + 1):
            c = ws2.cell(row=tot_r_s, column=c_idx)
            c.font = font_total
            c.fill = fill_total
            c.border = border_total
            if c_idx in [1, 2, 3, 9, 10]:
                c.alignment = align_center
            elif c_idx == 11:
                c.alignment = align_right
                c.number_format = '#,##0'
            else:
                c.alignment = align_right
                c.number_format = '#,##0'
        ws2.row_dimensions[tot_r_s].height = 26

        format_column_widths(
            ws2,
            data_start_row=h_row_s,
            data_end_row=tot_r_s,
            min_widths={2: 30, 3: 24, 4: 16, 5: 16, 6: 15, 7: 15, 8: 14, 9: 14, 10: 14, 11: 20}
        )

        apply_sheet_signature(ws2, tot_r_s, len(headers_s))

    # --------------------------------------------------------------------------
    # SHEET 3: TOP SÁCH MƯỢN NHIỀU
    # --------------------------------------------------------------------------
    if report_type in ['master', 'top_borrowed']:
        ws3 = wb.create_sheet(title='Top_Sach_MuonNhieu')
        top_headers = ['Thứ hạng', 'Mã sách ID', 'Tên đầu sách', 'Chuyên ngành đào tạo', 'Mã ISBN', 'Tổng lượt mượn (lượt)']
        apply_sheet_banner(ws3, 'BÁO CÁO TOP ĐẦU SÁCH CÓ TẦN SUẤT MƯỢN CAO NHẤT UTH', len(top_headers))

        ws3.append(top_headers)
        h_row_3 = 5
        ws3.row_dimensions[h_row_3].height = 32
        for col_idx in range(1, len(top_headers) + 1):
            cell = ws3.cell(row=h_row_3, column=col_idx)
            cell.font = font_header
            cell.fill = fill_header
            cell.alignment = align_center
            cell.border = border_cell

        top_books = get_top_borrowed_report(limit=50)
        for idx, b in enumerate(top_books, 1):
            cur_r = h_row_3 + idx
            r_vals = [idx, b['book_id'], b['title'], b['category'], b['isbn'], b['total_borrows']]
            ws3.append(r_vals)
            for c_idx in range(1, len(r_vals) + 1):
                c = ws3.cell(row=cur_r, column=c_idx)
                c.font = font_data
                c.border = border_cell
                if idx % 2 == 0:
                    c.fill = fill_zebra
                if c_idx in [1, 2, 5]:
                    c.alignment = align_center
                elif c_idx == 6:
                    c.alignment = align_right
                    c.number_format = '#,##0'
                else:
                    c.alignment = align_left
            ws3.row_dimensions[cur_r].height = 22

        last_r3 = h_row_3 + len(top_books)
        format_column_widths(
            ws3,
            data_start_row=h_row_3,
            data_end_row=last_r3,
            min_widths={1: 8, 2: 12, 3: 35, 4: 25, 5: 18, 6: 18}
        )
        apply_sheet_signature(ws3, last_r3, len(top_headers))

    # --------------------------------------------------------------------------
    # SHEET 4: SÁCH QUÁ HẠN THU HỒI
    # --------------------------------------------------------------------------
    if report_type in ['master', 'overdue']:
        ws4 = wb.create_sheet(title='Sach_QuaHan_ThuHoi')
        ov_headers = ['STT', 'Mã phiếu', 'Tên đầu sách', 'Mã vạch bản sao', 'Họ tên bạn đọc', 'Mã thẻ / MSSV', 'Hạn trả', 'Số ngày trễ (ngày)', 'Phí phạt ước tính (VNĐ)']
        apply_sheet_banner(ws4, 'BÁO CÁO DANH SÁCH BẠN ĐỌC & TÀI LIỆU QUÁ HẠN CẦN THU HỒI', len(ov_headers), accent_red=True)

        ws4.append(ov_headers)
        h_row_4 = 5
        ws4.row_dimensions[h_row_4].height = 32
        for col_idx in range(1, len(ov_headers) + 1):
            cell = ws4.cell(row=h_row_4, column=col_idx)
            cell.font = font_header
            cell.fill = fill_header_red
            cell.alignment = align_center
            cell.border = border_cell

        overdue_data = get_overdue_report()
        for idx, ov in enumerate(overdue_data, 1):
            cur_r = h_row_4 + idx
            r_vals = [
                idx,
                ov['loan_id'],
                ov['book_title'],
                ov['barcode'],
                ov['user_name'],
                ov['card_code'],
                ov['due_at'][:10],
                ov['days_late'],
                ov['estimated_fine'],
            ]
            ws4.append(r_vals)
            for c_idx in range(1, len(r_vals) + 1):
                c = ws4.cell(row=cur_r, column=c_idx)
                c.font = font_data
                c.border = border_cell
                if idx % 2 == 0:
                    c.fill = fill_zebra
                if c_idx in [1, 2, 4, 6, 7]:
                    c.alignment = align_center
                elif c_idx in [8, 9]:
                    c.alignment = align_right
                    c.number_format = '#,##0'
                else:
                    c.alignment = align_left
            ws4.row_dimensions[cur_r].height = 22

        last_r4 = h_row_4 + len(overdue_data)
        format_column_widths(
            ws4,
            data_start_row=h_row_4,
            data_end_row=last_r4,
            min_widths={1: 8, 2: 12, 3: 32, 4: 16, 5: 22, 6: 15, 7: 14, 8: 15, 9: 20}
        )
        apply_sheet_signature(ws4, last_r4, len(ov_headers))

    # --------------------------------------------------------------------------
    # SHEET 5: KIỂM KÊ KHO CHUYÊN NGÀNH
    # --------------------------------------------------------------------------
    if report_type in ['master', 'inventory']:
        ws5 = wb.create_sheet(title='KiemKe_KhoChuyenNganh')
        inv_headers = ['STT', 'Mã ngành', 'Tên chuyên ngành đào tạo', 'Tổng bản sao', 'Sẵn sàng mượn', 'Đang lưu thông', 'Chờ nhận sách', 'Hư hỏng', 'Báo mất', 'Đã thanh lý']
        apply_sheet_banner(ws5, 'BÁO CÁO KIỂM KÊ HIỆN TRẠNG KHO SÁCH THEO CHUYÊN NGÀNH UTH', len(inv_headers))

        ws5.append(inv_headers)
        h_row_5 = 5
        ws5.row_dimensions[h_row_5].height = 32
        for col_idx in range(1, len(inv_headers) + 1):
            cell = ws5.cell(row=h_row_5, column=col_idx)
            cell.font = font_header
            cell.fill = fill_header
            cell.alignment = align_center
            cell.border = border_cell

        inventory_data = get_inventory_report()
        for idx, inv in enumerate(inventory_data, 1):
            cur_r = h_row_5 + idx
            r_vals = [
                idx,
                inv['category_code'],
                inv['category_name'],
                inv['total_copies'],
                inv['available'],
                inv['borrowed'],
                inv['reserved'],
                inv['damaged'],
                inv['lost'],
                inv['withdrawn'],
            ]
            ws5.append(r_vals)
            for c_idx in range(1, len(r_vals) + 1):
                c = ws5.cell(row=cur_r, column=c_idx)
                c.font = font_data
                c.border = border_cell
                if idx % 2 == 0:
                    c.fill = fill_zebra
                if c_idx in [1, 2]:
                    c.alignment = align_center
                elif c_idx == 3:
                    c.alignment = align_left
                else:
                    c.alignment = align_right
                    c.number_format = '#,##0'
            ws5.row_dimensions[cur_r].height = 22

        last_r5 = h_row_5 + len(inventory_data)
        format_column_widths(
            ws5,
            data_start_row=h_row_5,
            data_end_row=last_r5,
            min_widths={1: 8, 2: 14, 3: 32, 4: 14, 5: 14, 6: 14, 7: 14, 8: 12, 9: 12, 10: 12}
        )
        apply_sheet_signature(ws5, last_r5, len(inv_headers))

    # Xuất ra Bytes hoàn chỉnh
    output = io.BytesIO()
    wb.save(output)
    return output.getvalue()


