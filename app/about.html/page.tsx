import React from 'react';
import Image from 'next/image';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ImageTrailSection } from '@/components/common/ImageTrailSection';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { TeamSlider } from '@/components/portfolio/ProjectSlider';
import { ABOUT_SERVICES, ABOUT_TEAM, WALL_TRAIL_IMAGES } from '@/lib/services';
import { buildPageMetadata, getBreadcrumbJsonLd, getWebPageJsonLd } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'About Terra72 — Architecture Firms in Chennai | Studio & Team',
  description:
    'Meet the Terra72 architecture, interior design, and PMC studio led by founder Prasanth Kumar at Guindy, Chennai. Explore our design team and 10 integrated project delivery capabilities.',
  path: '/about.html',
  image: '/images/team.webp',
  keywords: [
    'Terra72 Chennai',
    'Architecture firms in Chennai',
    'Prasanth Kumar Terra72',
    'Guindy architects Chennai',
    'Architectural design studio Chennai',
  ],
});

export default function AboutPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about.html' },
  ]);
  const webPage = getWebPageJsonLd({
    type: 'AboutPage',
    path: '/about.html',
    title: 'About Terra72 — Architecture Firms in Chennai | Studio & Team',
    description:
      'Studio overview, multidisciplinary team, and end-to-end architecture, interior, and PMC services from Guindy, Chennai.',
    image: '/images/team.webp',
  });

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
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
          <div id="hero-caption" className="content-full-width full-height-caption text-align-center">
            <div className="inner">
              <h1 className="hero-title small-title caption-timeline">
                <span className="word-wrapper">
                  <span>Shaping Modern Living Spaces</span>
                </span>
                <span className="word-wrapper">
                  <span>Design, Quality &amp; Innovation at Terra72</span>
                </span>
                <span className="word-wrapper">
                  <span>Crafting Landmarks That Inspire</span>
                </span>
              </h1>
              <div className="hero-subtitle caption-timeline">
                <span className="word-wrapper">
                  <span>Discover our vision and values</span>
                </span>
                <span className="word-wrapper">
                  <span>Engineering timeless experiences</span>
                </span>
              </div>
            </div>
          </div>
        </HeroReveal>

        <div id="hero-footer" className="has-border secondary-font">
          <div className="hero-footer-left">
            <div className="info-text">
              <span>About Terra72</span>
            </div>
          </div>
          <div className="hero-footer-center">
            <ScrollDownButton targetId="main-content" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div id="main-content">
        <div id="main-page-content">
          {/* Team Hero Banner */}
          <div
            className="content-row full row-has-parallax dark-section row_full_height change-header-color"
            data-bg-color="#333"
            style={{ position: 'relative', minHeight: '75vh', overflow: 'hidden' }}
          >
            <Image
              src="/images/team.webp"
              alt="Terra72 Architecture, Interiors and PMC Studio Team"
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          {/* Story with Interactive Trail */}
          <ImageTrailSection images={WALL_TRAIL_IMAGES}>
            <div className="one_full">
              <h2 className="has-indent has-fill">
                Terra72 is dedicated to redefining premium living and commercial spaces with a blend
                of modern design, sustainable practices, and world-class engineering.
              </h2>
            </div>

            <div className="one_full">
              <div className="col_spacer" />
            </div>

            <div className="one_half" />

            <div className="one_half">
              <h3>Our Story &amp; Chennai Studio</h3>
              <p>
                Terra72 was founded by Prasanth Kumar with the vision of creating environments that
                balance functionality, aesthetics, and sustainability. Operating from our studio at{' '}
                {SITE_CONFIG.addressSingleLine}, every project reflects precision, integrity, and
                design clarity.
              </p>
              <p>
                From residential communities and private villas in Chennai to corporate interiors,
                institutional facilities, and large-scale mixed-use developments, Terra72 brings
                integrated Architecture, Interiors, and PMC under one accountable team.
              </p>
            </div>
          </ImageTrailSection>

          {/* Team Carousel */}
          <TeamSlider members={ABOUT_TEAM} />

          {/* Divider */}
          <div className="content-row full light-section" data-bgcolor="#f4f4f4">
            <hr className="animated-line has-animation" />
          </div>

          {/* Section Intro */}
          <div
            className="content-row full row_padding_left row_padding_right light-section"
            data-bgcolor="#f4f4f4"
          >
            <div className="one_half dont_break">
              <p className="secondary-font">Explore</p>
            </div>
            <div className="one_fourth dont_break">
              <p className="secondary-font">01</p>
            </div>
            <div className="one_fourth dont_break text-align-right">
              <p className="secondary-font">Services</p>
            </div>
          </div>

          {/* 10 Services */}
          {ABOUT_SERVICES.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="content-row pinned-row full row_padding_top row_padding_bottom row_padding_left row_padding_right light-section row_full_height_desktop bg-left-img"
              data-bg-color="#f4f4f4"
            >
              <div className="two_fourth col_align_start">
                <p className="t72-service-badge secondary-font">{service.number}</p>
                <h2 className="big-title no-margins" style={{ fontSize: 'clamp(28px, 3vw, 42px)', marginBottom: 14 }}>
                  {service.title}
                </h2>
                <figure className="service-media">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    title={service.imageTitle}
                    width={900}
                    height={660}
                    sizes="(max-width: 768px) 100vw, 45vw"
                    style={{ width: '100%', height: 'auto', borderRadius: 8 }}
                  />
                </figure>
              </div>

              <div className="two_fourth col_align_start">
                <hr className="destroy" />
                <hr className="destroy" />
                <h3>{service.subtitle}</h3>
                <hr />
                <hr className="animated-line has-animation" />
                {[0, 2, 4].map((startIdx) => (
                  <div key={startIdx} className="one_third col_align_start">
                    <ul className="moz-lists secondary-font">
                      {service.bullets.slice(startIdx, startIdx + 2).map((b) => (
                        <li key={b} className="link">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Divider */}
          <div className="content-row full dark-section change-header-color" data-bgcolor="#0c0c0c">
            <hr className="animated-line1 has-animation" />
          </div>
        </div>

        <PageNavBanner href="/contact.html" title="Let's Talk." />
      </div>
    </PageShell>
  );
}
