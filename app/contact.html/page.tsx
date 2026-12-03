import React from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ContactForm } from '@/components/enquiry/ContactForm';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Terra72 — Guindy, Chennai Architecture & Interiors Studio',
  description:
    'Visit Terra72 at #85, 4th Floor, Lotus Tower, Anna Salai, Guindy, Chennai - 600032, call +91 93443 38841, or submit your architectural, interior design, or PMC enquiry.',
  path: '/contact.html',
  image: '/images/moz-logo-white.webp',
  keywords: [
    'Contact Terra72',
    'Architects in Guindy Chennai',
    'Terra72 Guindy office address',
    'Interior designer Chennai contact',
  ],
});

export default function ContactPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact.html' },
  ]);
  const webPage = getWebPageJsonLd({
    type: 'ContactPage',
    path: '/contact.html',
    title: 'Contact Terra72 — Guindy, Chennai Architecture & Interiors Studio',
    description:
      'Contact Terra72 in Guindy, Chennai for architectural, interior design, and PMC project enquiries and careers.',
  });

  return (
    <PageShell theme="light-content" bgColor="#0c0c0c">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />

      {/* Hero Section */}
      <div id="hero">
        <HeroReveal>
          <div id="hero-caption" className="content-full-width full-height-caption">
            <div className="inner">
              <h1 className="hero-title caption-timeline">
                <span className="word-wrapper">
                  <span>Let&apos;s</span>
                </span>
                <span className="word-wrapper">
                  <span>Connect</span>
                </span>
              </h1>
              <div className="hero-subtitle caption-timeline">
                <span className="word-wrapper">
                  <span>Let us know how we can help</span>
                </span>
                <span className="word-wrapper">
                  <span>Don&apos;t let your vision wait, let&apos;s bring it to life</span>
                </span>
              </div>
            </div>
          </div>
        </HeroReveal>

        <div id="hero-footer" className="has-border secondary-font">
          <div className="hero-footer-left">
            <div className="info-text">
              <span>Get in touch</span>
            </div>
          </div>
          <div className="hero-footer-center">
            <ScrollDownButton targetId="main-content" />
          </div>
          <div className="hero-footer-right">
            <div className="info-text">
              <span>Terra72 Studio</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          {/* Enquiry Form Row */}
          <div
            className="content-row full row_padding_top row_padding_bottom row_padding_left row_padding_right dark-section"
            data-bgcolor="#0c0c0c"
          >
            <div className="one_full">
              <h2 className="has-indent has-fill ease-scrub">
                Every project starts with curiosity. Tell us what challenges you face, and
                let&apos;s explore solutions that move your ideas forward.
              </h2>
            </div>

            <div className="one_full">
              <div className="col_spacer" />
            </div>

            <div className="one_half" />
            <div className="one_half">
              <div className="col_inner">
                <hr />
                <ContactForm
                  variant="page"
                  inputIdPrefix="page"
                  sourceLabel="Contact Page Form"
                />
              </div>
            </div>
          </div>

          <div className="content-row full dark-section" data-bgcolor="#0c0c0c">
            <div className="one_full">
              <hr className="animated-line has-animation" />
            </div>
          </div>

          {/* Open Positions Header */}
          <div
            className="content-row full row_padding_left row_padding_right dark-section"
            data-bgcolor="#0c0c0c"
          >
            <div className="one_half dont_break">
              <p className="secondary-font">Open Positions</p>
            </div>
            <div className="one_fourth dont_break">
              <p className="secondary-font">01</p>
            </div>
            <div className="one_fourth dont_break text-align-right">
              <p className="secondary-font">Apply Now</p>
            </div>
          </div>

          {/* Careers */}
          <div
            className="content-row full row_padding_top row_padding_left row_padding_right dark-section"
            data-bgcolor="#0c0c0c"
          >
            <div className="one_full">
              <h2 className="big-title no-margins">Careers</h2>
              <h5 className="no-margins">Good architecture is clarity you can walk through.</h5>
            </div>

            <div className="one_full">
              <hr />
              <hr />
            </div>

            <div className="one_half" />
            <div className="one_half">
              <div className="col_inner">
                <h3>Architectural Designer</h3>
                <h3>Interior Designer</h3>
                <h3>Project Manager (PMC)</h3>
                <h3>Site Engineer</h3>
              </div>
            </div>

            <div className="one_half" />
            <div className="one_half">
              <div className="col_inner">
                <hr />
                <p className="secondary-font">
                  We&apos;re always looking for <br className="destroy" />
                  motivated people to join our team.
                </p>
                <hr />
                <hr />
              </div>
            </div>
          </div>

          {/* Direct Contact Card */}
          <div
            className="content-row full row_padding_left row_padding_right row_padding_bottom dark-section"
            data-bgcolor="#0c0c0c"
          >
            <div className="one_half" />
            <div className="one_half">
              <div id="copy-email" className="contact-card">
                <div className="contact-item">
                  <div className="icon-circle">
                    <i className="fa-solid fa-envelope" aria-hidden="true" />
                  </div>
                  <div className="contact-content">
                    <span className="label">Email</span>
                    <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-circle">
                    <i className="fa-solid fa-phone" aria-hidden="true" />
                  </div>
                  <div className="contact-content">
                    <span className="label">Phone</span>
                    <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="icon-circle">
                    <i className="fa-solid fa-location-dot" aria-hidden="true" />
                  </div>
                  <div className="contact-content">
                    <span className="label">Chennai Studio Address</span>
                    <address
                      style={{
                        fontStyle: 'normal',
                        fontSize: 16,
                        fontWeight: 600,
                        lineHeight: 1.5,
                        color: '#111827',
                      }}
                    >
                      {SITE_CONFIG.addressSingleLine}, Tamil Nadu, India
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <PageNavBanner href="/" title="Index." subtitleTop="Get in Touch" />
      </div>
    </PageShell>
  );
}
