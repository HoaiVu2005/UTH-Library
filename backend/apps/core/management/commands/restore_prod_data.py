import os
from django.conf import settings
from django.core.management import call_command
from django.core.management.base import BaseCommand
from django.db import connection

from apps.accounts.models import User


class Command(BaseCommand):
    help = 'Nạp toàn bộ dữ liệu thực tế hiện tại (Sách, Bạn đọc Lê Hoài Vũ, Mượn trả, Phạt) lên môi trường Production'

    def add_arguments(self, parser):
        parser.add_argument(
            '--force',
            action='store_true',
            help='Bắt buộc nạp lại dữ liệu ngay cả khi tài khoản 052205006506 đã tồn tại',
        )

    def handle(self, *args, **options):
        force = options.get('force', False)
        target_student_exists = User.objects.filter(username='052205006506').exists()

        if target_student_exists and not force:
            self.stdout.write(self.style.SUCCESS(
                '✓ Dữ liệu thực tế hiện tại đã có trong database (tài khoản 052205006506 đã tồn tại). Bỏ qua bước nạp.'
            ))
            return

        fixture_path = os.path.join(settings.BASE_DIR, 'fixtures', 'current_data.json')
        if not os.path.exists(fixture_path):
            self.stdout.write(self.style.WARNING(f'Không tìm thấy file fixture tại: {fixture_path}'))
            return

        self.stdout.write(self.style.NOTICE('=== BẮT ĐẦU ĐỒNG BỘ DỮ LIỆU THỰC TẾ LÊN DATABASE ==='))
        self.stdout.write(f'Đang nạp từ: {fixture_path}...')

        try:
            call_command('loaddata', fixture_path)
            self.stdout.write(self.style.SUCCESS('✓ Đã nạp thành công toàn bộ dữ liệu thực tế (968 objects)!'))
        except Exception as exc:
            self.stdout.write(self.style.ERROR(f'Lỗi khi nạp dữ liệu: {exc}'))
            return

        # Cập nhật PostgreSQL sequences để không bị lỗi trùng ID khi tạo mới sau này
        if 'postgresql' in settings.DATABASES['default']['ENGINE']:
            try:
                self.stdout.write('Đang đồng bộ Sequence ID cho PostgreSQL...')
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
                self.stdout.write(self.style.SUCCESS('✓ Đã đồng bộ Postgres sequences hoàn tất!'))
            except Exception as seq_err:
                self.stdout.write(self.style.WARNING(f'Lưu ý về sequence: {seq_err}'))

        # Đảm bảo mật khẩu tài khoản demo khớp 100%
        try:
            student = User.objects.filter(username='052205006506').first()
            if student:
                student.set_password('lehoaivu')
                student.save(update_fields=['password'])
                self.stdout.write(self.style.SUCCESS('✓ Đã kích hoạt mật khẩu sinh viên 052205006506: lehoaivu'))

            admin_user = User.objects.filter(username='admin').first()
            if admin_user:
                admin_user.set_password('Admin123')
                admin_user.save(update_fields=['password'])
                self.stdout.write(self.style.SUCCESS('✓ Đã kích hoạt mật khẩu admin: Admin123'))
        except Exception as pwd_err:
            self.stdout.write(self.style.WARNING(f'Lưu ý cập nhật mật khẩu: {pwd_err}'))

        self.stdout.write(self.style.SUCCESS('=== HOÀN TẤT ĐỒNG BỘ DỮ LIỆU PRODUCTION ==='))
