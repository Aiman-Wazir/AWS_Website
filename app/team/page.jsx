import TeamCard from '@/components/TeamCard';
import { TEAM_MEMBERS } from '@/lib/data';

export const metadata = {
  title: 'Team',
  description: 'Meet the team behind AWS SBG at HUIC.',
};

export default function TeamPage() {
  const placeholderCount = 5;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-3xl font-black sm:text-4xl">Meet the team</h1>
      <p className="mt-3 max-w-xl text-sm text-neutral-600">
        Student organizers and faculty advisor leading AWS SBG at Hamdard University Islamabad Campus.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {TEAM_MEMBERS.map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
        {Array.from({ length: placeholderCount }).map((_, i) => (
          <TeamCard key={`placeholder-${i}`} member={null} />
        ))}
      </div>
    </div>
  );
}