import { ORG } from '@/lib/data';

export const metadata = {
  metadataBase: new URL('https://aws-sbg-huic.example.com'),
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