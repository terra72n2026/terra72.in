import React from 'react';
import { ChennaiServiceLanding } from '@/components/common/ChennaiServiceLanding';
import { getProjectBySlug } from '@/lib/projects';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/turnkey-architecture-pmc-chennai.html';

export const metadata = buildPageMetadata({
  title: 'Turnkey Architecture & PMC in Chennai — Feasibility to Handover | Terra72',
  description:
    'Turnkey architecture, construction documentation (GFC/BIM), and Project Management Consultancy (PMC) in Chennai—cost control, MSP scheduling, quality audits, and regulatory compliance.',
  path: PATH,
  image: '/images/service3.webp',
  keywords: [
    'Turnkey interior design Chennai',
    'Project Management Consultancy Chennai',
    'PMC Chennai',
    'Construction project management Chennai',
    'GFC BIM documentation Chennai',
  ],
});

const FEATURED_SLUGS = [
  'peramanur_high_school.html',
  'serene_appartment.html',
  'vexo_luxury_villa_north_facing.html',
  'wintv_corporate_office_interior.html',
  'anganvadi.html',
  'maputo_commercial_residential_16.html',
];

export default function TurnkeyArchitecturePmcChennaiPage() {
  const featuredProjects = FEATURED_SLUGS.map((s) => getProjectBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <ChennaiServiceLanding
      path={PATH}
      breadcrumbLabel="Turnkey Architecture & PMC"
      eyebrow="INTEGRATED DESIGN & PMC · CHENNAI"
      h1="Turnkey Architecture & Project Management Consultancy (PMC) in Chennai"
      intro="Terra72 bridges creative architectural intent and disciplined site delivery across Chennai and India—uniting feasibility, BIM & GFC detailing, tendering, budgeting, quality/safety audits, and turnkey execution."
      serviceName="Turnkey Architecture, Documentation & Project Management Consultancy in Chennai"
      serviceType="Project Management Consultancy and Turnkey Delivery"
      serviceDescription="Single-point turnkey architecture, interior execution, GFC/BIM construction documentation, cost control, MSP/Primavera scheduling, and PMC site audits in Chennai."
      heroImage="/images/service3.webp"
      heroAlt="Turnkey architectural engineering, site supervision, and PMC governance by Terra72"
      pillarsHeading="Integrated Design-to-Handover Governance"
      pillars={[
        {
          title: 'Project Management Consultancy (PMC)',
          description:
            'Dedicated schedule, vendor, cost, and safety oversight so projects stay aligned with approved targets.',
          bullets: [
            'Project Scheduling (MSP / Primavera)',
            'Budgeting, BOQ & Cost Control',
            'Tendering, Quality & Safety Audits',
          ],
        },
        {
          title: 'Construction Documentation & BIM',
          description:
            'Precision GFC drawings and multi-discipline coordination before trades step onto site.',
          bullets: [
            'LOD 300/350 BIM & Navisworks Clash Checks',
            'GFC Architectural, Node & Finish Schedules',
            'Shop Drawing Review & RFI Resolution',
          ],
        },
        {
          title: 'Approvals, Turnkey & Handover',
          description:
            'Statutory compliance, phased renovation or ground-up oversight, and complete as-built closeout.',
          bullets: [
            'Zoning, Setback & Authority Packages',
            'On-Site Supervision & Snag Closure',
            'As-Built Sets & O&M Handover Manuals',
          ],
        },
      ]}
      chennaiHeading="Why Integrated Turnkey & PMC Matters in Chennai"
      chennaiParagraphs={[
        'Split coordination between separate designers, structural consultants, and independent contractors frequently causes cost overruns and detail compromises on site. From our Guindy studio in Chennai, Terra72 operates a unified workflow connecting concept design, GFC detailing, 3D visualization, and PMC site supervision.',
        'Whether delivering multi-unit residential complexes, villas, institutional campuses in Peramanur, or commercial fit-outs in Central and South Chennai, every milestone is tracked against coordinated drawings, verified vendor BOQs, and structured handover checklists.',
      ]}
      neighborhoods={[
        'Guindy',
        'Peramanur',
        'Injambakkam',
        'Nolambur',
        'Ashok Nagar',
        'Anna Salai',
        'Egmore',
        'Korattur',
      ]}
      projectsHeading="Multi-Scale Projects Delivered Across Typologies"
      featuredProjects={featuredProjects}
      faqs={[
        {
          question: 'What is included in Terra72 PMC (Project Management Consultancy)?',
          answer:
            'Our PMC scope covers feasibility studies, project scheduling (MSP/Primavera), budgeting and cost tracking, contractor tendering, MEP/structural coordination, on-site QA/QC and safety audits, snag closure, and as-built O&M handover.',
        },
        {
          question: 'Does Terra72 handle statutory compliance and regulatory approvals?',
          answer:
            'Yes. We prepare zoning- and setback-compliant authority submission drawings, compliance checklists, NOC documentation support, and resubmittals.',
        },
        {
          question: 'Can we engage Terra72 purely for GFC/BIM documentation or PMC?',
          answer:
            'Yes. Alongside full turnkey architecture and interior delivery, Terra72 supports standalone PMC governance and GFC/BIM construction documentation engagements.',
        },
      ]}
    />
  );
}
