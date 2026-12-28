import type { ReactNode } from 'react';
import { CurtainReveal } from './CurtainReveal';
import { FadeUp } from './FadeUp';
import { HouseMarkIcon, RooflineAccent } from './HouseMotifs';
import { ParallaxImage } from './ParallaxImage';
import { SplitReveal } from './SplitReveal';

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  imageTitle: string;
  actions?: ReactNode;
}

/**
 * Universal hero component modeled directly on reference/home.jpg:
 * Full-bleed architectural photography with scroll parallax + CurtainReveal wipe
 * paired with an angled brand-yellow left diagonal panel holding high-contrast copy.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  imageTitle,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[72vh] w-full items-center overflow-hidden bg-white py-20 sm:min-h-[78vh] lg:min-h-[82vh] lg:py-24">
      {/* Full-bleed right/background architectural photography */}
      <div className="absolute inset-0">
        <CurtainReveal
          immediate
          variant="gleam"
          direction="left"
          className="h-full w-full"
        >
          <ParallaxImage
            src={imageSrc}
            alt={imageAlt}
            title={imageTitle}
            speed={0.09}
            loading="eager"
            className="h-full w-full"
          />
        </CurtainReveal>
      </div>

      {/* home.jpg-style brand-yellow left diagonal architectural overlay */}
      <div
        aria-hidden="true"
        className="apogee-diagonal-hero pointer-events-none absolute inset-0 z-10"
      />

      {/* Foreground high-contrast typography inside left diagonal slice */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl text-[#0B0C0E] lg:max-w-lg xl:max-w-xl">
          <FadeUp immediate>
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0B0C0E]" aria-hidden="true" />
              <HouseMarkIcon className="h-4 w-4 text-[#0B0C0E]" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#0B0C0E]">
                {eyebrow}
              </span>
            </div>
          </FadeUp>

          <SplitReveal
            as="h1"
            text={title}
            immediate
            delayMs={60}
            className="mt-4 font-heading text-3xl font-bold leading-[1.08] tracking-tight text-[#0B0C0E] sm:text-5xl"
          />

          <FadeUp immediate delayMs={130}>
            <RooflineAccent className="mt-4 [&>path]:stroke-[#0B0C0E]" />
            <p className="mt-4 text-base font-medium leading-relaxed text-[#0B0C0E]/90 sm:text-lg">
              {subtitle}
            </p>
            {description ? (
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#0B0C0E]/80">
                {description}
              </p>
            ) : null}
            {actions ? (
              <div className="mt-7 flex flex-wrap items-center gap-3.5">{actions}</div>
            ) : null}
          </FadeUp>
        </div>
      </div>

      {/* Bottom crisp yellow architectural seam */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-1 bg-[#F5C400]"
      />
    </section>
  );
}
