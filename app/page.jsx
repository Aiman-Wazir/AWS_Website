import Link from 'next/link';
import Hero from '@/components/Hero';
import EventCard from '@/components/EventCard';
import { UPCOMING_EVENTS, FAQS } from '@/lib/data';

export default function HomePage() {
  const featured = UPCOMING_EVENTS[0] ?? null;

  return (
    <>
      <Hero />

      {/* Upcoming event — single featured card */}
      <section className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <h2 className="mb-6 font-mono text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-[1.14] tracking-[-0.05em]">
          Upcoming event
        </h2>

        {featured ? (
          <article className="grid grid-cols-1 bg-card-gray md:grid-cols-[40%_1fr]">
            <div className="grid min-h-[42vw] place-items-center bg-[#101010] p-6 text-white md:min-h-[260px]">
              <h3 className="font-mono text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.05em]">
                {featured.title}
              </h3>
            </div>
            <div className="p-5 sm:p-8">
              <p className="text-base font-bold">
                {featured.date}
                {featured.location ? ` · ${featured.location}` : ''}
              </p>
              <p className="mt-2 max-w-[60ch] text-base text-neutral-700">
                {featured.description}
              </p>
              {featured.href && (
                <Link
                  href={featured.href}
                  className="mt-4 inline-flex min-h-[48px] items-center bg-accent-green px-5 py-2.5 font-mono text-base font-bold text-black hover:bg-black hover:text-white"
                >
                  View details →
                </Link>
              )}
            </div>
          </article>
        ) : (
          <div className="border-t border-border-card py-10">
            <p className="text-sm text-neutral-500">
              No upcoming events confirmed yet. Check back soon or join the community for updates.
            </p>
            <Link
              href="/join"
              className="mt-4 inline-flex min-h-[48px] items-center bg-accent-green px-5 py-2.5 font-mono text-base text-black hover:underline"
            >
              Join the community
            </Link>
          </div>
        )}
      </section>

      {/* Event highlights */}
      <section className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-[1.14] tracking-[-0.05em]">
            Event highlights
          </h2>
          <Link
            href="/events"
            className="inline-flex min-h-[44px] items-center text-base underline underline-offset-4"
          >
            All past events →
          </Link>
        </div>

        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <article className="border-t border-border-card pt-4">
            <h3 className="font-mono text-lg font-normal">Hands-on AWS Console</h3>
            <p className="mt-2 text-sm text-neutral-700">
              Explore AWS services in a guided, beginner-friendly environment.
            </p>
          </article>
          <article className="border-t border-border-card pt-4">
            <h3 className="font-mono text-lg font-normal">Build your first cloud project</h3>
            <p className="mt-2 text-sm text-neutral-700">
              Deploy a project and understand the core workflow of cloud deployment.
            </p>
          </article>
          <article className="border-t border-border-card pt-4">
            <h3 className="font-mono text-lg font-normal">Networking & community</h3>
            <p className="mt-2 text-sm text-neutral-700">
              Connect with fellow builders and tech enthusiasts on campus.
            </p>
          </article>
        </div>
      </section>

      {/* Before you join — 2-column split with FAQ */}
      <section className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.25fr] md:gap-14 md:py-16 lg:px-8">
        <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
          Before you join
        </h2>
        <div className="[&>details]:border-t [&>details]:border-neutral-300">
          {FAQS.map((faq, i) => (
            <details key={i} className="py-4">
              <summary className="cursor-pointer text-base font-bold">{faq.q}</summary>
              <p className="mt-2 text-sm text-neutral-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}