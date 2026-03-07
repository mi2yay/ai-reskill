'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { User, Mail, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Link, useRouter } from '@/i18n/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const t = useTranslations('auth.register');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? 'Registration failed'); setLoading(false); return; }
      const signInResult = await signIn('credentials', { email: form.email, password: form.password, redirect: false });
      if (signInResult?.error) {
        setError('Account created but sign-in failed.');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch { setError('Something went wrong.'); }
    finally { setLoading(false); }
  };

  const requirements = [
    { label: '8文字以上 / 8+ characters', met: form.password.length >= 8 },
    { label: '大文字を含む / Uppercase', met: /[A-Z]/.test(form.password) },
    { label: '数字を含む / Number', met: /[0-9]/.test(form.password) },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl">🤖</span>
          <h1 className="mt-3 text-2xl font-bold text-slate-900">{t('title')}</h1>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <Button variant="secondary" className="w-full mb-6"
            onClick={() => { setGoogleLoading(true); signIn('google', { callbackUrl: '/dashboard' }); }}
            loading={googleLoading}>
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {t('googleRegister')}
          </Button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
            <div className="relative flex justify-center text-xs text-slate-400"><span className="bg-white px-3">or</span></div>
          </div>

          {error && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">{t('name')}</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 pl-9 pr-4 py-2.5 text-sm placeholder-slate-400 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
                  placeholder="山田 太郎" />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('email')}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 pl-9 pr-4 py-2.5 text-sm placeholder-slate-400 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
                  placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">{t('password')}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input id="password" name="password" type="password" required value={form.password} onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 pl-9 pr-4 py-2.5 text-sm placeholder-slate-400 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
                  placeholder="••••••••" />
              </div>
              {form.password && (
                <ul className="mt-2 space-y-1">
                  {requirements.map(({ label, met }) => (
                    <li key={label} className={`flex items-center gap-1.5 text-xs ${met ? 'text-success-600' : 'text-slate-400'}`}>
                      <CheckCircle2 className={`h-3.5 w-3.5 ${met ? 'text-success-500' : 'text-slate-300'}`} />
                      {label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Button type="submit" className="w-full" loading={loading}>
              {loading ? t('registering') : t('submit')}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {t('hasAccount')}{' '}
            <Link href="/login" className="font-medium text-primary-600 hover:underline">{t('login')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
