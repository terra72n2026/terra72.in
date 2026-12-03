import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { EnquiryTriggerButton } from '@/components/common/EnquiryTriggerButton';
import { ArticleCard } from '@/components/insights/ArticleCard';
import { getBlogPostingJsonLd, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';
import { getProjectBySlug } from '@/lib/projects';
import { INSIGHTS_ARTICLES } from '@/lib/insights';
import { SITE_CONFIG } from '@/lib/site-config';
import type { InsightArticle, ProjectRecord } from '@/types/site';

interface ArticleLayoutProps {
  article: InsightArticle;
}

export function ArticleLayout({ article }: ArticleLayoutProps) {
  const path = `/insights/${article.slug}`;

  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights.html' },
    { name: article.title, path },
  ]);

  const webPage = getWebPageJsonLd({
    type: 'WebPage',
    path,
    title: article.seoTitle,
    description: article.metaDescription,
    image: article.featuredImage,
  });

  const blogPosting = getBlogPostingJsonLd({
    path,
    headline: article.title,
    description: article.metaDescription,
    image: article.featuredImage,
    datePublished: article.publishedAt,
    category: article.category,
    keywords: article.keywords,
  });

  const referencedProjects = article.referencedProjectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is ProjectRecord => Boolean(p));

  const relatedArticles = INSIGHTS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting) }}
      />

      <article className="t72-article-page">
        {/* Header / Breadcrumb / Hero */}
        <header className="t72-article-header">
          <div className="t72-article-container">
            <nav aria-label="Breadcrumb" className="t72-breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/insights.html">Insights</Link>
              <span aria-hidden="true">/</span>
              <span>{article.title}</span>
            </nav>

            <div className="t72-article-meta-bar secondary-font">
              <span className="t72-insight-category">{article.category}</span>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={article.publishedAt}>{article.publishedDisplay}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="t72-article-h1">{article.title}</h1>
            <p className="t72-article-intro">{article.introSummary}</p>

            <div className="t72-article-featured-img">
              <Image
                src={article.featuredImage}
                alt={article.featuredImageAlt}
                fill
                priority
                sizes="(max-width: 900px) 94vw, 1080px"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </header>

        {/* Main Editorial Body */}
        <div className="t72-article-body-wrap">
          <div className="t72-article-body">
            {article.sections.map((section) => (
              <section key={section.heading} className="t72-article-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="t72-article-bullets">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.subheadings &&
                  section.subheadings.map((sub) => (
                    <div key={sub.title} className="t72-article-subblock">
                      <h3>{sub.title}</h3>
                      <p>{sub.text}</p>
                    </div>
                  ))}
              </section>
            ))}

            {/* Studio Enquiry Callout CTA */}
            <aside className="t72-article-cta-box" aria-label="Consult Terra72 Studio">
              <div>
                <p className="t72-seo-eyebrow secondary-font">TERRA72 STUDIO · GUINDY, CHENNAI</p>
                <h2>Planning a Project in Chennai?</h2>
                <p>
                  Connect with our architectural, interior, and PMC team at{' '}
                  {SITE_CONFIG.addressSingleLine} to review your site brief, timeline, and drawing
                  requirements.
                </p>
              </div>
              <div className="t72-cta-row" style={{ marginTop: 0 }}>
                <EnquiryTriggerButton
                  className="t72-btn-primary"
                  subject="New Project Consultation"
                  interest={article.category}
                  sourceLabel={`Insights Article — ${article.title}`}
                >
                  Start a Consultation &rarr;
                </EnquiryTriggerButton>
                <Link href="/insights.html" className="t72-btn-secondary">
                  &larr; Back to Insights
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Relevant Terra72 Services */}
      <section className="t72-seo-section" aria-label="Relevant Services and Resources">
        <div className="t72-seo-container">
          <div className="t72-seo-head">
            <p className="t72-seo-eyebrow secondary-font">RELATED SERVICES &amp; TOOLS</p>
            <h2 className="t72-seo-h2">Explore Relevant Terra72 Capabilities</h2>
          </div>
          <div className="t72-archive-strip">
            {article.serviceLinks.map((item) => (
              <Link key={item.href} href={item.href} className="t72-archive-pill">
                {item.label} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Referenced Portfolio Projects */}
      {referencedProjects.length > 0 && (
        <section className="t72-seo-section" aria-label="Referenced Terra72 Projects">
          <div className="t72-seo-container">
            <div className="t72-seo-head">
              <p className="t72-seo-eyebrow secondary-font">PORTFOLIO REFERENCES</p>
              <h2 className="t72-seo-h2">Terra72 Work Referenced in This Guide</h2>
            </div>

            <div className="gallery-grid">
              {referencedProjects.map((project) => (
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
                      {project.location} &middot; {project.metaRight}
                    </small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="t72-seo-section" aria-label="Related Articles">
          <div className="t72-seo-container">
            <div className="t72-insights-header">
              <div>
                <p className="t72-seo-eyebrow secondary-font">KEEP READING</p>
                <h2 className="t72-seo-h2">More Insights from Terra72</h2>
              </div>
              <div className="t72-insights-header-cta">
                <Link href="/insights.html" className="t72-archive-pill">
                  &larr; Back to All Insights
                </Link>
              </div>
            </div>

            <div className="t72-insights-grid t72-insights-grid-3">
              {relatedArticles.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}

      <PageNavBanner href="/contact.html" title="Let's Talk." subtitleTop="Consult Terra72" />
    </PageShell>
  );
}
