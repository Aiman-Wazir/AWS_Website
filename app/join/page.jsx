import Link from 'next/link';
import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Join Us',
  description: 'Become a member of AWS SBG at HUIC.',
};

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <h1 className="font-mono text-[clamp(2.9rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">
        Become a Member.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-neutral-700">
        Be part of our AWS student community and stay updated about cloud learning opportunities,
        events, workshops, and activities.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        {ORG.whatsappUrl === '#' ? (
          <span className="inline-flex min-h-[48px] items-center border border-dashed border-neutral-300 px-5 py-2.5 font-mono text-sm text-neutral-500">
            WhatsApp community link coming soon
          </span>
        ) : (
          <a
            href={ORG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center bg-accent-green px-5 py-2.5 font-mono text-base text-black hover:underline"
          >
            Join WhatsApp Community
          </a>
        )}

        {ORG.instagramUrl === '#' ? (
          <span className="inline-flex min-h-[48px] items-center border border-dashed border-neutral-300 px-5 py-2.5 font-mono text-sm text-neutral-500">
            Instagram — coming soon
          </span>
        ) : (
          <a
            href={ORG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center border border-[#141414] px-5 py-2.5 font-mono text-base hover:bg-[#141414] hover:text-white"
          >
            Follow on Instagram
          </a>
        )}

        {ORG.linkedinUrl === '#' ? (
          <span className="inline-flex min-h-[48px] items-center border border-dashed border-neutral-300 px-5 py-2.5 font-mono text-sm text-neutral-500">
            LinkedIn — coming soon
          </span>
        ) : (
          <a
            href={ORG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center border border-[#141414] px-5 py-2.5 font-mono text-base hover:bg-[#141414] hover:text-white"
          >
            Connect on LinkedIn
          </a>
        )}
      </div>

      <section className="mt-12 max-w-xl border-t border-border-card pt-5">
        <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
          Enable notifications
        </h2>
        <p className="mt-2 text-base text-neutral-600">
          Notification support depends on the platform. Join the WhatsApp community for the most
          reliable updates once the invite link is available.
        </p>
      </section>

      <section className="mt-10">
        <Link
          href="/events"
          className="inline-flex min-h-[44px] items-center text-base underline underline-offset-4 hover:text-neutral-700"
        >
          View upcoming events →
        </Link>
      </section>

      <section className="mt-10 max-w-xl border-t border-border-card pt-5">
        <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
          Join the team
        </h2>
        <p className="mt-2 text-base text-neutral-600">
          Interested in helping organize events, technical programs, or communications? Reach out
          using the contact number on the Contact page to express interest.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex min-h-[44px] items-center text-base underline underline-offset-4 hover:text-neutral-700"
        >
          Contact the organizers →
        </Link>
      </section>
    </div>
  );
}