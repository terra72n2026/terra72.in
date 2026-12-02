import React from 'react';
import { ChennaiServiceLanding } from '@/components/common/ChennaiServiceLanding';
import { getProjectBySlug } from '@/lib/projects';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/interior-designers-chennai.html';

export const metadata = buildPageMetadata({
  title: 'Interior Designers in Chennai — Residential & Turnkey Interiors | Terra72',
  description:
    'Architect-led residential and bespoke interior designers in Guindy, Chennai. Space planning, custom joinery, lighting design, BOQ governance, and turnkey execution across T. Nagar, Korattur, Tambaram, and Mogappair.',
  path: PATH,
  image: '/images/service2.webp',
  keywords: [
    'Interior designers in Chennai',
    'Interior design company Chennai',
    'Residential interior design Chennai',
    'Turnkey interior design Chennai',
    'Custom furnishings Chennai',
  ],
});

const FEATURED_SLUGS = [
  'mathanghi.html',
  'siva_interior.html',
  'spartan_house.html',
  'twinvilla_interior.html',
  'arun.html',
  'indu.html',
];

export default function InteriorDesignersChennaiPage() {
  const featuredProjects = FEATURED_SLUGS.map((s) => getProjectBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <ChennaiServiceLanding
      path={PATH}
      breadcrumbLabel="Interior Designers in Chennai"
      eyebrow="INTERIOR DESIGN & EXECUTION · CHENNAI"
      h1="Interior Designers in Chennai — Bespoke Spaces & Turnkey Fit-Outs"
      intro="Terra72 delivers architect-led interior design and turnkey execution for homes, villas, apartments, and studios across Chennai—combining spatial optimization, material curation, custom joinery detailing, and snag-free handover."
      serviceName="Interior Design & Turnkey Execution in Chennai"
      serviceType="Interior Design"
      serviceDescription="Residential and bespoke turnkey interior design in Chennai covering space planning, material boards, joinery BOQ, lighting levels, procurement coordination, and site supervision."
      heroImage="/images/service2.webp"
      heroAlt="Modern residential interior design and custom joinery execution by Terra72 Chennai"
      pillarsHeading="End-to-End Interior Design & Fit-Out Workflow"
      pillars={[
        {
          title: 'Space Planning & Ergonomic Layouts',
          description:
            'Furniture zoning, circulation clarity, and storage maximization engineered before work begins on site.',
          bullets: [
            'Space Planning & Furniture Layouts',
            'Custom Joinery & Wardrobe Detailing',
            'Reflected Ceiling Plans (RCP)',
          ],
        },
        {
          title: 'Material Palette & Ambient Lighting',
          description:
            'Curated veneers, stones, hardware, soft furnishings, and layered lighting tuned to usage and maintenance.',
          bullets: [
            'Moodboards & Material Finishes',
            'Lighting Design & Lux Level Studies',
            'FF&E Selections & Styling',
          ],
        },
        {
          title: 'BOQ Governance & Site Supervision',
          description:
            'Itemized quantities, multi-vendor coordination, and milestone inspections ensuring site finishes match approved renders.',
          bullets: [
            'Transparent Joinery BOQs',
            'Vendor & Procurement Coordination',
            'Quality Checks & Snag Closure',
          ],
        },
      ]}
      chennaiHeading="Residential Interiors Crafted Across Chennai Localities"
      chennaiParagraphs={[
        'From compact apartment interiors in T. Nagar and Chromepet to multi-level residence interiors in Korattur, Mogappair, Iyyappanthangal, and Tambaram, Terra72 designs interiors that withstand daily family use and Chennai climate conditions.',
        'Because Terra72 integrates interior design directly with architectural documentation and PMC supervision, electrical points, false ceilings, bespoke carpentry, and stone installation execute smoothly under a single coordinated drawing set.',
      ]}
      neighborhoods={[
        'T. Nagar',
        'Korattur',
        'Mogappair',
        'Tambaram',
        'Chromepet',
        'Iyyappanthangal',
        'Kilpauk',
        'Guindy',
      ]}
      projectsHeading="Documented Interior Projects in Chennai"
      featuredProjects={featuredProjects}
      faqs={[
        {
          question: 'What distinguishes Terra72 from decor-only interior contractors?',
          answer:
            'Terra72 is an architect-led practice uniting interior spatial planning, GFC joinery and MEP drawings, itemized BOQs, and PMC site supervision rather than relying solely on modular catalog templates.',
        },
        {
          question: 'Do you execute both custom woodwork and complete home fit-outs?',
          answer:
            'Yes. Our interior scope covers civil modifications, false ceiling and lighting layouts, custom joinery, loose furniture and soft furnishing selections, vendor coordination, and snag-list closure.',
        },
        {
          question: 'How can I estimate interior fit-out budgets before committing?',
          answer:
            'Use our interactive Construction & Interior Cost Estimator to test square-footage rates, or contact our Guindy studio for a project-specific BOQ assessment.',
        },
      ]}
    />
  );
}
