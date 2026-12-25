import Link from 'next/link';
import { ORG } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-black bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-black">{ORG.fullName}</h2>
            <p className="mt-3 text-sm text-neutral-300">{ORG.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/join" className="hover:underline">
                  Join the community
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:underline">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400">
              Support
            </h3>
            <p className="mt-4 text-sm">
              <a href={ORG.phoneHref} className="hover:underline">
                {ORG.phone}
              </a>
            </p>
            <div className="mt-4 flex gap-4 text-sm">
              {ORG.whatsappUrl !== '#' && (
                <a href={ORG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  WhatsApp
                </a>
              )}
              {ORG.instagramUrl !== '#' && (
                <a href={ORG.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Instagram
                </a>
              )}
              {ORG.linkedinUrl !== '#' && (
                <a href={ORG.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-800 pt-6 text-xs text-neutral-400">
          © {new Date().getFullYear()} {ORG.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}