'use client';

import { useLocale } from '@/lib/i18n/locale-provider';
import { signInWithEmail, signInWithPhone, signUp, verifyPhoneOtp } from '@/lib/supabase/auth';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';

export function AuthForm({ mode = 'signin' }: { mode?: 'signin' | 'signup' }) {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pending, setPending] = useState(false);

  const isSignUp = mode === 'signup';

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setPending(true);

    try {
      if (isSignUp) {
        if (method === 'email') {
          const { error: signUpError } = await signUp({ email, password, locale: params.locale });
          if (signUpError) throw signUpError;
          router.push(`/${params.locale}/profile/setup`);
        } else {
          const { error: signUpError } = await signUp({ phone, locale: params.locale });
          if (signUpError) throw signUpError;
          setOtpRequested(true);
          setSuccess(t('auth.successCheck'));
        }
      } else if (method === 'email') {
        const { error: signInError } = await signInWithEmail(email, password);
        if (signInError) throw signInError;
        router.push(`/${params.locale}/home`);
      } else {
        const { error: signInError } = await signInWithPhone(phone);
        if (signInError) throw signInError;
        setOtpRequested(true);
        setSuccess(t('auth.successCheck'));
      }
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : t('common.errorUnknown'));
    } finally {
      setPending(false);
    }
  }

  async function handleVerifyOtp() {
    if (!phone || !otpCode) return;
    setError('');
    setPending(true);
    try {
      const { error: verifyError } = await verifyPhoneOtp(phone, otpCode);
      if (verifyError) throw verifyError;
      router.push(`/${params.locale}/${isSignUp ? 'profile/setup' : 'home'}`);
    } catch (verifyOtpError) {
      setError(verifyOtpError instanceof Error ? verifyOtpError.message : t('common.errorUnknown'));
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 rounded-xl bg-background p-1">
        <button
          type="button"
          onClick={() => {
            setMethod('email');
            setOtpRequested(false);
          }}
          className={`rounded-lg px-3 py-2 text-sm ${method === 'email' ? 'bg-accent text-background' : 'text-textMuted'}`}
        >
          {t('auth.methodEmail')}
        </button>
        <button
          type="button"
          onClick={() => {
            setMethod('phone');
            setOtpRequested(false);
          }}
          className={`rounded-lg px-3 py-2 text-sm ${method === 'phone' ? 'bg-accent text-background' : 'text-textMuted'}`}
        >
          {t('auth.methodPhone')}
        </button>
      </div>

      {method === 'email' ? (
        <>
          <label className="block text-sm text-textMuted">{t('auth.email')}</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t('auth.placeholder')}
            className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
            required
          />
          <label className="block text-sm text-textMuted">{t('auth.password')}</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
            required
            minLength={6}
          />
        </>
      ) : (
        <>
          <label className="block text-sm text-textMuted">{t('auth.phone')}</label>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder={t('auth.phonePlaceholder')}
            className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
            required
          />
          <p className="text-xs text-textMuted">{t('auth.otpHint')}</p>

          {otpRequested ? (
            <>
              <label className="block text-sm text-textMuted">{t('auth.otpCode')}</label>
              <input
                type="text"
                inputMode="numeric"
                value={otpCode}
                onChange={(event) => setOtpCode(event.target.value)}
                className="w-full rounded-xl border border-white/20 bg-background px-3 py-3"
                placeholder={t('auth.otpPlaceholder')}
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={pending || !otpCode}
                className="w-full rounded-xl border border-accentSecondary px-4 py-3 text-sm font-semibold text-accentSecondary disabled:opacity-50"
              >
                {t('auth.verifyCode')}
              </button>
            </>
          ) : null}
        </>
      )}

      <button
        type="submit"
        className="w-full rounded-xl bg-accent px-4 py-3 font-semibold text-background disabled:opacity-50"
        disabled={pending}
      >
        {pending ? t('common.loading') : isSignUp ? t('auth.signUpButton') : t('auth.signInButton')}
      </button>
      {error ? <p className="text-xs text-red-300">{error}</p> : null}
      {success ? <p className="text-xs text-accentSecondary">{success}</p> : null}
      <p className="text-xs text-textMuted">{t('auth.helper')}</p>
    </form>
  );
}
