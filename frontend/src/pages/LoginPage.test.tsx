import { beforeEach, describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom';
import { formatLockCountdown, getLockSecondsRemaining, LoginPage } from './LoginPage';

const { loginMock } = vi.hoisted(() => ({ loginMock: vi.fn() }));

vi.mock('@/features/auth/AuthContext', () => ({
  useAuth: () => ({ login: loginMock }),
}));

describe('LoginPage', () => {
  beforeEach(() => loginMock.mockReset());
  it('renders login form inputs, submit button, and forgot password link', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LoginPage />
      </BrowserRouter>
    );

    expect(screen.getByText('ĐĂNG NHẬP HỆ THỐNG')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Tài khoản đăng nhập/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Mật khẩu/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ĐĂNG NHẬP/i })).toBeInTheDocument();
    expect(screen.getByText('QUÊN MẬT KHẨU?')).toBeInTheDocument();
  });

  it('does not expose demo credentials by default', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LoginPage />
      </BrowserRouter>
    );

    expect(screen.queryByText('Admin / Trưởng TV')).not.toBeInTheDocument();
    expect(screen.queryByText('Thủ thư (Trực quầy)')).not.toBeInTheDocument();
  });

  it('returns staff to the protected page they requested', async () => {
    loginMock.mockResolvedValue({ role: 'admin' });
    render(
      <MemoryRouter
        initialEntries={[{ pathname: '/login', state: { from: { pathname: '/admin/books' } } }]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/books" element={<h1>Quản lý sách</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText(/Tài khoản đăng nhập/i), { target: { value: 'admin' } });
    fireEvent.change(screen.getByPlaceholderText(/Mật khẩu/i), { target: { value: 'MatKhau123' } });
    fireEvent.click(screen.getByRole('button', { name: /ĐĂNG NHẬP/i }));

    expect(await screen.findByRole('heading', { name: 'Quản lý sách' })).toBeInTheDocument();
  });

  it('calculates the login-lock countdown from the current time', () => {
    const lockedUntil = '2026-11-30T03:56:00.000Z';

    expect(formatLockCountdown(getLockSecondsRemaining(lockedUntil, Date.parse('2026-11-30T03:41:00.000Z')))).toBe('15:00');
    expect(formatLockCountdown(getLockSecondsRemaining(lockedUntil, Date.parse('2026-11-30T03:41:01.000Z')))).toBe('14:59');
    expect(getLockSecondsRemaining(lockedUntil, Date.parse('2026-11-30T03:57:00.000Z'))).toBe(0);
  });
});
