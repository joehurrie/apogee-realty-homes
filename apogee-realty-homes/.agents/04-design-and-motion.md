# 04 — Editorial Design System & Animation Reference

Adapt visual pacing, typography, and motion choreography from `.agents/reference/inspiration.html` while strictly using Apogee Realty Homes' approved copy and Kenyan real estate content.

## Typography
- **Editorial Headings (`font-serif`):** `Cormorant Garamond` (light/regular weights `300`/`400`/`500`, tight tracking `-0.02em`, generous scale).
- **Body & Forms (`font-sans`):** `Inter` (weights `300`/`400`/`500` for body paragraphs, specs, and tables).
- **Eyebrows, Nav & Buttons (`font-display`):** `Montserrat` (weights `300`/`400`/`500`, uppercase tracking `0.2em`–`0.4em`).

## Color & Surface Rhythm
- **Light Editorial Ground:** `#F9F8F6` (warm cream) with `#0a0a0a` primary text and `zinc-500` secondary copy.
- **Dark Architectural Contrast Sections:** `#050505` / `bg-zinc-950` with crisp white text and `border-white/10` hairlines.
- **Section Cadence:** Alternate light cream sections and dark contrast sections with generous padding and thin horizontal dividing rules.

## Motion Choreography (Adapted from `reference/inspiration.html`)
1. **Curtain Image Reveal (`CurtainReveal`):** Smooth cubic-bezier wipe (`cubic-bezier(0.86, 0, 0.07, 1)`) paired with a subtle image scale-out (`scale(1.15) -> scale(1)`).
2. **Staggered Text & Fade-Up (`SplitReveal`, `FadeUp`):** Triggered once on viewport entry via `IntersectionObserver` (`threshold: 0.12`, `rootMargin: '0px 0px -40px 0px'`).
3. **Subtle Scroll Parallax (`ParallaxImage`):** Gentle vertical transform on hero/editorial photography without breaking layout bounds.
4. **Nairobi & Kiambu Sub-Market Marquee (`LocationMarquee`):** Continuous horizontal ticker displaying covered sub-markets (`Kilimani`, `Westlands`, `Lavington`, `Kileleshwa`, `Karen`, `Runda`, `Syokimau`, `Ruaka`, `Kiambu Road`, `Kikuyu`, `Juja`, `Tigoni`), pausing on hover.
5. **Expanding Hairlines (`SectionRule`):** `1px` horizontal borders that animate width on scroll or card hover.
6. **Reduced Motion:** Disable curtain/parallax/marquee motion automatically when `prefers-reduced-motion: reduce` is enabled.