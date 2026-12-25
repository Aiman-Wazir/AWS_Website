import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Contact',
  description: 'Contact AWS SBG at HUIC.',
};

// Hero art — 2 tiles (C1, A3) — mirrors .home-art--contact
const HERO_TILES = ['/tiles/C1.svg', '/tiles/A3.svg'];

export default function ContactPage() {
  return (
    <main className="campus-page builder-landing">
      {/* Black hero */}
      <header className="bg-black text-white">
        <div className="mx-auto grid max-w-content grid-cols-1 md:grid-cols-[minmax(0,1fr)_min(34vw,472px)]">
          <div className="px-4 py-12 sm:px-6 md:py-20 lg:px-8 lg:py-24">
            <h1 className="font-mono text-[clamp(2.9rem,6vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.045em]">
              Contact us
            </h1>
            <p className="mt-4 max-w-[56ch] text-lg text-neutral-300">
              Get in touch with the student organizers at Hamdard University Islamabad Campus.
            </p>
          </div>

          {/* Hero art — 2 tiles */}
          <div className="hidden md:grid md:grid-cols-2 md:content-center" aria-hidden="true">
            {HERO_TILES.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                width={96}
                height={96}
                className="h-auto w-full"
              />
            ))}
          </div>
        </div>
      </header>

      {/* 3-column directory */}
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {/* Email */}
          <section className="border-t border-border-card py-6">
            <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-bold leading-[1.2] tracking-[-0.025em]">
              Email the team
            </h2>
            <p className="mt-2 text-base text-neutral-700">
              For partnerships, speaking opportunities, and student questions.
            </p>
            {ORG.email ? (
              <a
                href={`mailto:${ORG.email}`}
                className="mt-2 inline-block py-2.5 text-lg underline underline-offset-4 hover:text-neutral-700"
              >
                {ORG.email}
              </a>
            ) : (
              <p className="mt-2 text-base text-neutral-500">
                Email address coming soon.
              </p>
            )}
          </section>

          {/* Phone */}
          <section className="border-t border-border-card py-6">
            <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-bold leading-[1.2] tracking-[-0.025em]">
              Call an organizer
            </h2>
            <p className="mt-2 text-base text-neutral-700">
              For help with an event or a question about registration.
            </p>
            <a
              href={ORG.phoneHref}
              className="mt-2 inline-block py-2.5 text-lg underline underline-offset-4 hover:text-neutral-700"
            >
              {ORG.phone}
            </a>
          </section>

          {/* WhatsApp / community */}
          <section className="border-t border-border-card py-6">
            <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-bold leading-[1.2] tracking-[-0.025em]">
              Meet other students
            </h2>
            {ORG.whatsappUrl && ORG.whatsappUrl !== '#' ? (
              <a
                href={ORG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block py-2.5 text-lg underline underline-offset-4 hover:text-neutral-700"
              >
                Join the WhatsApp community
              </a>
            ) : (
              <p className="mt-2 text-base text-neutral-500">
                WhatsApp community link coming soon.
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}