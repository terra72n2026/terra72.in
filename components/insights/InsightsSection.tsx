import React from 'react';
import Link from 'next/link';
import { ArticleCard } from '@/components/insights/ArticleCard';
import type { InsightArticle } from '@/types/site';

interface InsightsSectionProps {
  articles: ReadonlyArray<InsightArticle>;
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  showViewAll?: boolean;
}

export function InsightsSection({
  articles,
  eyebrow = 'JOURNAL & PERSPECTIVES',
  heading = 'Latest Insights',
  subtitle = 'Perspectives on architecture, interior design and project execution.',
  showViewAll = true,
}: InsightsSectionProps) {
  return (
    <section className="t72-seo-section t72-insights-section" aria-label={heading}>
      <div className="t72-seo-container">
        <div className="t72-insights-header">
          <div>
            <p className="t72-seo-eyebrow secondary-font">{eyebrow}</p>
            <h2 className="t72-seo-h2">{heading}</h2>
            <p className="t72-seo-lead">{subtitle}</p>
          </div>
          {showViewAll && (
            <div className="t72-insights-header-cta">
              <Link href="/insights.html" className="t72-archive-pill">
                View All Insights &rarr;
              </Link>
            </div>
          )}
        </div>

        <div className="t72-insights-grid">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} headingLevel="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
