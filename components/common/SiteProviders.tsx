'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContactForm } from '@/components/enquiry/ContactForm';

gsap.registerPlugin(ScrollTrigger);

export interface LightboxItem {
  src: string;
  caption?: string;
  href?: string;
}

export interface EnquiryModalOptions {
  subject?: string;
  interest?: string;
  sourceLabel?: string;
}

interface LightboxContextValue {
  openLightbox: (items: LightboxItem[], startIndex?: number) => void;
  closeLightbox: () => void;
}

interface PromoPopupContextValue {
  openPromoPopup: () => void;
  closePromoPopup: () => void;
}

interface EnquiryModalContextValue {
  openEnquiryModal: (options?: EnquiryModalOptions) => void;
  closeEnquiryModal: () => void;
  isEnquiryOpen: boolean;
}

const LightboxContext = createContext<LightboxContextValue>({
  openLightbox: () => {},
  closeLightbox: () => {},
});

const PromoPopupContext = createContext<PromoPopupContextValue>({
  openPromoPopup: () => {},
  closePromoPopup: () => {},
});

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  openEnquiryModal: () => {},
  closeEnquiryModal: () => {},
  isEnquiryOpen: false,
});

export function useLightbox() {
  return useContext(LightboxContext);
}

export function usePromoPopup() {
  return useContext(PromoPopupContext);
}

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

export function SiteProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Lightbox state
  const [lbItems, setLbItems] = useState<LightboxItem[]>([]);
  const [lbIndex, setLbIndex] = useState(0);
  const [lbOpen, setLbOpen] = useState(false);

  // Promotional poster popup state (independent from Enquiry Form Modal)
  const [promoOpen, setPromoOpen] = useState(false);

  // Actual Enquiry Form Modal state
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryOptions, setEnquiryOptions] = useState<Required<EnquiryModalOptions>>({
    subject: 'New Project Consultation',
    interest: '',
    sourceLabel: 'Header Enquiry Button',
  });

  const enquiryOpenRef = useRef(enquiryOpen);
  const lbOpenRef = useRef(lbOpen);
  useEffect(() => {
    enquiryOpenRef.current = enquiryOpen;
  }, [enquiryOpen]);
  useEffect(() => {
    lbOpenRef.current = lbOpen;
  }, [lbOpen]);

  const openLightbox = useCallback((items: LightboxItem[], startIndex = 0) => {
    if (!items.length) return;
    setPromoOpen(false);
    setEnquiryOpen(false);
    setLbItems(items);
    setLbIndex(startIndex);
    setLbOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLbOpen(false);
  }, []);

  const prevLightbox = useCallback(() => {
    setLbIndex((prev) => (lbItems.length ? (prev - 1 + lbItems.length) % lbItems.length : 0));
  }, [lbItems.length]);

  const nextLightbox = useCallback(() => {
    setLbIndex((prev) => (lbItems.length ? (prev + 1) % lbItems.length : 0));
  }, [lbItems.length]);

  const openPromoPopup = useCallback(() => {
    if (enquiryOpenRef.current || lbOpenRef.current) return;
    setPromoOpen(true);
  }, []);

  const closePromoPopup = useCallback(() => {
    setPromoOpen(false);
    try {
      sessionStorage.setItem('terra72_popup_closed', 'true');
    } catch {
      // Ignore storage failures
    }
  }, []);

  const openEnquiryModal = useCallback((options?: EnquiryModalOptions) => {
    setLbOpen(false);
    setPromoOpen(false);
    setEnquiryOptions({
      subject: options?.subject || 'New Project Consultation',
      interest: options?.interest || '',
      sourceLabel: options?.sourceLabel || 'Header Enquiry Button',
    });
    setEnquiryOpen(true);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryOpen(false);
  }, []);

  const handlePromoEnquireClick = useCallback(() => {
    closePromoPopup();
    openEnquiryModal({
      subject: 'Resort Development Enquiry',
      interest: '3.03 Acres Premium Resort Development',
      sourceLabel: 'Promotional Popup — Enquire Now',
    });
  }, [closePromoPopup, openEnquiryModal]);

  // Body scroll lock & focus management for overlays
  useEffect(() => {
    if (lbOpen || promoOpen || enquiryOpen) {
      document.body.style.overflow = 'hidden';
      if (lbOpen) {
        const closeBtn = document.getElementById('lightbox-close');
        window.requestAnimationFrame(() => closeBtn?.focus({ preventScroll: true }));
      } else if (enquiryOpen) {
        const nameInput = document.getElementById('modal-name');
        window.requestAnimationFrame(() => nameInput?.focus({ preventScroll: true }));
      } else if (promoOpen) {
        const closeBtn = document.getElementById('home-popup-close');
        window.requestAnimationFrame(() => closeBtn?.focus({ preventScroll: true }));
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lbOpen, promoOpen, enquiryOpen]);

  // Keyboard navigation for Lightbox, Enquiry Modal & Promotional Popup
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lbOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
        }
        if (e.key === 'ArrowLeft') prevLightbox();
        if (e.key === 'ArrowRight') nextLightbox();
      } else if (enquiryOpen && e.key === 'Escape') {
        e.preventDefault();
        closeEnquiryModal();
      } else if (promoOpen && e.key === 'Escape') {
        e.preventDefault();
        closePromoPopup();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [
    lbOpen,
    enquiryOpen,
    promoOpen,
    closeLightbox,
    prevLightbox,
    nextLightbox,
    closeEnquiryModal,
    closePromoPopup,
  ]);

  // Lenis smooth scroll + GSAP ScrollTrigger sync + desktop magic cursor
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Desktop magic cursor — keep hidden-ball until first pointer move
    const ball = document.getElementById('ball');
    const isDesktop = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
    let onMouseMove: ((e: MouseEvent) => void) | null = null;
    let cursorActivated = false;

    if (ball && isDesktop) {
      onMouseMove = (e: MouseEvent) => {
        if (!cursorActivated) {
          cursorActivated = true;
          document.body.classList.remove('hidden-ball');
          gsap.set(ball, { x: e.clientX - 40, y: e.clientY - 40 });
          return;
        }
        gsap.to(ball, {
          duration: 0.25,
          x: e.clientX - 40,
          y: e.clientY - 40,
          ease: 'power2.out',
        });
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (onMouseMove) {
        window.removeEventListener('mousemove', onMouseMove);
      }
    };
  }, []);

  // Route-scoped scroll reveal animations (.has-fill, .has-mask, .animated-line, .flip-hero-inner)
  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        // Text fill reveal on scroll (.has-fill — Our Mission & About heading)
        document.querySelectorAll<HTMLElement>('.has-fill').forEach((el) => {
          const baseColor = getComputedStyle(el).color || 'rgb(0, 0, 0)';
          const rgbaColor = baseColor.startsWith('rgb(')
            ? baseColor.replace('rgb(', 'rgba(').replace(')', ', 0.14)')
            : baseColor;
          gsap.fromTo(
            el,
            {
              webkitTextFillColor: rgbaColor,
              backgroundClip: 'text',
              webkitBackgroundClip: 'text',
              backgroundRepeat: 'no-repeat',
              backgroundImage: `linear-gradient(${baseColor}, ${baseColor})`,
              backgroundSize: '0% 100%',
            },
            {
              backgroundSize: '100% 100%',
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                end: 'bottom 50%',
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // Masked list items reveal (.has-mask) — keep full AA contrast at all scroll positions
        document.querySelectorAll<HTMLElement>('.has-mask').forEach((el, idx) => {
          gsap.fromTo(
            el,
            { y: 12 },
            {
              y: 0,
              duration: 0.45,
              delay: (idx % 6) * 0.03,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 95%',
                once: true,
              },
            }
          );
        });

        // Animated horizontal divider lines
        document.querySelectorAll<HTMLElement>('hr.animated-line').forEach((hr) => {
          ScrollTrigger.create({
            trigger: hr,
            start: 'top 92%',
            once: true,
            onEnter: () => hr.classList.add('animated'),
          });
        });

        // Hero left thumbnail subtle parallax transition toward #projects
        const flipHeroInner = document.querySelector<HTMLElement>('.flip-hero-inner');
        const heroCaption = document.getElementById('hero-caption');
        if (flipHeroInner && heroCaption) {
          gsap.to(flipHeroInner, {
            scale: 2.2,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: heroCaption,
              start: 'top top',
              end: 'bottom 45%',
              scrub: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    }, 80);

    return () => {
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, [pathname]);

  const currentItem = lbItems[lbIndex];

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      <PromoPopupContext.Provider value={{ openPromoPopup, closePromoPopup }}>
        <EnquiryModalContext.Provider
          value={{ openEnquiryModal, closeEnquiryModal, isEnquiryOpen: enquiryOpen }}
        >
          {children}

          {/* Actual Customer Enquiry Form Modal */}
          <div
            id="t72-enquiry-modal-overlay"
            className={enquiryOpen ? 'active' : ''}
            aria-hidden={!enquiryOpen}
            aria-modal={enquiryOpen ? 'true' : undefined}
            role="dialog"
            aria-labelledby="t72-enquiry-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeEnquiryModal();
            }}
          >
            <div id="t72-enquiry-modal-card">
              <div className="t72-enquiry-modal-header">
                <div>
                  <p className="t72-enquiry-modal-eyebrow secondary-font">
                    TERRA72 · ARCHITECTURE · INTERIORS · PMC
                  </p>
                  <h2 id="t72-enquiry-modal-title" className="t72-enquiry-modal-title">
                    Start Your Project Enquiry
                  </h2>
                </div>
                <button
                  type="button"
                  id="t72-enquiry-modal-close"
                  className="popup-close-btn t72-enquiry-modal-close"
                  aria-label="Close Enquiry Form"
                  onClick={closeEnquiryModal}
                >
                  &times;
                </button>
              </div>
              <div className="t72-enquiry-modal-body">
                <ContactForm
                  variant="modal"
                  inputIdPrefix="modal"
                  defaultSubject={enquiryOptions.subject}
                  defaultInterest={enquiryOptions.interest}
                  sourceLabel={enquiryOptions.sourceLabel}
                />
              </div>
            </div>
          </div>

          {/* Promotional Resort Poster Popup Modal (Independent from Enquiry Form) */}
          <div
            id="home-popup-overlay"
            className={promoOpen ? 'active' : ''}
            aria-hidden={!promoOpen}
            aria-modal={promoOpen ? 'true' : undefined}
            role="dialog"
            aria-label="Terra72 - 3.03 Acres Premium Resort Development"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePromoPopup();
            }}
          >
            <div id="home-popup-card">
              <button
                type="button"
                id="home-popup-close"
                className="popup-close-btn"
                aria-label="Close Promotional Popup"
                onClick={closePromoPopup}
              >
                &times;
              </button>
              <div className="popup-banner-img-wrapper">
                <button
                  type="button"
                  onClick={handlePromoEnquireClick}
                  title="Enquire about Terra72 - 3.03 Acres Premium Resort Development"
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: 0,
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  <Image
                    src="/images/popup-banner.webp"
                    alt="Terra72 - Luxury by Nature - 3.03 Acres Premium Resort Development"
                    width={1080}
                    height={1350}
                    sizes="(max-width: 600px) 90vw, 540px"
                    loading="eager"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                </button>
              </div>
              <div className="popup-action-bar">
                <button
                  type="button"
                  id="home-popup-enquire-btn"
                  className="popup-btn popup-btn-primary"
                  onClick={handlePromoEnquireClick}
                >
                  <i className="fa-solid fa-envelope" aria-hidden="true" /> Enquire Now
                </button>
                <Link
                  href="/portfolio.html"
                  className="popup-btn popup-btn-secondary"
                  onClick={closePromoPopup}
                >
                  <i className="fa-solid fa-layer-group" aria-hidden="true" /> Explore Portfolio
                </Link>
              </div>
            </div>
          </div>

          {/* Lightbox Modal */}
          <div
            id="t72-lightbox-modal"
            className={lbOpen ? 'active' : ''}
            aria-hidden={!lbOpen}
            aria-modal={lbOpen ? 'true' : undefined}
            role="dialog"
            aria-label="Image Lightbox Viewer"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              id="lightbox-close"
              aria-label="Close Lightbox"
              title="Close (Esc)"
              onClick={closeLightbox}
            >
              &times;
            </button>
            <div
              className="lightbox-container"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeLightbox();
              }}
            >
              {lbItems.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-prev"
                  id="lightbox-prev"
                  aria-label="Previous Image"
                  onClick={prevLightbox}
                >
                  &#10094;
                </button>
              )}
              {currentItem && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="lightbox-img"
                  id="lightbox-img"
                  src={currentItem.src}
                  alt={currentItem.caption || 'Terra72 Gallery Preview'}
                />
              )}
              {lbItems.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-next"
                  id="lightbox-next"
                  aria-label="Next Image"
                  onClick={nextLightbox}
                >
                  &#10095;
                </button>
              )}
            </div>
            <div className="lightbox-footer">
              <div className="lightbox-caption" id="lightbox-caption">
                {currentItem?.caption || ''}
              </div>
              <div className="lightbox-counter" id="lightbox-counter">
                {lbItems.length ? `${lbIndex + 1} / ${lbItems.length}` : ''}
              </div>
              <div className="lightbox-footer-actions">
                {currentItem?.href && (
                  <Link
                    href={currentItem.href}
                    className="lightbox-project-link"
                    onClick={closeLightbox}
                  >
                    Open Project Details &rarr;
                  </Link>
                )}
                <button
                  type="button"
                  className="lightbox-back-btn"
                  onClick={closeLightbox}
                >
                  &times; Close Gallery (Esc)
                </button>
              </div>
            </div>
          </div>

          {/* Magic Cursor & Device Rotate Overlay */}
          <div id="magic-cursor" aria-hidden="true">
            <div id="ball">
              <div id="ball-drag-x" />
              <div id="ball-drag-y" />
              <div id="ball-loader" />
            </div>
          </div>
          <div id="rotate-device" aria-hidden="true" />
        </EnquiryModalContext.Provider>
      </PromoPopupContext.Provider>
    </LightboxContext.Provider>
  );
}
