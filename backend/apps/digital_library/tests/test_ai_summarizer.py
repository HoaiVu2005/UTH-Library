import pytest
from rest_framework.test import APIClient
from apps.accounts.models import User
from apps.core.enums import UserRole
from apps.accounts.services import create_access_token
from apps.digital_library.models import DigitalDocument, DocumentStatus, DocumentType

@pytest.fixture
def student_user(db):
    user = User.objects.create(
        username='student_test_sum',
        role=UserRole.STUDENT,
        card_code='SV_TEST_SUM',
    )
    user.set_password('Student123')
    user.save()
    return user

@pytest.fixture
def published_thesis(db, student_user):
    doc = DigitalDocument.objects.create(
        title='Nghiên cứu tính toán và thiết kế dầm cầu BTCT DƯL T căng sau',
        document_type=DocumentType.CAPSTONE,
        status=DocumentStatus.PUBLISHED,
        department='Khoa Kỹ thuật Xây dựng',
        major='Kỹ thuật Cầu đường',
        author_names='Nguyễn Văn A',
        advisor_names='TS. Trần Văn B',
        year=2026,
        keywords='Cầu đường, BTCT, DƯL',
        abstract='Đề tài nghiên cứu tính toán dầm BTCT DƯL...',
        created_by=student_user,
    )
    return doc

def test_digital_document_ai_summary_api(client, published_thesis):
    res = client.get(f'/api/v1/digital-library/documents/{published_thesis.id}/ai-summary')
    assert res.status_code == 200
    data = res.json()
    assert data['document_id'] == published_thesis.id
    assert 'summary' in data
    assert 'research_objectives' in data['summary']
    assert 'technologies_algorithms' in data['summary']
    assert 'results_future_work' in data['summary']
    assert len(data['summary']['research_objectives']) > 20
    assert len(data['summary']['technologies_algorithms']) > 20
    assert len(data['summary']['results_future_work']) > 20

    # Test cache on second call
    res2 = client.get(f'/api/v1/digital-library/documents/{published_thesis.id}/ai-summary')
    assert res2.status_code == 200
    assert res2.json()['cached'] is True
