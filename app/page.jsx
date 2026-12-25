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

      <section className="border-b border-black py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black sm:text-3xl">Upcoming events</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Workshops, hands-on sessions, and community meetups.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {UPCOMING_EVENTS.length > 0 ? (
              UPCOMING_EVENTS.map((event, i) => <EventCard key={i} event={event} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
                <p className="text-sm text-neutral-500">
                  No upcoming events confirmed yet. Check back soon or join the community for updates.
                </p>
                <Link
                  href="/join"
                  className="mt-4 inline-block rounded-full bg-black px-5 py-2 text-sm font-bold text-white hover:bg-neutral-800"
                >
                  Join the community
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-black bg-neutral-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black sm:text-3xl">Event highlights</h2>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            Past sessions have covered AWS fundamentals, cloud console demos, and beginner project builds.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-black bg-white p-6">
              <h3 className="font-bold">Hands-on AWS Console</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Explore AWS services in a guided, beginner-friendly environment.
              </p>
            </div>
            <div className="rounded-2xl border border-black bg-white p-6">
              <h3 className="font-bold">Build your first cloud project</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Deploy a project and understand the core workflow of cloud deployment.
              </p>
            </div>
            <div className="rounded-2xl border border-black bg-white p-6">
              <h3 className="font-bold">Networking & community</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Connect with fellow builders and tech enthusiasts on campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black sm:text-3xl">Before you join</h2>
          <ul className="mt-6 max-w-2xl space-y-3 text-sm text-neutral-700">
            <li>• Membership is open to Hamdard University Islamabad Campus students.</li>
            <li>• No prior AWS certification or cloud experience is required.</li>
            <li>• Bring a laptop for hands-on sessions when possible.</li>
            <li>• Respect the community guidelines and fellow learners.</li>
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-8 max-w-2xl space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i}>
                <h3 className="font-bold">{faq.q}</h3>
                <p className="mt-1 text-sm text-neutral-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}