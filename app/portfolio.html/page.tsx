import React from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Portfolio — Residential, Commercial, Institutional & Interior Projects',
  description:
    'Browse Terra72 completed and ongoing Architecture, Interior Design, Resort Development, Commercial, Institutional, and Industrial projects across Chennai, India, and Mozambique.',
  path: '/portfolio.html',
  image: '/images/projects/residential/2.webp',
});

export default function PortfolioPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio.html' },
  ]);

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div id="main-content">
        <div id="main-page-content" style={{ paddingTop: 90 }}>
          <PortfolioGrid />
        </div>
      </div>
    </PageShell>
  );
}
