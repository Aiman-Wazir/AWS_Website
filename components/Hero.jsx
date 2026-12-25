import Link from 'next/link';
import { ORG } from '@/lib/data';

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-black bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            {ORG.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-base text-neutral-700 sm:text-lg">
            {ORG.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/join"
              className="inline-flex items-center rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              Join the community
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center rounded-full border-2 border-black px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              Browse events
            </Link>
          </div>
        </div>

        {/* Decorative geometric shapes */}
        <div className="pointer-events-none absolute -right-10 top-10 hidden h-40 w-40 rounded-full bg-yellow-400 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute right-32 bottom-10 hidden h-24 w-24 rotate-45 bg-blue-500 lg:block" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-8 right-64 hidden h-16 w-16 rounded-full bg-rose-500 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}