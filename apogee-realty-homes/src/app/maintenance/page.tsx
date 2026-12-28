'use client';

import { useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import {
  APOGEE_EMAIL,
  APOGEE_PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

// Target launch date: 30 days from Dec 4, 2026
const LAUNCH_DATE_MS = new Date('2027-01-03T16:50:00+03:00').getTime();

const HERO_BG_URL =
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80&fm=webp';

function subscribeEverySecond(callback: () => void): () => void {
  const interval = window.setInterval(callback, 1000);
  return () => window.clearInterval(interval);
}

function getRemainingSecondsSnapshot(): number {
  return Math.max(0, Math.floor((LAUNCH_DATE_MS - Date.now()) / 1000));
}

function getServerRemainingSecondsSnapshot(): number {
  return 0;
}

export default function MaintenancePage() {
  const totalSeconds = useSyncExternalStore(
    subscribeEverySecond,
    getRemainingSecondsSnapshot,
    getServerRemainingSecondsSnapshot
  );

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    { label: 'Days', value: String(days).padStart(2, '0') },
    { label: 'Hours', value: String(hours).padStart(2, '0') },
    { label: 'Mins', value: String(minutes).padStart(2, '0') },
    { label: 'Secs', value: String(seconds).padStart(2, '0') },
  ];

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 text-white overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75"
      />

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
        <p className="font-display text-[11px] uppercase tracking-[0.35em] text-white/80 mb-4">
          Nairobi, Kenya
        </p>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-[0.14em] uppercase leading-tight text-white">
          Under
          <br />
          Construction
        </h1>

        <div aria-hidden="true" className="w-10 h-[1px] bg-white/75 my-6" />

        <p className="max-w-lg text-sm sm:text-base md:text-lg font-light text-white/95 leading-relaxed">
          We&apos;re <span className="font-medium text-white">Apogee Realty Homes</span>,
          preparing our updated Nairobi property platform.
        </p>

        <div className="w-full flex items-center gap-4 sm:gap-6 mt-12 mb-10">
          <div className="flex-1 h-[1px] bg-white/45" />
          <div className="flex items-center gap-2 text-sm sm:text-base font-medium tracking-wide text-white">
            <Clock className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
            <span>Launching in</span>
          </div>
          <div className="flex-1 h-[1px] bg-white/45" />
        </div>

        <div className="grid grid-cols-4 gap-4 sm:gap-10 md:gap-16 w-full max-w-3xl">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              <div className="relative h-14 sm:h-20 md:h-24 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={unit.value}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tabular-nums tracking-wider text-white"
                  >
                    {unit.value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="font-display text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/90 mt-2">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/40 bg-black/40 px-6 py-3 font-display text-xs uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0a0a0a]"
          >
            WhatsApp {APOGEE_PHONE_DISPLAY}
          </a>
          <a
            href={`mailto:${APOGEE_EMAIL}`}
            className="border border-white/25 px-6 py-3 font-display text-xs uppercase tracking-[0.2em] text-white/90 transition-colors hover:border-white hover:text-white"
          >
            {APOGEE_EMAIL}
          </a>
        </div>

        <footer className="mt-14 text-xs text-white/80 tracking-wide">
          © 2026 Apogee Realty Homes. Prepared by NGAZI Digital Lab.
        </footer>
      </div>
    </main>
  );
}
