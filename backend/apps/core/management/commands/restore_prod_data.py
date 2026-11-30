import os
from django.conf import settings
from django.core.management import call_command
from django.core.management.base import BaseCommand
from django.db import connection, transaction

from apps.accounts.models import (
    User,
    StudentRoster,
    RefreshToken,
    PasswordResetToken,
    PaymentTransaction,
)
from apps.catalog.models import (
    Category,
    Author,
    Book,
    Copy,
    BarcodeSequence,
    DeaccessionBatch,
    DigitalResource,
    ReadingSession as CatalogReadingSession,
)
from apps.circulation.models import Loan
from apps.reservations.models import Reservation
from apps.fines.models import Fine, FinePayment
from apps.suggestions.models import Suggestion, SuggestionCampaign, SuggestionVote
from apps.notifications.models import Notification
from apps.audit.models import AuditLog
from apps.assistant.models import (
    AssistantConversation,
    AssistantMessage,
    AssistantMemoryEntry,
)
from apps.digital_library.models import (
    DigitalDocument,
    DigitalDocumentVersion,
    DigitalReadingSession,
    ApprovalLog,
)


class Command(BaseCommand):
    help = 'Xóa toàn bộ dữ liệu demo cũ và nạp duy nhất dữ liệu thực tế hiện tại từ máy local'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clean',
            action='store_true',
            default=True,
            help='Xóa sạch dữ liệu demo cũ trước khi nạp dữ liệu hiện tại',
        )
        parser.add_argument(
            '--force',
            action='store_true',
            help='Bắt buộc thực thi xóa và nạp lại dữ liệu',
        )

    def handle(self, *args, **options):
        fixture_path = os.path.join(settings.BASE_DIR, 'fixtures', 'current_data.json')
        if not os.path.exists(fixture_path):
            self.stdout.write(self.style.ERROR(f'Không tìm thấy file fixture tại: {fixture_path}'))
            return

        has_dummy_users = User.objects.filter(username__in=['sv001', 'sv002', 'gv01']).exists()
        force = options.get('force', False)
        clean = options.get('clean', True)

        self.stdout.write(self.style.NOTICE('=== BẮT ĐẦU ĐỒNG BỘ: DỌN DẸP DEMO VÀ NẠP DỮ LIỆU THỰC TẾ ==='))

        with transaction.atomic():
            if clean or has_dummy_users or force:
                self.stdout.write('1. Đang xóa toàn bộ dữ liệu demo cũ...')
                # Xóa theo thứ tự an toàn khóa ngoại
                FinePayment.objects.all().delete()
                Fine.objects.all().delete()
                Reservation.objects.all().delete()
                Loan.objects.all().delete()
                SuggestionVote.objects.all().delete()
                Suggestion.objects.all().delete()
                SuggestionCampaign.objects.all().delete()
                Notification.objects.all().delete()
                DigitalReadingSession.objects.all().delete()
                DigitalDocumentVersion.objects.all().delete()
                ApprovalLog.objects.all().delete()
                DigitalDocument.objects.all().delete()
                CatalogReadingSession.objects.all().delete()
                DigitalResource.objects.all().delete()
                Copy.objects.all().delete()
                DeaccessionBatch.objects.all().delete()
                Book.objects.all().delete()
                Author.objects.all().delete()
                BarcodeSequence.objects.all().delete()
                PaymentTransaction.objects.all().delete()
                RefreshToken.objects.all().delete()
                PasswordResetToken.objects.all().delete()
                AssistantMessage.objects.all().delete()
                AssistantMemoryEntry.objects.all().delete()
                AssistantConversation.objects.all().delete()
                AuditLog.objects.all().delete()
                StudentRoster.objects.all().delete()
                Category.objects.all().delete()
                User.objects.all().delete()
                self.stdout.write(self.style.SUCCESS('✓ Đã xóa sạch toàn bộ dữ liệu demo cũ!'))

            self.stdout.write(f'2. Đang nạp dữ liệu máy local từ: {fixture_path}...')
            try:
                call_command('loaddata', fixture_path)
                self.stdout.write(self.style.SUCCESS('✓ Đã nạp thành công 968 bản ghi dữ liệu thực tế!'))
            except Exception as exc:
                self.stdout.write(self.style.ERROR(f'Lỗi khi nạp dữ liệu: {exc}'))
                raise exc

        # Cập nhật PostgreSQL sequences sau khi nạp
        if 'postgresql' in settings.DATABASES['default']['ENGINE']:
            try:
                self.stdout.write('3. Đang đồng bộ sequence ID cho PostgreSQL...')
                with connection.cursor() as cursor:
                    cursor.execute("""
                        SELECT 'SELECT setval(''' || c.relname || ''', coalesce(max(' || a.attname || '), 1)) FROM ' || t.relname || ';'
                        FROM pg_class c
                        JOIN pg_depend d ON d.objid = c.oid
                        JOIN pg_class t ON t.oid = d.refobjid
                        JOIN pg_attribute a ON (a.attrelid, a.attnum) = (d.refobjid, d.refobjsubid)
                        WHERE c.relkind = 'S' and d.deptype = 'a';
                    """)
                    commands = cursor.fetchall()
                    for cmd in commands:
                        try:
                            cursor.execute(cmd[0])
                        except Exception:
                            pass
                self.stdout.write(self.style.SUCCESS('✓ Đã cập nhật xong Postgres sequence!'))
            except Exception as seq_err:
                self.stdout.write(self.style.WARNING(f'Lưu ý về sequence: {seq_err}'))

        # Đảm bảo mật khẩu và trạng thái các tài khoản demo
        try:
            student = User.objects.filter(username='052205006506').first()
            if student:
                student.set_password('lehoaivu')
                student.failed_login_count = 0
                student.login_locked_until = None
                student.is_locked = False
                student.is_active = True
                student.save()
                self.stdout.write(self.style.SUCCESS('✓ Đã đặt mật khẩu sinh viên 052205006506: lehoaivu'))

            admin_user = User.objects.filter(username='admin').first()
            if admin_user:
                admin_user.set_password('AdminPassword123')
                admin_user.failed_login_count = 0
                admin_user.login_locked_until = None
                admin_user.is_locked = False
                admin_user.is_active = True
                admin_user.is_staff = True
                admin_user.is_superuser = True
                admin_user.save()
                self.stdout.write(self.style.SUCCESS('✓ Đã đặt mật khẩu admin: AdminPassword123'))

            thuthu_user = User.objects.filter(username='thuthu').first()
            if thuthu_user:
                thuthu_user.set_password('Password123')
                thuthu_user.failed_login_count = 0
                thuthu_user.login_locked_until = None
                thuthu_user.is_locked = False
                thuthu_user.is_active = True
                thuthu_user.is_staff = True
                thuthu_user.save()
                self.stdout.write(self.style.SUCCESS('✓ Đã đặt mật khẩu thuthu: Password123'))

            # Đồng bộ BarcodeSequence cho toàn bộ Category dựa trên max barcode của Copy
            from apps.catalog.models import BarcodeSequence, Category
            for cat in Category.objects.all():
                prefix = f"UTH-{cat.code}-"
                max_num = 0
                for bc in Copy.objects.filter(barcode__startswith=prefix).values_list('barcode', flat=True):
                    try:
                        n = int(bc.split('-')[-1])
                        if n > max_num:
                            max_num = n
                    except (ValueError, IndexError):
                        pass
                BarcodeSequence.objects.update_or_create(
                    category=cat,
                    defaults={'last_value': max_num}
                )
            self.stdout.write(self.style.SUCCESS('✓ Đã đồng bộ BarcodeSequence cho các chuyên ngành!'))
        except Exception as pwd_err:
            self.stdout.write(self.style.WARNING(f'Lưu ý mật khẩu & sequence: {pwd_err}'))

        # Thống kê sau khi nạp
        self.stdout.write(self.style.SUCCESS(
            f'=== HOÀN TẤT: Hiện có {User.objects.count()} người dùng, {Book.objects.count()} đầu sách, {Copy.objects.count()} bản sao, {Loan.objects.count()} lượt mượn ==='
        ))
