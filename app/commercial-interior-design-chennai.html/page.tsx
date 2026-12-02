import React from 'react';
import { ChennaiServiceLanding } from '@/components/common/ChennaiServiceLanding';
import { getProjectBySlug } from '@/lib/projects';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/commercial-interior-design-chennai.html';

export const metadata = buildPageMetadata({
  title: 'Commercial & Office Interior Design in Chennai | Terra72',
  description:
    'Commercial interior designers in Chennai for corporate offices, showrooms, studios, retail stores, and hospitality venues—backed by MEP coordination, GFC drawings, and projects at Anna Salai, Egmore, and Parrys.',
  path: PATH,
  image: '/images/projects/commercial.webp',
  keywords: [
    'Commercial interior designers Chennai',
    'Office interior design Chennai',
    'Corporate interior designers Chennai',
    'Retail showroom design Chennai',
  ],
});

const FEATURED_SLUGS = [
  'wintv_corporate_office_interior.html',
  'dalmia_corporate_office_egmore.html',
  'olympic_cards.html',
  'studio_11.html',
  'behgam_restaurant.html',
  'sagar_appliances.html',
];

export default function CommercialInteriorDesignChennaiPage() {
  const featuredProjects = FEATURED_SLUGS.map((s) => getProjectBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <ChennaiServiceLanding
      path={PATH}
      breadcrumbLabel="Commercial & Office Interior Design"
      eyebrow="CORPORATE & RETAIL INTERIORS · CHENNAI"
      h1="Commercial & Office Interior Design in Chennai"
      intro="Terra72 designs and delivers functional, brand-aligned commercial workspaces, corporate offices, retail showrooms, and hospitality interiors across Chennai and Tamil Nadu—governed by tight schedules, MEP coordination, and BOQ discipline."
      serviceName="Commercial & Office Interior Design in Chennai"
      serviceType="Commercial Interior Design"
      serviceDescription="Corporate office interiors, commercial fit-outs, retail showrooms, MEP/HVAC/lighting coordination, and GFC documentation delivered by Terra72 Chennai."
      heroImage="/images/projects/commercial.webp"
      heroAlt="Commercial and corporate interior design space by Terra72 Chennai"
      pillarsHeading="Commercial Fit-Out Capabilities Built for Business Schedules"
      pillars={[
        {
          title: 'Workplace & Showroom Planning',
          description:
            'Productive circulation, customer zones, executive cabins, and collaborative areas matched to real operational flows.',
          bullets: [
            'Workstation & Cabin Layouts',
            'Retail Display & Customer Zoning',
            'Acoustic & Lighting Considerations',
          ],
        },
        {
          title: 'Technical MEP & BIM Coordination',
          description:
            'Clash-free alignment across HVAC, electrical, fire safety, data networking, and reflected ceiling systems.',
          bullets: [
            'RCP & Multi-Trade MEP Coordination',
            'Shop Drawing & Submittal Review',
            'Door, Ironmongery & Finish Schedules',
          ],
        },
        {
          title: 'Schedule & Vendor Governance',
          description:
            'Structured tendering, BOQ cost control, and milestone audits to deliver commercial premises ready for operation.',
          bullets: [
            'Tendering & Vendor Management',
            'Site Supervision & Quality Audits',
            'As-Built Sets & Handover Packages',
          ],
        },
      ]}
      chennaiHeading="Proven Corporate, Retail & Commercial Experience"
      chennaiParagraphs={[
        'Terra72 has delivered commercial and corporate interior environments across major Chennai business corridors including Spencer Plaza on Anna Salai (WIN TV Corporate Office), Egmore (Dalmia Corporate Office), Parrys (Olympic Cards), and Kilpauk (Studio 11), alongside regional commercial builds in Dindigul and Samayapuram.',
        'For commercial clients, timeline slippage directly impacts operations. Our combined Interior Design + Construction Documentation + PMC workflow keeps electrical, ceiling, joinery, and branding trades coordinated on a single accountable schedule.',
      ]}
      neighborhoods={[
        'Anna Salai / Spencer Plaza',
        'Egmore',
        'Parrys',
        'Kilpauk',
        'Guindy',
        'Samayapuram',
        'Dindigul',
      ]}
      projectsHeading="Selected Commercial & Office Interior Work"
      featuredProjects={featuredProjects}
      faqs={[
        {
          question: 'What types of commercial spaces does Terra72 design in Chennai?',
          answer:
            'We design corporate offices, media offices, retail showrooms, salons/studios, sports facilities, hospitality venues, and mixed-use commercial interiors across Chennai and Tamil Nadu.',
        },
        {
          question: 'How does Terra72 manage HVAC, electrical, and ceiling coordination for offices?',
          answer:
            'Our construction documentation team integrates MEP coordination drawings, Reflected Ceiling Plans (RCPs), finish schedules, and clash checks prior to site fit-out execution.',
        },
        {
          question: 'Can Terra72 handle fast-track corporate fit-outs with BOQ transparency?',
          answer:
            'Yes. Our PMC services include detailed BOQ take-offs, vendor tendering, cost tracking, weekly schedule reviews, and final snag closure prior to occupancy.',
        },
      ]}
    />
  );
}
