import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { ImageTrailSection } from '@/components/common/ImageTrailSection';
import { FaqSection, type FaqItem } from '@/components/common/FaqSection';
import { CORE_SERVICES, SERVICE_TRAIL_IMAGES } from '@/lib/services';
import { buildPageMetadata, getBreadcrumbJsonLd, getServiceJsonLd, getWebPageJsonLd } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Architecture, Interior Design & PMC Services in Chennai | Terra72',
  description:
    'Explore Terra72 integrated services in Chennai: Architectural Design & Planning, Interior Design & Execution, Project Management Consultancy (PMC), GFC Documentation & BIM, and 3D Visualization.',
  path: '/services.html',
  image: '/images/service1.webp',
  keywords: [
    'Architecture and interior design company in Chennai',
    'Terra72 Architecture',
    'Turnkey interior design Chennai',
    'PMC Chennai',
    'Construction documentation BIM Chennai',
  ],
});

const SERVICES_FAQS: FaqItem[] = [
  {
    question: 'Does Terra72 provide standalone architecture, interior design, or turnkey execution?',
    answer:
      'Yes. Clients can engage Terra72 for architectural design and statutory drawings alone, interior design and turnkey fit-out execution, or full Project Management Consultancy (PMC) from feasibility through handover.',
  },
  {
    question: 'What is included in Terra72 Construction Documentation & BIM?',
    answer:
      'Our documentation scope includes Good For Construction (GFC) plans, sections, elevations, enlarged node details, door/window and finish schedules, MEP coordination and RCPs, BIM models (LOD 300/350), Navisworks clash detection, quantity take-offs (BOQ), and as-built handover sets.',
  },
  {
    question: 'How does PMC control project timelines and budgets in Chennai?',
    answer:
      'Terra72 governs schedules using MSP/Primavera tracking, detailed BOQ cost benchmarks, structured vendor tendering, regular quality and safety audits, and multi-trade coordination on site.',
  },
];

export default function ServicesPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services.html' },
  ]);
  const webPage = getWebPageJsonLd({
    type: 'WebPage',
    path: '/services.html',
    title: 'Architecture, Interior Design & PMC Services in Chennai | Terra72',
    description:
      'Integrated Architectural Design, Interior Execution, PMC, GFC/BIM Documentation, and 3D Visualization services from Guindy, Chennai.',
    image: '/images/service1.webp',
  });
  const serviceSchema = getServiceJsonLd({
    name: 'Integrated Architecture, Interiors & PMC in Chennai',
    serviceType: 'Architecture, Interior Design, and Project Management Consultancy',
    path: '/services.html',
    description:
      'Concept-to-handover architectural planning, interior execution, PMC governance, GFC documentation, and 3D visualization in Chennai and across India.',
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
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
                <p className="t72-service-badge secondary-font">{service.number}</p>
                <h2
                  className="big-title no-margins"
                  style={{ fontSize: 'clamp(28px, 3vw, 42px)', marginBottom: 14 }}
                >
                  {service.title}
                </h2>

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

          {/* Specialist Chennai Service Hubs */}
          <section className="t72-seo-section" aria-label="Chennai Service Landing Pages">
            <div className="t72-seo-container">
              <div className="t72-seo-head">
                <p className="t72-seo-eyebrow secondary-font">CHENNAI SPECIALIST PRACTICES</p>
                <h2 className="t72-seo-h2">Dedicated Architecture &amp; Interior Solutions in Chennai</h2>
                <p className="t72-seo-lead">
                  Explore detailed deliverables, completed Chennai project references, and budgeting
                  guidance across each core practice area.
                </p>
              </div>
              <div className="t72-archive-strip">
                {SITE_CONFIG.serviceLandingLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="t72-archive-pill">
                    {item.label} &rarr;
                  </Link>
                ))}
                <Link href="/tcalc.html" className="t72-archive-pill">
                  Interactive Cost Estimator &rarr;
                </Link>
                <Link href="/portfolio.html" className="t72-archive-pill">
                  View Full Portfolio &rarr;
                </Link>
              </div>
            </div>
          </section>

          <FaqSection eyebrow="SERVICE FAQS" heading="Architecture, Interiors & PMC FAQs" faqs={SERVICES_FAQS} />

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
