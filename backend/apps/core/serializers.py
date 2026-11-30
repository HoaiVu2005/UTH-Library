from rest_framework import serializers
from .models import SystemConfig, Policy, Holiday

class PublicSystemConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = SystemConfig
        fields = [
            'library_name', 'address', 'hotline', 'email',
            'opening_hours', 'logo', 'favicon', 'reminder_days',
            'hold_days_default', 'bank_info',
        ]
        
    hold_days_default = serializers.SerializerMethodField()
    bank_info = serializers.SerializerMethodField()

    def get_hold_days_default(self, obj):
        return 3

    def get_bank_info(self, obj):
        from django.conf import settings
        return {
            'bank_id': getattr(settings, 'SEPAY_BANK_ID', 'sacombank'),
            'bank_name': getattr(settings, 'SEPAY_BANK_NAME', 'Sacombank (STB)'),
            'branch': getattr(settings, 'SEPAY_BANK_BRANCH', 'Ngân hàng TMCP Sài Gòn Thương Tín'),
            'account_number': getattr(settings, 'SEPAY_BANK_ACCOUNT', '040117536833'),
            'account_name': getattr(settings, 'SEPAY_BANK_ACCOUNT_NAME', 'LE HOAI VU'),
        }

class AdminSystemConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = SystemConfig
        fields = '__all__'

class PolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = Policy
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']

class HolidaySerializer(serializers.ModelSerializer):
    class Meta:
        model = Holiday
        fields = '__all__'

