import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export const ORG_ID = `${SITE_CONFIG.url}/#organization`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

interface PageSeoOptions {
  title: string;
  description: string;
  path: string; // e.g. "/" or "/about.html"
  image?: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

export function buildCanonicalUrl(path: string): string {
  const normalized = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.url}${normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = '/images/projects/residential.webp',
  keywords = [
    'Terra72',
    'Architects in Chennai',
    'Interior Designers in Chennai',
    'Architecture and Interior Design Company in Chennai',
    'Project Management Consultancy Chennai',
    'Residential Architects Chennai',
  ],
  type = 'website',
}: PageSeoOptions): Metadata {
  const canonicalUrl = buildCanonicalUrl(path);
  const ogImage = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;

  return {
    title: title.includes('Terra72') ? { absolute: title } : title,
    description,
    keywords,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: SITE_CONFIG.legalName,
      title,
      description,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    alternateName: ['Terra72 Architecture & Interiors', 'Terra72 Chennai'],
    url: `${SITE_CONFIG.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.url}${SITE_CONFIG.logos.dark}`,
    },
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.telephoneSchema,
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
      jobTitle: 'Founder',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '#85, 4th Floor, Lotus Tower, Anna Salai, Guindy',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600032',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'State', name: 'Tamil Nadu' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Architectural Design & Planning',
      'Residential Architecture',
      'Villa Design',
      'Interior Design & Execution',
      'Commercial & Office Interiors',
      'Turnkey Construction Execution',
      'Project Management Consultancy (PMC)',
      'GFC Construction Documentation & BIM',
      '3D Architectural Visualization',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'project enquiries',
      telephone: SITE_CONFIG.telephoneSchema,
      email: SITE_CONFIG.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_CONFIG.legalName,
    url: `${SITE_CONFIG.url}/`,
    publisher: {
      '@id': ORG_ID,
    },
    inLanguage: 'en-IN',
  };
}

export function getWebPageJsonLd({
  type = 'WebPage',
  path,
  title,
  description,
  image,
}: {
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage';
  path: string;
  title: string;
  description: string;
  image?: string;
}) {
  const url = buildCanonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    about: {
      '@id': ORG_ID,
    },
    publisher: {
      '@id': ORG_ID,
    },
    ...(image
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`,
          },
        }
      : {}),
    inLanguage: 'en-IN',
  };
}

export function getServiceJsonLd({
  name,
  serviceType,
  path,
  description,
}: {
  name: string;
  serviceType: string;
  path: string;
  description: string;
}) {
  const url = buildCanonicalUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: {
      '@id': ORG_ID,
    },
    areaServed: [
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'State', name: 'Tamil Nadu' },
      { '@type': 'Country', name: 'India' },
    ],
  };
}

export function getFaqJsonLd(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function getBlogPostingJsonLd({
  path,
  headline,
  description,
  image,
  datePublished,
  category,
  keywords,
}: {
  path: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  category: string;
  keywords: string[];
}) {
  const url = buildCanonicalUrl(path);
  const imageUrl = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline,
    description,
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
    },
    datePublished,
    dateModified: datePublished,
    articleSection: category,
    keywords: keywords.join(', '),
    mainEntityOfPage: {
      '@id': `${url}#webpage`,
    },
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    author: {
      '@id': ORG_ID,
    },
    publisher: {
      '@id': ORG_ID,
    },
    inLanguage: 'en-IN',
  };
}
