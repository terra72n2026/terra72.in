'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOME_SERVICE_CARDS } from '@/lib/site-config';

gsap.registerPlugin(ScrollTrigger);

export function OverlappingServicesShowcase() {
  const galleryRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const ctx = gsap.context(() => {
      const slides = gallery.querySelectorAll<HTMLLIElement>('.overlapping-slide');
      slides.forEach((slide, index) => {
        if (index === slides.length - 1) return;
        gsap.to(slide.querySelector('.item-content'), {
          scale: 0.92,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: slide,
            start: 'top 15%',
            end: 'bottom 15%',
            scrub: true,
          },
        });
      });
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="content-row row_padding_top1 light-section disable-header-gradient"
      data-bgcolor="transparent"
      id="projects"
    >
      <div className="one_full">
        <div className="overlapping-gallery-wrapper fit-thumb-screen fit-with-cover">
          <ul ref={galleryRef} className="overlapping-gallery">
            {HOME_SERVICE_CARDS.map((card, index) => (
              <li key={card.title} className="overlapping-slide">
                <div className="item-content trigger-item hover-ball ball-blur" data-centerline="OPEN">
                  <div className="item-effects flip-element-wrapper">
                    <Link
                      className="item-link"
                      href={card.href}
                      aria-label={`Explore ${card.title}`}
                    />
                    <div className="item-media trigger-item-link flip-element">
                      <div className="item-media-wrapper">
                        <Image
                          src={card.image}
                          alt={card.alt}
                          title={card.hoverTitle}
                          className="item-image"
                          width={1600}
                          height={1066}
                          priority={index < 2}
                          sizes="(max-width: 768px) 100vw, 90vw"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="item-caption">
                    <div className="item-title heading-3">
                      <span
                        style={{
                          fontSize: 'calc(1em + 20px)',
                          textShadow: '0 2px 6px rgba(0,0,0,.35)',
                        }}
                      >
                        {card.title}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
