import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { EnquiryTriggerButton } from '@/components/common/EnquiryTriggerButton';
import { FaqSection, type FaqItem } from '@/components/common/FaqSection';
import { getBreadcrumbJsonLd, getServiceJsonLd, getWebPageJsonLd } from '@/lib/seo';
import { getInsightBySlug } from '@/lib/insights';
import { SITE_CONFIG } from '@/lib/site-config';
import type { ProjectRecord } from '@/types/site';

interface PillarCard {
  title: string;
  description: string;
  bullets: ReadonlyArray<string>;
}

interface ChennaiServiceLandingProps {
  path: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  intro: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  heroImage: string;
  heroAlt: string;
  pillarsHeading: string;
  pillars: ReadonlyArray<PillarCard>;
  chennaiHeading: string;
  chennaiParagraphs: ReadonlyArray<string>;
  neighborhoods: ReadonlyArray<string>;
  projectsHeading: string;
  featuredProjects: ReadonlyArray<ProjectRecord>;
  faqs: ReadonlyArray<FaqItem>;
}

export function ChennaiServiceLanding({
  path,
  breadcrumbLabel,
  eyebrow,
  h1,
  intro,
  serviceName,
  serviceType,
  serviceDescription,
  heroImage,
  heroAlt,
  pillarsHeading,
  pillars,
  chennaiHeading,
  chennaiParagraphs,
  neighborhoods,
  projectsHeading,
  featuredProjects,
  faqs,
}: ChennaiServiceLandingProps) {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services.html' },
    { name: breadcrumbLabel, path },
  ]);

  const webPage = getWebPageJsonLd({
    type: 'WebPage',
    path,
    title: h1,
    description: serviceDescription,
    image: heroImage,
  });

  const serviceJsonLd = getServiceJsonLd({
    name: serviceName,
    serviceType,
    path,
    description: serviceDescription,
  });

  const otherLandings = SITE_CONFIG.serviceLandingLinks.filter((item) => item.href !== path);

  const LANDING_INSIGHTS_MAP: Record<string, string[]> = {
    '/residential-architects-chennai.html': [
      'choosing-architecture-firm-chennai.html',
      'climate-responsive-homes.html',
    ],
    '/interior-designers-chennai.html': [
      'modern-interior-design-chennai.html',
      'architecture-pmc-turnkey-execution.html',
    ],
    '/commercial-interior-design-chennai.html': [
      'choosing-architecture-firm-chennai.html',
      'architecture-pmc-turnkey-execution.html',
    ],
    '/turnkey-architecture-pmc-chennai.html': [
      'architecture-pmc-turnkey-execution.html',
      'choosing-architecture-firm-chennai.html',
    ],
  };

  const relatedArticles = (LANDING_INSIGHTS_MAP[path] || [])
    .map((slug) => getInsightBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero Section */}
      <section className="t72-landing-hero">
        <div className="t72-landing-hero-grid">
          <div>
            <nav aria-label="Breadcrumb" className="t72-breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services.html">Services</Link>
              <span aria-hidden="true">/</span>
              <span>{breadcrumbLabel}</span>
            </nav>

            <p className="t72-seo-eyebrow secondary-font">{eyebrow}</p>
            <h1 className="t72-landing-h1">{h1}</h1>
            <p className="t72-seo-lead">{intro}</p>

            <div className="t72-cta-row">
              <EnquiryTriggerButton
                className="t72-btn-primary"
                subject={serviceName}
                interest={breadcrumbLabel}
                sourceLabel={`Service Landing — ${breadcrumbLabel}`}
              >
                Discuss Your Project
              </EnquiryTriggerButton>
              <Link href="/tcalc.html" className="t72-btn-secondary">
                Estimate Project Budget
              </Link>
              <Link href="/portfolio.html" className="t72-btn-secondary">
                Browse All Portfolio Work
              </Link>
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: 14,
              overflow: 'hidden',
              boxShadow: '0 18px 40px rgba(0,0,0,0.12)',
              aspectRatio: '4 / 3',
            }}
          >
            <Image
              src={heroImage}
              alt={heroAlt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 45vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* Capabilities & Scope */}
      <section className="t72-seo-section">
        <div className="t72-seo-container">
          <div className="t72-seo-head">
            <p className="t72-seo-eyebrow secondary-font">DELIVERABLES &amp; SCOPE</p>
            <h2 className="t72-seo-h2">{pillarsHeading}</h2>
          </div>

          <div className="t72-card-grid">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="t72-info-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <ul>
                  {pillar.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chennai Context & Areas */}
      <section className="t72-seo-section">
        <div className="t72-seo-container">
          <div className="t72-seo-head">
            <p className="t72-seo-eyebrow secondary-font">CHENNAI &amp; TAMIL NADU PRACTICE</p>
            <h2 className="t72-seo-h2">{chennaiHeading}</h2>
          </div>

          <div style={{ display: 'grid', gap: 16, maxWidth: '80ch' }}>
            {chennaiParagraphs.map((para) => (
              <p key={para.slice(0, 28)} className="t72-seo-lead">
                {para}
              </p>
            ))}
          </div>

          {neighborhoods.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 10px 0' }}>
                Verified Project &amp; Service Areas
              </h3>
              <div className="t72-archive-strip">
                {neighborhoods.map((area) => (
                  <span key={area} className="t72-archive-pill">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Featured Portfolio Projects */}
      {featuredProjects.length > 0 && (
        <section className="t72-seo-section">
          <div className="t72-seo-container">
            <div className="t72-seo-head">
              <p className="t72-seo-eyebrow secondary-font">PORTFOLIO EVIDENCE</p>
              <h2 className="t72-seo-h2">{projectsHeading}</h2>
            </div>

            <div className="gallery-grid">
              {featuredProjects.map((project) => (
                <figure key={project.slug} className="gitem">
                  <Link href={`/${project.slug}`}>
                    <Image
                      src={project.heroImage}
                      alt={`${project.title} — ${project.location}`}
                      width={800}
                      height={500}
                      sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                      style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
                    />
                  </Link>
                  <figcaption>
                    <span>{project.title}</span>
                    <small style={{ color: '#d4af37', fontSize: 12 }}>
                      {project.location} · {project.metaRight}
                    </small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <FaqSection eyebrow="COMMON QUESTIONS" heading={`${breadcrumbLabel} FAQs`} faqs={faqs} />

      {/* Related Services + Office NAP */}
      <section className="t72-seo-section">
        <div className="t72-seo-container">
          <h2 className="t72-seo-h2">Explore Related Terra72 Services</h2>
          <p className="t72-seo-lead">
            Visit our studio at {SITE_CONFIG.addressSingleLine} or reach us at{' '}
            <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a> and{' '}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
          </p>
          <div className="t72-archive-strip">
            <Link href="/services.html" className="t72-archive-pill">
              All Core Services
            </Link>
            {otherLandings.map((item) => (
              <Link key={item.href} href={item.href} className="t72-archive-pill">
                {item.label}
              </Link>
            ))}
            <Link href="/about.html" className="t72-archive-pill">
              About Our Guindy Studio
            </Link>
            <Link href="/insights.html" className="t72-archive-pill">
              Terra72 Insights
            </Link>
            {relatedArticles.map((art) => (
              <Link key={art.slug} href={`/insights/${art.slug}`} className="t72-archive-pill">
                Guide: {art.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageNavBanner href="/contact.html" title="Let's Talk." subtitleTop="Start a Project" />
    </PageShell>
  );
}
