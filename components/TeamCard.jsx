export default function TeamCard({ member }) {
  if (!member) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-neutral-300 p-6 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-neutral-400">
          Coming Soon
        </div>
        <p className="mt-4 text-sm font-semibold text-neutral-400">Coming Soon</p>
        <p className="text-xs text-neutral-400">Team member to be announced</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center rounded-2xl border border-black p-6 text-center transition-shadow hover:shadow-md">
      <div
        className={`flex h-24 w-24 items-center justify-center rounded-full ${member.color} text-2xl font-black text-white`}
        aria-hidden="true"
      >
        {member.name.charAt(0)}
      </div>
      <h3 className="mt-4 text-sm font-bold uppercase tracking-wide">{member.name}</h3>
      <p className="mt-1 text-xs text-neutral-600">{member.role}</p>
    </div>
  );
}