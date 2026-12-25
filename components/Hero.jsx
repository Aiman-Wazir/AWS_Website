import Link from 'next/link';
import { ORG } from '@/lib/data';

export default function Hero() {
  return (
    <section className="bg-black text-white">
      <div className="mx-auto grid max-w-content grid-cols-1 md:grid-cols-[1fr_32%]">
        <div className="px-5 py-12 md:py-20 lg:py-24">
          <p className="mb-4 font-mono text-sm uppercase tracking-wider text-neutral-300">
            {ORG.shortName}
          </p>
          <h1 className="max-w-[18ch] font-mono text-[clamp(2.6rem,5.25vw,5.6rem)] font-normal leading-[1.06] tracking-[-0.055em]">
            {ORG.tagline}
          </h1>
          <p className="mt-5 max-w-[47ch] text-lg text-neutral-300">
            {ORG.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/join"
              className="inline-flex min-h-[48px] items-center justify-center bg-accent-green px-5 py-2.5 font-mono text-base text-black hover:underline"
            >
              Join the community
            </Link>
            <Link
              href="/events"
              className="inline-flex min-h-[48px] items-center justify-center border border-neutral-400 px-5 py-2.5 font-mono text-base text-white hover:underline"
            >
              Browse events
            </Link>
          </div>
        </div>

        {/* Decorative geometric mosaic — right column */}
        <div className="hidden md:grid md:grid-cols-2 md:grid-rows-3 md:gap-0">
          <div className="aspect-square bg-yellow-400" aria-hidden="true" />
          <div className="aspect-square bg-blue-500" aria-hidden="true" />
          <div className="aspect-square bg-rose-500" aria-hidden="true" />
          <div className="aspect-square bg-emerald-500" aria-hidden="true" />
          <div className="aspect-square bg-violet-500" aria-hidden="true" />
          <div className="aspect-square bg-orange-500" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}