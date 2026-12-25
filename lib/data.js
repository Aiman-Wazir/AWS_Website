// Centralized organization, team, and event data.
// Update this file to change content across the site.

export const ORG = {
  // --- Identity ---
  fullName:
    'AWS Student Builder Group at Hamdard University Islamabad Campus',
  shortName: 'AWS SBG at HUIC',
  tagline: 'Build with AWS on campus.',
  description:
    'A student-led community exploring cloud computing through AWS workshops, hands-on learning, and collaboration at Hamdard University Islamabad Campus.',

  // --- Contact ---
  phone: '0347-2665814',
  phoneHref: 'tel:+923472665814',
  email: '', // Leave empty until confirmed; UI shows placeholder

  // --- External links ---
  // Leave as '#' until you have real URLs; the UI hides/disables them.
  whatsappUrl: '#', // e.g. 'https://chat.whatsapp.com/XXXXXXXXXXXX'
  whatsappLabel: 'Join WhatsApp community',
  instagramUrl: '#',
  linkedinUrl: '#',
  meetupUrl: '#',

  // --- Team page ---
  // URL for "Open positions" section on Team page.
  // Leave as '#' or empty to hide that section.
  hiringUrl: '#', // e.g. '/join/media' or external form URL

  // --- Location ---
  location: 'Hamdard University Islamabad Campus, Chak Shahzad, Islamabad',
};

// Team members. Add more entries as the team grows.
// Fields:
//   name         (required) — full name shown on card/row
//   role         (required) — job title / position
//   color        (optional) — fallback avatar color (used if no tile avatar)
//   linkedinUrl  (optional) — if set, a LinkedIn link renders on the Team page
//   avatar       (optional) — path to a specific tile SVG, e.g. '/tiles/D3.svg'
//                             if omitted, the page cycles through the tile set
export const TEAM_MEMBERS = [
  {
    name: 'ENGR. SANA MUKHTAR',
    role: 'Faculty Advisor',
    color: 'bg-rose-500',
  },
  {
    name: 'OSAMA SAEED',
    role: 'Group Leader',
    color: 'bg-amber-500',
  },
  {
    name: 'UMER KHOKHAR',
    role: 'Secretary',
    color: 'bg-emerald-500',
  },
  {
    name: 'MUHAMMAD ATIQ',
    role: 'Director, Technical Programs',
    color: 'bg-sky-500',
  },
  {
    name: 'RAWAHA SAJID',
    role: 'Director, Operations & Logistics',
    color: 'bg-violet-500',
  },
  {
    name: 'HASSAN AHMAD',
    role: 'Director, Events & Partnerships',
    color: 'bg-orange-500',
  },
  {
    name: 'KHURRAM SHAHZAD',
    role: 'Director, Marketing & Communications',
    color: 'bg-teal-500',
  },
];

// Events. Leave empty until confirmed event details exist.
// Event shape (all fields optional except title):
// {
//   title: 'AWS Campus Connect',
//   date: 'March 15, 2026',
//   location: 'Hamdard University Islamabad Campus',
//   description: 'A short description of the session.',
//   href: '/events/aws-campus-connect',  // optional detail link
//   tags: ['On campus', 'Session full'], // optional (upcoming events)
//   attendees: '87 attendees',           // optional (past events)
// }
export const UPCOMING_EVENTS = [];
export const PAST_EVENTS = [];

// Frequently asked questions — used on the homepage.
export const FAQS = [
  {
    q: 'Who can join?',
    a: 'Membership is free for Hamdard University Islamabad Campus students, across all degree programs.',
  },
  {
    q: 'Do I need cloud experience?',
    a: 'You can start with the basics. Check the session description for any prerequisites.',
  },
  {
    q: 'What is AWS SBG at HUIC?',
    a: 'A student-led community focused on learning cloud computing through AWS workshops, projects, and peer collaboration.',
  },
  {
    q: 'How do I stay updated?',
    a: 'Join the community through the Join Us page and enable notifications where supported.',
  },
];