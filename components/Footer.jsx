import Link from 'next/link';
import { ORG } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-[#cecec8] bg-off-white text-ink">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="font-mono text-lg font-bold">{ORG.fullName}</h2>
            <p className="mt-3 text-sm text-neutral-700">{ORG.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-600">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/join" className="underline underline-offset-4 hover:text-neutral-700">
                  Join the community
                </Link>
              </li>
              <li>
                <Link href="/events" className="underline underline-offset-4 hover:text-neutral-700">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="underline underline-offset-4 hover:text-neutral-700">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-600">
              Support
            </h3>
            <p className="mt-4 text-sm">
              <a href={ORG.phoneHref} className="underline underline-offset-4 hover:text-neutral-700">
                {ORG.phone}
              </a>
            </p>
            <div className="mt-4 flex gap-4 text-sm">
              {ORG.whatsappUrl !== '#' && (
                <a href={ORG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  WhatsApp
                </a>
              )}
              {ORG.instagramUrl !== '#' && (
                <a href={ORG.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  Instagram
                </a>
              )}
              {ORG.linkedinUrl !== '#' && (
                <a href={ORG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#cecec8] pt-6 text-xs text-neutral-600">
          © {new Date().getFullYear()} {ORG.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}