'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOME_SERVICE_CARDS } from '@/lib/site-config';

gsap.registerPlugin(ScrollTrigger);

export function OverlappingServicesShowcase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const endPinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const gallery = galleryRef.current;
    const endPin = endPinRef.current;
    if (!wrapper || !gallery || !endPin) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1025px)', () => {
      const ctx = gsap.context(() => {
        const slides = Array.from(
          gallery.querySelectorAll<HTMLDivElement>('.overlapping-slide')
        );

        slides.forEach((slide, index) => {
          const itemContent = slide.querySelector<HTMLElement>('.item-content');
          const caption = slide.querySelector<HTMLElement>('.item-caption');
          const nextSlide = slides[index + 1];

          // Reveal caption smoothly when slide enters viewport
          if (caption) {
            gsap.fromTo(
              caption,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: slide,
                  start: 'top 78%',
                  end: 'top 30%',
                  scrub: true,
                },
              }
            );
          }

          // Pin each overlapping slide while subsequent slides scroll up over it
          ScrollTrigger.create({
            trigger: slide,
            start: 'top top',
            endTrigger: endPin,
            end: 'bottom bottom',
            pin: slide,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });

          // Scale & dim outgoing slide smoothly as the next slide overlaps it
          if (itemContent && nextSlide) {
            gsap.to(itemContent, {
              scale: 0.9,
              opacity: 0.35,
              ease: 'none',
              scrollTrigger: {
                trigger: nextSlide,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
          }
        });
      }, wrapperRef);

      return () => ctx.revert();
    });

    mm.add('(max-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const captions = gallery.querySelectorAll<HTMLElement>('.item-caption');
        captions.forEach((caption) => {
          gsap.fromTo(
            caption,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: caption,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      }, wrapperRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="content-row-outer">
      <div className="content-row-inner light-section-row content-max-width">
        <div
          className="content-row row_padding_top1 light-section disable-header-gradient"
          data-bgcolor="transparent"
          id="projects"
        >
          <div className="one_full">
            <div className="col_inner">
              <div
                ref={wrapperRef}
                className="overlapping-gallery-wrapper fit-thumb-screen fit-with-cover pin-ready"
              >
                {/* Invisible clone spacers reserve total vertical height on desktop while overlapping-gallery pins */}
                <div className="overlapping-gallery-clone" aria-hidden="true">
                  {HOME_SERVICE_CARDS.map((card) => (
                    <div key={`clone-${card.title}`} className="overlapping-slide">
                      <div className="item-content" />
                    </div>
                  ))}
                </div>

                <div ref={galleryRef} className="overlapping-gallery">
                  {HOME_SERVICE_CARDS.map((card, index) => (
                    <div key={card.title} className="overlapping-slide">
                      <div
                        className={`item-content trigger-item hover-ball ball-blur${
                          index === 0 ? ' flip-completed' : ''
                        }`}
                        data-centerline="OPEN"
                      >
                        <div
                          className={`item-effects${
                            index === 0 ? ' flip-element-wrapper flip-completed' : ''
                          }`}
                        >
                          <Link
                            className="item-link"
                            href={card.href}
                            aria-label={`Explore ${card.title}`}
                          />
                          <div
                            className={`item-media trigger-item-link${
                              index === 0 ? ' flip-element' : ''
                            }`}
                          >
                            <div className="item-media-wrapper">
                              <Image
                                src={card.image}
                                alt={card.alt}
                                fill
                                priority={index < 2}
                                sizes="(max-width: 768px) 92vw, 1160px"
                                className="item-image"
                                style={{ objectFit: 'cover' }}
                              />
                              <div
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  inset: 0,
                                  background:
                                    'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.42) 100%)',
                                  pointerEvents: 'none',
                                }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="item-caption">
                          <div className="item-title heading-3">
                            <span
                              style={{
                                fontSize: 'clamp(22px, 4.2vw, 48px)',
                                lineHeight: 1.15,
                                display: 'inline-block',
                                textShadow: '0 2px 6px rgba(0,0,0,.35)',
                              }}
                            >
                              {card.title}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div ref={endPinRef} className="overlapping-gallery-end-pin" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
