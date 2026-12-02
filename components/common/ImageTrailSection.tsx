'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';

interface ImageTrailSectionProps {
  images: string[];
  className?: string;
  bgColor?: string;
  children: React.ReactNode;
}

export function ImageTrailSection({
  images,
  className = 'content-row full row-trail row_padding_top row_padding_left row_padding_right light-section',
  bgColor = '#f4f4f4',
  children,
}: ImageTrailSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    if (Math.hypot(dx, dy) < 85) return;

    lastPosRef.current = { x: e.clientX, y: e.clientY };
    const imgs = container.querySelectorAll<HTMLImageElement>('.trail-img');
    if (!imgs.length) return;

    const rect = container.getBoundingClientRect();
    const img = imgs[indexRef.current % imgs.length];
    indexRef.current += 1;

    gsap.killTweensOf(img);
    gsap.set(img, {
      left: e.clientX - rect.left - 90,
      top: e.clientY - rect.top - 60,
      scale: 0.75,
      opacity: 0.85,
      rotation: (Math.random() - 0.5) * 12,
    });
    gsap.to(img, {
      scale: 1,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={containerRef}
      className={className}
      data-bgcolor={bgColor}
      onMouseMove={handleMouseMove}
    >
      <div className="images-trail-wrapper" aria-hidden="true">
        {images.map((src, idx) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src + idx} className="trail-img" src={src} alt="" loading="lazy" />
        ))}
      </div>
      {children}
    </div>
  );
}
