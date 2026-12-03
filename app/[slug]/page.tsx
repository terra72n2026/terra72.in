import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { EnquiryTriggerButton } from '@/components/common/EnquiryTriggerButton';
import {
  ProjectGalleryGrid,
  ProjectHeroFrame,
} from '@/components/portfolio/ProjectShowcaseGallery';
import { PROJECTS, getProjectBySlug } from '@/lib/projects';
import { getProjectNarrative } from '@/lib/project-narratives';
import {
  ORG_ID,
  buildCanonicalUrl,
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getWebPageJsonLd,
} from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import type { ProjectCategory } from '@/types/site';

export const dynamicParams = false;

const CATEGORY_SERVICE_MAP: Record<
  ProjectCategory,
  { label: string; href: string; categoryName: string }
> = {
  residential: {
    label: 'Residential Architects in Chennai',
    href: '/residential-architects-chennai.html',
    categoryName: 'Residential Architecture',
  },
  interior: {
    label: 'Interior Designers in Chennai',
    href: '/interior-designers-chennai.html',
    categoryName: 'Interior Design',
  },
  commercial: {
    label: 'Commercial & Office Interior Design',
    href: '/commercial-interior-design-chennai.html',
    categoryName: 'Commercial Design',
  },
  institutional: {
    label: 'Turnkey Architecture & PMC in Chennai',
    href: '/turnkey-architecture-pmc-chennai.html',
    categoryName: 'Institutional Architecture',
  },
  industrial: {
    label: 'Turnkey Architecture & PMC in Chennai',
    href: '/turnkey-architecture-pmc-chennai.html',
    categoryName: 'Industrial Architecture',
  },
  resort: {
    label: 'Turnkey Architecture & PMC in Chennai',
    href: '/turnkey-architecture-pmc-chennai.html',
    categoryName: 'Hospitality & Resort Design',
  },
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found',
      description: 'Requested Terra72 portfolio project was not found.',
      path: `/${slug}`,
    });
  }

  const pageTitle =
    project.seoTitle ||
    (project.location ? `${project.title} — ${project.location}` : project.title);

  return buildPageMetadata({
    title: pageTitle,
    description: project.description,
    path: `/${project.slug}`,
    image: project.heroImage,
    keywords: [
      project.title,
      `${project.location} ${project.category}`,
      'Terra72 Projects',
      'Architects in Chennai',
      'Interior Designers in Chennai',
    ],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const serviceInfo = CATEGORY_SERVICE_MAP[project.category];
  const narrative = getProjectNarrative(project);
  const projectUrl = buildCanonicalUrl(`/${project.slug}`);

  const relatedProjects = PROJECTS.filter(
    (p) => p.slug !== project.slug && p.category === project.category
  ).slice(0, 3);

  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio.html' },
    { name: project.title, path: `/${project.slug}` },
  ]);

  const webPageJsonLd = getWebPageJsonLd({
    type: 'WebPage',
    path: `/${project.slug}`,
    title: project.seoTitle || project.title,
    description: project.description,
    image: project.heroImage,
  });

  const creativeWorkJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${projectUrl}#project`,
    name: project.title,
    description: project.description,
    url: projectUrl,
    mainEntityOfPage: {
      '@id': `${projectUrl}#webpage`,
    },
    image: `${SITE_CONFIG.url}${project.heroImage}`,
    creator: {
      '@id': ORG_ID,
    },
    publisher: {
      '@id': ORG_ID,
    },
    genre: serviceInfo.categoryName,
    locationCreated: project.location
      ? {
          '@type': 'Place',
          name: project.location,
        }
      : undefined,
  };

  const viewCount =
    project.galleryImages.length > 0 ? project.galleryImages.length : 1;

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />

      {/* Architectural Case Study Hero */}
      <header className="t72-project-hero">
        <div className="t72-seo-container">
          <nav aria-label="Breadcrumb" className="t72-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/portfolio.html">Portfolio</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/portfolio.html?filter=${project.category}`}>
              {serviceInfo.categoryName}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{project.title}</span>
          </nav>

          <p className="t72-seo-eyebrow secondary-font">{narrative.eyebrow}</p>
          <h1 className="t72-project-h1">{project.title}</h1>
          <p className="t72-project-lead">{narrative.leadParagraph}</p>

          {/* Architectural Fact Strip */}
          <dl className="t72-project-specs">
            <div className="t72-project-spec-item">
              <dt className="secondary-font">Location</dt>
              <dd>{project.location || 'Chennai Region'}</dd>
            </div>
            <div className="t72-project-spec-item">
              <dt className="secondary-font">Year</dt>
              <dd>{narrative.parsedMeta.year}</dd>
            </div>
            <div className="t72-project-spec-item">
              <dt className="secondary-font">Built-up Scale</dt>
              <dd>{narrative.parsedMeta.builtUpArea}</dd>
            </div>
            <div className="t72-project-spec-item">
              <dt className="secondary-font">Discipline</dt>
              <dd>{serviceInfo.categoryName}</dd>
            </div>
          </dl>

          <ProjectHeroFrame
            heroImage={project.heroImage}
            allImages={project.galleryImages}
            projectTitle={project.title}
            altText={`${project.title} — ${serviceInfo.categoryName} in ${project.location}`}
          />
        </div>
      </header>

      {/* Elaborate Architectural Narrative + Consultation Sidebar */}
      <section className="t72-project-narrative-section" aria-label="Architectural Brief and Scope">
        <div className="t72-seo-container">
          <div className="t72-project-narrative-grid">
            <div className="t72-project-story">
              <p className="t72-seo-eyebrow secondary-font">DESIGN &amp; EXECUTION BRIEF</p>
              <h2 className="t72-seo-h2">Spatial Approach &amp; Architectural Detailing</h2>
              <p className="t72-project-copy">{project.description}</p>
              <p className="t72-project-copy">{narrative.spatialParagraph}</p>
              <p className="t72-project-copy">{narrative.coordinationParagraph}</p>

              <div className="t72-project-deliverables">
                {narrative.deliverableBlocks.map((block) => (
                  <div key={block.title} className="t72-project-deliverable-card">
                    <h3>{block.title}</h3>
                    <p>{block.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="t72-project-sidebar" aria-label="Studio Consultation Details">
              <p className="t72-project-sidebar-eyebrow secondary-font">
                TERRA72 · GUINDY, CHENNAI
              </p>
              <h2 className="t72-project-sidebar-title">
                Planning a Similar {serviceInfo.categoryName.replace(' Architecture', '')} Commission?
              </h2>
              <p className="t72-project-sidebar-text">
                Share your plot location, area target, and schedule with our multidisciplinary
                architecture, interior design, and PMC team.
              </p>

              <ul className="t72-project-sidebar-list secondary-font">
                <li>
                  <span>Practice</span>
                  <strong>{serviceInfo.label}</strong>
                </li>
                <li>
                  <span>Studio Address</span>
                  <strong>Guindy, Chennai - 600032</strong>
                </li>
                <li>
                  <span>Direct Line</span>
                  <strong>{SITE_CONFIG.phoneDisplay}</strong>
                </li>
                <li>
                  <span>Visual Archive</span>
                  <strong>
                    {viewCount} {viewCount === 1 ? 'Documented View' : 'Documented Views'}
                  </strong>
                </li>
              </ul>

              <div className="t72-project-sidebar-actions">
                <EnquiryTriggerButton
                  className="t72-sidebar-btn-primary"
                  subject="New Project Consultation"
                  interest={`${project.title} (${serviceInfo.categoryName})`}
                  sourceLabel={`Project Page — ${project.title}`}
                >
                  Request Project Consultation &rarr;
                </EnquiryTriggerButton>
                <Link href="/tcalc.html" className="t72-sidebar-btn-secondary">
                  Estimate Construction Budget &rarr;
                </Link>
                <Link href={serviceInfo.href} className="t72-sidebar-btn-secondary">
                  {serviceInfo.label} &rarr;
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Curated Lightbox Gallery */}
      {project.galleryImages.length > 0 && (
        <section className="t72-seo-section" aria-label="Curated Architectural Gallery">
          <div className="t72-seo-container">
            <div className="t72-insights-header">
              <div>
                <p className="t72-seo-eyebrow secondary-font">VISUAL DOCUMENTATION</p>
                <h2 className="t72-seo-h2">
                  Project Gallery ({project.galleryImages.length}{' '}
                  {project.galleryImages.length === 1 ? 'Plate' : 'Plates'})
                </h2>
                <p className="t72-seo-lead">
                  Select any image below to inspect full-resolution architectural renders and site
                  views in the lightbox viewer.
                </p>
              </div>
              <div className="t72-insights-header-cta">
                <Link href="/portfolio.html" className="t72-archive-pill">
                  &larr; Back to Portfolio
                </Link>
              </div>
            </div>

            <ProjectGalleryGrid images={project.galleryImages} projectTitle={project.title} />
          </div>
        </section>
      )}

      {/* Related Projects with High-End Card Grid */}
      {relatedProjects.length > 0 && (
        <section className="t72-seo-section" aria-label="Related Portfolio Projects">
          <div className="t72-seo-container">
            <div className="t72-insights-header">
              <div>
                <p className="t72-seo-eyebrow secondary-font">CONTINUE EXPLORING</p>
                <h2 className="t72-seo-h2">Related {serviceInfo.categoryName} Work</h2>
              </div>
              <div className="t72-insights-header-cta">
                <Link
                  href={`/portfolio.html?filter=${project.category}`}
                  className="t72-archive-pill"
                >
                  All {serviceInfo.categoryName} &rarr;
                </Link>
              </div>
            </div>

            <div className="t72-insights-grid t72-insights-grid-3">
              {relatedProjects.map((rel) => (
                <article key={rel.slug} className="t72-insight-card">
                  <Link
                    href={`/${rel.slug}`}
                    className="t72-insight-media-link"
                    aria-label={rel.title}
                  >
                    <div className="t72-insight-media">
                      <Image
                        src={rel.heroImage}
                        alt={`${rel.title} — ${rel.location}`}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1180px) 46vw, 30vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  </Link>
                  <div className="t72-insight-body">
                    <div className="t72-insight-meta secondary-font">
                      <span className="t72-insight-category">{rel.location}</span>
                    </div>
                    <h3 className="t72-insight-title">
                      <Link href={`/${rel.slug}`}>{rel.title}</Link>
                    </h3>
                    <p className="t72-insight-excerpt">{rel.metaRight}</p>
                    <div className="t72-insight-footer secondary-font">
                      <span className="t72-insight-reading">
                        {rel.galleryImages.length} Views
                      </span>
                      <Link href={`/${rel.slug}`} className="t72-insight-read-link">
                        Explore Project &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="t72-archive-strip" style={{ marginTop: 26 }}>
              <Link href={serviceInfo.href} className="t72-archive-pill">
                Explore {serviceInfo.label} &rarr;
              </Link>
              <Link href={narrative.insightHref} className="t72-archive-pill">
                {narrative.insightLabel} &rarr;
              </Link>
            </div>
          </div>
        </section>
      )}

      <PageNavBanner href={project.nextHref} title={project.nextTitle} />
    </PageShell>
  );
}
