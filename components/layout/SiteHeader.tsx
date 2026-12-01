'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';
import { useEnquiryPopup } from '@/components/common/SiteProviders';

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const pathname = usePathname();
  const { openEnquiryPopup } = useEnquiryPopup();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      id="clapat-header"
      className={`classic-menu invert-header${scrolled ? ' scrolled' : ''}`}
      data-menucolor="#0c0c0c"
    >
      <div id="header-gradient" className="header-gradient" />

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        className={mobileOpen ? 'show' : ''}
        aria-hidden={!mobileOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMobileOpen(false);
        }}
      >
        <button
          type="button"
          id="mobile-close"
          aria-label="Close Menu"
          onClick={() => setMobileOpen(false)}
        >
          ✕
        </button>
        <div className="mobile-menu-inner">
          <ul>
            {SITE_CONFIG.navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={active ? 'active' : ''}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/tcalc.html"
                className={pathname === '/tcalc.html' ? 'active' : ''}
                onClick={() => setMobileOpen(false)}
              >
                Cost Estimator
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div id="header-container">
        <div id="clapat-logo" className="hide-ball">
          <Link href="/" aria-label="Terra72 Home">
            <Image
              className="black-logo"
              src={SITE_CONFIG.logos.dark}
              alt="Terra72 Logo"
              width={283}
              height={100}
              priority
              style={{ width: 'auto', height: '100px' }}
            />
            <Image
              className="white-logo"
              src={SITE_CONFIG.logos.light}
              alt="Terra72 Logo"
              width={283}
              height={100}
              priority
              style={{ width: 'auto', height: '100px' }}
            />
          </Link>
        </div>

        <nav id="clapat-nav-wrapper" aria-label="Primary Navigation">
          <div className="nav-height">
            <ul className="clapat-nav">
              {SITE_CONFIG.navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href} className="menu-timeline link">
                    <Link href={item.href} className={`ajax-link${active ? ' active' : ''}`}>
                      <div className="before-span">
                        <span data-hover={item.hover}>{item.label}</span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {isHome ? (
          <button
            type="button"
            id="header-button"
            onClick={openEnquiryPopup}
            style={{ background: 'transparent', border: 'none', padding: 0 }}
            aria-label="Enquiry"
          >
            <div className="button-icon-link right">
              <div className="icon-wrap-scale">
                <div className="icon-wrap parallax-wrap">
                  <div className="button-icon parallax-element">
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="button-text sticky">
                <span data-hover="Enquiry">Enquiry</span>
              </div>
            </div>
          </button>
        ) : (
          <Link id="header-button" href="/contact.html">
            <div className="button-icon-link right">
              <div className="icon-wrap-scale">
                <div className="icon-wrap parallax-wrap">
                  <div className="button-icon parallax-element">
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="button-text sticky">
                <span data-hover="Enquiry">Enquiry</span>
              </div>
            </div>
          </Link>
        )}

        <button
          type="button"
          id="burger-button"
          className={`button-wrap right burger-lines${mobileOpen ? ' open' : ''}`}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          style={{ background: 'transparent', border: 'none' }}
        >
          <div className="icon-wrap parallax-wrap">
            <div className="button-icon parallax-element">
              <div className="burger-icon">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
          <div className="button-text sticky">
            <span data-hover="Menu">Menu</span>
          </div>
        </button>
      </div>
    </header>
  );
}
