import EventCard from '@/components/EventCard';
import { UPCOMING_EVENTS, PAST_EVENTS } from '@/lib/data';

export const metadata = {
  title: 'Events',
  description: 'Upcoming and past events from AWS SBG at HUIC.',
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-black sm:text-4xl">Events</h1>
      <p className="mt-3 max-w-xl text-sm text-neutral-600">
        Workshops, hands-on sessions, and community meetups at Hamdard University Islamabad Campus.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-black">Upcoming events</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_EVENTS.length > 0 ? (
            UPCOMING_EVENTS.map((event, i) => <EventCard key={i} event={event} />)
          ) : (
            <div className="col-span-full rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
              <p className="text-sm text-neutral-500">
                No upcoming events confirmed yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-xl font-black">Past events</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PAST_EVENTS.length > 0 ? (
            PAST_EVENTS.map((event, i) => <EventCard key={i} event={event} />)
          ) : (
            <div className="col-span-full rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
              <p className="text-sm text-neutral-500">
                Past event details will be added once confirmed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}