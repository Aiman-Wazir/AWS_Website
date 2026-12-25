import TeamCard from '@/components/TeamCard';
import { TEAM_MEMBERS } from '@/lib/data';

export const metadata = {
  title: 'Team',
  description: 'Meet the team behind AWS SBG at HUIC.',
};

export default function TeamPage() {
  const placeholderCount = 5;

  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <h1 className="font-mono text-[clamp(2.9rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">
        Meet the team
      </h1>
      <p className="mt-4 max-w-xl text-lg text-neutral-600">
        Student organizers and faculty advisor leading AWS SBG at Hamdard University Islamabad Campus.
      </p>

      <ul className="mt-10 max-w-3xl">
        {TEAM_MEMBERS.map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
        {Array.from({ length: placeholderCount }).map((_, i) => (
          <TeamCard key={`placeholder-${i}`} member={null} />
        ))}
      </ul>
    </div>
  );
}