from types import SimpleNamespace

import pytest

from apps.accounts.permissions import IsAdminOnlyRole, IsAdminUserRole, IsStudentOrLecturer
from apps.core.enums import UserRole


@pytest.mark.parametrize(
    ('role', 'staff_allowed', 'admin_allowed', 'patron_allowed'),
    [
        (UserRole.ADMIN, True, True, False),
        (UserRole.LIBRARIAN, True, False, False),
        (UserRole.LECTURER, False, False, True),
        (UserRole.STUDENT, False, False, True),
    ],
)
def test_role_permission_matrix(role, staff_allowed, admin_allowed, patron_allowed):
    request = SimpleNamespace(user=SimpleNamespace(is_authenticated=True, role=role))

    assert IsAdminUserRole().has_permission(request, None) is staff_allowed
    assert IsAdminOnlyRole().has_permission(request, None) is admin_allowed
    assert IsStudentOrLecturer().has_permission(request, None) is patron_allowed
