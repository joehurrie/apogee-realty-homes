'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';

// Target launch date: 30 days from Dec 4, 2026
const LAUNCH_DATE = new Date('2027-01-03T16:50:00+03:00').getTime();

// High-resolution luxury architectural home image from Unsplash
const HERO_BG_URL =
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85';

export default function MaintenancePage() {
    const [timeLeft, setTimeLeft] = useState({
        days: 30,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });
    const [year, setYear] = useState<number>(2026);

    useEffect(() => {
        setYear(new Date().getFullYear());

        const updateTimer = () => {
            const diff = Math.max(0, LAUNCH_DATE - Date.now());
            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((diff / 1000 / 60) % 60),
                seconds: Math.floor((diff / 1000) % 60),
            });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    const units = [
        { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
        { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
        { label: 'Mins', value: String(timeLeft.minutes).padStart(2, '0') },
        { label: 'Secs', value: String(timeLeft.seconds).padStart(2, '0') },
    ];

    return (
        <main className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 text-white overflow-hidden select-none">
            {/* Sharp Breathing Real Estate Background */}
            <motion.div
                initial={{ scale: 1.06, opacity: 0.92 }}
                animate={{ scale: [1.02, 1.07, 1.02], opacity: 1 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${HERO_BG_URL}')` }}
            />

            {/* Light, Crisp Overlay — Keeps Photo Clear While Preserving Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/65" />

            {/* Main Content Container */}
            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                {/* Thin Architectural Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="text-4xl sm:text-6xl md:text-7xl font-extralight tracking-[0.22em] uppercase leading-tight text-white"
                >
                    Under
                    <br />
                    Construction
                </motion.h1>

                {/* Short Center Divider */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="w-10 h-[1px] bg-white/75 my-6"
                />

                {/* Short, Vibrant Brand Copy */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                    className="max-w-lg text-sm sm:text-base md:text-lg font-light text-white/95 leading-relaxed"
                >
                    Hey, we&apos;re <span className="font-semibold text-white">Apogee Realty Homes</span>,
                    currently working on our new website. Stay tuned.
                </motion.p>

                {/* Horizontal Rule with Clock Label */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="w-full flex items-center gap-4 sm:gap-6 mt-12 mb-10"
                >
                    <div className="flex-1 h-[1px] bg-white/45" />
                    <div className="flex items-center gap-2 text-sm sm:text-base font-medium tracking-wide text-white">
                        <Clock className="w-4 h-4 stroke-[2.2]" />
                        <span>Launching in</span>
                    </div>
                    <div className="flex-1 h-[1px] bg-white/45" />
                </motion.div>

                {/* Open Ultra-Light Countdown Numbers */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.65 }}
                    className="grid grid-cols-4 gap-4 sm:gap-10 md:gap-16 w-full max-w-3xl"
                >
                    {units.map((unit) => (
                        <div key={unit.label} className="flex flex-col items-center">
                            <div className="relative h-14 sm:h-20 md:h-24 flex items-center justify-center overflow-hidden">
                                <AnimatePresence mode="popLayout">
                                    <motion.span
                                        key={unit.value}
                                        initial={{ y: 14, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -14, opacity: 0 }}
                                        transition={{ duration: 0.28, ease: 'easeOut' }}
                                        className="text-4xl sm:text-6xl md:text-7xl font-extralight tabular-nums tracking-wider text-white"
                                    >
                                        {unit.value}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                            <span className="text-xs sm:text-sm font-medium tracking-wider text-white/90 mt-2">
                                {unit.label}
                            </span>
                        </div>
                    ))}
                </motion.div>

                {/* Minimal Footer */}
                <motion.footer
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.85 }}
                    className="mt-16 text-xs text-white/80 tracking-wide"
                >
                    &copy; {year} Ngazi Digital Labs. All rights reserved.
                </motion.footer>
            </div>
        </main>
    );
}