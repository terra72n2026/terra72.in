import React from 'react';
import { ChennaiServiceLanding } from '@/components/common/ChennaiServiceLanding';
import { getProjectBySlug } from '@/lib/projects';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/residential-architects-chennai.html';

export const metadata = buildPageMetadata({
  title: 'Residential Architects in Chennai — Custom Homes & Villas | Terra72',
  description:
    'Terra72 designs custom residences, luxury villas, row houses, and apartment buildings across Injambakkam, Nolambur, Ashok Nagar, Korattur, and Chennai with CMDA compliance and GFC drawings.',
  path: PATH,
  image: '/images/projects/residential.webp',
  keywords: [
    'Residential architects Chennai',
    'Home architects Chennai',
    'Modern house design Chennai',
    'Villa architects Chennai',
    'Luxury home designers Chennai',
  ],
});

const FEATURED_SLUGS = [
  'vexo_luxury_villa_north_facing.html',
  'serene_appartment.html',
  'sm_group_row_house.html',
  'club_house_nolambur.html',
  'andrew_farmhouse.html',
  'soundar_residence.html',
];

export default function ResidentialArchitectsChennaiPage() {
  const featuredProjects = FEATURED_SLUGS.map((s) => getProjectBySlug(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <ChennaiServiceLanding
      path={PATH}
      breadcrumbLabel="Residential Architects in Chennai"
      eyebrow="RESIDENTIAL ARCHITECTURE · CHENNAI"
      h1="Residential Architects in Chennai — Custom Homes, Villas & Apartments"
      intro="From independent plot homes and coastal villas along ECR to gated row houses and residential apartment blocks across Chennai, Terra72 combines architectural clarity, climate-responsive planning, and buildable GFC detailing."
      serviceName="Residential Architecture & Custom Home Design in Chennai"
      serviceType="Residential Architectural Design"
      serviceDescription="Custom house design, villa architecture, multi-unit residential apartments, zoning and CMDA compliance, 3D massing, and GFC documentation across Chennai."
      heroImage="/images/projects/residential.webp"
      heroAlt="Modern residential villa architecture designed by Terra72 in Chennai"
      pillarsHeading="How Terra72 Plans & Details Residential Projects"
      pillars={[
        {
          title: 'Site Feasibility & Spatial Planning',
          description:
            'Plot orientation, setback zoning, daylighting, and cross-ventilation studies tailored for individual homes and residential plots.',
          bullets: [
            'Feasibility & Plot Study',
            'Concept & Schematic Layouts',
            'Zoning & Setback Compliance',
          ],
        },
        {
          title: 'Climate-Responsive Architecture',
          description:
            'Passive cooling, solar shading, natural ventilation, and low-VOC envelope choices engineered for Chennai summers and coastal humidity.',
          bullets: [
            'Daylight & Cross-Ventilation Mapping',
            'Rainwater Harvesting Integration',
            'Landscape & Microclimate Buffers',
          ],
        },
        {
          title: 'GFC Drawings & Site Governance',
          description:
            'Coordinated Good For Construction packages paired with structural and MEP alignment to avoid site rework.',
          bullets: [
            'Plans, Sections & Elevations (GFC)',
            'Structural & MEP Coordination',
            'Authority Drawing Packages',
          ],
        },
      ]}
      chennaiHeading="Residential Architecture Built for Chennai Neighborhoods"
      chennaiParagraphs={[
        'Residential architecture in Chennai spans distinct plot typologies—from sea-breeze coastal residences along Injambakkam and ECR to compact urban plots in Ashok Nagar, Korattur, Thiruverkadu, and Nolambur, as well as farm houses and plotted developments in Ponneri, Thiruninravur, and Uthukottai.',
        'At Terra72, residential projects start from practical family workflows, parking and setback geometry, and structural grid discipline. Our 3D massing visualizations, material schedules, and coordinated GFC drawings help homeowners move smoothly from approval through turnkey execution.',
      ]}
      neighborhoods={[
        'Injambakkam (ECR)',
        'Nolambur',
        'Ashok Nagar',
        'Korattur',
        'Thiruverkadu',
        'Kundrathur',
        'Keelkattalai',
        'Ponneri',
        'Thiruninravur',
        'Uthukottai',
      ]}
      projectsHeading="Selected Residential & Villa Work by Terra72"
      featuredProjects={featuredProjects}
      faqs={[
        {
          question: 'What types of residential projects does Terra72 design in Chennai?',
          answer:
            'Terra72 designs independent residences, north- and south-facing luxury villas, farm houses, row housing developments, club houses, and mid-rise apartment buildings across Chennai and Tamil Nadu.',
        },
        {
          question: 'Does Terra72 prepare statutory approval and GFC construction drawings?',
          answer:
            'Yes. We prepare zoning-compliant authority submission drawings as well as full GFC architectural, joinery, door/window schedule, and MEP coordination drawing sets.',
        },
        {
          question: 'Can homeowners combine architectural design with interior execution?',
          answer:
            'Yes. Our integrated studio links residential architecture directly with interior design, lighting, custom furnishings, and Project Management Consultancy (PMC) site supervision.',
        },
      ]}
    />
  );
}
