import React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ProjectSlider } from '@/components/portfolio/ProjectSlider';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { PROJECTS, getProjectBySlug } from '@/lib/projects';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamicParams = false;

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

  const pageTitle = project.location
    ? `${project.title} (${project.location})`
    : project.title;

  return buildPageMetadata({
    title: pageTitle,
    description: project.description,
    path: `/${project.slug}`,
    image: project.heroImage,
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

  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio.html' },
    { name: project.title, path: `/${project.slug}` },
  ]);

  const creativeWorkJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: `${SITE_CONFIG.url}/${project.slug}`,
    image: `${SITE_CONFIG.url}${project.heroImage}`,
    creator: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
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
              alt={`${project.title} — ${project.location}`}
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
        </div>
      </div>

      <PageNavBanner href={project.nextHref} title={project.nextTitle} />
    </PageShell>
  );
}
