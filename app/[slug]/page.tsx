import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ProjectSlider } from '@/components/portfolio/ProjectSlider';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { PROJECTS, getProjectBySlug } from '@/lib/projects';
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

      {/* Project Hero */}
      <div id="hero" className="has-media autoscroll">
        <HeroReveal>
          <div id="hero-caption" className="content-full-width">
            <div className="inner">
              <h1 className="hero-title caption-timeline">
                <span className="word-wrapper">
                  <span>{project.title}</span>
                </span>
              </h1>
            </div>
          </div>
        </HeroReveal>

        <div id="hero-footer" className="secondary-font">
          <div className="hero-footer-left">
            <div className="info-text">
              <span>{project.location}</span>
            </div>
          </div>

          <div className="hero-footer-center">
            <ScrollDownButton targetId="hero-media" />
          </div>

          <div className="hero-footer-right">
            <div className="info-text">
              <span>{project.metaRight}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Media Section */}
      <div
        id="hero-media"
        className="change-header-color"
        style={{ position: 'relative', minHeight: '65vh', overflow: 'hidden' }}
      >
        <div id="hero-media-effects" className="parallax-scroll-media">
          <div id="hero-media-wrapper" style={{ position: 'relative', width: '100%', height: '75vh' }}>
            <Image
              src={project.heroImage}
              alt={`${project.title} — ${serviceInfo.categoryName} in ${project.location}`}
              className="item-image"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          {project.galleryImages.length > 0 && (
            <ProjectSlider images={project.galleryImages} projectTitle={project.title} />
          )}

          {/* Project Capabilities Highlight */}
          <div
            className="content-row small row_padding_top row_padding_bottom light-section text-align-center"
            data-bgcolor="#f4f4f4"
          >
            <div className="one_full">
              <div className="pinned-lists-wrapper brick-mode">
                <ul className="pinned-lists heading-1">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Factual Project Context & Internal Graph */}
          <section className="t72-seo-section" aria-label="Project Summary and Related Services">
            <div className="t72-seo-container">
              <nav aria-label="Breadcrumb" className="t72-breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/portfolio.html">Portfolio</Link>
                <span aria-hidden="true">/</span>
                <span>{project.title}</span>
              </nav>

              <div className="t72-seo-head">
                <p className="t72-seo-eyebrow secondary-font">PROJECT OVERVIEW</p>
                <h2 className="t72-seo-h2">
                  {project.title} — {project.location}
                </h2>
                <p className="t72-seo-lead">
                  {project.description} Documented deliverables cover{' '}
                  {project.highlights.join(', ')} managed from Terra72&apos;s Guindy, Chennai studio.
                </p>
              </div>

              <div className="t72-archive-strip">
                <Link href={serviceInfo.href} className="t72-archive-pill">
                  Explore {serviceInfo.label} &rarr;
                </Link>
                <Link href={`/portfolio.html?filter=${project.category}`} className="t72-archive-pill">
                  More {serviceInfo.categoryName} Projects &rarr;
                </Link>
                <Link href="/tcalc.html" className="t72-archive-pill">
                  Estimate Similar Project Cost &rarr;
                </Link>
                <Link href="/contact.html" className="t72-archive-pill">
                  Request Consultation &rarr;
                </Link>
              </div>

              {relatedProjects.length > 0 && (
                <div style={{ marginTop: 28 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 10px 0' }}>
                    Related {serviceInfo.categoryName} Projects
                  </h3>
                  <div className="t72-archive-strip">
                    {relatedProjects.map((rel) => (
                      <Link key={rel.slug} href={`/${rel.slug}`} className="t72-archive-pill">
                        {rel.title} ({rel.location}) &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <PageNavBanner href={project.nextHref} title={project.nextTitle} />
    </PageShell>
  );
}
