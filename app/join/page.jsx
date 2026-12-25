'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ORG } from '@/lib/data';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="h-5 w-5 shrink-0">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className="h-5 w-5 shrink-0">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="h-5 w-5 shrink-0">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);

export default function JoinPage() {
  const [feedback, setFeedback] = useState('');

  async function handleShare() {
    setFeedback('');
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setFeedback('Link copied');
    } catch {
      setFeedback(`Copy this link: ${url}`);
    }
  }

  const actions = [
    {
      key: 'whatsapp',
      href: ORG.whatsappUrl && ORG.whatsappUrl !== '#' ? ORG.whatsappUrl : '#',
      label: 'Join WhatsApp Community',
      Icon: WhatsAppIcon,
      bg: 'bg-[#25D366]',
      hoverBg: 'hover:bg-[#1eb955]',
    },
    {
      key: 'instagram',
      href: ORG.instagramUrl && ORG.instagramUrl !== '#' ? ORG.instagramUrl : '#',
      label: 'Follow on Instagram',
      Icon: InstagramIcon,
      bg: 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737]',
      hoverBg: 'hover:opacity-90',
    },
    {
      key: 'linkedin',
      href: ORG.linkedinUrl && ORG.linkedinUrl !== '#' ? ORG.linkedinUrl : '#',
      label: 'Connect on LinkedIn',
      Icon: LinkedInIcon,
      bg: 'bg-[#0A66C2]',
      hoverBg: 'hover:bg-[#0956a3]',
    },
  ];

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-white sm:px-6 lg:px-8">
      {/* Minimal header — logo only */}
      <header className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/icon.jpeg"
            alt="AWS Student Builder Group logo"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded object-cover"
          />
          <span className="font-mono text-sm font-bold leading-tight sm:text-base">
            Student Builder Group
            <br />
            <span className="text-xs font-medium text-neutral-400 sm:text-sm">
              Hamdard University Islamabad
            </span>
          </span>
        </Link>
      </header>

      {/* Main heading */}
      <h1 className="mt-12 font-mono text-[clamp(2.6rem,7vw,5.6rem)] font-normal leading-[1.04] tracking-[-0.055em]">
        Become a
        <br />
        Member.
      </h1>

      <p className="mt-6 max-w-[52ch] text-base text-neutral-300 sm:text-lg">
        Be the first to hear about events, swag giveaways and AWS credit opportunities.
      </p>

      {/* Action buttons */}
      <nav aria-label="Join and follow the community" className="mt-8 flex flex-col gap-3">
        {actions.map(({ key, href, label, Icon, bg, hoverBg }) => {
          const isPlaceholder = href === '#';
          return (
            <a
              key={key}
              href={href}
              target={isPlaceholder ? undefined : '_blank'}
              rel={isPlaceholder ? undefined : 'noopener noreferrer'}
              aria-disabled={isPlaceholder ? 'true' : undefined}
              className={`inline-flex items-center gap-3 px-5 py-3 font-mono text-base text-white transition-colors ${bg} ${hoverBg} ${
                isPlaceholder ? 'opacity-60' : ''
              }`}
            >
              <Icon />
              <span>{label}</span>
              <span aria-hidden="true" className="ml-auto">↗</span>
            </a>
          );
        })}
      </nav>

      {/* Green hiring bar */}
      <a
        href={ORG.hiringUrl && ORG.hiringUrl !== '#' ? ORG.hiringUrl : '#'}
        aria-disabled={!ORG.hiringUrl || ORG.hiringUrl === '#' ? 'true' : undefined}
        className={`mt-8 block bg-accent-green px-4 py-3 text-center font-sans font-bold text-[#080808] hover:underline ${
          !ORG.hiringUrl || ORG.hiringUrl === '#' ? 'opacity-80' : ''
        }`}
      >
        Join the Media Team <span aria-hidden="true">→</span>
      </a>

      {/* Upcoming events link */}
      <Link
        href="/events#upcoming"
        className="mt-6 inline-flex items-center gap-2 text-base underline underline-offset-4 hover:text-neutral-300"
      >
        Upcoming events <span aria-hidden="true">→</span>
      </Link>

      {/* Footer — Share button */}
      <footer className="mt-12 border-t border-neutral-700 pt-6">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center border border-neutral-700 px-4 py-2 text-sm font-medium hover:bg-neutral-900"
        >
          Share this page
        </button>
        {feedback && (
          <span role="status" className="ml-3 text-sm text-neutral-400">
            {feedback}
          </span>
        )}
      </footer>
    </main>
  );
}