import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { InsightArticle } from '@/types/site';

interface ArticleCardProps {
  article: InsightArticle;
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
}

export function ArticleCard({
  article,
  headingLevel = 'h3',
  priority = false,
}: ArticleCardProps) {
  const HeadingTag = headingLevel;
  const href = `/insights/${article.slug}`;

  return (
    <article className="t72-insight-card">
      <Link href={href} className="t72-insight-media-link" aria-label={article.title}>
        <div className="t72-insight-media">
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 92vw, (max-width: 1180px) 46vw, 23vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </Link>

      <div className="t72-insight-body">
        <div className="t72-insight-meta secondary-font">
          <span className="t72-insight-category">{article.category}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={article.publishedAt}>{article.publishedDisplay}</time>
        </div>

        <HeadingTag className="t72-insight-title">
          <Link href={href}>{article.title}</Link>
        </HeadingTag>

        <p className="t72-insight-excerpt">{article.excerpt}</p>

        <div className="t72-insight-footer secondary-font">
          <span className="t72-insight-reading">{article.readingTime}</span>
          <Link href={href} className="t72-insight-read-link">
            Read Article &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
