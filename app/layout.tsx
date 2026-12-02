import type { Metadata } from 'next';
import { Inter, Roboto_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { SiteProviders } from '@/components/common/SiteProviders';
import { getOrganizationJsonLd, getWebSiteJsonLd } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Terra72 – Architecture · Interiors · PMC',
    template: '%s | Terra72',
  },
  description:
    'Terra72 delivers integrated Architecture, Interiors, and Project Management Consultancy (PMC) services—designing thoughtful, high-performance spaces with precision and purpose.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = getOrganizationJsonLd();
  const webSiteJsonLd = getWebSiteJsonLd();

  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`}>
      <body className="hidden-ball hero-below-caption moz" data-primary-color="#fa821d">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <SiteProviders>{children}</SiteProviders>
      </body>
    </html>
  );
}
