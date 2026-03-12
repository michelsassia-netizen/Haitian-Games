import { AuthForm } from '@/components/auth/auth-form';
import { ScreenCard } from '@/components/ui/screen-card';
import { useLocaleServer } from '@/lib/i18n/server';

export default function SignInPage({ params }: { params: { locale: string } }) {
  const t = useLocaleServer(params.locale);

  return (
    <ScreenCard>
      <h2 className="mb-2 text-xl font-semibold">{t('auth.title')}</h2>
      <p className="mb-4 text-sm text-textMuted">{t('auth.subtitle')}</p>
      <AuthForm mode="signin" />
    </ScreenCard>
  );
}
