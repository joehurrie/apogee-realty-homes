import type { ReactNode } from 'react';
import { CurtainReveal } from './CurtainReveal';
import { FadeUp } from './FadeUp';
import { RooflineAccent } from './HouseMotifs';
import { ParallaxImage } from './ParallaxImage';
import { SplitReveal } from './SplitReveal';

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  imageTitle: string;
  actions?: ReactNode;
}

/**
 * Universal inner-page hero component:
 * Flexible full-bleed architectural photography with scroll parallax + CurtainReveal wipe
 * paired with a 75% yellow overlay on mobile/tablet and diagonal panel on desktop.
 */
export function PageHero({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  imageTitle,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[82vh] min-h-fit w-full items-center overflow-hidden bg-[#F5C400] pb-20 pt-32 sm:pb-24 sm:pt-36 lg:min-h-[86vh] lg:pb-28 lg:pt-40">
      {/* Full-bleed architectural photography constrained cleanly inside the hero frame */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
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
            speed={0.07}
            loading="eager"
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-center"
          />
        </CurtainReveal>
      </div>

      {/* Mobile/tablet: animated swipe to 20% yellow wash; Desktop (lg+): diagonal yellow panel */}
      <div
        aria-hidden="true"
        className="apogee-diagonal-hero pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Foreground complementary blue (#2b304e) typography */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl text-[#2b304e] lg:max-w-lg xl:max-w-xl">
          <SplitReveal
            as="h1"
            text={title}
            immediate
            delayMs={60}
            className="font-heading text-3xl font-bold leading-[1.08] tracking-tight text-[#2b304e] sm:text-5xl"
          />

          <FadeUp immediate delayMs={200}>
            <RooflineAccent className="mt-4 [&>path]:stroke-[#2b304e]" />
            <p className="mt-4 text-base font-medium leading-relaxed text-[#2b304e] sm:text-lg">
              {subtitle}
            </p>
            {description ? (
              <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#2b304e]/90">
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
