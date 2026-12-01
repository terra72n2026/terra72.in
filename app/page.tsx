import React from 'react';
import Image from 'next/image';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { OverlappingServicesShowcase } from '@/components/portfolio/OverlappingServicesShowcase';
import { HomeResortGallery } from '@/components/portfolio/HomeResortGallery';
import { AutoPopupTrigger } from '@/components/common/AutoPopupTrigger';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { buildPageMetadata } from '@/lib/seo';
import { HOME_SERVICE_CARDS } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Terra72 – Architecture · Interiors · PMC',
  description:
    'Terra72 delivers integrated Architecture, Interiors, and Project Management Consultancy (PMC) services rooted in Chennai—designing thoughtful, high-performance spaces across India.',
  path: '/',
  image: '/images/projects/residential.webp',
});

export default function HomePage() {
  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4" isHome>
      <AutoPopupTrigger />

      {/* Hero Section */}
      <div id="hero">
        <HeroReveal>
          <div
            id="hero-caption"
            className="content-full-width parallax-scroll-caption full-height-caption-desktop moz-landing"
          >
            <div className="inner">
              <h1 className="hero-title caption-timeline">
                <span className="word-wrapper">
                  <span>Welcome to </span>
                </span>
                <span className="word-wrapper">
                  <span>Terra72</span>
                </span>
              </h1>
              <div className="hero-subtitle caption-timeline">
                <span className="word-wrapper">
                  <span>
                    Architecture, interiors and project management rooted in Chennai — delivered
                    with precision across India. From feasibility to handover, Terra72 brings
                    design rigour and accountability.
                  </span>
                </span>
              </div>
            </div>
            <div className="flip-hero-wrapper hide-ball" aria-hidden="true">
              <div className="flip-hero-inner">
                <div className="flip-element flip-created flip-element-init">
                  <div
                    className="item-media-wrapper"
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '100%',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <Image
                      src={HOME_SERVICE_CARDS[0].image}
                      alt=""
                      fill
                      priority
                      sizes="120px"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </HeroReveal>

        <div id="hero-footer" className="has-border secondary-font">
          <div className="hero-footer-left">
            <div className="info-text">
              <span>Featured Projects</span>
            </div>
          </div>
          <div className="hero-footer-center">
            <ScrollDownButton targetId="projects" />
          </div>
          <div className="hero-footer-right">
            <div className="info-text">
              <span>Founded by Prasanth Kumar</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div id="main-content">
        <OverlappingServicesShowcase />
        <HomeResortGallery />

        {/* Mission */}
        <div
          className="content-row full row_padding_bottom row_padding_left row_padding_right light-section"
          data-bgcolor="#f4f4f4"
        >
          <div className="one_full">
            <h2 className="has-fill ease-scrub">
              <span className="has-span-indent">Our Mission</span>
              We design elegant, efficient, and sustainable spaces, delivered with the precision of
              strong project management.
            </h2>
          </div>
        </div>

        {/* Services Lists */}
        <div
          className="content-row full row_padding_bottom row_padding_left row_padding_right light-section"
          data-bgcolor="#f4f4f4"
          id="services"
        >
          <div className="one_half" />
          <div className="one_fourth">
            <ul className="moz-lists secondary-font">
              <li id="architecture" className="link has-mask ease-scrub once-play">
                <strong>Architecture</strong>
              </li>
              <li className="link has-mask ease-scrub once-play">
                Residential, Commercial, Institutional
              </li>
              <li className="link has-mask ease-scrub once-play">Master Planning &amp; Urban Design</li>
              <li className="link has-mask ease-scrub once-play">
                Sustainable &amp; Climate-Responsive Design
              </li>
              <li className="link has-mask ease-scrub once-play">
                Approvals &amp; Statutory Compliance
              </li>
            </ul>
          </div>
          <div className="one_fourth last" data-speed="-0.3">
            <ul className="moz-lists secondary-font">
              <li id="interior" className="link has-mask ease-scrub once-play">
                <strong>Interior</strong>
              </li>
              <li className="link has-mask ease-scrub once-play">
                Residential &amp; Corporate Interiors
              </li>
              <li className="link has-mask ease-scrub once-play">
                Retail &amp; Hospitality Fit-outs
              </li>
              <li className="link has-mask ease-scrub once-play">
                Furniture &amp; Space Optimization
              </li>
              <li id="pmc" className="link has-mask ease-scrub once-play">
                <strong>PMC</strong>
              </li>
              <li className="link has-mask ease-scrub once-play">
                Feasibility, Budgeting &amp; Tendering
              </li>
              <li className="link has-mask ease-scrub once-play">
                Site Supervision &amp; Quality Audits
              </li>
              <li className="link has-mask ease-scrub once-play">
                Cost &amp; Time Control &middot; Handover
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="content-row full light-section" data-bgcolor="#f4f4f4">
          <hr className="animated-line has-animation" />
        </div>
      </div>

      <PageNavBanner href="/portfolio.html" title="Portfolio." />
    </PageShell>
  );
}
