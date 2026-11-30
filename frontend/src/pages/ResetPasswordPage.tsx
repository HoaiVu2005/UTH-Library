import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, LockKeyhole } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { Alert } from '@/components/ui/Alert';
import { api, formatApiError } from '@/lib/api';

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token')?.trim() || '';
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!token) { setError('Liên kết đặt lại mật khẩu không hợp lệ hoặc đã thiếu mã xác nhận.'); return; }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) { setError('Mật khẩu cần ít nhất 8 ký tự, gồm cả chữ và số.'); return; }
    if (password !== confirmation) { setError('Hai mật khẩu chưa trùng khớp.'); return; }
    setError(''); setIsSubmitting(true);
    try {
      const response = await api.post<{ detail: string }>('/auth/reset-password', { token, new_password: password });
      setMessage(response.data.detail); setPassword(''); setConfirmation('');
    } catch (requestError) {
      setError(formatApiError(requestError));
    } finally { setIsSubmitting(false); }
  };

  return (
    <main className="min-h-screen bg-pageBg px-4 py-10 flex items-center justify-center">
      <section className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8" aria-labelledby="reset-title">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary-dark">{message ? <CheckCircle2 className="h-6 w-6" aria-hidden="true" /> : <LockKeyhole className="h-6 w-6" aria-hidden="true" />}</div>
        <h1 id="reset-title" className="text-xl font-bold text-textPrimary">Đặt mật khẩu mới</h1>
        <p className="mt-2 text-sm leading-6 text-textSecondary">Mật khẩu mới phải có ít nhất 8 ký tự, gồm cả chữ và số.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div><label htmlFor="new-password" className="mb-1.5 block text-sm font-semibold text-textPrimary">Mật khẩu mới</label><input id="new-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" /></div>
          <div><label htmlFor="confirm-password" className="mb-1.5 block text-sm font-semibold text-textPrimary">Nhập lại mật khẩu</label><input id="confirm-password" type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} autoComplete="new-password" className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" /></div>
          {error ? <Alert variant="danger"><span role="alert">{error}</span></Alert> : null}
          {message ? <Alert variant="success"><span role="status">{message}</span></Alert> : null}
          {!message ? <button type="submit" disabled={isSubmitting} className="btn-interaction min-h-11 w-full rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? 'Đang cập nhật…' : 'Đặt lại mật khẩu'}</button> : null}
        </form>
        <Link to="/login" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Quay lại đăng nhập</Link>
      </section>
    </main>
  );
};
