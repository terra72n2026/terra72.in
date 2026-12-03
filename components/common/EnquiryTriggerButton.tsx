'use client';

import React from 'react';
import { useEnquiryModal } from '@/components/common/SiteProviders';

interface EnquiryTriggerButtonProps {
  children: React.ReactNode;
  className?: string;
  subject?: string;
  interest?: string;
  sourceLabel?: string;
  id?: string;
  ariaLabel?: string;
}

export function EnquiryTriggerButton({
  children,
  className,
  subject,
  interest,
  sourceLabel = 'Website Enquiry CTA',
  id,
  ariaLabel,
}: EnquiryTriggerButtonProps) {
  const { openEnquiryModal } = useEnquiryModal();

  return (
    <button
      type="button"
      id={id}
      className={className}
      aria-label={ariaLabel}
      onClick={() => openEnquiryModal({ subject, interest, sourceLabel })}
    >
      {children}
    </button>
  );
}
