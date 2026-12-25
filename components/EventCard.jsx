import Link from 'next/link';

export default function EventCard({ event }) {
  if (!event) {
    return (
      <div className="border-t border-border-card py-6">
        <p className="text-sm text-neutral-500">Event details will be announced soon.</p>
      </div>
    );
  }

  return (
    <article className="border-t border-border-card py-6">
      <h3 className="font-mono text-xl font-normal tracking-tight">{event.title}</h3>
      <p className="mt-2 text-sm text-neutral-500">
        {event.date}
        {event.location ? ` · ${event.location}` : ''}
      </p>
      <p className="mt-3 text-base text-neutral-700">{event.description}</p>
      {event.href && (
        <Link
          href={event.href}
          className="mt-3 inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-neutral-700"
        >
          View details
        </Link>
      )}
    </article>
  );
}