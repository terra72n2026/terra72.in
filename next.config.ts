import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 82, 90],
  },
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/about.html',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/services.html',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/portfolio.html',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/contact.html',
        permanent: true,
      },
      {
        source: '/tcalc',
        destination: '/tcalc.html',
        permanent: true,
      },
      {
        source: '/residential-architects-chennai',
        destination: '/residential-architects-chennai.html',
        permanent: true,
      },
      {
        source: '/interior-designers-chennai',
        destination: '/interior-designers-chennai.html',
        permanent: true,
      },
      {
        source: '/commercial-interior-design-chennai',
        destination: '/commercial-interior-design-chennai.html',
        permanent: true,
      },
      {
        source: '/turnkey-architecture-pmc-chennai',
        destination: '/turnkey-architecture-pmc-chennai.html',
        permanent: true,
      },
      {
        source: '/insights',
        destination: '/insights.html',
        permanent: true,
      },
      {
        source: '/insights/choosing-architecture-firm-chennai',
        destination: '/insights/choosing-architecture-firm-chennai.html',
        permanent: true,
      },
      {
        source: '/insights/modern-interior-design-chennai',
        destination: '/insights/modern-interior-design-chennai.html',
        permanent: true,
      },
      {
        source: '/insights/climate-responsive-homes',
        destination: '/insights/climate-responsive-homes.html',
        permanent: true,
      },
      {
        source: '/insights/architecture-pmc-turnkey-execution',
        destination: '/insights/architecture-pmc-turnkey-execution.html',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/webfonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
