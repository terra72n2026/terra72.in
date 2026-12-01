import type { ServiceItem } from '@/types/site';

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'architecture',
    number: 'Service 01',
    title: 'Architectural Design & Planning',
    subtitle:
      'Concept-to-schematic design, site planning, and code-compliant massing that aligns aesthetics with function and budget.',
    image: '/images/service1.webp',
    imageAlt: 'Architectural concept, schematic design and site planning by Terra72',
    imageTitle: 'Terra72 — Architectural Design & Planning',
    bullets: [
      'Feasibility & Site Study',
      'Concept/Schematic Design',
      'Zoning/Setback Compliance',
      'Design Development',
      'Master & Site Planning',
      '3D Massing & Visualizations',
    ],
  },
  {
    id: 'interior',
    number: 'Service 02',
    title: 'Interior Design & Execution',
    subtitle:
      'User-centric interiors with smart space planning, material strategy, and turnkey execution for consistent on-site quality.',
    image: '/images/service2.webp',
    imageAlt: 'Interior design, space planning and turnkey execution by Terra72',
    imageTitle: 'Terra72 — Interior Design & Execution',
    bullets: [
      'Space Planning & Furniture Layouts',
      'Moodboards & Material Palette',
      'Joinery Details & BOQ',
      'Lighting Design & Lux Levels',
      'Vendor/Procurement Coordination',
      'Site Supervision & Snag Closure',
    ],
  },
  {
    id: 'pmc',
    number: 'Service 03',
    title: 'PMC (Project Management Consultancy)',
    subtitle:
      'Schedule, cost, quality, and safety governed through clear workflows, coordinated trades, and measurable milestones.',
    image: '/images/service3.webp',
    imageAlt: 'Project planning, cost control and multi-trade coordination by Terra72 PMC',
    imageTitle: 'Terra72 — Project Management Consultancy',
    bullets: [
      'Project Scheduling (MSP/Primavera)',
      'Budgeting & Cost Control',
      'Tendering & Vendor Management',
      'Quality & Safety Audits',
      'MEP/Structural Coordination',
      'Handover, As-Builts & O&M',
    ],
  },
  {
    id: 'docs',
    number: 'Service 04',
    title: 'Construction Documentation & Detailing',
    subtitle:
      'Comprehensive GFC drawing sets and buildable details coordinated across trades for error-free execution.',
    image: '/images/construction-documentation-detailing.webp',
    imageAlt: 'GFC drawings, buildable details and coordinated schedules by Terra72',
    imageTitle: 'Terra72 — Construction Documentation & Detailing',
    bullets: [
      'Plans / Sections / Elevations (GFC)',
      'Enlarged Details & Node Drawings',
      'Door / Window & Ironmongery Schedules',
      'Finish Schedules & Specifications',
      'MEP Coordination & RCPs',
      'Shop Drawing Review & RFIs',
      'BIM Models (LOD 300/350)',
      'Clash Detection & Coordination (Navisworks)',
      'Quantity Take-offs & BOQ',
      'Spec/Drawings Reconciliation & Variations',
      'As-Built Updates & Close-out Sets',
      'O&M Manuals & Handover Packages',
    ],
  },
  {
    id: 'visualization',
    number: 'Service 05',
    title: 'Visualization',
    subtitle:
      'Transforming design concepts into immersive visual experiences — bridging imagination and execution with precision-rendered visuals and real-time walkthroughs.',
    image: '/images/service4.webp',
    imageAlt: 'Architectural 3D visualization, walkthroughs, and virtual design previews by Terra72',
    imageTitle: 'Terra72 — Architectural Visualization',
    bullets: [
      '3D Exterior & Interior Renders',
      'Architectural Walkthroughs',
      'Virtual Reality (VR) Simulations',
      'Material & Lighting Studies',
      'Concept Modeling & Animation',
      'Design Presentation & Marketing Visuals',
    ],
  },
];

export const ABOUT_TEAM = [
  { name: 'Prasanth', role: 'Founder', image: '/images/team1.webp' },
  { name: 'Mahesh', role: 'Co Founder', image: '/images/team2.webp' },
  { name: 'Ajitha', role: 'Interior Designer', image: '/images/team3.webp' },
  { name: 'Arthi', role: 'Designer', image: '/images/team4.webp' },
  { name: 'Shake Zubair', role: 'Site Engineer', image: '/images/team7.webp' },
  { name: 'Dharma Kalyan', role: 'Civil Engineer', image: '/images/team5.webp' },
  { name: 'Swetha', role: 'Sr Architect - Design Head', image: '/images/team6.webp' },
] as const;

export const ABOUT_SERVICES: ServiceItem[] = [
  {
    id: 'about-service-01',
    number: 'Service 01',
    title: 'Architectural Design & Planning',
    subtitle:
      'Concept-to-schematic design, site planning, and code-compliant massing that aligns aesthetics with function and budget.',
    image: '/images/architectural-design-planning.webp',
    imageAlt: 'Architectural design and planning services for modern buildings',
    imageTitle: 'Architectural Design & Planning Services by Terra72',
    bullets: [
      'Concept/Schematic Design',
      'Master & Site Planning',
      'Zoning/Setback Compliance',
      '3D Visualizations',
      'Design Development',
      'Material Strategy',
    ],
  },
  {
    id: 'about-service-02',
    number: 'Service 02',
    title: 'Construction Documentation & Detailing',
    subtitle:
      'Comprehensive GFC drawing sets and buildable details coordinated across trades for error-free execution.',
    image: '/images/construction-documentation-detailing.webp',
    imageAlt: 'Construction documentation and detailing services for building projects',
    imageTitle: 'Construction Documentation & Detailing Services by Terra72',
    bullets: [
      'Plans/Sections/Elevations',
      'Detailing & Nodes',
      'Door/Window Schedules',
      'Finish Schedules',
      'MEP Coordination',
      'Shop Drawing Review',
    ],
  },
  {
    id: 'about-service-03',
    number: 'Service 03',
    title: 'Interior Design & Fit-Outs',
    subtitle:
      'Human-centric interiors with optimized space planning, custom joinery, and curated materials/lighting.',
    image: '/images/interior-design-fit-outs.webp',
    imageAlt: 'Interior design and fit-out services for modern spaces',
    imageTitle: 'Interior Design & Fit-Outs Services by Terra72',
    bullets: [
      'Space Planning',
      'Material/Finish Boards',
      'Custom Joinery',
      'FF&E Selections',
      'Lighting Design',
      'On-site Styling',
    ],
  },
  {
    id: 'about-service-04',
    number: 'Service 04',
    title: 'Landscape & Site Works',
    subtitle:
      'Integrated hardscape/softscape solutions that enhance microclimate, usability, and identity.',
    image: '/images/landscape-site-works.webp',
    imageAlt: 'Landscape design and site works services for outdoor spaces',
    imageTitle: 'Landscape & Site Works Services by Terra72',
    bullets: [
      'Hardscape Layouts',
      'Decks/Pergolas',
      'Planting Plans',
      'Irrigation Notes',
      'Outdoor Lighting',
      'Paving Details',
    ],
  },
  {
    id: 'about-service-05',
    number: 'Service 05',
    title: 'Project Management & Site Oversight',
    subtitle:
      'Design intent protection on-site with cost/schedule control and QA/QC processes.',
    image: '/images/img.webp',
    imageAlt: 'Project Management Consultancy by Terra72',
    imageTitle: 'PMC — Terra72',
    bullets: [
      'Site Supervision',
      'RFI/Submittal Review',
      'Quality Audits',
      'Cost Tracking',
      'Program Control',
      'Snag/De-snag',
    ],
  },
  {
    id: 'about-service-06',
    number: 'Service 06',
    title: 'Regulatory Approvals & Permits',
    subtitle:
      'End-to-end liaison and submission packages compliant with local codes and authorities.',
    image: '/images/regulatory-approvals-permits.webp',
    imageAlt: 'Regulatory approvals and permits by Terra72',
    imageTitle: 'Regulatory Approvals & Permits — Terra72',
    bullets: [
      'Authority Drawings',
      'Forms & Checklists',
      'NOCs/Certificates',
      'Inspection Support',
      'Revisions/Resubmittals',
      'Compliance Reports',
    ],
  },
  {
    id: 'about-service-07',
    number: 'Service 07',
    title: 'Renovation & Adaptive Reuse',
    subtitle:
      'Transformation of existing assets with structural respect, phasing, and cost-effective upgrades.',
    image: '/images/renovation-adaptive-reuse.webp',
    imageAlt: 'Renovation and adaptive reuse services by Terra72',
    imageTitle: 'Renovation & Adaptive Reuse — Terra72',
    bullets: [
      'As-Built Surveys',
      'Phasing Plans',
      'Structural Coordination',
      'Services Retrofitting',
      'Material Reuse',
      'Cost Optimization',
    ],
  },
  {
    id: 'about-service-08',
    number: 'Service 08',
    title: 'Sustainability & Green Design',
    subtitle:
      'Passive-first strategies and materials that reduce energy, water, and lifecycle impact.',
    image: '/images/sustainability-green-design.webp',
    imageAlt: 'Sustainability and green design services by Terra72',
    imageTitle: 'Sustainability & Green Design — Terra72',
    bullets: [
      'Daylight/Ventilation',
      'Envelope Upgrades',
      'Low-VOC Materials',
      'Rainwater Harvesting',
      'Energy Modeling',
      'Landscape Microclimate',
    ],
  },
  {
    id: 'about-service-09',
    number: 'Service 09',
    title: 'Consulting & Advisory',
    subtitle:
      'Early-stage feasibility, brief development, and value engineering for decision clarity.',
    image: '/images/consulting-advisory.webp',
    imageAlt: 'Consulting and advisory services by Terra72',
    imageTitle: 'Consulting & Advisory — Terra72',
    bullets: [
      'Feasibility Studies',
      'Site/Context Analysis',
      'Brief/Program Prep',
      'Peer/Design Reviews',
      'Value Engineering',
      'Cost Benchmarks',
    ],
  },
  {
    id: 'about-service-10',
    number: 'Service 10',
    title: 'Post-Occupancy Evaluation & Upgrades',
    subtitle:
      'Performance audits with actionable improvements for comfort, energy, and maintenance.',
    image: '/images/post-occupancy-evaluation-upgrades.webp',
    imageAlt: 'Post-occupancy evaluation and upgrades by Terra72',
    imageTitle: 'Post-Occupancy Evaluation & Upgrades — Terra72',
    bullets: [
      'Comfort Surveys',
      'Energy Checks',
      'Maintenance Plans',
      'Warranty Closeout',
      'Upgrade Roadmaps',
      'As-Built Updates',
    ],
  },
];

export const WALL_TRAIL_IMAGES: string[] = Array.from(
  { length: 26 },
  (_, idx) => `/images/wall/${String(idx + 1).padStart(2, '0')}.webp`
);

export const SERVICE_TRAIL_IMAGES: string[] = Array.from(
  { length: 9 },
  (_, idx) => `/images/wall/${idx + 1}.webp`
);
