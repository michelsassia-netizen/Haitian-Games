import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AlasoGame',
  description: 'Multiplayer Haitian-inspired strategy games platform'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
