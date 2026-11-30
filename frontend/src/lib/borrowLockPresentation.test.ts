import { describe, expect, it } from 'vitest';
import { getBorrowLockPresentation } from './borrowLockPresentation';

describe('getBorrowLockPresentation', () => {
  it('routes a no-show borrowing lock to reservation history instead of fines', () => {
    const presentation = getBorrowLockPresentation({
      lockReason: 'no_show_threshold',
      lockedUntil: '2026-12-15T02:13:15.458Z',
    });

    expect(presentation.reason).toContain('không đến nhận sách');
    expect(presentation.action).toEqual({
      label: 'Xem yêu cầu đặt trước',
      path: '/reservations',
    });
  });

  it('routes fine and overdue locks to the matching recovery screen', () => {
    expect(getBorrowLockPresentation({ lockReason: 'unpaid_fine_threshold' }).action?.path).toBe('/fines');
    expect(getBorrowLockPresentation({ lockReason: 'overdue_threshold' }).action?.path).toBe('/loans');
  });
});
