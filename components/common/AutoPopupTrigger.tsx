'use client';

import { useEffect } from 'react';
import { useEnquiryPopup } from '@/components/common/SiteProviders';

export function AutoPopupTrigger() {
  const { openEnquiryPopup } = useEnquiryPopup();

  useEffect(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem('terra72_popup_closed') === 'true';
    } catch {
      closed = false;
    }

    if (closed) return;

    const timer = window.setTimeout(() => {
      openEnquiryPopup();
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [openEnquiryPopup]);

  return null;
}
