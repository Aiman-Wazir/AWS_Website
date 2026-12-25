import { ORG } from '@/lib/data';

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
};