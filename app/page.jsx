import Link from 'next/link';
import Hero from '@/components/Hero';
import EventCard from '@/components/EventCard';
import { UPCOMING_EVENTS } from '@/lib/data';

const FAQS = [
  {
    q: 'What is AWS SBG at HUIC?',
    a: 'A student-led community at Hamdard University Islamabad Campus focused on learning cloud computing through AWS workshops, projects, and peer collaboration.',
  },
  {
    q: 'Do I need prior AWS experience?',
    a: 'No. Sessions are designed to be beginner-friendly. Bring curiosity and a willingness to learn.',
  },
  {
    q: 'How do I stay updated?',
    a: 'Join the community through the Join Us page and enable notifications where supported.',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="border-b border-border-soft py-12 md:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
              Upcoming events
            </h2>
            <Link
              href="/events"
              className="inline-flex min-h-[44px] items-center text-sm underline underline-offset-4"
            >
              View all →
            </Link>
          </div>
          <p className="mt-2 text-base text-neutral-600">
            Workshops, hands-on sessions, and community meetups.
          </p>
          <div className="mt-8">
            {UPCOMING_EVENTS.length > 0 ? (
              UPCOMING_EVENTS.map((event, i) => <EventCard key={i} event={event} />)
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
          </div>
        </div>
      </section>

      <section className="border-b border-border-soft bg-card-gray py-12 md:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
            Event highlights
          </h2>
          <p className="mt-2 max-w-2xl text-base text-neutral-600">
            Past sessions have covered AWS fundamentals, cloud console demos, and beginner project builds.
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border-t border-border-card pt-5">
              <h3 className="font-mono text-lg font-normal">Hands-on AWS Console</h3>
              <p className="mt-2 text-sm text-neutral-700">
                Explore AWS services in a guided, beginner-friendly environment.
              </p>
            </div>
            <div className="border-t border-border-card pt-5">
              <h3 className="font-mono text-lg font-normal">Build your first cloud project</h3>
              <p className="mt-2 text-sm text-neutral-700">
                Deploy a project and understand the core workflow of cloud deployment.
              </p>
            </div>
            <div className="border-t border-border-card pt-5">
              <h3 className="font-mono text-lg font-normal">Networking & community</h3>
              <p className="mt-2 text-sm text-neutral-700">
                Connect with fellow builders and tech enthusiasts on campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border-soft py-12 md:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
            Before you join
          </h2>
          <ul className="mt-6 max-w-2xl space-y-3 text-base text-neutral-700">
            <li>• Membership is open to Hamdard University Islamabad Campus students.</li>
            <li>• No prior AWS certification or cloud experience is required.</li>
            <li>• Bring a laptop for hands-on sessions when possible.</li>
            <li>• Respect the community guidelines and fellow learners.</li>
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
            Frequently asked questions
          </h2>
          <div className="mt-8 max-w-2xl">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="border-t border-neutral-300 py-4"
              >
                <summary className="cursor-pointer font-bold">{faq.q}</summary>
                <p className="mt-2 text-sm text-neutral-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}