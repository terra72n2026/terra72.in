import React from 'react';
import Image from 'next/image';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ImageTrailSection } from '@/components/common/ImageTrailSection';
import { CORE_SERVICES, SERVICE_TRAIL_IMAGES } from '@/lib/services';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Services — Architecture, Interiors, PMC & Visualization',
  description:
    'Explore Terra72 integrated services: Architectural Design & Planning, Interior Design & Execution, Project Management Consultancy (PMC), GFC Documentation & BIM, and 3D Visualization.',
  path: '/services.html',
  image: '/images/service1.webp',
});

export default function ServicesPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services.html' },
  ]);

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <div id="main-content">
        <div id="main-page-content">
          {/* Intro with Trail */}
          <ImageTrailSection images={SERVICE_TRAIL_IMAGES}>
            <div className="one_full" style={{ paddingTop: 90 }}>
              <h1 className="big-title no-margins">Integrated Architecture, Interiors &amp; PMC</h1>
              <p
                className="secondary-font"
                style={{
                  fontSize: 'clamp(18px,2.2vw,22px)',
                  maxWidth: '68ch',
                  lineHeight: 1.5,
                  marginTop: 10,
                }}
              >
                We turn ideas into buildable, <strong>code-compliant</strong> spaces—balancing
                aesthetics, function, cost and time.
              </p>
              <p
                className="secondary-font"
                style={{
                  fontSize: 'clamp(16px,1.9vw,19px)',
                  maxWidth: '72ch',
                  lineHeight: 1.55,
                  opacity: 0.9,
                  marginTop: 6,
                }}
              >
                From feasibility and statutory approvals to GFC documentation, procurement and
                handover, our teams work as one to deliver clarity in design, precision in detailing
                and <strong>on-site</strong> discipline.
              </p>
            </div>
            <div className="one_full">
              <div className="col_spacer" />
            </div>
          </ImageTrailSection>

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

          {/* Core Services */}
          {CORE_SERVICES.map((service, idx) => (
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
                    priority={idx === 0}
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
                {Array.from({ length: Math.ceil(service.bullets.length / 2) }).map((_, colIdx) => (
                  <div key={colIdx} className="one_third col_align_start">
                    <ul className="moz-lists secondary-font">
                      {service.bullets.slice(colIdx * 2, colIdx * 2 + 2).map((b) => (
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
