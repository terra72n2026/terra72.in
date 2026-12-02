import React from 'react';
import { getFaqJsonLd } from '@/lib/seo';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  heading?: string;
  eyebrow?: string;
  faqs: ReadonlyArray<FaqItem>;
  dark?: boolean;
  includeSchema?: boolean;
}

export function FaqSection({
  heading = 'Frequently Asked Questions',
  eyebrow = 'QUESTIONS & CLARITY',
  faqs,
  dark = false,
  includeSchema = true,
}: FaqSectionProps) {
  if (!faqs.length) return null;

  return (
    <section
      className={`t72-seo-section${dark ? ' is-dark' : ''}`}
      aria-label={heading}
    >
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqJsonLd(faqs)) }}
        />
      )}
      <div className="t72-seo-container">
        <div className="t72-seo-head">
          <p className="t72-seo-eyebrow secondary-font">{eyebrow}</p>
          <h2 className="t72-seo-h2">{heading}</h2>
        </div>

        <div className="t72-faq-list">
          {faqs.map((item) => (
            <article key={item.question} className="t72-faq-item">
              <h3 className="t72-faq-q">{item.question}</h3>
              <p className="t72-faq-a">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
