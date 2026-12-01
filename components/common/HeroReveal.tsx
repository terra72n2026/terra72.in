'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function HeroReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const heroContainer = el.closest('#hero') || el.parentElement;
      const titleSpans = el.querySelectorAll('.hero-title .word-wrapper span');
      const subSpans = el.querySelectorAll('.hero-subtitle .word-wrapper span');
      const heroFooter = heroContainer?.querySelector('#hero-footer');

      if (titleSpans.length) {
        gsap.fromTo(
          titleSpans,
          { yPercent: 30, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'expo.out' }
        );
      }
      if (subSpans.length) {
        gsap.fromTo(
          subSpans,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.2, stagger: 0.08, ease: 'power2.out' }
        );
      }
      if (heroFooter) {
        if (heroFooter.classList.contains('has-border')) {
          heroFooter.classList.add('visible');
        }
        gsap.fromTo(
          heroFooter,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, delay: 0.25, ease: 'sine.out' }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} style={{ display: 'contents' }} className={className}>
      {children}
    </div>
  );
}
