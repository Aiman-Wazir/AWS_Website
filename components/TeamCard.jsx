export default function TeamCard({ member }) {
  if (!member) {
    return (
      <li className="flex items-center gap-5 border-t border-neutral-200 py-4">
        <div className="h-12 w-12 shrink-0 rounded-full bg-neutral-100" aria-hidden="true" />
        <div>
          <p className="text-lg font-medium text-neutral-400">Coming Soon</p>
          <p className="text-sm text-neutral-400">Team member to be announced</p>
        </div>
      </li>
    );
  }

  return (
    <li className="flex items-center gap-5 border-t border-neutral-200 py-4">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${member.color} font-mono text-lg text-white`}
        aria-hidden="true"
      >
        {member.name.charAt(0)}
      </div>
      <div>
        <p className="text-lg font-medium">{member.name}</p>
        <p className="text-sm text-neutral-500">{member.role}</p>
      </div>
    </li>
  );
}