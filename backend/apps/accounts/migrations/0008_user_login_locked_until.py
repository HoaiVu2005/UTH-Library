from django.db import migrations, models
from django.db.models import F


def separate_login_locks(apps, schema_editor):
    User = apps.get_model('accounts', 'User')
    User.objects.filter(lock_reason='login').update(
        login_locked_until=F('locked_until'),
        locked_until=None,
        lock_reason=None,
        is_locked=False,
    )


class Migration(migrations.Migration):
    dependencies = [
        ('accounts', '0007_alter_user_lock_reason'),
    ]

    operations = [
        migrations.AddField(
            model_name='user',
            name='login_locked_until',
            field=models.DateTimeField(blank=True, null=True),
        ),
        migrations.RunPython(separate_login_locks, migrations.RunPython.noop),
    ]
