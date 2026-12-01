import React from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';

export default function NotFound() {
  return (
    <PageShell theme="light-content" bgColor="#0c0c0c">
      <div
        id="hero"
        style={{
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '120px 24px 60px',
        }}
      >
        <div className="inner" style={{ maxWidth: 640 }}>
          <p className="secondary-font" style={{ color: '#fa821d', marginBottom: 12 }}>
            ERROR 404
          </p>
          <h1 className="hero-title" style={{ marginBottom: 20 }}>
            Page Not Found
          </h1>
          <p style={{ color: '#c4c4c8', fontSize: 18, lineHeight: 1.6, marginBottom: 32 }}>
            The page or project you are looking for may have moved or does not exist. Explore our
            portfolio or return to the Terra72 homepage.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/"
              style={{
                padding: '12px 24px',
                borderRadius: 999,
                background: '#fa821d',
                color: '#000',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Back to Home
            </Link>
            <Link
              href="/portfolio.html"
              style={{
                padding: '12px 24px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.35)',
                color: '#fff',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
