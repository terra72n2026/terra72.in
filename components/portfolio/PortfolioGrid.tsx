'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PORTFOLIO_CARDS } from '@/lib/projects';
import { useLightbox } from '@/components/common/SiteProviders';
import type { ProjectCategory } from '@/types/site';

const FILTERS: Array<{ key: 'all' | ProjectCategory; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'resort', label: 'Resort Development' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'institutional', label: 'Institutional' },
  { key: 'industrial', label: 'Industrial' },
  { key: 'residential', label: 'Residential' },
  { key: 'interior', label: 'Interior' },
];

function FilterQuerySync({
  onSync,
}: {
  onSync: (filter: 'all' | ProjectCategory) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const param = searchParams.get('filter') as 'all' | ProjectCategory | null;
    if (param && FILTERS.some((f) => f.key === param)) {
      onSync(param);
    }
  }, [searchParams, onSync]);

  return null;
}

export function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const { openLightbox } = useLightbox();

  const visibleCards =
    activeFilter === 'all'
      ? PORTFOLIO_CARDS
      : PORTFOLIO_CARDS.filter((card) => card.category === activeFilter);

  const lightboxItems = visibleCards.map((card) => ({
    src: card.image,
    caption: card.caption || (card.sublabel ? `${card.label} — ${card.sublabel}` : card.alt),
    href: card.href,
  }));

  return (
    <section className="section gallery-section" id="t72-gallery">
      <Suspense fallback={null}>
        <FilterQuerySync onSync={setActiveFilter} />
      </Suspense>

      <div className="gallery-head">
        <h1
          style={{
            fontFamily: 'inherit',
            fontWeight: 800,
            fontSize: 'clamp(28px, 4.2vw, 42px)',
            margin: 0,
          }}
        >
          Portfolio
        </h1>
        <div aria-label="Portfolio filters" className="gallery-filters" role="tablist">
          {FILTERS.map((filter) => (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.key}
              className={`gbtn${activeFilter === filter.key ? ' active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-grid">
        {visibleCards.map((card, idx) => (
          <figure key={card.id} className="gitem" data-cat={card.category}>
            <button
              type="button"
              onClick={() => openLightbox(lightboxItems, idx)}
              style={{
                display: 'block',
                width: '100%',
                padding: 0,
                border: 'none',
                background: 'transparent',
                cursor: 'zoom-in',
              }}
              aria-label={`Open ${card.sublabel || card.caption || card.label} in lightbox`}
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={800}
                height={500}
                priority={idx < 3}
                sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
              />
            </button>
            <figcaption>
              <span>{card.label}</span>
              {card.sublabel &&
                (card.href ? (
                  <Link
                    href={card.href}
                    style={{ color: '#d4af37', fontSize: 12, textDecoration: 'none' }}
                    title={`Open ${card.sublabel} project page`}
                  >
                    {card.sublabel} &rarr;
                  </Link>
                ) : (
                  <small style={{ color: '#d4af37', fontSize: 12 }}>{card.sublabel}</small>
                ))}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
