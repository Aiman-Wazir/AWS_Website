import Link from 'next/link';
import { UPCOMING_EVENTS, PAST_EVENTS } from '@/lib/data';

export const metadata = {
  title: 'Events',
  description: 'Upcoming and past events from AWS SBG at HUIC.',
};

// Tile arrangement for the hero's right-side decorative art.
// Mirrors the reference's .home-art--events: 3 tiles (B3, C3, D2).
const HERO_TILES = ['/tiles/B3.svg', '/tiles/C3.svg', '/tiles/D2.svg'];

// Tile set for the upcoming event cover (5 tiles).
const UPCOMING_TILES = [
  '/tiles/D1.svg',
  '/tiles/C3.svg',
  '/tiles/B3.svg',
  '/tiles/A2.svg',
  '/tiles/D2.svg',
];

// Tile set for past event covers (4 tiles per card).
// We cycle through this set by event index so each card gets a different arrangement.
const PAST_TILE_SETS = [
  ['/tiles/D3.svg', '/tiles/A3.svg', '/tiles/C2.svg', '/tiles/B3.svg'],
  ['/tiles/C1.svg', '/tiles/D1.svg', '/tiles/B2.svg', '/tiles/A2.svg'],
  ['/tiles/C3.svg', '/tiles/A1.svg', '/tiles/B1.svg', '/tiles/D2.svg'],
  ['/tiles/B3.svg', '/tiles/C2.svg', '/tiles/A3.svg', '/tiles/D3.svg'],
  ['/tiles/A2.svg', '/tiles/B1.svg', '/tiles/D2.svg', '/tiles/C3.svg'],
  ['/tiles/D1.svg', '/tiles/A1.svg', '/tiles/B2.svg', '/tiles/C1.svg'],
  ['/tiles/C2.svg', '/tiles/D2.svg', '/tiles/B1.svg', '/tiles/A3.svg'],
];

export default function EventsPage() {
  return (
    <main>
      {/* Black hero */}
      <header className="bg-black text-white">
        <div className="mx-auto grid max-w-content grid-cols-1 md:grid-cols-[minmax(0,1fr)_min(34vw,472px)]">
          <div className="px-4 py-10 sm:px-6 md:py-14 lg:px-8 lg:py-16">
            <h1 className="font-mono text-[clamp(2rem,5vw,4.6rem)] font-normal leading-[1.06] tracking-[-0.055em]">
              Events &amp; sessions
            </h1>
            <nav aria-label="Event sections" className="mt-3 flex flex-wrap gap-x-6">
              <a
                href="#upcoming"
                className="inline-flex min-h-[44px] items-center text-base text-white hover:text-accent-green"
              >
                Upcoming events
              </a>
              <a
                href="#past"
                className="inline-flex min-h-[44px] items-center text-base text-white hover:text-accent-green"
              >
                Past events
              </a>
            </nav>
          </div>

          {/* Hero art — 3 tiles */}
          <div
            className="hidden md:grid md:grid-cols-3 md:content-center md:gap-0"
            aria-hidden="true"
          >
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

      {/* Body */}
      <div className="mx-auto max-w-content px-4 py-8 sm:px-6 lg:px-8">
        {/* UPCOMING */}
        <section id="upcoming" className="scroll-mt-9" aria-labelledby="upcoming-title">
          <h2
            id="upcoming-title"
            className="mb-6 font-mono text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-[1.14] tracking-[-0.05em]"
          >
            Upcoming events
          </h2>

          {UPCOMING_EVENTS.length > 0 ? (
            <div className="space-y-6">
              {UPCOMING_EVENTS.map((event, i) => (
                <article
                  key={i}
                  className="grid grid-cols-1 items-center bg-card-gray md:grid-cols-[40%_minmax(0,1fr)]"
                >
                  {/* Cover art */}
                  <div className="grid self-stretch">
                    <div className="grid grid-cols-[minmax(0,1fr)_30%] items-center bg-black text-white">
                      <h3 className="m-0 px-4 py-6 font-mono text-[clamp(1.4rem,3.2vw,2.4rem)] font-normal leading-[1.1] tracking-[-0.05em]">
                        {event.title}
                      </h3>
                      <div
                        className="grid grid-cols-2 self-end"
                        aria-hidden="true"
                      >
                        {UPCOMING_TILES.slice(0, 4).map((src, j) => (
                          <img
                            key={j}
                            src={src}
                            alt=""
                            width={80}
                            height={80}
                            className="h-auto w-full"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 sm:p-8">
                    {event.tags && event.tags.length > 0 && (
                      <strong className="flex flex-wrap gap-x-4 text-base">
                        {event.tags.map((tag, j) => (
                          <span key={j}>{tag}</span>
                        ))}
                      </strong>
                    )}
                    {event.location && (
                      <p className="mt-2 max-w-[60ch] text-base text-neutral-700">
                        {event.location}
                      </p>
                    )}
                    {event.description && (
                      <p className="mt-2 max-w-[60ch] text-base text-neutral-700">
                        {event.description}
                      </p>
                    )}
                    {event.href && (
                      <Link
                        href={event.href}
                        className="mt-4 inline-flex min-h-[48px] items-center bg-accent-green px-5 py-2.5 font-mono text-base font-bold text-black hover:bg-black hover:text-white"
                      >
                        View details →
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-t border-border-card py-10">
              <p className="text-sm text-neutral-500">
                No upcoming events confirmed yet. Check back soon or join the community for updates.
              </p>
            </div>
          )}
        </section>

        {/* PAST */}
        <section
          id="past"
          className="mt-12 scroll-mt-9"
          aria-labelledby="past-events-title"
        >
          <h2
            id="past-events-title"
            className="mb-6 font-mono text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-[1.14] tracking-[-0.05em]"
          >
            Past events
          </h2>

          {PAST_EVENTS.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {PAST_EVENTS.map((event, i) => {
                const tiles = PAST_TILE_SETS[i % PAST_TILE_SETS.length];
                return (
                  <article key={i}>
                    {/* Cover: 70% title / 30% tiles */}
                    <div className="grid min-h-[220px] grid-cols-[minmax(0,1fr)_30%] items-center bg-[#101010] text-white">
                      <h3 className="m-0 px-5 py-5 font-sans text-[clamp(1.1rem,2.4vw,1.6rem)] font-bold leading-[1.12] tracking-[-0.025em] [text-wrap:balance]">
                        {event.title}
                      </h3>
                      <div
                        className="grid grid-cols-2 self-end"
                        aria-hidden="true"
                      >
                        {tiles.map((src, j) => (
                          <img
                            key={j}
                            src={src}
                            alt=""
                            width={64}
                            height={64}
                            className="h-auto w-full"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 text-sm text-neutral-600">
                      {event.date}
                      {event.location ? ` · ${event.location}` : ''}
                    </p>

                    {(event.attendees || event.href) && (
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
                        {event.attendees && (
                          <strong className="text-sm font-bold">
                            {event.attendees}
                          </strong>
                        )}
                        {event.href && (
                          <Link
                            href={event.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center text-sm underline underline-offset-4"
                          >
                            View details ↗
                          </Link>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border-t border-border-card py-10">
              <p className="text-sm text-neutral-500">
                Past event details will be added once confirmed.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}