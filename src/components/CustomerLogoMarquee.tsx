import React from 'react';
import { useRouter } from '../context/RouterContext';
import { CUSTOMER_LOGOS, CUSTOMER_LOGOS_COPY, type CustomerLogo } from '../data/customerLogos';

/*
 * "Trusted by Businesses Worldwide": an infinite right-to-left marquee of 20 verified customer
 * logos (source and selection rules: src/data/customerLogos.ts). Sits directly below the hero.
 *
 * The track renders the list twice and slides by -50%, so the loop is seamless. The second copy
 * is aria-hidden, so screen readers hear each company once. Motion uses the shared .marquee
 * styles: pauses on hover/focus, and becomes a static, swipeable row with reduced motion.
 */

function LogoTile({ c, alt }: { c: CustomerLogo; alt: string }) {
  return (
    <li
      className={`flex h-[4.5rem] w-[11rem] shrink-0 items-center justify-center rounded-2xl border px-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 sm:h-20 sm:w-[12.5rem] ${
        c.tile === 'dark'
          ? 'border-[#24215a] bg-[#101329] hover:shadow-[0_14px_30px_-18px_rgba(16,19,41,0.7)]'
          : 'border-[#e7e8f0] bg-white hover:shadow-[0_14px_30px_-18px_rgba(36,33,90,0.35)]'
      }`}
    >
      <img
        src={c.logo}
        alt={alt}
        // Eager: tiles off to the right would otherwise pop in as they slide into view.
        loading="eager"
        decoding="async"
        draggable={false}
        className="h-auto max-h-10 w-auto max-w-full object-contain sm:max-h-11"
      />
    </li>
  );
}

export function CustomerLogoMarquee() {
  const { locale } = useRouter();
  const copy = CUSTOMER_LOGOS_COPY[locale] ?? CUSTOMER_LOGOS_COPY.en;

  return (
    <section
      aria-labelledby="customers-heading"
      className="bg-theme-wash relative py-14 [--glow-a:12%_0%] [--glow-b:92%_100%] [--wash-bottom:#f6f4ff] [--wash-top:#efebff] md:py-16 dark:bg-[#0c0e22]"
    >
      <div className="container-x text-center">
        <h2
          id="customers-heading"
          className="font-display text-[1.5rem] font-semibold tracking-[-0.025em] text-[#101329] md:text-[1.75rem] dark:text-white"
        >
          {copy.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl font-sans text-[15px] leading-relaxed text-[#777b91] md:text-base dark:text-[#9ea2bb]">
          {copy.body}
        </p>
      </div>

      <div className="marquee marquee-customers mt-10" role="region" aria-label={copy.label}>
        <div className="marquee-track gap-4 py-2 pr-4">
          <ul className="flex shrink-0 gap-4">
            {CUSTOMER_LOGOS.map((c) => (
              <LogoTile key={c.name} c={c} alt={copy.logoAlt(c.name)} />
            ))}
          </ul>
          <ul className="marquee-duplicate flex shrink-0 gap-4" aria-hidden="true">
            {CUSTOMER_LOGOS.map((c) => (
              <LogoTile key={c.name} c={c} alt="" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
