import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { EnquiryTriggerButton } from '@/components/common/EnquiryTriggerButton';
import type { ServiceItem } from '@/types/site';

interface ServiceShowcaseListProps {
  services: ServiceItem[];
  priorityFirst?: boolean;
  ctaHref?: string;
}

const CHENNAI_SERVICE_LINKS: Record<string, { href: string; label: string }> = {
  architecture: {
    href: '/residential-architects-chennai.html',
    label: 'Explore Residential Architects in Chennai',
  },
  interior: {
    href: '/interior-designers-chennai.html',
    label: 'Explore Interior Designers in Chennai',
  },
  pmc: {
    href: '/turnkey-architecture-pmc-chennai.html',
    label: 'Explore Turnkey Architecture & PMC',
  },
  docs: {
    href: '/turnkey-architecture-pmc-chennai.html',
    label: 'View GFC & Turnkey Delivery Scope',
  },
  visualization: {
    href: '/commercial-interior-design-chennai.html',
    label: 'Explore Commercial & Spatial Visualization',
  },
};

export function ServiceShowcaseList({
  services,
  priorityFirst = false,
  ctaHref,
}: ServiceShowcaseListProps) {
  return (
    <div className="t72-services-wrapper">
      {services.map((service, idx) => {
        const landingLink = CHENNAI_SERVICE_LINKS[service.id];
        return (
          <section
            key={service.id}
            id={service.id}
            className="t72-service-band"
            aria-labelledby={`${service.id}-heading`}
          >
            <div className="t72-service-grid">
              <div className="t72-service-col-left">
                <p className="t72-service-badge secondary-font">{service.number}</p>
                <h2 id={`${service.id}-heading`} className="t72-service-title">
                  {service.title}
                </h2>
                <figure className="service-media">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    title={service.imageTitle}
                    width={900}
                    height={660}
                    priority={priorityFirst && idx === 0}
                    sizes="(max-width: 900px) 100vw, 46vw"
                    style={{ width: '100%', height: 'auto', borderRadius: 10 }}
                  />
                </figure>
              </div>

              <div className="t72-service-col-right">
                <h3 className="t72-service-subtitle">{service.subtitle}</h3>
                <hr className="t72-service-divider" />
                <ul className="t72-service-bullets secondary-font">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="t72-service-actions">
                  {landingLink ? (
                    <Link href={landingLink.href} className="t72-archive-pill">
                      {landingLink.label} &rarr;
                    </Link>
                  ) : ctaHref ? (
                    <Link href={ctaHref} className="t72-archive-pill">
                      Explore Core Services &rarr;
                    </Link>
                  ) : null}
                  <EnquiryTriggerButton
                    className="t72-archive-pill t72-archive-pill-cta"
                    subject={service.title}
                    interest={service.title}
                    sourceLabel={`Services Showcase — ${service.title}`}
                  >
                    Enquire About {service.title} &rarr;
                  </EnquiryTriggerButton>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
