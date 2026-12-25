import { ORG, TEAM_MEMBERS } from '@/lib/data';

export const metadata = {
  title: 'Team',
  description: 'Meet the team behind AWS SBG at HUIC.',
};

// Hero art — 4 tiles (C2, B1, A2, D1)
const HERO_TILES = ['/tiles/C2.svg', '/tiles/B1.svg', '/tiles/A2.svg', '/tiles/D1.svg'];

// Tile avatars for team members — assigned in order.
const AVATAR_TILES = [
  '/tiles/D3.svg',
  '/tiles/B2.svg',
  '/tiles/A3.svg',
  '/tiles/C2.svg',
  '/tiles/D1.svg',
  '/tiles/B3.svg',
  '/tiles/C1.svg',
];

// Inline LinkedIn icon (used when a member has a linkedinUrl)
const LinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width="20"
    height="20"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);

// Group members into sections matching the reference.
function groupTeam(members) {
  const leader = members.find((m) => /leader/i.test(m.role));
  const rest = members.filter((m) => m !== leader);
  return [
    leader ? { title: 'Group Leader', members: [leader] } : null,
    rest.length > 0 ? { title: 'Core Team', members: rest } : null,
  ].filter(Boolean);
}

export default function TeamPage() {
  const sections = groupTeam(TEAM_MEMBERS);

  // Assign tile avatars in order across sections.
  let avatarIndex = 0;
  const withAvatars = sections.map((section) => ({
    ...section,
    members: section.members.map((m) => {
      const avatar = AVATAR_TILES[avatarIndex % AVATAR_TILES.length];
      avatarIndex += 1;
      return { ...m, avatar };
    }),
  }));

  return (
    <main className="builder-landing">
      {/* Black hero — compact, 2×2 grid of 96px tiles */}
      <header className="bg-black text-white">
        <div
          className="mx-auto grid grid-cols-1 md:grid-cols-[1fr_192px]"
          style={{ maxWidth: '1160px' }}
        >
          <div className="px-4 py-8 sm:px-6 md:py-10 lg:px-8 lg:py-12">
            <p className="mb-3 font-mono text-sm uppercase tracking-wider text-neutral-300">
              Hamdard University Islamabad
            </p>
            <h1 className="font-mono text-[clamp(2.2rem,4.5vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.055em]">
              Meet the team
            </h1>
          </div>

          {/* 2×2 mosaic of 96px tiles = 192×192 total */}
          <div
            className="hidden md:grid md:grid-cols-2"
            style={{ gridAutoRows: '96px' }}
            aria-hidden="true"
          >
            {HERO_TILES.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                width={96}
                height={96}
                className="h-full w-full object-cover"
              />
            ))}
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        {/* Open positions — only rendered if ORG.hiringUrl is set and not '#' */}
        {ORG.hiringUrl && ORG.hiringUrl !== '#' && (
          <section className="grid grid-cols-1 gap-4 border-t border-neutral-300 py-8 md:grid-cols-[1fr_1.25fr] md:gap-14">
            <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
              Open positions
            </h2>
            <div>
              <a
                href={ORG.hiringUrl}
                className="block bg-accent-green px-4 py-3 text-center font-sans font-bold text-[#080808] hover:underline"
              >
                Join the Media Team <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        )}

        {/* Team sections */}
        {withAvatars.map((section, sIdx) => (
          <section
            key={section.title}
            className={`grid grid-cols-1 gap-6 py-8 md:grid-cols-[1fr_1.25fr] md:gap-14 ${
              sIdx > 0 ? 'border-t border-neutral-300' : ''
            }`}
          >
            <h2 className="font-mono text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.14] tracking-[-0.05em]">
              {section.title}
            </h2>

            <ul role="list" className="m-0 list-none p-0">
              {section.members.map((member, mIdx) => (
                <li
                  key={member.name}
                  className={`flex items-center gap-[clamp(10px,2vw,22px)] ${
                    mIdx > 0 ? 'mt-3.5 border-t border-neutral-300 pt-3.5' : ''
                  }`}
                >
                  <img
                    src={member.avatar}
                    alt=""
                    width={48}
                    height={48}
                    className="h-auto w-[clamp(36px,5vw,48px)] shrink-0"
                  />
                  <span className="text-[clamp(1.125rem,2vw,1.6rem)] text-ink">
                    {member.name}
                  </span>
                  <span className="ml-2 text-sm text-neutral-500">
                    {member.role !== 'Group Leader' ? member.role : ''}
                  </span>
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="ml-auto inline-flex items-center gap-1.5 py-3 text-base font-bold text-[#07589f] underline"
                    >
                      <LinkedInIcon />
                      LinkedIn
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}