import Link from 'next/link';

export default function EventCard({ event }) {
  if (!event) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 p-8 text-center">
        <p className="text-sm text-neutral-500">Event details will be announced soon.</p>
      </div>
    );
  }

  return (
    <article className="flex flex-col rounded-2xl border border-black p-6 transition-shadow hover:shadow-md">
      <h3 className="text-lg font-bold">{event.title}</h3>
      <p className="mt-2 text-sm text-neutral-600">{event.date}</p>
      <p className="text-sm text-neutral-600">{event.location}</p>
      <p className="mt-3 flex-1 text-sm text-neutral-700">{event.description}</p>
      {event.href && (
        <Link
          href={event.href}
          className="mt-4 inline-block text-sm font-bold underline underline-offset-4 hover:text-neutral-600"
        >
          View details
        </Link>
      )}
    </article>
  );
}