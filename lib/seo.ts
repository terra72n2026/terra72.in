import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string; // e.g. "/" or "/about.html"
  image?: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = '/images/projects/residential.webp',
  keywords = [
    'Terra72',
    'Architecture Chennai',
    'Interior Design India',
    'Project Management Consultancy',
    'PMC Chennai',
    'Residential Architecture',
    'Commercial Interiors',
  ],
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path === '/' ? '/' : path}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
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
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logos.dark}`,
    email: SITE_CONFIG.email,
    telephone: '+91-93443-38841',
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '#85, 4th Floor, Lotus Tower, Anna Salai, Guindy',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      postalCode: '600032',
      addressCountry: 'IN',
    },
    areaServed: ['Chennai', 'Tamil Nadu', 'India', 'Mozambique'],
    serviceType: [
      'Architecture',
      'Interior Design',
      'Project Management Consultancy (PMC)',
      'Construction Documentation',
      '3D Visualization',
    ],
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
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}
