'use client';

import React, { useMemo, useState } from 'react';
import { ArticleCard } from '@/components/insights/ArticleCard';
import type { InsightArticle } from '@/types/site';

interface InsightsFilterClientProps {
  articles: ReadonlyArray<InsightArticle>;
}

export function InsightsFilterClient({ articles }: InsightsFilterClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <>
      <div className="t72-insights-filter-bar" role="group" aria-label="Filter Insights by Category">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={isActive}
              className={`t72-filter-pill${isActive ? ' active' : ''}`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="t72-insights-grid t72-insights-index-grid">
        {filtered.map((article, idx) => (
          <ArticleCard
            key={article.slug}
            article={article}
            headingLevel="h2"
            priority={idx < 2}
          />
        ))}
      </div>
    </>
  );
}
