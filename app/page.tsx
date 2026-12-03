import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';
import { PageNavBanner } from '@/components/layout/PageNavBanner';
import { OverlappingServicesShowcase } from '@/components/portfolio/OverlappingServicesShowcase';
import { HomeResortGallery } from '@/components/portfolio/HomeResortGallery';
import { AutoPopupTrigger } from '@/components/common/AutoPopupTrigger';
import { EnquiryTriggerButton } from '@/components/common/EnquiryTriggerButton';
import { ScrollDownButton } from '@/components/common/ScrollDownButton';
import { HeroReveal } from '@/components/common/HeroReveal';
import { FaqSection, type FaqItem } from '@/components/common/FaqSection';
import { InsightsSection } from '@/components/insights/InsightsSection';
import { getLatestInsights } from '@/lib/insights';
import { buildPageMetadata, getWebPageJsonLd } from '@/lib/seo';
import { HOME_SERVICE_CARDS, SITE_CONFIG } from '@/lib/site-config';

export const metadata = buildPageMetadata({
  title: 'Terra72 — Architects, Interior Designers & PMC Studio in Chennai',
  description:
    'Terra72 is an architecture, interior design, and project management consultancy (PMC) studio in Guindy, Chennai—delivering residences, villas, commercial interiors, and turnkey projects across India.',
  path: '/',
  image: '/images/projects/residential.webp',
  keywords: [
    'Terra72',
    'Architects in Chennai',
    'Architectural design studio Chennai',
    'Interior designers in Chennai',
    'Architecture and interior design company in Chennai',
    'Project Management Consultancy Chennai',
  ],
});

const HOME_FAQS: FaqItem[] = [
  {
    question: 'What services does Terra72 offer in Chennai?',
    answer:
      'Terra72 provides integrated Architectural Design & Planning, Interior Design & Execution, Project Management Consultancy (PMC), Construction Documentation (GFC & BIM), and 3D Architectural Visualization from our studio in Guindy, Chennai.',
  },
  {
    question: 'Where is Terra72 located and which areas do you serve?',
    answer:
      `Our studio is located at ${SITE_CONFIG.addressSingleLine}. We execute residential, commercial, institutional, and interior projects across Chennai neighborhoods—including Injambakkam, Nolambur, Korattur, Ashok Nagar, T. Nagar, Kilpauk, Egmore, Tambaram, and Mogappair—as well as Tamil Nadu and selected international developments.`,
  },
  {
    question: 'Does Terra72 handle turnkey interior execution and statutory approvals?',
    answer:
      'Yes. Alongside concept and GFC architectural drawings, Terra72 supports zoning and setback compliance, authority drawing submissions, vendor tendering, BOQ tracking, and turnkey on-site supervision through handover.',
  },
  {
    question: 'How can I estimate a project budget or request a consultation?',
    answer:
      'You can calculate an initial construction and interior fit-out budget on our Cost Estimator page or submit your plot location, area, and project scope through the Contact page or by calling +91 93443 38841.',
  },
];

export default function HomePage() {
  const webPage = getWebPageJsonLd({
    type: 'WebPage',
    path: '/',
    title: 'Terra72 — Architects, Interior Designers & PMC Studio in Chennai',
    description:
      'Terra72 delivers integrated Architecture, Interiors, and Project Management Consultancy (PMC) services from Guindy, Chennai across India.',
    image: '/images/projects/residential.webp',
  });

  return (
    <PageShell theme="dark-content" bgColor="#f4f4f4" isHome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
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
                <h3 className="t72-service-subhead">Architecture</h3>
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
                <h3 className="t72-service-subhead">Interior</h3>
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
                <h3 className="t72-service-subhead">PMC</h3>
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

        {/* Chennai Services & Quick Answers */}
        <section className="t72-seo-section" aria-label="Chennai Architecture and Interior Services">
          <div className="t72-seo-container">
            <div className="t72-seo-head">
              <p className="t72-seo-eyebrow secondary-font">STUDIO IN GUINDY, CHENNAI</p>
              <h2 className="t72-seo-h2">Architecture, Interior Design &amp; Turnkey PMC Across Chennai</h2>
              <p className="t72-seo-lead">
                Founded by Prasanth Kumar at {SITE_CONFIG.addressSingleLine}, Terra72 pairs
                architectural planning with interior execution and structured Project Management
                Consultancy for residential villas, apartments, commercial offices, institutional
                buildings, and retail spaces.
              </p>
            </div>
            <div className="t72-archive-strip">
              {SITE_CONFIG.serviceLandingLinks.map((item) => (
                <Link key={item.href} href={item.href} className="t72-archive-pill">
                  {item.label} &rarr;
                </Link>
              ))}
              <Link href="/tcalc.html" className="t72-archive-pill">
                Construction Cost Estimator &rarr;
              </Link>
              <EnquiryTriggerButton
                className="t72-archive-pill t72-archive-pill-cta"
                subject="New Project Consultation"
                sourceLabel="Homepage Enquiry CTA"
              >
                Start a Project Enquiry &rarr;
              </EnquiryTriggerButton>
            </div>
          </div>
        </section>

        <InsightsSection articles={getLatestInsights(4)} />

        <FaqSection eyebrow="STUDIO FAQS" heading="Terra72 Chennai — Frequently Asked Questions" faqs={HOME_FAQS} />

        {/* Divider */}
        <div className="content-row full light-section" data-bgcolor="#f4f4f4">
          <hr className="animated-line has-animation" />
        </div>
      </div>

      <PageNavBanner href="/portfolio.html" title="Portfolio." />
    </PageShell>
  );
}
