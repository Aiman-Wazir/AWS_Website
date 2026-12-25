'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const isJoinPage = pathname === '/join';

  return (
    <>
      {!isJoinPage && <Header />}
      <main id="main-content">{children}</main>
      {!isJoinPage && <Footer />}
      {!isJoinPage && <WhatsAppButton />}
    </>
  );
}