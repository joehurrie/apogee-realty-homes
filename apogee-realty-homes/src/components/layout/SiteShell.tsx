'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { ChatWidget } from '@/components/chat/ChatWidget';
import { ShortlistProvider } from '@/context/ShortlistContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppButton } from './WhatsAppButton';

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isChromelessRoute =
    pathname === '/maintenance' || pathname.startsWith('/admin');

  if (isChromelessRoute) {
    return <ShortlistProvider>{children}</ShortlistProvider>;
  }

  return (
    <ShortlistProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#2b304e] focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
    </ShortlistProvider>
  );
}
