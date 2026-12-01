import React from 'react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

interface PageShellProps {
  children: React.ReactNode;
  theme?: 'dark-content' | 'light-content';
  bgColor?: string;
  isHome?: boolean;
}

export function PageShell({
  children,
  theme = 'dark-content',
  bgColor = '#f4f4f4',
  isHome = false,
}: PageShellProps) {
  return (
    <main>
      <div className="cd-index cd-main-content">
        <div id="clapat-page-content" className={theme} data-bgcolor={bgColor}>
          <SiteHeader isHome={isHome} />
          <div id="content-scroll">
            <div id="main">{children}</div>
            <SiteFooter />
          </div>
        </div>
      </div>
    </main>
  );
}
