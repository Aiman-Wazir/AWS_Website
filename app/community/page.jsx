import Link from 'next/link';
import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Community',
  description: 'Meet your campus builders at AWS SBG at HUIC.',
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-black sm:text-4xl">Meet your campus builders.</h1>
      <p className="mt-4 max-w-xl text-base text-neutral-700">
        Bring a cloud question, find a study partner, or join us for a hands-on AWS session.
      </p>

      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-black p-6">
          <h2 className="text-lg font-black">WhatsApp community</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Our primary channel for updates, session reminders, and community discussion.
          </p>
          {ORG.whatsappUrl === '#' ? (
            <p className="mt-4 text-sm font-semibold text-neutral-500">
              WhatsApp invite link coming soon.
            </p>
          ) : (
            <a
              href={ORG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-black px-5 py-2 text-sm font-bold text-white hover:bg-neutral-800"
            >
              Join WhatsApp
            </a>
          )}
        </div>

        <div className="rounded-2xl border border-black p-6">
          <h2 className="text-lg font-black">Social media</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Follow for event announcements and behind-the-scenes updates.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {ORG.instagramUrl === '#' ? (
              <span className="text-sm text-neutral-500">Instagram — coming soon</span>
            ) : (
              <a href={ORG.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline">
                Instagram
              </a>
            )}
            {ORG.linkedinUrl === '#' ? (
              <span className="text-sm text-neutral-500">LinkedIn — coming soon</span>
            ) : (
              <a href={ORG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-black">Community engagement</h2>
        <p className="mt-3 max-w-2xl text-sm text-neutral-700">
          Members participate in workshops, collaborative project builds, and peer learning sessions.
          The group is student-led and driven by curiosity about cloud technology.
        </p>
        <Link
          href="/events"
          className="mt-6 inline-block rounded-full border-2 border-black px-6 py-3 text-sm font-bold hover:bg-black hover:text-white"
        >
          Browse events
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-black">Before you join</h2>
        <ul className="mt-4 max-w-2xl space-y-2 text-sm text-neutral-700">
          <li>• Open to Hamdard University Islamabad Campus students.</li>
          <li>• No prior cloud experience needed.</li>
          <li>• Bring a laptop for hands-on sessions.</li>
        </ul>
      </section>
    </div>
  );
}