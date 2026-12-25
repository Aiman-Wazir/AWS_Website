'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/events', label: 'Events' },
  { href: '/community', label: 'Community' },
  { href: '/team', label: 'Team' },
  { href: '/contact', label: 'Contact' },
  { href: '/join', label: 'Join Us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-white">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/icon.jpeg"
            alt="AWS Student Builder Group logo"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded object-cover"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-mono text-sm font-bold tracking-tight sm:text-base">
              STUDENT BUILDER GROUP
            </span>
            <span className="text-xs font-medium text-neutral-600 sm:text-sm">
              HAMDARD UNIVERSITY
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link, i) => {
            const isCta = i === NAV_LINKS.length - 1;
            const active = pathname === link.href;
            return isCta ? (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded bg-[#141414] px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-[44px] items-center text-sm font-medium hover:underline hover:underline-offset-[5px] ${
                  active ? 'underline underline-offset-[5px]' : ''
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded border border-neutral-400 text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-border-soft bg-white px-4 pb-4 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link, i) => {
            const isCta = i === NAV_LINKS.length - 1;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-3 text-base ${
                  isCta
                    ? 'mt-2 rounded bg-[#141414] px-4 text-center font-semibold text-white'
                    : `font-medium ${active ? 'underline underline-offset-4' : ''}`
                }`}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}