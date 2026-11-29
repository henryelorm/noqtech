export interface NavLink {
  label: string;
  href: string;
}

export interface Image {
  src: string;
  alt: string;
}

/** A clearly labelled stand-in for a photo NoqTech still needs to supply. */
export interface PlaceholderImage {
  placeholder: string;
}

export type Visual = Image | PlaceholderImage;

export interface ProductLink {
  label: string;
  href: string;
}

/** Icon keys for branded covers and service cards (mapped to Lucide icons in components/icons/keys.tsx) */
export type IconKey = 'zap' | 'shield' | 'swords' | 'house' | 'globe' | 'dashboard' | 'smartphone' | 'sparkles' | 'gamepad' | 'server' | 'pen';

export interface Product {
  id: string;
  /** flagship = the three main products; apps and games are shown in a compact grid */
  group: 'flagship' | 'apps' | 'games';
  status?: 'in-development';
  /** Icon for the branded cover shown when there are no screenshots */
  icon: IconKey;
  name: string;
  /** Short category shown above the name */
  kind: string;
  /** One line for cards */
  oneLiner: string;
  /** Benefit-led headline for the product page */
  headline: string;
  description: string;
  features: string[];
  /** Facts taken from the live product (never invented) */
  facts?: { value: string; label: string }[];
  /** Technologies, shown on the Work page only */
  builtWith: string[];
  images: Image[];
  link?: ProductLink;
  /** Search result title for the product's own page */
  seoTitle: string;
  /** Search result description (aim for 140–160 characters) */
  seoDescription: string;
  /** schema.org applicationCategory */
  schemaCategory: 'BusinessApplication' | 'MultimediaApplication' | 'EducationalApplication' | 'UtilitiesApplication' | 'SecurityApplication' | 'GameApplication';
}

export interface Service {
  id: string;
  name: string;
  icon: IconKey;
  headline: string;
  description: string;
  includes: string[];
  /** Product that shows this service in practice */
  example?: { productId: string; label: string };
}

export interface Step {
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  line: string;
  /** An image, a labelled placeholder, or the built-in support/contact panel */
  visual: Visual | { panel: 'support' };
}

export interface Social {
  name: 'Instagram' | 'Facebook' | 'LinkedIn' | 'TikTok';
  /** Empty until NoqTech supplies the profile URL */
  href: string;
}
