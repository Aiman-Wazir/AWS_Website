import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Contact',
  description: 'Contact AWS SBG at HUIC.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <h1 className="font-mono text-[clamp(2.9rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">
        Contact us
      </h1>
      <p className="mt-4 max-w-xl text-lg text-neutral-600">
        Get in touch with the student organizers at Hamdard University Islamabad Campus.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="border-t border-border-card pt-5">
          <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            Support and contact number
          </h2>
          <p className="mt-3">
            <a
              href={ORG.phoneHref}
              className="font-mono text-2xl font-bold underline underline-offset-4"
            >
              {ORG.phone}
            </a>
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            For general inquiries about the community and events.
          </p>
        </div>

        <div className="border-t border-border-card pt-5">
          <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            WhatsApp
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Reach out via WhatsApp for quick questions.
          </p>
          {ORG.whatsappUrl === '#' ? (
            <p className="mt-4 text-sm text-neutral-500">
              WhatsApp link coming soon. Use the phone number above for now.
            </p>
          ) : (
            <a
              href={ORG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[48px] items-center bg-accent-green px-5 py-2.5 font-mono text-base text-black hover:underline"
            >
              Open WhatsApp
            </a>
          )}
        </div>

        <div className="border-t border-dashed border-neutral-300 pt-5">
          <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            Email
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Email address will be added here once available.
          </p>
        </div>

        <div className="border-t border-dashed border-neutral-300 pt-5">
          <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
            Social media
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Instagram and LinkedIn links will be added here once available.
          </p>
        </div>
      </div>
    </div>
  );
}