'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { SITE_CONFIG } from '@/lib/site-config';

interface PageNavBannerProps {
  href: string;
  title: string;
  subtitleTop?: string;
}

export function PageNavBanner({
  href,
  title,
  subtitleTop = 'Corporate Office:',
}: PageNavBannerProps) {
  const router = useRouter();
  const navRef = useRef<HTMLDivElement>(null);
  const progressWrapperRef = useRef<HTMLDivElement>(null);
  const arrowMoveWrapperRef = useRef<HTMLDivElement>(null);
  const [maskColor, setMaskColor] = useState<string>('#f4f4f4');
  const triggeredRef = useRef(false);

  useEffect(() => {
    const pageContent = document.getElementById('clapat-page-content');
    const bg = pageContent?.getAttribute('data-bgcolor') || '#f4f4f4';
    setMaskColor(bg);
  }, []);

  useEffect(() => {
    const progressWrapper = progressWrapperRef.current;
    const arrowMoveWrapper = arrowMoveWrapperRef.current;
    if (!progressWrapper || !arrowMoveWrapper) return;

    triggeredRef.current = false;

    let bounceTween: gsap.core.Timeline | null = null;
    let fillTween: gsap.core.Tween | null = null;
    let scrollTimer: number | undefined;
    let touchStartY = 0;

    const startBounce = () => {
      bounceTween?.kill();
      gsap.set(arrowMoveWrapper, { x: 0 });
      bounceTween = gsap.timeline({ repeat: -1, yoyo: true, delay: 0.4 });
      bounceTween.fromTo(
        arrowMoveWrapper,
        { x: 0 },
        { x: 65, duration: 0.95, ease: 'power2.inOut' }
      );
    };

    const isAtBottom = () => {
      const scrollPos = window.scrollY + window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      return scrollPos >= docH - 12;
    };

    const startFill = () => {
      if (fillTween || triggeredRef.current) return;
      bounceTween?.pause();
      const targetX = Math.max(
        180,
        progressWrapper.clientWidth - arrowMoveWrapper.clientWidth - 24
      );
      fillTween = gsap.to(arrowMoveWrapper, {
        x: targetX,
        duration: 0.65,
        ease: 'power2.in',
        onComplete: () => {
          if (triggeredRef.current) return;
          triggeredRef.current = true;
          router.push(href);
        },
      });
    };

    const resetFill = () => {
      if (triggeredRef.current || !fillTween) return;
      fillTween.kill();
      fillTween = null;
      gsap.to(arrowMoveWrapper, {
        x: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: startBounce,
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (isAtBottom() && e.deltaY > 0) {
        startFill();
      } else if (e.deltaY < -8) {
        window.clearTimeout(scrollTimer);
        resetFill();
      }
    };

    const onScroll = () => {
      if (!isAtBottom() && fillTween) {
        resetFill();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      const delta = touchStartY - currentY;
      if (isAtBottom() && delta > 14) {
        startFill();
      } else if (delta < -14) {
        resetFill();
      }
    };

    startBounce();
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      bounceTween?.kill();
      fillTween?.kill();
    };
  }, [href, router]);

  return (
    <div id="page-nav" ref={navRef} className="overscroll-trigger">
      <div id="page-nav-caption" className="content-full-width full-height-caption-desktop">
        <div
          ref={progressWrapperRef}
          className="page-nav-progress-wrapper"
          onClick={() => router.push(href)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              router.push(href);
            }
          }}
          role="link"
          tabIndex={0}
          aria-label={`Continue scrolling or select to open ${title}`}
          style={{ cursor: 'pointer' }}
        >
          <div className="arrow-wrapper secondary-font">
            <div
              ref={arrowMoveWrapperRef}
              className="arrow-move-wrapper secondary-font"
              style={{ color: maskColor }}
            >
              <div className="arrow-move" />
            </div>
          </div>
        </div>

        <div className="wrapper">
          <Link
            className="next-ajax-link-page hover-ball ball-color"
            data-centerline="GO TO"
            href={href}
            aria-label={`Go to ${title}`}
          />
          <div className="inner">
            <div className="next-hero-title caption-timeline">
              <span className="word-wrapper">
                <span>{title}</span>
              </span>
            </div>
            <div className="next-hero-subtitle caption-timeline">
              <span className="word-wrapper">
                <span>{subtitleTop}</span>
              </span>
              <span className="word-wrapper">
                <span>
                  {SITE_CONFIG.addressLines[0]}
                  <br />
                  {SITE_CONFIG.addressLines[1]}
                  <br />
                  {SITE_CONFIG.addressLines[2]}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
