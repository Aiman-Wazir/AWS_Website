import { ORG } from '@/lib/data';

export const metadata = {
  title: 'Contact',
  description: 'Contact AWS SBG at HUIC.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-black sm:text-4xl">Contact us</h1>
      <p className="mt-3 max-w-xl text-sm text-neutral-600">
        Get in touch with the student organizers at Hamdard University Islamabad Campus.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-black p-6">
          <h2 className="text-lg font-black">Support and contact number</h2>
          <p className="mt-3 text-2xl font-black">
            <a href={ORG.phoneHref} className="hover:underline">
              {ORG.phone}
            </a>
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            For general inquiries about the community and events.
          </p>
        </div>

        <div className="rounded-2xl border border-black p-6">
          <h2 className="text-lg font-black">WhatsApp</h2>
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
              className="mt-4 inline-block rounded-full bg-black px-5 py-2 text-sm font-bold text-white hover:bg-neutral-800"
            >
              Open WhatsApp
            </a>
          )}
        </div>

        <div className="rounded-2xl border border-dashed border-neutral-300 p-6">
          <h2 className="text-lg font-black">Email</h2>
          <p className="mt-2 text-sm text-neutral-500">
            Email address will be added here once available.
          </p>
        </div>

        <div className="rounded-2xl border border-dashed border-neutral-300 p-6">
          <h2 className="text-lg font-black">Social media</h2>
          <p className="mt-2 text-sm text-neutral-500">
            Instagram and LinkedIn links will be added here once available.
          </p>
        </div>
      </div>
    </div>
  );
}