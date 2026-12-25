import EventCard from '@/components/EventCard';
import { UPCOMING_EVENTS, PAST_EVENTS } from '@/lib/data';

export const metadata = {
  title: 'Events',
  description: 'Upcoming and past events from AWS SBG at HUIC.',
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <h1 className="font-mono text-[clamp(2.9rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">
        Events
      </h1>
      <p className="mt-4 max-w-xl text-lg text-neutral-600">
        Workshops, hands-on sessions, and community meetups at Hamdard University Islamabad Campus.
      </p>

      <section className="mt-12">
        <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
          Upcoming events
        </h2>
        <div className="mt-4">
          {UPCOMING_EVENTS.length > 0 ? (
            UPCOMING_EVENTS.map((event, i) => <EventCard key={i} event={event} />)
          ) : (
            <div className="border-t border-border-card py-10">
              <p className="text-sm text-neutral-500">
                No upcoming events confirmed yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-mono text-[clamp(1.4rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.025em]">
          Past events
        </h2>
        <div className="mt-4">
          {PAST_EVENTS.length > 0 ? (
            PAST_EVENTS.map((event, i) => <EventCard key={i} event={event} />)
          ) : (
            <div className="border-t border-border-card py-10">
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