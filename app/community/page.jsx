import Link from 'next/link';
import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Community',
  description: 'Meet your campus builders at AWS SBG at HUIC.',
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <h1 className="font-mono text-[clamp(2.9rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">
        Meet your campus builders.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-neutral-700">
        Bring a cloud question, find a study partner, or join us for a hands-on AWS session.
      </p>

      <section className="mt-12 grid gap-10 md:grid-cols-2">
        <div className="border-t border-border-card pt-5">
          <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            WhatsApp community
          </h2>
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
              className="mt-4 inline-flex min-h-[48px] items-center bg-accent-green px-5 py-2.5 font-mono text-base text-black hover:underline"
            >
              Join WhatsApp
            </a>
          )}
        </div>

        <div className="border-t border-border-card pt-5">
          <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            Social media
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Follow for event announcements and behind-the-scenes updates.
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            {ORG.instagramUrl === '#' ? (
              <span className="text-sm text-neutral-500">Instagram — coming soon</span>
            ) : (
              <a href={ORG.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4">
                Instagram
              </a>
            )}
            {ORG.linkedinUrl === '#' ? (
              <span className="text-sm text-neutral-500">LinkedIn — coming soon</span>
            ) : (
              <a href={ORG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
          Community engagement
        </h2>
        <p className="mt-3 max-w-2xl text-base text-neutral-700">
          Members participate in workshops, collaborative project builds, and peer learning sessions.
          The group is student-led and driven by curiosity about cloud technology.
        </p>
        <Link
          href="/events"
          className="mt-6 inline-flex min-h-[48px] items-center border border-[#141414] px-5 py-2.5 font-mono text-base hover:bg-[#141414] hover:text-white"
        >
          Browse events
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
          Before you join
        </h2>
        <ul className="mt-4 max-w-2xl space-y-2 text-base text-neutral-700">
          <li>• Open to Hamdard University Islamabad Campus students.</li>
          <li>• No prior cloud experience needed.</li>
          <li>• Bring a laptop for hands-on sessions.</li>
        </ul>
      </section>
    </div>
  );
}