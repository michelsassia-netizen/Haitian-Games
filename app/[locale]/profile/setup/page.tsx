import { ProfileForm } from '@/components/profile/profile-form';
import { ScreenCard } from '@/components/ui/screen-card';
import { useLocaleServer } from '@/lib/i18n/server';

export default function ProfileSetupPage({ params }: { params: { locale: string } }) {
  const t = useLocaleServer(params.locale);

  return (
    <ScreenCard>
      <h2 className="mb-3 text-xl font-semibold">{t('profile.title')}</h2>
      <ProfileForm />
    </ScreenCard>
  );
}
