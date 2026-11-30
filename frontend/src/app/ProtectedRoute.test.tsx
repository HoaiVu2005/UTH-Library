import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { ProtectedRoute } from './Router';

vi.mock('@/features/auth/AuthContext', () => ({
  useAuth: () => ({ user: null, isAuthenticated: false, isLoading: false }),
}));

const LoginProbe = () => {
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || 'missing';
  return <p>Quay lại: {from}</p>;
};

describe('ProtectedRoute', () => {
  it('preserves the requested destination when redirecting to login', () => {
    render(
      <MemoryRouter initialEntries={['/loans']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/loans" element={<p>Sách đang mượn</p>} />
          </Route>
          <Route path="/login" element={<LoginProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Quay lại: /loans')).toBeInTheDocument();
  });
});
