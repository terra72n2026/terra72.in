'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useLightbox } from '@/components/common/SiteProviders';

interface ProjectSliderProps {
  images: string[];
  projectTitle: string;
}

export function ProjectSlider({ images, projectTitle }: ProjectSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { openLightbox } = useLightbox();

  const lightboxItems = images.map((src, idx) => ({
    src,
    caption: `${projectTitle} — View ${idx + 1}`,
  }));

  const scrollByAmount = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(320, track.clientWidth * 0.65);
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div
      className="content-row full row_padding_bottom light-section disable-header-gradient"
      data-bgcolor="transparent"
    >
      <div className="one_full">
        <div ref={trackRef} className="t72-slider-track" role="region" aria-label={`${projectTitle} Gallery`}>
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              className="t72-slider-card"
              style={{ border: 'none', padding: 0 }}
              onClick={() => openLightbox(lightboxItems, idx)}
              aria-label={`Enlarge ${projectTitle} view ${idx + 1}`}
            >
              <Image
                src={src}
                alt={`${projectTitle} architectural view ${idx + 1}`}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 85vw, 45vw"
                style={{ width: '100%', height: 'clamp(260px, 42vh, 460px)', objectFit: 'cover', display: 'block' }}
              />
            </button>
          ))}
        </div>

        {images.length > 1 && (
          <div className="t72-slider-controls">
            <button
              type="button"
              className="t72-slider-btn"
              onClick={() => scrollByAmount(-1)}
              aria-label="Previous slide"
            >
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="t72-slider-btn"
              onClick={() => scrollByAmount(1)}
              aria-label="Next slide"
            >
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface TeamSliderProps {
  members: ReadonlyArray<{ name: string; role: string; image: string }>;
}

export function TeamSlider({ members }: TeamSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <div
      className="content-row full row_padding_top row_padding_bottom light-section disable-header-gradient"
      data-bgcolor="#f4f4f4"
    >
      <div className="one_full">
        <div ref={trackRef} className="t72-slider-track" role="region" aria-label="Terra72 Team">
          {members.map((member) => (
            <div key={member.name} className="t72-team-card">
              <Image
                src={member.image}
                alt={`${member.name} — ${member.role} at Terra72`}
                width={480}
                height={600}
                sizes="(max-width: 768px) 75vw, 340px"
                style={{ width: '100%', height: 320, objectFit: 'cover', display: 'block' }}
              />
              <div className="slide-caption" style={{ padding: '16px 18px', background: '#fff' }}>
                <span className="slide-title heading-5" style={{ display: 'block', color: '#111', fontWeight: 600 }}>
                  {member.name}
                </span>
                <span className="slide-subtitle" style={{ display: 'block', color: '#666', fontSize: 14, marginTop: 4 }}>
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="t72-slider-controls">
          <button
            type="button"
            className="t72-slider-btn"
            onClick={() => scrollByAmount(-1)}
            aria-label="Previous team member"
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="t72-slider-btn"
            onClick={() => scrollByAmount(1)}
            aria-label="Next team member"
          >
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
