import type { Benefit, NavLink, Product, Service, Social, Step } from './types';

/*
 * All site copy lives here. Anything in [square brackets] is a placeholder NoqTech
 * still needs to supply — search for "[" to find them all.
 */

export const COMPANY = {
  name: 'NoqTech',
  legalName: 'NoqTech Limited',
  email: 'develop@noqtech.com',
  country: 'Ghana',
  responseTime: 'within 24 hours',
  /** Web3Forms access key (public by design — it only allows sending to NoqTech's inbox) */
  web3formsKey: 'a574b88e-46dc-453e-b3e9-6646fd1c496d',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/our-work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/** Profile URLs to be supplied. Icons render as "coming soon" until a URL is set. */
export const SOCIALS: Social[] = [
  { name: 'Instagram', href: '' },
  { name: 'Facebook', href: '' },
  { name: 'LinkedIn', href: '' },
  { name: 'TikTok', href: '' },
];

/* ------------------------------------------------------------------ */
/* Homepage                                                            */
/* ------------------------------------------------------------------ */

/** Option 1 is live. Alternatives: "Goodbye, spreadsheets." · "Software that fits." */
export const HERO = {
  headline: 'Your work, organised.',
  line: 'NoqTech builds websites, apps and management systems for churches, schools, businesses and NGOs across Ghana and Africa.',
};

export const WHAT_WE_BUILD = [
  {
    kind: 'Management systems',
    tagline: 'Members, money and messages in one place.',
    example: 'Church Management System',
    image: { src: '/projects/church-ms/dashboard.webp', alt: 'Church Management System dashboard showing members, groups, events and giving' },
    href: '/products#church-management-system',
  },
  {
    kind: 'Creative tools',
    tagline: 'A full music studio in your browser.',
    example: 'Sonora Studio',
    image: { src: '/projects/sonora/studio.webp', alt: 'Sonora Studio arranging an Afrobeats session with drums, bass, keys and pads' },
    href: '/products#sonora-studio',
  },
  {
    kind: 'Websites and web apps',
    tagline: 'Sites people can actually use.',
    example: 'NoqTech Opportunities',
    image: { src: '/projects/opport/login.webp', alt: 'NoqTech Opportunities sign-in page' },
    href: '/services#websites',
  },
];

export const TESTIMONIAL = {
  quote: '[Client quote — one or two sentences about what changed after working with NoqTech.]',
  name: '[Client name]',
  role: '[Role, Organisation]',
  photo: '[Photo: client portrait, head and shoulders]',
};

export const STEPS: Step[] = [
  { title: 'Tell us what you need.', description: 'A short conversation about how you work today and what is slowing you down.' },
  { title: 'We design and build it.', description: 'You see it take shape and tell us what to change along the way.' },
  { title: 'You launch and grow.', description: 'We help you go live, and we stay on hand when you need support.' },
];

export const MID_CTA = 'More time for what matters.';

export const BENEFITS: Benefit[] = [
  {
    title: 'Built for local needs.',
    line: 'SMS updates, mobile-first screens and pages that load on low data.',
    visual: { placeholder: '[Photo: church administrator sending an SMS update from a phone]' },
  },
  {
    title: 'Easy for non-technical teams.',
    line: 'Clear screens and plain words, so anyone on your team can use it.',
    visual: { placeholder: '[Photo: office staff using a NoqTech system at a desk]' },
  },
  {
    title: 'Support you can reach.',
    line: 'Ongoing help from the team that built your system — just send a message.',
    visual: { placeholder: '[Photo: NoqTech team member helping a client]' },
  },
];

export const STATS = [
  { value: '[X]', label: 'organisations served' },
  { value: '[X]', label: 'people using our software' },
  { value: '[X]', label: 'projects delivered' },
];

export const CLOSING = {
  line: 'Ready to leave the paperwork behind? Let’s build what you need.',
};

/* ------------------------------------------------------------------ */
/* Products — facts only from the live products / repositories         */
/* ------------------------------------------------------------------ */

export const PRODUCTS: Product[] = [
  {
    id: 'church-management-system',
    name: 'Church Management System',
    kind: 'Management system',
    oneLiner: 'Members, ministries, SMS and giving in one system.',
    headline: 'Run your church from one place.',
    description:
      'Keep member records, organise ministries, send SMS broadcasts and track giving by fund — with access set for every role, from pastor to volunteer.',
    features: ['Members and families', 'Ministries and groups', 'SMS and email broadcasts', 'Giving by fund and pledges', 'Attendance and events', 'Role-based access'],
    builtWith: ['Next.js', 'TypeScript', 'Django', 'PostgreSQL', 'Redis', 'Celery'],
    images: [
      { src: '/projects/church-ms/dashboard.webp', alt: 'Church Management System dashboard with directory, groups, events and giving summaries' },
      { src: '/projects/church-ms/finance.webp', alt: 'Finance module showing giving totals, funds and contributions' },
      { src: '/projects/church-ms/attendance.webp', alt: 'Attendance module for creating services and recording check-ins' },
    ],
    link: { label: 'See a live deployment', href: 'https://tlpci-hop.vercel.app' },
  },
  {
    id: 'sonora-studio',
    name: 'Sonora Studio',
    kind: 'Creative tool',
    oneLiner: 'Compose, produce and mix music in your browser.',
    headline: 'A music studio in your browser.',
    description:
      'Compose, produce, arrange, sing, mix, master and export without installing anything. Start from Afrobeats, Amapiano, Highlife × Jazz, Hip-hop or Gospel × R&B, with instruments like the log drum and kalimba built in.',
    features: ['Ready-made genre sessions', 'Piano roll, step sequencer and mixer', 'Vocals, lyrics and mastering', 'AI co-producer that works offline', 'Projects stored in your browser', 'Export your finished track'],
    builtWith: ['React', 'Vite', 'Web Audio'],
    images: [
      { src: '/projects/sonora/studio.webp', alt: 'Sonora Studio arrangement view with an Afrobeats session and the AI co-producer panel' },
      { src: '/projects/sonora/welcome.webp', alt: 'Sonora Studio start screen with Afrobeats, Amapiano, Highlife × Jazz, Hip-hop and Gospel × R&B sessions' },
    ],
    link: { label: 'Open Sonora Studio', href: 'https://productionsoft.vercel.app' },
  },
  {
    id: 'noqtech-opportunities',
    name: 'NoqTech Opportunities',
    kind: 'Web platform',
    oneLiner: 'Scholarships, jobs and events for Ghanaians and Africans.',
    headline: 'Opportunities, in one place.',
    description:
      'Funded scholarships, jobs and events for Ghanaians and Africans, with the deadline tracked for every listing. Sign in with a password or an email link.',
    features: ['Funded Master’s and PhD scholarships', 'Jobs in Ghana', 'Events', 'Deadlines tracked for each listing', 'Password or email-link sign-in'],
    facts: [
      { value: '70+', label: 'funded places and jobs' },
      { value: '7', label: 'regions worldwide' },
    ],
    builtWith: ['Next.js', 'React', 'Vercel'],
    images: [{ src: '/projects/opport/login.webp', alt: 'NoqTech Opportunities sign-in page with listing totals' }],
    link: { label: 'Visit NoqTech Opportunities', href: 'https://noqtech-opport.vercel.app' },
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

/* ------------------------------------------------------------------ */
/* Services — only what NoqTech offers                                 */
/* ------------------------------------------------------------------ */

export const SERVICES: Service[] = [
  {
    id: 'websites',
    name: 'Websites and web apps',
    headline: 'A website or web app your people can actually use.',
    description:
      'From a clear site for your organisation to a full online platform — designed for phones first, quick on slow connections and easy for your team to keep up to date.',
    includes: ['Organisation and business websites', 'Web apps and online platforms', 'Mobile-first, light on data', 'Simple for your team to update'],
    example: { productId: 'noqtech-opportunities', label: 'See NoqTech Opportunities' },
  },
  {
    id: 'management-systems',
    name: 'Management systems',
    headline: 'Swap paper registers and spreadsheets for one simple system.',
    description:
      'A system built around how your organisation runs — records, communication and money in one place, with the right access for each person.',
    includes: ['Member, client or staff records', 'SMS broadcasts', 'Giving and payments tracked by fund', 'Role-based access for staff and volunteers'],
    example: { productId: 'church-management-system', label: 'See the Church Management System' },
  },
];
