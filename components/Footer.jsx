import Link from 'next/link';
import { ORG } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-[#cecec8] bg-off-white text-ink">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-4 pt-8 pb-24 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <strong className="block font-mono text-base font-bold">
            AWS Student Builder Group
          </strong>
          <small className="block text-sm text-neutral-600">
            Hamdard University Islamabad
          </small>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
        >
          <Link
            href="/join"
            className="inline-flex min-h-[44px] items-center underline underline-offset-4"
          >
            Join the community
          </Link>
          {ORG.meetupUrl && ORG.meetupUrl !== '#' && (
            <a
              href={ORG.meetupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center underline underline-offset-4"
            >
              Meetup
            </a>
          )}
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center underline underline-offset-4"
          >
            Contact us
          </Link>
        </nav>
      </div>
    </footer>
  );
}