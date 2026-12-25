import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ORG } from '@/lib/data';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  metadataBase: new URL('https://aws-sbg-huic.example.com'), // Replace with real domain
  title: {
    default: `${ORG.shortName} | ${ORG.fullName}`,
    template: `%s | ${ORG.shortName}`,
  },
  description: ORG.description,
  keywords: ['AWS', 'Student Builder Group', 'Hamdard University', 'Islamabad', 'Cloud Computing'],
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
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}