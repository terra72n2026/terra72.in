export type ProjectCategory =
  | 'resort'
  | 'commercial'
  | 'institutional'
  | 'industrial'
  | 'residential'
  | 'interior';

export interface ProjectRecord {
  slug: string; // exact URL filename, e.g. "sagar_residence.html"
  title: string;
  seoTitle?: string;
  location: string;
  metaRight: string;
  category: ProjectCategory;
  heroImage: string;
  galleryImages: string[];
  description: string;
  highlights: string[];
  nextHref: string;
  nextTitle: string;
}

export interface PortfolioCard {
  id: string;
  category: ProjectCategory;
  label: string;
  sublabel?: string;
  image: string;
  alt: string;
  href?: string; // project page slug e.g. "/mahesh_residence.html"
  lightboxGroup?: string;
  caption?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageTitle: string;
  bullets: string[];
}
