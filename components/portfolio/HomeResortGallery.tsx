'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HOME_RESORT_GALLERY } from '@/lib/site-config';
import { useLightbox } from '@/components/common/SiteProviders';

export function HomeResortGallery() {
  const { openLightbox } = useLightbox();

  const lightboxItems = HOME_RESORT_GALLERY.map((item) => ({
    src: item.src,
    caption: item.caption,
  }));

  return (
    <div
      className="content-row row_padding_top1 row_padding_bottom light-section"
      data-bgcolor="#f4f4f4"
      id="resort-gallery-section"
      style={{ paddingLeft: '5vw', paddingRight: '5vw' }}
    >
      <div className="one_full" style={{ marginBottom: 30 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 15,
            borderBottom: '2px solid #e0e0e0',
            paddingBottom: 15,
          }}
        >
          <div>
            <span
              className="secondary-font"
              style={{ color: '#7a5e0b', fontWeight: 700, letterSpacing: 1 }}
            >
              FEATURED DEVELOPMENT
            </span>
            <h2
              style={{
                fontSize: 'clamp(24px, 3.5vw, 38px)',
                fontWeight: 800,
                margin: '5px 0 0 0',
                color: '#111',
              }}
            >
              3.03 Acres Premium Resort Development
            </h2>
          </div>
          <Link
            href="/portfolio.html"
            className="button-text"
            style={{ fontWeight: 700, color: '#7a5e0b', textDecoration: 'none' }}
          >
            View Full Portfolio &rarr;
          </Link>
        </div>
      </div>

      <div className="one_full">
        <div
          style={{
            display: 'grid',
            width: '100%',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 20,
          }}
        >
          {HOME_RESORT_GALLERY.map((item, idx) => (
            <div
              key={item.src}
              className="gitem"
              style={{
                borderRadius: 10,
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                background: '#fff',
              }}
            >
              <button
                type="button"
                onClick={() => openLightbox(lightboxItems, idx)}
                style={{
                  display: 'block',
                  width: '100%',
                  border: 'none',
                  padding: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
                aria-label={`Open ${item.caption} in lightbox`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={540}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{
                    width: '100%',
                    height: 220,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </button>
              <div
                style={{
                  padding: '12px 15px',
                  background: '#fff',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 14, color: '#111' }}>{item.title}</span>
                <span style={{ fontSize: 12, color: '#7a5e0b', fontWeight: 600 }}>
                  {item.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
