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
      className={`flex h-[4.5rem] w-[11rem] shrink-0 items-center justify-center rounded-xl border px-6 sm:h-20 sm:w-[12.5rem] ${
        c.tile === 'dark'
          ? 'border-[#2e2866] bg-[#1c1838]'
          : 'border-[#dcd9e8] bg-white'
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
      className="relative border-b border-line bg-canvas py-12 md:py-14"
    >
      <div className="container-x text-center">
        <h2
          id="customers-heading"
          className="font-display text-[1.5rem] font-extrabold tracking-[-0.025em] text-ink md:text-[1.75rem]"
        >
          {copy.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl font-sans text-[15px] leading-relaxed text-muted md:text-base">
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
