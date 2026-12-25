import Link from 'next/link';
import { ORG } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-[#cecec8] bg-off-white text-ink">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <strong className="block font-mono text-base font-bold">{ORG.shortName}</strong>
          <small className="block text-sm text-neutral-600">Hamdard University Islamabad Campus</small>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/join" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
            Join the community
          </Link>
          <Link href="/events" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
            Events
          </Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center underline underline-offset-4">
            Contact us
          </Link>
        </nav>
      </div>
    </footer>
  );
}