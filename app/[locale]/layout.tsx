import { AppShell } from '@/components/layout/app-shell';
import { LocaleProvider } from '@/lib/i18n/locale-provider';
import { isValidLocale, type AppLocale } from '@/lib/i18n/messages';
import { notFound } from 'next/navigation';

export default function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) {
    notFound();
  }

  return (
    <LocaleProvider locale={params.locale as AppLocale}>
      <AppShell>{children}</AppShell>
    </LocaleProvider>
  );
}
