import { Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import LayoutShell from '@/components/LayoutShell';
import { ORG } from '@/lib/data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-campus-ember',
  weight: ['400', '500', '700'],
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-builder-mono',
  weight: ['400', '700'],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://aws-sbg-huic.netlify.app';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${ORG.shortName} | ${ORG.fullName}`,
    template: `%s | ${ORG.shortName}`,
  },
  description: ORG.description,
  keywords: [
    'AWS',
    'Student Builder Group',
    'Hamdard University',
    'Islamabad',
    'Cloud Computing',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: ORG.fullName,
    title: `${ORG.shortName} — ${ORG.tagline}`,
    description: ORG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-white font-ember text-ink antialiased">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}