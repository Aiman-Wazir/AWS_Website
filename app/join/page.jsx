import Link from 'next/link';
import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Join Us',
  description: 'Become a member of AWS SBG at HUIC.',
};

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-black sm:text-4xl">Become a Member.</h1>
      <p className="mt-4 max-w-xl text-base text-neutral-700">
        Be part of our AWS student community and stay updated about cloud learning opportunities,
        events, workshops, and activities.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        {ORG.whatsappUrl === '#' ? (
          <span className="rounded-full border border-dashed border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-500">
            WhatsApp community link coming soon
          </span>
        ) : (
          <a
            href={ORG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-black px-6 py-3 text-sm font-bold text-white hover:bg-neutral-800"
          >
            Join WhatsApp Community
          </a>
        )}

        {ORG.instagramUrl === '#' ? (
          <span className="rounded-full border border-dashed border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-500">
            Instagram — coming soon
          </span>
        ) : (
          <a
            href={ORG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-black px-6 py-3 text-sm font-bold hover:bg-black hover:text-white"
          >
            Follow on Instagram
          </a>
        )}

        {ORG.linkedinUrl === '#' ? (
          <span className="rounded-full border border-dashed border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-500">
            LinkedIn — coming soon
          </span>
        ) : (
          <a
            href={ORG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-black px-6 py-3 text-sm font-bold hover:bg-black hover:text-white"
          >
            Connect on LinkedIn
          </a>
        )}
      </div>

      <section className="mt-12 max-w-xl">
        <h2 className="text-xl font-black">Enable notifications</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Notification support depends on the platform. Join the WhatsApp community for the most
          reliable updates once the invite link is available.
        </p>
      </section>

      <section className="mt-10">
        <Link
          href="/events"
          className="text-sm font-bold underline underline-offset-4 hover:text-neutral-600"
        >
          View upcoming events →
        </Link>
      </section>

      <section className="mt-10 max-w-xl">
        <h2 className="text-xl font-black">Join the team</h2>
        <p className="mt-2 text-sm text-neutral-600">
          Interested in helping organize events, technical programs, or communications? Reach out
          using the contact number on the Contact page to express interest.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-block text-sm font-bold underline underline-offset-4 hover:text-neutral-600"
        >
          Contact the organizers →
        </Link>
      </section>
    </div>
  );
}