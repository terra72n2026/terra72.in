import React from 'react';
import Link from 'next/link';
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
  return (
    <div id="page-nav" className="overscroll-trigger">
      <div id="page-nav-caption" className="content-full-width full-height-caption-desktop">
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
