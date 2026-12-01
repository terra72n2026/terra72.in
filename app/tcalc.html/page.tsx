import React from 'react';
import { CostEstimatorClient } from '@/components/tcalc/CostEstimatorClient';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Project Cost Estimator',
  description:
    'Interactive Terra72 construction, interior fit-out, and statutory approvals cost estimator with PDF export and calculator.',
  path: '/tcalc.html',
  image: '/images/moz-logo.webp',
});

export default function CostEstimatorPage() {
  return <CostEstimatorClient />;
}
