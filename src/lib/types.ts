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

export interface Product {
  id: string;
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
  link: ProductLink;
}

export interface Service {
  id: string;
  name: string;
  headline: string;
  description: string;
  includes: string[];
  /** Product that shows this service in practice */
  example: { productId: string; label: string };
}

export interface Step {
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  line: string;
  visual: Visual;
}

export interface Social {
  name: 'Instagram' | 'Facebook' | 'LinkedIn' | 'TikTok';
  /** Empty until NoqTech supplies the profile URL */
  href: string;
}
