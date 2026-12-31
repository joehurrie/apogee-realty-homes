'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/lib/whatsapp';

export function WhatsAppButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const computeVisibility = () => {
      const threshold =
        pathname === '/'
          ? window.innerHeight * 0.78
          : window.innerHeight * 0.55;
      setVisible(window.scrollY > threshold);
    };

    computeVisibility();
    window.addEventListener('scroll', computeVisibility, { passive: true });
    window.addEventListener('resize', computeVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeVisibility);
      window.removeEventListener('resize', computeVisibility);
    };
  }, [pathname]);

  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Apogee Realty Homes on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`btn-white fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full shadow-[0_14px_34px_rgba(43,48,78,0.22)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] focus-visible:ring-offset-2 sm:h-11 sm:w-auto sm:gap-2.5 sm:px-5 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
      <span className="hidden font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2b304e] sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
