import React from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { FaqSection, type FaqItem } from '@/components/common/FaqSection';
import { PROJECTS } from '@/lib/projects';
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Terra72 Projects — Architecture, Interior & Villa Portfolio in Chennai',
  description:
    'Browse Terra72 architecture, residential villas, apartment developments, corporate interiors, and institutional projects across Chennai, Tamil Nadu, India, and Mozambique.',
  path: '/portfolio.html',
  image: '/images/projects/residential/2.webp',
  keywords: [
    'Terra72 Projects',
    'Chennai architecture portfolio',
    'Residential villa projects Chennai',
    'Interior design portfolio Chennai',
  ],
});

const ARCHIVE_ORPHAN_SLUGS = [
  'andrew_residency.html',
  'ganesh_residence.html',
  'maputo_commercial_residential.html',
  'serene.html',
];

const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: 'What project categories are featured in Terra72 portfolio?',
    answer:
      'Our portfolio covers Residential villas, farm houses, and apartment buildings, Residential & Corporate Interiors, Commercial retail & hospitality developments, Institutional buildings, and Resort & Banquet Hall architecture.',
  },
  {
    question: 'Which Chennai neighborhoods has Terra72 worked in?',
    answer:
      'Documented Chennai project locations on this website include Injambakkam, Nolambur, Ashok Nagar, Korattur, Kilpauk, Egmore, T. Nagar, Tambaram, Mogappair, Chromepet, Kundrathur, Thiruverkadu, Iyyappanthangal, Keelkattalai, Parrys, Spencer Plaza, Thiruninravur, Ponneri, Uthukottai, and Peramanur.',
  },
];

export default function PortfolioPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio.html' },
  ]);
  const webPage = getWebPageJsonLd({
    type: 'CollectionPage',
    path: '/portfolio.html',
    title: 'Terra72 Projects — Architecture, Interior & Villa Portfolio in Chennai',
    description:
      'Selected architecture, residential villa, apartment, commercial interior, and institutional portfolio by Terra72.',
    image: '/images/projects/residential/2.webp',
  });
  const archiveProjects = ARCHIVE_ORPHAN_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <div id="main-content">
        <div id="main-page-content" style={{ paddingTop: 90 }}>
          <PortfolioGrid />

          <section className="t72-seo-section" aria-label="Additional Documented Works and Service Guides">
            <div className="t72-seo-container">
              <div className="t72-seo-head">
                <p className="t72-seo-eyebrow secondary-font">PROJECT ARCHIVE &amp; SPECIALIST GUIDES</p>
                <h2 className="t72-seo-h2">Explore Documented Residences &amp; Service Practices</h2>
                <p className="t72-seo-lead">
                  Open individual project documentation or browse Terra72&apos;s specialist
                  architecture, interiors, commercial fit-out, and turnkey PMC practices in Chennai.
                </p>
              </div>

              {archiveProjects.length > 0 && (
                <div className="t72-archive-strip">
                  {archiveProjects.map((proj) => (
                    <Link key={proj.slug} href={`/${proj.slug}`} className="t72-archive-pill">
                      {proj.title} ({proj.location}) &rarr;
                    </Link>
                  ))}
                </div>
              )}

              <div className="t72-archive-strip">
                {SITE_CONFIG.serviceLandingLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="t72-archive-pill">
                    {item.label} &rarr;
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <FaqSection eyebrow="PORTFOLIO FAQS" heading="Portfolio Overview & Project FAQs" faqs={PORTFOLIO_FAQS} />
        </div>
      </div>

      <PageNavBanner href="/contact.html" title="Let's Talk." subtitleTop="Discuss Your Project" />
    </PageShell>
  );
}
