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
      className={`btn-gleam fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#F5C400] bg-[#F5C400] text-[#0B0C0E] shadow-[0_14px_34px_rgba(20,22,25,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFD426] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400] focus-visible:ring-offset-2 sm:h-11 sm:w-auto sm:gap-2.5 sm:px-4 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute right-1.5 top-1.5 inline-flex h-2 w-2 rounded-full bg-emerald-600 ring-2 ring-[#F5C400] sm:static sm:ring-0"
      />
      <MessageCircle className="h-5 w-5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
      <span className="hidden font-display text-[11px] font-semibold uppercase tracking-[0.12em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
