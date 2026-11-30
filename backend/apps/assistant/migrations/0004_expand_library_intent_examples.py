import re
import unicodedata

from django.db import migrations, models


INTENT_EXAMPLES = {
    'due_soon_status': {
        'roles': ('any',),
        'utterances': (
            'Kiểm tra giúp tôi những sách đang mượn sắp đến hạn',
            'Cho tôi xem các cuốn sách sắp tới hạn trả',
            'Sách nào của tôi gần đến hạn nhất',
            'Ba ngày tới tôi phải trả những sách nào',
            'Kiểm tra hạn trả gần nhất của tôi',
        ),
    },
    'admin_locked_users': {
        'roles': ('admin', 'librarian'),
        'utterances': (
            'Cho tôi danh sách bạn đọc đang bị khóa thẻ',
            'Liệt kê các tài khoản đang bị khóa quyền mượn',
            'Những sinh viên nào đang bị khóa mượn sách',
            'Kiểm tra danh sách thẻ bạn đọc bị khóa',
            'Cho xem người dùng bị khóa và lý do khóa',
        ),
    },
    'admin_overdue_users': {
        'roles': ('admin', 'librarian'),
        'utterances': (
            'Cho tôi danh sách bạn đọc đang mượn sách quá hạn',
            'Liệt kê sinh viên chưa trả sách đúng hạn',
            'Những lượt mượn nào hiện đã quá hạn',
            'Kiểm tra danh sách sách chưa được hoàn trả',
        ),
    },
}


def normalize(value):
    text = unicodedata.normalize('NFD', value.lower())
    text = ''.join(char for char in text if unicodedata.category(char) != 'Mn')
    text = text.replace('đ', 'd')
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9\s]', ' ', text)).strip()


def seed_examples(apps, schema_editor):
    IntentExample = apps.get_model('assistant', 'AssistantIntentExample')
    for intent, config in INTENT_EXAMPLES.items():
        for role in config['roles']:
            for utterance in config['utterances']:
                IntentExample.objects.update_or_create(
                    role=role,
                    normalized_text=normalize(utterance),
                    defaults={
                        'intent': intent,
                        'utterance': utterance,
                        'source': 'seed',
                        'is_active': True,
                        'is_hard_negative': False,
                    },
                )


def remove_examples(apps, schema_editor):
    IntentExample = apps.get_model('assistant', 'AssistantIntentExample')
    IntentExample.objects.filter(intent__in=INTENT_EXAMPLES.keys()).delete()


class Migration(migrations.Migration):
    dependencies = [('assistant', '0003_seed_vietnamese_intent_examples')]

    operations = [
        migrations.AlterField(
            model_name='assistantintentexample',
            name='intent',
            field=models.CharField(
                choices=[
                    ('borrow_guide', 'Hướng dẫn mượn sách'),
                    ('borrow_policy', 'Chính sách mượn sách'),
                    ('loan_status', 'Sách đang mượn'),
                    ('renew_guide', 'Hướng dẫn gia hạn'),
                    ('return_guide', 'Hướng dẫn trả sách'),
                    ('overdue_policy', 'Chính sách quá hạn'),
                    ('reservation_status', 'Trạng thái đặt trước'),
                    ('fine_status', 'Tiền phạt cá nhân'),
                    ('due_soon_status', 'Sách sắp đến hạn'),
                    ('admin_locked_users', 'Bạn đọc bị khóa'),
                    ('admin_overdue_users', 'Bạn đọc quá hạn'),
                ],
                db_index=True,
                max_length=40,
            ),
        ),
        migrations.RunPython(seed_examples, remove_examples),
    ]
