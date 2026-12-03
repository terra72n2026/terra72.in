'use client';

import React from 'react';
import Link from 'next/link';
import { useEnquiryModal } from '@/components/common/SiteProviders';

export function SiteFooter() {
  const { openEnquiryModal } = useEnquiryModal();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="clapat-footer">
      <div className="clapat-footer-left">
        <button
          type="button"
          id="backtotop"
          className="button-wrap left"
          onClick={scrollToTop}
          style={{ background: 'transparent', border: 'none', color: 'inherit' }}
          aria-label="Back Top"
        >
          <div className="icon-wrap parallax-wrap">
            <div className="button-icon parallax-element">
              <i className="fa-solid fa-angle-up" aria-hidden="true" />
            </div>
          </div>
          <div className="button-text sticky">
            <span data-hover="Back Top">Back Top</span>
          </div>
        </button>
      </div>

      <div className="clapat-footer-center">
        <div className="copyright">
          2026 &copy;{' '}
          <Link className="link" href="/">
            Terra72
          </Link>
          {' · '}Guindy, Chennai{' · '}
          <Link className="link" href="/tcalc.html">
            Cost Estimator
          </Link>
        </div>
      </div>

      <div className="clapat-footer-right">
        <nav aria-label="Footer Quick Links" className="t72-footer-links">
          <Link href="/residential-architects-chennai.html">Residential</Link>
          <Link href="/interior-designers-chennai.html">Interiors</Link>
          <Link href="/commercial-interior-design-chennai.html">Commercial</Link>
          <Link href="/turnkey-architecture-pmc-chennai.html">Turnkey &amp; PMC</Link>
          <Link href="/insights.html">Insights</Link>
          <Link href="/contact.html">Contact</Link>
          <button
            type="button"
            className="t72-footer-enquiry-btn"
            onClick={() => openEnquiryModal({ sourceLabel: 'Footer Enquiry CTA' })}
          >
            Enquire
          </button>
        </nav>
      </div>
    </footer>
  );
}
