export type BorrowLockReason =
  | 'manual'
  | 'no_show_threshold'
  | 'overdue_threshold'
  | 'unpaid_fine_threshold'
  | 'unpaid_lost_fine'
  | string;

interface BorrowLockPresentationInput {
  lockReason?: BorrowLockReason | null;
  lockReasonLabel?: string | null;
  lockedUntil?: string | null;
}

interface BorrowLockPresentation {
  reason: string;
  deadline?: string;
  action?: { label: string; path: string };
}

const formatDeadline = (value?: string | null): string | undefined => {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
};

export const getBorrowLockPresentation = ({
  lockReason,
  lockReasonLabel,
  lockedUntil,
}: BorrowLockPresentationInput): BorrowLockPresentation => {
  const deadline = formatDeadline(lockedUntil);

  switch (lockReason) {
    case 'no_show_threshold':
      return {
        reason: lockReasonLabel || 'Tạm khóa quyền mượn do 3 lần không đến nhận sách đúng hẹn trong 90 ngày.',
        deadline,
        action: { label: 'Xem yêu cầu đặt trước', path: '/reservations' },
      };
    case 'overdue_threshold':
      return {
        reason: lockReasonLabel || 'Tạm khóa quyền mượn do có sách quá hạn trên 7 ngày.',
        deadline,
        action: { label: 'Xem sách đang mượn', path: '/loans' },
      };
    case 'unpaid_fine_threshold':
    case 'unpaid_lost_fine':
      return {
        reason: lockReasonLabel || 'Tạm khóa quyền mượn do còn khoản phạt hoặc bồi thường chưa thanh toán.',
        deadline,
        action: { label: 'Xem khoản phạt', path: '/fines' },
      };
    case 'manual':
      return {
        reason: lockReasonLabel || 'Tài khoản được thủ thư tạm khóa để kiểm tra nghiệp vụ.',
        deadline,
      };
    default:
      return {
        reason: lockReasonLabel || 'Quyền mượn sách đang tạm khóa. Vui lòng liên hệ Quầy lưu thông để được kiểm tra.',
        deadline,
      };
  }
};
