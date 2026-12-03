'use client';

import { useEffect } from 'react';
import { usePromoPopup } from '@/components/common/SiteProviders';

export function AutoPopupTrigger() {
  const { openPromoPopup } = usePromoPopup();

  useEffect(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem('terra72_popup_closed') === 'true';
    } catch {
      closed = false;
    }

    if (closed) return;

    const timer = window.setTimeout(() => {
      openPromoPopup();
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [openPromoPopup]);

  return null;
}
