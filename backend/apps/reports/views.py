from django.http import HttpResponse
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from apps.accounts.permissions import IsAdminUserRole

from .services import (
    get_dashboard_summary,
    get_dashboard_action_items,
    get_top_borrowed_report,
    get_overdue_report,
    get_inventory_report,
    get_borrow_trends,
    get_monthly_circulation_stats,
    get_semester_circulation_stats,
    generate_circulation_excel_bytes,
)

class DashboardSummaryView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        data = get_dashboard_summary()
        return Response({'data': data}, status=status.HTTP_200_OK)

class DashboardActionItemsView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        data = get_dashboard_action_items()
        return Response({'data': data}, status=status.HTTP_200_OK)

class TopBorrowedReportView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        limit = int(request.query_params.get('limit', 10))
        data = get_top_borrowed_report(limit=limit)
        return Response({'data': data}, status=status.HTTP_200_OK)

class OverdueReportView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        data = get_overdue_report()
        return Response({'data': data}, status=status.HTTP_200_OK)

class InventoryReportView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        data = get_inventory_report()
        return Response({'data': data}, status=status.HTTP_200_OK)

class BorrowTrendsView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        days = int(request.query_params.get('days', 7))
        data = get_borrow_trends(days=days)
        return Response({'data': data}, status=status.HTTP_200_OK)


class CirculationPeriodReportsView(APIView):
    """
    API cung cấp số liệu lưu thông phân tích theo Tháng và theo Học kỳ
    phục vụ hiển thị biểu đồ và bảng dữ liệu trước khi xuất báo cáo.
    """
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        year_param = request.query_params.get('year')
        year = int(year_param) if year_param and year_param.isdigit() else None
        academic_year = request.query_params.get('academic_year')

        monthly = get_monthly_circulation_stats(year=year)
        semester = get_semester_circulation_stats(academic_year=academic_year)

        return Response({
            'year': year or timezone.localdate().year,
            'monthly': monthly,
            'semester': semester,
        }, status=status.HTTP_200_OK)


class ExportReportsExcelView(APIView):
    """
    API xuất báo cáo thống kê thư viện ra tập tin Excel (.xlsx) chuẩn UTH
    để nộp Ban Giám hiệu hoặc Phòng Đào tạo.
    """
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        report_type = request.query_params.get('type', 'master')
        year_param = request.query_params.get('year')
        year = int(year_param) if year_param and year_param.isdigit() else None

        user = request.user
        user_name = f"{getattr(user, 'full_name', '') or user.username} ({getattr(user, 'card_code', '') or 'ADMIN'})"

        excel_bytes = generate_circulation_excel_bytes(
            report_type=report_type,
            year=year,
            user_name=user_name,
        )

        today_str = timezone.localdate().strftime('%Y%m%d')
        filename_map = {
            'master': f"UTH_BaoCao_TongHop_LuuThong_{today_str}.xlsx",
            'monthly': f"UTH_BaoCao_LuuThong_TheoThang_{today_str}.xlsx",
            'semester': f"UTH_BaoCao_LuuThong_TheoHocKy_{today_str}.xlsx",
            'top_borrowed': f"UTH_BaoCao_TopSach_MuonNhieu_{today_str}.xlsx",
            'overdue': f"UTH_BaoCao_SachQuaHan_ThuHoi_{today_str}.xlsx",
            'inventory': f"UTH_BaoCao_KiemKe_KhoChuyenNganh_{today_str}.xlsx",
        }
        filename = filename_map.get(report_type, f"UTH_BaoCao_LuuThong_{today_str}.xlsx")

        response = HttpResponse(
            excel_bytes,
            content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )
        response['Content-Disposition'] = f'attachment; filename="{filename}"'
        response['Access-Control-Expose-Headers'] = 'Content-Disposition'
        return response


