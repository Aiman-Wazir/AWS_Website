import Link from 'next/link';
import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Community',
  description: 'Meet your campus builders at AWS SBG at HUIC.',
};

// Hero art — 3 tiles, mirrors reference's .home-art--community (A1, B2, D3).
const HERO_TILES = ['/tiles/A1.svg', '/tiles/B2.svg', '/tiles/D3.svg'];

const COMMUNITY_FAQS = [
  {
    q: 'Who can join?',
    a: 'Students at Hamdard University Islamabad Campus can join from any degree program.',
  },
  {
    q: 'Where do I register for a session?',
    a: 'Open a session in the events directory for its registration details.',
  },
];

// Inline icons for the "Stay connected" section.
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="22"
    height="22"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function CommunityPage() {
  // Build the channel list — only include channels with real URLs.
  const channels = [
    { label: 'WhatsApp', href: ORG.whatsappUrl, Icon: WhatsAppIcon },
    { label: 'Instagram', href: ORG.instagramUrl, Icon: InstagramIcon },
    { label: 'LinkedIn', href: ORG.linkedinUrl, Icon: LinkedInIcon },
  ].filter((c) => c.href && c.href !== '#');

  return (
    <>
      {/* Black hero */}
      <header className="bg-black text-white">
        <div className="mx-auto grid max-w-content grid-cols-1 md:grid-cols-[minmax(0,1fr)_min(34vw,472px)]">
          <div className="px-4 py-12 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <p className="mb-4 font-mono text-sm uppercase tracking-wider text-neutral-300">
              Hamdard University Islamabad
            </p>
            <h1 className="max-w-[18ch] font-mono text-[clamp(2rem,5.4vw,5.4rem)] font-normal leading-[1.06] tracking-[-0.055em]">
              Meet your campus builders.
            </h1>
            <p className="mt-5 max-w-[47ch] text-lg text-neutral-300">
              Bring a cloud question, find a study partner, or join us for a hands-on AWS session.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {ORG.whatsappUrl !== '#' && (
                <a
                  href={ORG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center bg-accent-green px-5 py-2.5 font-mono text-base text-black transition-colors hover:underline"
                >
                  Join WhatsApp
                </a>
              )}
              <Link
                href="/events"
                className="inline-flex min-h-[48px] items-center justify-center border border-[#aaa] px-5 py-2.5 font-mono text-base text-white transition-colors hover:underline"
              >
                Browse events
              </Link>
            </div>
          </div>

          {/* Hero art — 3 tiles */}
          <div className="hidden md:grid md:grid-cols-3 md:content-center" aria-hidden="true">
            {HERO_TILES.map((src, i) => (
              <img key={i} src={src} alt="" width={96} height={96} className="h-auto w-full" />
            ))}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 lg:px-8">
        {/* Stay connected — icon links */}
        <section aria-labelledby="stay-connected-title">
          <h2
            id="stay-connected-title"
            className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]"
          >
            Stay connected
          </h2>

          {channels.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-4">
              {channels.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex min-h-[48px] items-center gap-2.5 border-b border-neutral-300 py-3 text-base underline underline-offset-4 hover:text-neutral-700"
                >
                  <Icon />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-base text-neutral-500">
              Community links coming soon. Check back soon or{' '}
              <Link href="/contact" className="underline underline-offset-4 hover:text-neutral-700">
                contact us
              </Link>{' '}
              for the latest info.
            </p>
          )}
        </section>

        {/* Before you join — 2 FAQ items, no extra paragraph */}
        <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.25fr] md:gap-14">
          <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
            Before you join
          </h2>
          <div className="[&>details]:border-t [&>details]:border-neutral-300">
            {COMMUNITY_FAQS.map((faq, i) => (
              <details key={i} className="py-4">
                <summary className="cursor-pointer text-base font-bold">{faq.q}</summary>
                <p className="mt-2 text-sm text-neutral-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}