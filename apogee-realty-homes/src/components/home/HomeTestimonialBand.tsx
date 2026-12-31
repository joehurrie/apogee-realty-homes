const TEXTURE_BG_PHOTO = '/uploads/pages/housesoverhead.jpg';

/**
 * Static business promise statement placed directly over a light white overlay
 * on architectural photography, without an enclosing card or slider controls.
 */
export function HomeTestimonialBand() {
  return (
    <section
      aria-label="Apogee Realty Homes Trust Promise"
      className="relative w-full overflow-hidden border-y border-zinc-200 bg-white py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={TEXTURE_BG_PHOTO}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover grayscale"
        />
        {/* Light white overlay directly over the background image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-white/84"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-12">
        <span
          aria-hidden="true"
          className="block font-heading text-6xl font-bold leading-none text-[#F5C400] sm:text-7xl"
        >
          &ldquo;
        </span>

        <p className="mt-2 font-heading text-2xl font-semibold leading-snug tracking-tight text-[#2b304e] sm:text-3xl lg:text-[2rem]">
          Verified ownership records, physical utility checks, and direct site visits remove
          uncertainty before an offer is signed.
        </p>

        <h2 className="mt-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#2b304e]">
          Apogee Buying and Letting Standard
        </h2>
      </div>
    </section>
  );
}
