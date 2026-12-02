'use client';

import React from 'react';
import Image from 'next/image';
import { useLightbox, type LightboxItem } from '@/components/common/SiteProviders';

interface ProjectHeroFrameProps {
  heroImage: string;
  allImages: string[];
  projectTitle: string;
  altText: string;
}

export function ProjectHeroFrame({
  heroImage,
  allImages,
  projectTitle,
  altText,
}: ProjectHeroFrameProps) {
  const { openLightbox } = useLightbox();

  const uniqueImages = Array.from(new Set([heroImage, ...allImages]));
  const items: LightboxItem[] = uniqueImages.map((src, idx) => ({
    src,
    caption: idx === 0 ? `${projectTitle} — Cover View` : `${projectTitle} — View ${idx}`,
  }));

  return (
    <div className="t72-project-hero-frame">
      <Image
        src={heroImage}
        alt={altText}
        fill
        priority
        sizes="(max-width: 900px) 94vw, 1240px"
        style={{ objectFit: 'cover' }}
      />
      <button
        type="button"
        className="t72-project-hero-trigger"
        onClick={() => openLightbox(items, 0)}
        aria-label={`Open full-screen gallery for ${projectTitle}`}
      >
        <i className="fa-solid fa-expand" aria-hidden="true" />
        <span>Open Lightbox Gallery ({uniqueImages.length} {uniqueImages.length === 1 ? 'View' : 'Views'})</span>
      </button>
    </div>
  );
}

interface ProjectGalleryGridProps {
  images: string[];
  projectTitle: string;
}

export function ProjectGalleryGrid({ images, projectTitle }: ProjectGalleryGridProps) {
  const { openLightbox } = useLightbox();

  if (!images.length) return null;

  const lightboxItems: LightboxItem[] = images.map((src, idx) => ({
    src,
    caption: `${projectTitle} — View ${idx + 1} of ${images.length}`,
  }));

  return (
    <div className="t72-project-gallery-grid" role="region" aria-label={`${projectTitle} Photo Gallery`}>
      {images.map((src, idx) => {
        const viewNumber = String(idx + 1).padStart(2, '0');
        const isLeadWide = idx === 0 && images.length >= 4;
        return (
          <button
            key={`${src}-${idx}`}
            type="button"
            className={`t72-project-gallery-card${isLeadWide ? ' is-wide' : ''}`}
            onClick={() => openLightbox(lightboxItems, idx)}
            aria-label={`Enlarge ${projectTitle} view ${idx + 1}`}
          >
            <div className="t72-project-gallery-media">
              <Image
                src={src}
                alt={`${projectTitle} architectural gallery view ${idx + 1}`}
                fill
                sizes={isLeadWide ? '(max-width: 900px) 94vw, 760px' : '(max-width: 640px) 94vw, 390px'}
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="t72-project-gallery-bar secondary-font">
              <span>View {viewNumber}</span>
              <span>Enlarge &rarr;</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
