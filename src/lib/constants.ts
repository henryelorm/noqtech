import type { Benefit, NavLink, Product, Service, Social, Step } from './types';

/*
 * All site copy lives here. Anything in [square brackets] is a placeholder NoqTech
 * still needs to supply — search for "[" to find them all.
 */

export const COMPANY = {
  name: 'NoqTech',
  legalName: 'NoqTech Limited',
  email: 'noqtech.official@gmail.com',
  country: 'Ghana',
  responseTime: 'within 24 hours',
  /** Web3Forms access key (public by design — it only allows sending to NoqTech's inbox) */
  web3formsKey: 'a574b88e-46dc-453e-b3e9-6646fd1c496d',
  /** Google Search Console verification token (the content="…" value). Empty until supplied. */
  googleSiteVerification: '',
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
  { name: 'Instagram', href: 'https://www.instagram.com/noqtech.official/' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596729130399' },
  { name: 'LinkedIn', href: '' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@noqtechofficial' },
];

/* ------------------------------------------------------------------ */
/* Homepage                                                            */
/* ------------------------------------------------------------------ */

/** Option 1 is live. Alternatives: "Goodbye, spreadsheets." · "Software that fits." */
export const HERO = {
  headline: 'Your work, organised.',
  line: 'NoqTech builds websites, apps, AI tools and management systems for churches, schools, businesses and NGOs across Ghana and Africa.',
};

/**
 * Organisations NoqTech has worked with. Shown as a static "Trusted by" row; with five
 * or more, switch ClientsBand to its marquee layout (see components/sections/ClientsBand.tsx).
 */
export const CLIENTS = [
  { name: 'Weshield Engineering', href: 'https://weshieldengineering.com/', logo: '/clients/weshield.webp', width: 218, height: 160 },
  { name: 'Studio 50', href: 'https://studio50-production.up.railway.app/', logo: '/clients/studio50.webp', width: 722, height: 160 },
];

export const WHAT_WE_BUILD = [
  {
    kind: 'Management systems',
    tagline: 'Members, money and messages in one place.',
    example: 'Church Management System',
    image: { src: '/projects/church-ms/dashboard.webp', alt: 'Church Management System dashboard showing members, groups, events and giving' },
    href: '/products/church-management-system/',
  },
  {
    kind: 'Creative tools',
    tagline: 'A music studio in your browser, with an AI co-producer.',
    example: 'Sonora Studio',
    image: { src: '/projects/sonora/studio.webp', alt: 'Sonora Studio arranging an Afrobeats session with drums, bass, keys and pads' },
    href: '/products/sonora-studio/',
  },
  {
    kind: 'Websites and web apps',
    tagline: 'Sites people can actually use.',
    example: 'NoqTech Opportunities',
    image: { src: '/projects/opport/login.webp', alt: 'NoqTech Opportunities sign-in page' },
    href: '/services#websites',
  },
];

/** Hidden on the site until a real quote replaces the [bracketed] placeholder. */
export const TESTIMONIAL = {
  quote: '[Client quote — one or two sentences about what changed after working with NoqTech.]',
  name: '[Client name]',
  role: '[Role, Organisation]',
  /** Image path once supplied, e.g. '/images/testimonial.webp' */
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
    visual: { src: '/images/benefit-sms.webp', alt: 'Church Management System sending an SMS broadcast to members, with an option to text a single Ghana mobile number' },
  },
  {
    title: 'Easy for non-technical teams.',
    line: 'Clear screens and plain words, so anyone on your team can use it.',
    visual: { src: '/images/benefit-mobile.webp', alt: 'The Church Management System dashboard and NoqTech Opportunities on phone screens' },
  },
  {
    title: 'Support you can reach.',
    line: 'Ongoing help from the team that built your system — just send a message.',
    visual: { panel: 'support' },
  },
];

/** Real, checkable numbers. Swap in client figures (e.g. organisations served) when available. */
export const STATS = [
  { value: '3', label: 'products live today' },
  { value: '70+', label: 'scholarships and jobs listed on NoqTech Opportunities' },
  { value: '24h', label: 'to reply to every enquiry' },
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
    group: 'flagship',
    icon: 'dashboard',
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
    seoTitle: 'Church management system for churches in Ghana',
    seoDescription:
      'Church management software built in Ghana: member records, ministries, SMS broadcasts, giving by fund, attendance and role-based access in one place.',
    schemaCategory: 'BusinessApplication',
  },
  {
    id: 'sonora-studio',
    group: 'flagship',
    icon: 'sparkles',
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
    seoTitle: 'Sonora Studio — make music in your browser',
    seoDescription:
      'Compose, produce, mix and master Afrobeats, Amapiano, Highlife, Hip-hop and Gospel in your browser with Sonora Studio, a music app built by NoqTech in Ghana.',
    schemaCategory: 'MultimediaApplication',
  },
  {
    id: 'noqtech-opportunities',
    group: 'flagship',
    icon: 'globe',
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
    seoTitle: 'NoqTech Opportunities — scholarships, jobs and events for Africans',
    seoDescription:
      'Find funded Master’s and PhD scholarships, jobs in Ghana and events for Ghanaians and Africans, with the deadline tracked for every listing.',
    schemaCategory: 'EducationalApplication',
  },
  /* ---------------- Apps ---------------- */
  {
    id: 'wifi-speed-tester',
    group: 'apps',
    icon: 'zap',
    name: 'WiFi Speed Tester',
    kind: 'Mobile app',
    oneLiner: 'Fast, accurate speed tests for WiFi and mobile networks.',
    headline: 'Know exactly how fast your connection is.',
    description:
      'A fast, lightweight speed test for WiFi and mobile networks — download, upload, ping and jitter in one tap, with a network quality score and a full test history. Used by over 1.2 million users worldwide.',
    features: ['Download, upload, ping and jitter', 'Network quality score', 'Test history with charts', 'Works on WiFi, 5G, 4G and 3G', 'Dark mode', 'Light on battery'],
    facts: [{ value: '1M+', label: 'installs' }],
    builtWith: ['React Native', 'Android'],
    images: [{ src: '/projects/wifi-speed-tester/cover.webp', alt: 'WiFi Speed Tester screens: test history, the speed gauge, and results with a network quality score' }],
    link: { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.noqtech.wifispeedtest' },
    seoTitle: 'WiFi Speed Tester — internet speed test app for Android',
    seoDescription:
      'Test your WiFi and mobile internet speed in one tap: download, upload, ping and jitter, a network quality score and a full test history. By NoqTech.',
    schemaCategory: 'UtilitiesApplication',
  },
  {
    id: 'noqshield-pro',
    group: 'apps',
    icon: 'shield',
    name: 'NoqShield Pro',
    kind: 'Security app',
    oneLiner: 'A secure, encrypted vault for your private files.',
    headline: 'Keep private files private.',
    description: 'A secure file vault and encryption app. Military-grade AES-256 local storage for privacy.',
    features: ['Encrypted file vault', 'AES-256 encryption', 'Files stored locally on your device', 'iOS and Android'],
    facts: [{ value: 'AES-256', label: 'encryption' }],
    builtWith: ['iOS', 'Android'],
    images: [],
    seoTitle: 'NoqShield Pro — encrypted file vault app',
    seoDescription:
      'NoqShield Pro is a secure file vault and encryption app for iOS and Android, keeping private files in AES-256 encrypted storage on your own device.',
    schemaCategory: 'SecurityApplication',
  },
  /* ---------------- Games ---------------- */
  {
    id: 'void-arena',
    group: 'games',
    icon: 'swords',
    name: 'Void Arena',
    kind: 'PC game',
    oneLiner: 'A tactical shooter built on Unreal Engine 5.',
    headline: 'Precision gunplay in atmospheric 3D worlds.',
    description: 'A tactical PC shooter built on Unreal Engine 5. High-precision gunplay and atmospheric 3D environments.',
    features: ['Tactical first-person shooter', 'High-precision gunplay', 'Atmospheric 3D environments', 'Built on Unreal Engine 5'],
    facts: [{ value: 'UE5', label: 'engine' }],
    builtWith: ['Unreal Engine 5', 'C++'],
    images: [],
    seoTitle: 'Void Arena — tactical PC shooter on Unreal Engine 5',
    seoDescription: 'Void Arena is a tactical PC shooter from NoqTech, built on Unreal Engine 5 with high-precision gunplay and atmospheric 3D environments.',
    schemaCategory: 'GameApplication',
  },
  {
    id: 'life-simulation-game',
    group: 'games',
    status: 'in-development',
    icon: 'house',
    name: 'Life-simulation game',
    kind: 'Game · in development',
    oneLiner: 'A life-simulation game, coming soon.',
    headline: 'A living world shaped by your choices.',
    description:
      'A life-simulation game in development at NoqTech, where players guide characters through everyday life — building homes, careers and relationships in a living world shaped by their choices.',
    features: ['Guide characters through everyday life', 'Homes, careers and relationships', 'A world shaped by your choices'],
    builtWith: ['In development'],
    images: [],
    seoTitle: 'Life-simulation game in development',
    seoDescription:
      'NoqTech is building a life-simulation game where players guide characters through everyday life — homes, careers and relationships in a living world.',
    schemaCategory: 'GameApplication',
  },
];

export const FLAGSHIP_PRODUCTS = PRODUCTS.filter((p) => p.group === 'flagship');
export const OTHER_PRODUCTS = PRODUCTS.filter((p) => p.group !== 'flagship');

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
    icon: 'globe',
    headline: 'A website or web app your people can actually use.',
    description:
      'From a clear site for your organisation to a full online platform — designed for phones first, quick on slow connections and easy for your team to keep up to date.',
    includes: ['Organisation and business websites', 'Web apps and online platforms', 'Mobile-first, light on data', 'Simple for your team to update'],
    example: { productId: 'noqtech-opportunities', label: 'See NoqTech Opportunities' },
  },
  {
    id: 'management-systems',
    name: 'Management systems',
    icon: 'dashboard',
    headline: 'Swap paper registers and spreadsheets for one simple system.',
    description:
      'A system built around how your organisation runs — records, communication and money in one place, with the right access for each person.',
    includes: ['Member, client or staff records', 'SMS broadcasts', 'Giving and payments tracked by fund', 'Role-based access for staff and volunteers'],
    example: { productId: 'church-management-system', label: 'See the Church Management System' },
  },
  {
    id: 'ai',
    name: 'AI and automation',
    icon: 'sparkles',
    headline: 'Put AI to work in your organisation.',
    description:
      'AI built into the tools your team already uses — assistants, smart search and document handling, plus automation that takes repetitive work off your plate.',
    includes: ['AI assistants and chat', 'Document and data automation', 'Smart search and recommendations', 'Connections to leading AI models'],
    example: { productId: 'sonora-studio', label: 'See Sonora Studio’s AI co-producer' },
  },
  {
    id: 'mobile-apps',
    name: 'Mobile apps',
    icon: 'smartphone',
    headline: 'Apps people keep on their phones.',
    description: 'Android and iOS apps, including cross-platform builds — fast, light on data and ready for the app stores.',
    includes: ['Android and iOS apps', 'Cross-platform with React Native', 'Light on data and battery', 'App store publishing'],
    example: { productId: 'wifi-speed-tester', label: 'See WiFi Speed Tester' },
  },
  {
    id: 'games',
    name: 'Game development',
    icon: 'gamepad',
    headline: 'Games that pull people in.',
    description: '2D and 3D games for PC and mobile, built with Unreal Engine and Unity — from gameplay systems to 3D environments.',
    includes: ['2D and 3D games', 'Unreal Engine and Unity', 'Gameplay and multiplayer systems', '3D environments and assets'],
    example: { productId: 'void-arena', label: 'See Void Arena' },
  },
  {
    id: 'cloud',
    name: 'Cloud, APIs and integrations',
    icon: 'server',
    headline: 'The engine behind your app.',
    description: 'Secure APIs, databases and cloud hosting, connected to the services you rely on — like SMS and email.',
    includes: ['APIs and backends', 'Cloud hosting and deployment', 'SMS and email integrations', 'Security and role-based access'],
    example: { productId: 'church-management-system', label: 'See the Church Management System' },
  },
  {
    id: 'design',
    name: 'Product design',
    icon: 'pen',
    headline: 'Design that makes sense the first time.',
    description: 'Research, user flows and interface design, so your product is simple to use before a line of code is written.',
    includes: ['User research and flows', 'Wireframes and prototypes', 'Interface design', 'Design systems'],
  },
];
