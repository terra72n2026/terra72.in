import React from 'react';
import { CostEstimatorClient } from '@/components/tcalc/CostEstimatorClient';
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Construction & Interior Cost Estimator — Chennai | Terra72',
  description:
    'Calculate construction, civil works, interior fit-out, and statutory approval estimates with Terra72 interactive budget calculator and PDF export.',
  path: '/tcalc.html',
  image: '/images/moz-logo.webp',
  keywords: [
    'Construction cost calculator Chennai',
    'Interior cost estimator Chennai',
    'Home construction cost estimator India',
    'Terra72 Cost Estimator',
  ],
});

export default function CostEstimatorPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Cost Estimator', path: '/tcalc.html' },
  ]);
  const webPage = getWebPageJsonLd({
    type: 'WebPage',
    path: '/tcalc.html',
    title: 'Construction & Interior Cost Estimator — Chennai | Terra72',
    description:
      'Interactive construction, interior fit-out, and statutory approvals cost estimator by Terra72.',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <CostEstimatorClient />
    </>
  );
}
