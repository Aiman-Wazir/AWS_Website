import Link from 'next/link';
import { ORG } from '@/lib/data';

const MOSAIC_TILES = [
  { src: '/tiles/D2.svg', col: 4 },
  { src: '/tiles/C2.svg', col: 3 },
  { src: '/tiles/B1.svg', col: 2 },
  { src: '/tiles/A3.svg', col: 1 },
  { src: '/tiles/D3.svg', col: 4 },
  { src: '/tiles/A2.svg', col: 3 },
  { src: '/tiles/C1.svg', col: 2 },
  { src: '/tiles/B2.svg', col: 1 },
  { src: '/tiles/D1.svg', col: 4 },
  { src: '/tiles/B3.svg', col: 3 },
];

export default function Hero() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-content grid-cols-1 md:grid-cols-[minmax(0,1fr)_min(34vw,472px)]">
        {/* Left: copy + CTAs */}
        <div className="px-4 py-10 sm:px-6 md:py-14 lg:px-8 lg:py-16">
          <p className="mb-3 font-mono text-sm uppercase tracking-wider text-neutral-300">
            Hamdard University Islamabad
          </p>
          <h1 className="max-w-[18ch] font-mono text-[clamp(1.9rem,4.8vw,4.8rem)] font-normal leading-[1.06] tracking-[-0.055em]">
            Build with AWS
            <br />
            on campus.
          </h1>
          <p className="mt-4 max-w-[47ch] text-base text-neutral-300 sm:text-lg">
            {ORG.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/join"
              className="inline-flex min-h-[48px] items-center justify-center bg-accent-green px-5 py-2.5 font-mono text-base text-black transition-colors hover:underline"
            >
              Join the community
            </Link>
            <Link
              href="/events"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#aaa] px-5 py-2.5 font-mono text-base text-white transition-colors hover:underline"
            >
              Browse events
            </Link>
          </div>
        </div>

        {/* Right: SVG tile mosaic — visible on all screens */}
        <div
          className="grid grid-cols-5 md:grid-cols-4 md:content-end"
          aria-hidden="true"
        >
          {MOSAIC_TILES.map((tile, i) => (
            <img
              key={i}
              src={tile.src}
              alt=""
              width={96}
              height={96}
              className="h-auto w-full md:[grid-column:var(--col)]"
              style={{ '--col': tile.col }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}