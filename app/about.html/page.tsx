import React from 'react';
import Image from 'next/image';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ImageTrailSection } from '@/components/common/ImageTrailSection';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { TeamSlider } from '@/components/portfolio/ProjectSlider';
import { ABOUT_SERVICES, ABOUT_TEAM, WALL_TRAIL_IMAGES } from '@/lib/services';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About Us — Vision, Team & End-to-End Capabilities',
  description:
    'Meet the Terra72 architecture, interior design, and PMC team led by founder Prasanth Kumar in Chennai. Explore our 10 integrated design and project delivery capabilities.',
  path: '/about.html',
  image: '/images/team.webp',
});

export default function AboutPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about.html' },
  ]);

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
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
              <h5>Our Story</h5>
              <p>
                Terra72 was founded with the vision of creating environments that balance
                functionality, aesthetics, and sustainability. Every project we undertake reflects
                our belief in precision, integrity, and design excellence.
              </p>
              <p>
                From residential communities to commercial landmarks, Terra72 delivers spaces that
                stand as symbols of trust and innovation.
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
                <h2 className="big-title no-margins">{service.number}</h2>
                <h5>{service.title}</h5>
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
