'use client';

import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';

export function SiteFooter() {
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
          . All rights reserved.
        </div>
      </div>

      <div className="clapat-footer-right">
        <div id="footer-socials" className="socials-wrap">
          <div className="socials-icon">
            <i className="fa-solid fa-share-nodes" aria-hidden="true" />
          </div>
          <div className="socials-text">Follow Us</div>
          <ul className="socials">
            {SITE_CONFIG.socialLinks.map((social) => (
              <li key={social.name}>
                <span className="parallax-wrap">
                  <a
                    className="parallax-element"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    {social.label}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
