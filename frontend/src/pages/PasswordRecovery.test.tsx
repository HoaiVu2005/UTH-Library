import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { api } from '@/lib/api';
import { ForgotPasswordPage } from './ForgotPasswordPage';
import { ResetPasswordPage } from './ResetPasswordPage';

vi.mock('@/lib/api', () => ({
  api: { post: vi.fn() },
  formatApiError: () => 'Không thể xử lý yêu cầu.',
}));

describe('password recovery', () => {
  beforeEach(() => vi.clearAllMocks());

  it('submits a trimmed account identity and confirms the privacy-safe response', async () => {
    vi.mocked(api.post).mockResolvedValue({
      data: { detail: 'Nếu tài khoản tồn tại, hệ thống đã gửi liên kết đặt lại mật khẩu đến email đã đăng ký.' },
    });
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ForgotPasswordPage />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText('Email hoặc tài khoản'), {
      target: { value: '  sv001@uth.edu.vn  ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Gửi liên kết đặt lại' }));

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/auth/forgot-password', {
      email_or_username: 'sv001@uth.edu.vn',
    }));
    expect(await screen.findByRole('status')).toHaveTextContent('Nếu tài khoản tồn tại');
  });

  it('resets the password with the token from the link', async () => {
    vi.mocked(api.post).mockResolvedValue({
      data: { detail: 'Đặt lại mật khẩu thành công.' },
    });
    render(
      <MemoryRouter initialEntries={['/reset-password?token=secure-token']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ResetPasswordPage />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText('Mật khẩu mới'), {
      target: { value: 'MatKhauMoi123' },
    });
    fireEvent.change(screen.getByLabelText('Nhập lại mật khẩu'), {
      target: { value: 'MatKhauMoi123' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Đặt lại mật khẩu' }));

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/auth/reset-password', {
      token: 'secure-token',
      new_password: 'MatKhauMoi123',
    }));
    expect(await screen.findByRole('status')).toHaveTextContent('thành công');
  });
});
