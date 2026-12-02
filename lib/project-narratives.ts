import type { ProjectCategory, ProjectRecord } from '@/types/site';

export interface ProjectMetaParsed {
  year: string;
  builtUpArea: string;
}

export interface ProjectNarrativeData {
  parsedMeta: ProjectMetaParsed;
  eyebrow: string;
  leadParagraph: string;
  spatialParagraph: string;
  coordinationParagraph: string;
  deliverableBlocks: Array<{ title: string; detail: string }>;
  insightHref: string;
  insightLabel: string;
}

export function parseProjectMeta(metaRight: string): ProjectMetaParsed {
  const yearMatch = metaRight.match(/Year:\s*([0-9]{4})/i);
  const areaMatch = metaRight.match(/Built-up:\s*([^·]+)$/i);
  return {
    year: yearMatch ? yearMatch[1].trim() : 'Documented',
    builtUpArea: areaMatch ? areaMatch[1].trim() : 'Custom Scope',
  };
}

const CATEGORY_NARRATIVE_TEMPLATES: Record<
  ProjectCategory,
  {
    eyebrow: string;
    focusPhrase: string;
    spatialTemplate: string;
    coordinationTemplate: string;
    insightHref: string;
    insightLabel: string;
  }
> = {
  residential: {
    eyebrow: 'RESIDENTIAL ARCHITECTURE · TERRA72 PORTFOLIO',
    focusPhrase: 'massing proportion, daylighting, setback efficiency, and livable residential zoning',
    spatialTemplate:
      'Terra72 approaches residential architecture by organizing clear transitions between entry forecourts, family living bays, natural ventilation axes, and private bedroom wings. Careful facade depth, overhang shading, and staircase placement balance daylight with thermal comfort across seasonal weather conditions.',
    coordinationTemplate:
      'From initial site feasibility and authority drawing preparation through Good For Construction (GFC) working sets, structural grids, plumbing risers, and finishing schedules are coordinated prior to site mobilization to maintain buildability and cost control.',
    insightHref: '/insights/climate-responsive-homes.html',
    insightLabel: 'Guide: Designing Climate-Responsive Homes for Chennai',
  },
  interior: {
    eyebrow: 'INTERIOR DESIGN & EXECUTION · TERRA72 PORTFOLIO',
    focusPhrase: 'ergonomic space planning, custom joinery detailing, layered lighting, and tactile materiality',
    spatialTemplate:
      'In interior commissions, Terra72 structures movement paths, furniture footprints, storage millwork, and visual sightlines before selecting surface finishes. Lighting levels—pairing ambient coves, focused task luminaires, and warm accent lighting—are mapped cleanly across coordinated Reflected Ceiling Plans (RCPs).',
    coordinationTemplate:
      'Every bespoke wardrobe, ceiling cove, partition, and stone junction is translated into itemized joinery elevations and Bills of Quantities (BOQs), giving clients predictable budgeting alongside disciplined multi-trade supervision through handover.',
    insightHref: '/insights/modern-interior-design-chennai.html',
    insightLabel: 'Guide: Modern Interior Design Ideas for Chennai Homes',
  },
  commercial: {
    eyebrow: 'COMMERCIAL ARCHITECTURE & DESIGN · TERRA72 PORTFOLIO',
    focusPhrase: 'customer flow, brand presence, acoustic clarity, and high-durability commercial performance',
    spatialTemplate:
      'Commercial environments must serve daily footfall and operational teams cleanly. Terra72 plans entrance visibility, display or dining zoning, back-of-house circulation, and acoustic separation so workspaces, retail showrooms, and hospitality venues remain welcoming and practical.',
    coordinationTemplate:
      'HVAC distribution, electrical load zoning, fire safety pathways, signage, and custom fixture joinery are reconciled through coordinated MEP and GFC documentation alongside milestone-driven vendor and schedule governance.',
    insightHref: '/insights/choosing-architecture-firm-chennai.html',
    insightLabel: 'Guide: Choosing the Right Architecture Firm in Chennai',
  },
  institutional: {
    eyebrow: 'INSTITUTIONAL ARCHITECTURE · TERRA72 PORTFOLIO',
    focusPhrase: 'campus legibility, safe movement corridors, durable envelopes, and community utility',
    spatialTemplate:
      'Institutional and public facilities require straightforward circulation, generous natural light inside classrooms or community halls, shaded semi-open courts, and low-maintenance building envelopes suited to sustained daily occupancy.',
    coordinationTemplate:
      'Architectural working drawings align structural spans, wet-area plumbing cores, statutory compliance criteria, and phased site supervision under transparent documentation and quality checks.',
    insightHref: '/insights/architecture-pmc-turnkey-execution.html',
    insightLabel: 'Guide: Architecture, PMC & Turnkey Execution Process',
  },
  industrial: {
    eyebrow: 'INDUSTRIAL & UTILITY DESIGN · TERRA72 PORTFOLIO',
    focusPhrase: 'operational bay planning, structural span discipline, safety clearances, and asset longevity',
    spatialTemplate:
      'Industrial facilities prioritize workflow separation between logistics bays, utility zones, and administrative blocks while maintaining ventilation, daylighting, and code-compliant safety clearances.',
    coordinationTemplate:
      'Coordinated working drawings link civil foundations, structural steel or concrete frames, service trenches, and phased PMC supervision to keep execution predictable.',
    insightHref: '/insights/architecture-pmc-turnkey-execution.html',
    insightLabel: 'Guide: Architecture, PMC & Turnkey Execution Process',
  },
  resort: {
    eyebrow: 'HOSPITALITY & RESORT PLANNING · TERRA72 PORTFOLIO',
    focusPhrase: 'low-density master planning, indoor-outdoor hospitality flow, and microclimate landscaping',
    spatialTemplate:
      'Resort and hospitality master planning balances guest privacy, scenic landscaped corridors, water bodies, and shaded pavilions so arrivals feel immersive while housekeeping and engineering circulation operate invisibly.',
    coordinationTemplate:
      'Concept visualization, site grading, softscape/hardscape coordination, cottage or suite GFC detailing, and PMC site oversight work together to protect architectural atmosphere on site.',
    insightHref: '/insights/climate-responsive-homes.html',
    insightLabel: 'Guide: Designing Climate-Responsive Homes for Chennai',
  },
};

const HIGHLIGHT_DETAIL_MAP: Record<string, string> = {
  Architecture:
    'Site feasibility, zoning compliance, concept massing, and Good For Construction (GFC) working drawing packages.',
  Interiors:
    'Furniture zoning, custom joinery elevations, material palettes, lighting plans (RCPs), and curated fit-out detailing.',
  PMC:
    'Schedule governance, itemized BOQ budgeting, vendor tendering, multi-trade coordination, and on-site QA/QC audits.',
  Sustainability:
    'Solar orientation, shaded openings, cross-ventilation flow, and responsible water & material choices suited to local climate.',
};

export function getProjectNarrative(project: ProjectRecord): ProjectNarrativeData {
  const parsedMeta = parseProjectMeta(project.metaRight);
  const template = CATEGORY_NARRATIVE_TEMPLATES[project.category];
  const locText = project.location || 'Chennai Region';

  const leadParagraph = `Documented in ${parsedMeta.year} across a ${parsedMeta.builtUpArea} footprint in ${locText}, ${project.title} exemplifies Terra72's commitment to ${template.focusPhrase}. Integrated scope spans ${project.highlights.join(', ')}—delivered with end-to-end accountability from our architecture and interiors studio in Guindy, Chennai.`;

  const deliverableBlocks = project.highlights.map((item) => ({
    title: item,
    detail:
      HIGHLIGHT_DETAIL_MAP[item] ||
      `Dedicated ${item.toLowerCase()} planning, technical coordination, and quality checks aligned with project deliverables.`,
  }));

  return {
    parsedMeta,
    eyebrow: template.eyebrow,
    leadParagraph,
    spatialParagraph: template.spatialTemplate,
    coordinationParagraph: template.coordinationTemplate,
    deliverableBlocks,
    insightHref: template.insightHref,
    insightLabel: template.insightLabel,
  };
}
