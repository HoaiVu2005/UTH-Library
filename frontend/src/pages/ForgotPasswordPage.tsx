import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Mail, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Alert } from '@/components/ui/Alert';
import { api, formatApiError } from '@/lib/api';

export const ForgotPasswordPage: React.FC = () => {
  const [identity, setIdentity] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = identity.trim();
    if (!value) { setError('Vui lòng nhập email hoặc tài khoản đăng nhập.'); return; }
    setError(''); setMessage(''); setIsSubmitting(true);
    try {
      const response = await api.post<{ detail: string }>('/auth/forgot-password', { email_or_username: value });
      setMessage(response.data.detail);
    } catch (requestError) {
      setError(formatApiError(requestError));
    } finally { setIsSubmitting(false); }
  };

  return (
    <main className="min-h-screen bg-pageBg px-4 py-10 flex items-center justify-center">
      <section className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8" aria-labelledby="recovery-title">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary-dark"><KeyRound className="h-6 w-6" aria-hidden="true" /></div>
        <h1 id="recovery-title" className="text-xl font-bold text-textPrimary">Khôi phục mật khẩu</h1>
        <p className="mt-2 text-sm leading-6 text-textSecondary">Nhập email UTH hoặc tài khoản đăng nhập. Nếu thông tin hợp lệ, hệ thống sẽ gửi liên kết đặt lại mật khẩu.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="recovery-identity" className="mb-1.5 block text-sm font-semibold text-textPrimary">Email hoặc tài khoản</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-textTertiary" aria-hidden="true" />
              <input id="recovery-identity" value={identity} onChange={(event) => setIdentity(event.target.value)} autoComplete="username" className="w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          {error ? <Alert variant="danger"><span role="alert">{error}</span></Alert> : null}
          {message ? <Alert variant="success"><span role="status">{message}</span></Alert> : null}
          <button type="submit" disabled={isSubmitting || Boolean(message)} className="btn-interaction inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60">
            <Send className="h-4 w-4" aria-hidden="true" />{isSubmitting ? 'Đang gửi…' : 'Gửi liên kết đặt lại'}
          </button>
        </form>
        <Link to="/login" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Quay lại đăng nhập</Link>
      </section>
    </main>
  );
};
