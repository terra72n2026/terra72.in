export const SITE_CONFIG = {
  name: 'Terra72',
  legalName: 'Terra72 — Architecture · Interiors · PMC',
  tagline: 'Architecture · Interiors · PMC',
  url: 'https://www.terra72.in',
  email: 'info@terra72.in',
  phoneDisplay: '+91 93443 38841',
  phoneHref: 'tel:+919344338841',
  telephoneSchema: '+91-93443-38841',
  founder: 'Prasanth Kumar',
  addressLines: [
    '#85, 4th Floor, Lotus Tower',
    'Anna Salai, Guindy',
    'Chennai - 600032',
  ],
  addressSingleLine: '#85, 4th Floor, Lotus Tower, Anna Salai, Guindy, Chennai - 600032',
  logos: {
    dark: '/images/moz-logo.webp',
    light: '/images/moz-logo-white.webp',
  },
  navLinks: [
    { href: '/', label: 'Home', hover: 'Home' },
    { href: '/about.html', label: 'About Us', hover: 'About Us' },
    { href: '/services.html', label: 'Services', hover: 'Services' },
    { href: '/portfolio.html', label: 'Portfolio', hover: 'Portfolio' },
    { href: '/contact.html', label: 'Contact', hover: 'Contact' },
  ],
  serviceLandingLinks: [
    {
      href: '/residential-architects-chennai.html',
      label: 'Residential Architects in Chennai',
      shortLabel: 'Residential Architecture',
    },
    {
      href: '/interior-designers-chennai.html',
      label: 'Interior Designers in Chennai',
      shortLabel: 'Interior Design',
    },
    {
      href: '/commercial-interior-design-chennai.html',
      label: 'Commercial & Office Interior Design',
      shortLabel: 'Commercial Interiors',
    },
    {
      href: '/turnkey-architecture-pmc-chennai.html',
      label: 'Turnkey Architecture & PMC',
      shortLabel: 'Turnkey & PMC',
    },
  ],
  // Retain only verified Terra72 social profile URLs (unverified root domains omitted)
  socialLinks: [] as ReadonlyArray<{ label: string; name: string; href: string }>,
} as const;

export const HOME_SERVICE_CARDS = [
  {
    title: 'Residential Design',
    image: '/images/projects/residential.webp',
    alt: 'Residential Design and Architecture Services by Terra72 in Chennai',
    hoverTitle: 'Residential Design | Terra72 Architecture and Interior Experts',
    href: '/residential-architects-chennai.html',
  },
  {
    title: 'Commercial Design',
    image: '/images/projects/commercial.webp',
    alt: 'Commercial Design and Office Interior Services by Terra72 in Chennai',
    hoverTitle: 'Commercial Design | Terra72 Architecture and Interior Experts',
    href: '/commercial-interior-design-chennai.html',
  },
  {
    title: 'Institutional Design',
    image: '/images/projects/gov_school.webp',
    alt: 'Institutional Design and Architecture Services by Terra72',
    hoverTitle: 'Institutional Design | Terra72 Architecture and Interior Experts',
    href: '/portfolio.html?filter=institutional',
  },
  {
    title: 'Urban Planning',
    image: '/images/projects/urban_planning.webp',
    alt: 'Urban Planning and Master Planning Services by Terra72',
    hoverTitle: 'Urban Planning | Terra72 Architecture and Interior Experts',
    href: '/turnkey-architecture-pmc-chennai.html',
  },
  {
    title: 'Space Planning',
    image: '/images/space-planning-architecture-t72.webp',
    alt: 'Space Planning and Interior Layout Services by Terra72 in Chennai',
    hoverTitle: 'Space Planning | Terra72 Architecture and Interior Experts',
    href: '/interior-designers-chennai.html',
  },
  {
    title: 'Custom Furnishings',
    image: '/images/custom-furnishings-interiors-t72.webp',
    alt: 'Custom Furnishings and Bespoke Joinery Solutions by Terra72',
    hoverTitle: 'Custom Furnishings | Terra72 Architecture and Interior Experts',
    href: '/interior-designers-chennai.html',
  },
  {
    title: 'Interior Styling & Decor',
    image: '/images/interior-styling-decor-t72.webp',
    alt: 'Interior Styling and Decor Services by Terra72 Chennai',
    hoverTitle: 'Interior Styling & Decor | Terra72 Architecture and Interior Experts',
    href: '/interior-designers-chennai.html',
  },
  {
    title: 'Lighting & Ambient',
    image: '/images/lighting-ambient-design-t72.webp',
    alt: 'Lighting and Ambient Design Solutions by Terra72',
    hoverTitle: 'Lighting & Ambient Design | Terra72 Architecture and Interior Experts',
    href: '/services.html#interior',
  },
] as const;

export const HOME_RESORT_GALLERY = [
  {
    src: '/images/resort/RESORT_CABINS_DAY RENDER_VIEW-1_22-05-2026.webp',
    alt: 'A-Frame Resort Cabins with Pool — Day Architectural Render by Terra72',
    caption: 'Resort Cabins - Day View',
    title: 'Resort Cabins',
    subtitle: 'Day View',
  },
  {
    src: '/images/resort/RESORT_CABINS_DAY RENDER_VIEW-3_22-05-2026.webp',
    alt: 'A-Frame Resort Cabins and Swimming Pool Elevation by Terra72',
    caption: 'A-Frame Cabins & Pool - Day Render',
    title: 'A-Frame Cabins & Pool',
    subtitle: 'Pool View',
  },
  {
    src: '/images/resort/RESORT_CABINS_NIGHT RENDER_VIEW-2_22-05-2026.webp',
    alt: 'Resort Cabins Architectural Lighting Study — Twilight Glow by Terra72',
    caption: 'Resort Cabins - Twilight Glow',
    title: 'Resort Cabins',
    subtitle: 'Twilight Glow',
  },
  {
    src: '/images/resort/RESORT_BANQUET HALL_DAY RENDER_VIEW-1_28-05-2026.webp',
    alt: 'Grand Banquet Hall Architectural Facade — Day Render by Terra72',
    caption: 'Grand Banquet Hall - Day View',
    title: 'Grand Banquet Hall',
    subtitle: 'Day Render',
  },
  {
    src: '/images/resort/RESORT_BANQUET HALL_NIGHT RENDER_VIEW-1_28-05-2026.webp',
    alt: 'Banquet Hall Night Facade Illumination Concept by Terra72',
    caption: 'Banquet Hall - Night Illumination',
    title: 'Banquet Hall',
    subtitle: 'Night View',
  },
  {
    src: '/images/resort/RESORT_CONVENTIONAL HALL_DAY RENDER_VIEW-1_26-05-2026.webp',
    alt: 'Conventional Hall Exterior Design Concept by Terra72',
    caption: 'Conventional Hall - Day View',
    title: 'Conventional Hall',
    subtitle: 'Day View',
  },
] as const;
