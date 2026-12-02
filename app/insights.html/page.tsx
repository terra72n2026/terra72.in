import React from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { InsightsFilterClient } from '@/components/insights/InsightsFilterClient';
import { INSIGHTS_ARTICLES } from '@/lib/insights';
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Insights — Architecture, Interior Design & PMC Perspectives | Terra72 Chennai',
  description:
    'Read architectural insights, Chennai interior design ideas, climate-responsive house planning strategies, and PMC turnkey delivery guides from Terra72 in Guindy, Chennai.',
  path: '/insights.html',
  image: '/images/space-planning-architecture-t72.webp',
  keywords: [
    'Terra72 Insights',
    'Architects in Chennai guides',
    'Chennai interior design ideas',
    'Climate responsive homes Chennai',
    'Architecture and PMC services Chennai',
  ],
});

export default function InsightsIndexPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights.html' },
  ]);

  const webPage = getWebPageJsonLd({
    type: 'CollectionPage',
    path: '/insights.html',
    title: 'Insights — Architecture, Interior Design & PMC Perspectives | Terra72 Chennai',
    description:
      'Editorial articles on choosing architects in Chennai, modern home interiors, climate-responsive architecture, and integrated PMC execution.',
    image: '/images/space-planning-architecture-t72.webp',
  });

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

      <section className="t72-landing-hero">
        <div className="t72-seo-container">
          <nav aria-label="Breadcrumb" className="t72-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Insights</span>
          </nav>

          <p className="t72-seo-eyebrow secondary-font">TERRA72 EDITORIAL JOURNAL</p>
          <h1 className="t72-landing-h1">
            Perspectives on Architecture, Interior Design &amp; Project Execution
          </h1>
          <p className="t72-seo-lead">
            Practical studio articles written from our practice in Guindy, Chennai—covering
            architectural selection, home interiors, climate resilience, GFC documentation, and
            turnkey Project Management Consultancy (PMC).
          </p>
        </div>
      </section>

      <section className="t72-seo-section" aria-label="Published Insights Articles">
        <div className="t72-seo-container">
          <InsightsFilterClient articles={INSIGHTS_ARTICLES} />
        </div>
      </section>

      <section className="t72-seo-section" aria-label="Chennai Service Pages">
        <div className="t72-seo-container">
          <div className="t72-seo-head">
            <p className="t72-seo-eyebrow secondary-font">STUDIO PRACTICES</p>
            <h2 className="t72-seo-h2">Explore Related Terra72 Services in Chennai</h2>
          </div>
          <div className="t72-archive-strip">
            {SITE_CONFIG.serviceLandingLinks.map((item) => (
              <Link key={item.href} href={item.href} className="t72-archive-pill">
                {item.label} &rarr;
              </Link>
            ))}
            <Link href="/portfolio.html" className="t72-archive-pill">
              Explore Portfolio &rarr;
            </Link>
            <Link href="/tcalc.html" className="t72-archive-pill">
              Construction Cost Estimator &rarr;
            </Link>
          </div>
        </div>
      </section>

      <PageNavBanner href="/contact.html" title="Let's Talk." subtitleTop="Discuss Your Project" />
    </PageShell>
  );
}
