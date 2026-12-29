import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Blocks,
  Boxes,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Code2,
  CreditCard,
  FileText,
  Landmark,
  Layers,
  LayoutDashboard,
  Mail,
  Newspaper,
  Percent,
  Plug,
  Receipt,
  RefreshCw,
  Repeat,
  Cloud,
  ShieldCheck,
  Workflow,
  type LucideIcon,
  Sparkles,
  FileCheck2,
  Users,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import {
  APP_LINKS,
  LOCALE_UI_COPY,
  NAV_MENUS,
  type NavIconKey,
  type NavMenu,
  type NavMenuItem,
} from '../data/siteConfig';
import { resolvePageByPath, splitLocale } from '../data/pagesRegistry';
import { AppLink } from './ReusableBlocks';
import { BrandSignature } from './BrandLogo';
import { LanguageSwitch } from './LanguageSwitch';
import { isExternalHref, resolveNavHref, useLocalHref } from '../utils/navLinks';

type MenuKey = NavMenu['key'];
type ResolvedItem = NavMenuItem & { resolved: string };

const ICONS: Record<NavIconKey, LucideIcon> = {
  revenue: LayoutDashboard,
  subscriptions: Repeat,
  billing: Receipt,
  payments: CreditCard,
  dunning: RefreshCw,
  analytics: BarChart3,
  saas: Layers,
  subscriptionBusiness: Boxes,
  ai: Sparkles,
  invoice: FileCheck2,
  crm: Users,
  paymentIntegrations: Plug,
  accounting: Landmark,
  tax: Percent,
  blog: Newspaper,
  guides: BookOpen,
  docs: Code2,
  faq: CircleHelp,
  about: Building2,
  contact: Mail,
  integrations: Blocks,
  cloud: Cloud,
  quoteToCash: Workflow,
  trust: ShieldCheck,
  demo: CalendarDays,
};

/** Platform and Integrations are the wide (two-column) panels. */
const PANEL_WIDTH: Record<MenuKey, string> = {
  platform: 'w-[38rem]',
  solutions: 'w-[21rem]',
  integrations: 'w-[34rem]',
  resources: 'w-[21rem]',
  company: 'w-[20rem]',
};
const TWO_COLUMN: ReadonlySet<MenuKey> = new Set<MenuKey>(['platform', 'integrations']);

const OPEN_DELAY = 70;
const CLOSE_DELAY = 160;

function NavItemLink({
  item,
  href,
  label,
  description,
  active,
  onNavigate,
  compact = false,
}: {
  item: ResolvedItem;
  href: string;
  label: string;
  description: string;
  active: boolean;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const Icon = ICONS[item.icon] ?? FileText;
  const external = isExternalHref(href);
  const className = `group/item flex items-start gap-3 rounded-xl ${compact ? 'p-2.5' : 'p-3'} outline-none transition-colors duration-200 hover:bg-white/[0.06] focus-visible:bg-white/[0.06] ${
    active ? 'bg-white/[0.06]' : ''
  }`;
  const body = (
    <>
      {item.logoSrc ? (
        // Partner logo on a white plate (same treatment as the homepage integrations wall).
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-white/20 transition-transform duration-300 group-hover/item:scale-105"
          aria-hidden="true"
        >
          <img src={item.logoSrc} alt="" width={28} height={28} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        </span>
      ) : (
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
            active
              ? 'border-transparent bg-[#9c5530] text-white'
              : 'border-transparent bg-[#2a221d] text-[#e9cfa8] group-hover/item:bg-[#9c5530] group-hover/item:text-white'
          }`}
          aria-hidden="true"
        >
          <Icon className="h-4 w-4" />
        </span>
      )}
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-[15px] font-semibold text-white">
          {label}
          {external && (
            <ArrowUpRight className="h-3.5 w-3.5 text-[#ada295]" aria-hidden="true" />
          )}
        </span>
        {!compact && <span className="mt-0.5 block text-[12.5px] leading-snug text-[#ada295]">{description}</span>}
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} className={className} onClick={onNavigate}>
        {body}
      </a>
    );
  }
  return (
    <AppLink href={href} className={className} onClick={onNavigate} aria-current={active ? 'page' : undefined}>
      {body}
    </AppLink>
  );
}

export function Navbar() {
  const { locale, pathname, switchLocale } = useRouter();
  const localHref = useLocalHref();
  const copy = LOCALE_UI_COPY[locale] ?? LOCALE_UI_COPY.en;
  const de = locale === 'de';

  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [hoverKey, setHoverKey] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>('platform');
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const [pricingHover, setPricingHover] = useState(false);
  const pricingRef = useRef<HTMLLIElement | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({});
  const itemRefs = useRef<Partial<Record<MenuKey, HTMLLIElement | null>>>({});
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);

  // Only items that resolve to an existing page, a fallback page or an external URL are shown.
  const menus = NAV_MENUS.map((m) => ({
    key: m.key,
    label: copy.nav[m.key],
    items: m.items
      .map((i) => ({ ...i, resolved: resolveNavHref(i) }))
      .filter((i): i is ResolvedItem => i.resolved !== null),
  })).filter((m) => m.items.length > 0);

  const text = (item: ResolvedItem) => (de && item.de ? item.de : { label: item.label, description: item.description });
  const hrefFor = (item: ResolvedItem) =>
    isExternalHref(item.resolved) ? (de && item.deHref ? item.deHref : item.resolved) : localHref(item.resolved);
  // Menu hrefs are English paths, so compare without the /de prefix.
  const barePath = splitLocale(pathname).suffix;
  const isActivePath = (href: string) => !isExternalHref(href) && href !== '/' && (barePath === href || barePath.startsWith(`${href}/`));
  const pricingHref = resolveNavHref({ href: '/pricing' });
  const pricingActive = pricingHref !== null && isActivePath(pricingHref);

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };
  const scheduleOpen = (key: MenuKey) => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setOpenMenu(key), openMenu ? 0 : OPEN_DELAY);
  };
  const scheduleClose = () => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY);
  };
  const closeAll = useCallback(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenMenu((current) => {
        if (current) triggerRefs.current[current]?.focus();
        return null;
      });
      setMobileOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Close the mobile menu if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sliding highlight behind the hovered (or open) top-level item, including the Pricing link.
  const pillKey = hoverKey ?? openMenu;
  useLayoutEffect(() => {
    const li = pricingHover ? pricingRef.current : pillKey ? itemRefs.current[pillKey] : null;
    setPill(li ? { x: li.offsetLeft, w: li.offsetWidth } : null);
  }, [pillKey, pricingHover]);

  const solid = scrolled || mobileOpen || openMenu !== null || !resolvePageByPath(pathname);

  const onTriggerKeyDown = (e: React.KeyboardEvent, key: MenuKey) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenMenu(key);
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`#nav-panel-${key} a`)?.focus();
      });
    }
  };

  return (
    <header
      ref={headerRef}
      // Ink bar in both themes (2026-12-02 redesign): solid #14110F with a 1px rule underneath.
      className={`dark sticky top-0 z-50 border-b border-[#3a322c] bg-[#14110f] transition-shadow duration-300 ${
        solid ? 'shadow-[0_8px_24px_-16px_rgba(0,0,0,0.6)]' : ''
      }`}
    >
      <div className="container-x grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-2 xl:gap-4">
        {/* Logo */}
        <AppLink href={localHref('/')} aria-label="MYFUNDBOX home" className="inline-flex shrink-0 items-center justify-self-start">
          {/* Short-form logo: handwritten mfb signature (white artwork for the ink bar) */}
          <BrandSignature tone="light" className="h-9 w-auto md:h-10" />
        </AppLink>

        {/* Centre navigation (desktop) */}
        <nav
          aria-label={de ? 'Hauptnavigation' : 'Main'}
          className="hidden lg:block"
          onPointerLeave={(e) => {
            if (e.pointerType !== 'mouse') return;
            setHoverKey(null);
            scheduleClose();
          }}
        >
          <ul className="relative flex items-center gap-0.5 font-ui text-[14px] font-medium xl:text-[15px]">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 h-9 -translate-y-1/2 rounded-lg bg-white/[0.08] transition-[left,width,opacity] duration-300 ease-out ${
                pill ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ left: pill?.x ?? 0, width: pill?.w ?? 0 }}
            />
            {menus.map((m) => {
              const isOpen = openMenu === m.key;
              const panelId = `nav-panel-${m.key}`;
              const containsActive = m.items.some((i) => isActivePath(i.resolved));
              return (
                <li
                  key={m.key}
                  ref={(el) => {
                    itemRefs.current[m.key] = el;
                  }}
                  className="relative"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'mouse') return;
                    setHoverKey(m.key);
                    scheduleOpen(m.key);
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setOpenMenu((cur) => (cur === m.key ? null : cur));
                    }
                  }}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[m.key] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      clearTimers();
                      setOpenMenu((prev) => (prev === m.key ? null : m.key));
                    }}
                    onKeyDown={(e) => onTriggerKeyDown(e, m.key)}
                    className={`relative inline-flex items-center gap-1 rounded-lg px-2 py-2 transition-colors duration-200 xl:px-3.5 cursor-pointer ${
                      isOpen || containsActive ? 'text-white' : 'text-[#dad0c2] hover:text-white'
                    }`}
                  >
                    {m.label}
                    <ChevronDown
                      // German labels are longer: without the arrows the logo keeps its width at 1024 px.
                      className={`h-3.5 w-3.5 opacity-70 transition-transform duration-300 ${de ? 'hidden xl:block' : ''} ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                    {containsActive && (
                      <span className="absolute inset-x-2 xl:inset-x-3.5 -bottom-[13px] h-0.5 bg-[#d08a5b]" aria-hidden="true" />
                    )}
                  </button>

                  {/* Dropdown panel: always in the DOM (crawlable links), inert while closed */}
                  <div
                    id={panelId}
                    inert={!isOpen}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && clearTimers()}
                    className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition-[opacity,translate,scale,visibility] duration-200 ease-out ${
                      isOpen ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-1.5 scale-[0.98] opacity-0'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-xl border border-[#3a322c] bg-[#14110f] p-2 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)] ${PANEL_WIDTH[m.key]}`}
                    >

                      <ul className={`relative grid gap-0.5 ${TWO_COLUMN.has(m.key) ? 'grid-cols-2' : 'grid-cols-1'}`}>
                        {m.items.map((item) => {
                          const t = text(item);
                          const href = hrefFor(item);
                          return (
                            <li key={item.label}>
                              <NavItemLink
                                item={item}
                                href={href}
                                label={t.label}
                                description={t.description}
                                active={isActivePath(item.resolved)}
                                onNavigate={() => setOpenMenu(null)}
                              />
                            </li>
                          );
                        })}
                      </ul>

                      {m.key === 'platform' && (
                        <div className="relative mt-1.5 flex items-center justify-between gap-4 rounded-lg border border-[#3a322c] bg-[#0d0b0a] px-4 py-3 text-[13px]">
                          <span className="text-[#cfc5b7]">
                            {de ? 'Die Revenue-Infrastruktur für moderne Unternehmen.' : 'The revenue infrastructure for modern businesses.'}
                          </span>
                          <AppLink href={localHref('/book-a-demo')} className="link-arrow shrink-0" onClick={() => setOpenMenu(null)}>
                            {copy.nav.bookDemo}
                          </AppLink>
                        </div>
                      )}
                      {m.key === 'integrations' && (
                        <p className="relative mt-1.5 rounded-lg border border-[#3a322c] bg-[#0d0b0a] px-4 py-2.5 text-[12px] text-[#cfc5b7]">
                          {de
                            ? 'Funktionen und Verfügbarkeit unterscheiden sich je nach Integration und Region.'
                            : 'Capabilities and availability differ by integration and region.'}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
            {pricingHref && (
              <li
                ref={(el) => {
                  pricingRef.current = el;
                }}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  setHoverKey(null);
                  setPricingHover(true);
                  scheduleClose();
                }}
                onPointerLeave={() => setPricingHover(false)}
              >
                <AppLink
                  href={localHref(pricingHref)}
                  aria-current={pricingActive ? 'page' : undefined}
                  className={`relative inline-flex items-center rounded-lg px-2 py-2 transition-colors duration-200 xl:px-3.5 ${
                    pricingActive ? 'text-white' : 'text-[#dad0c2] hover:text-white'
                  }`}
                >
                  {copy.nav.pricing}
                  {pricingActive && (
                    <span className="absolute inset-x-2 xl:inset-x-3.5 -bottom-[13px] h-0.5 bg-[#d08a5b]" aria-hidden="true" />
                  )}
                </AppLink>
              </li>
            )}
          </ul>
        </nav>

        {/* Right: Login + Get Started */}
        <div className="flex items-center justify-self-end gap-1.5 font-ui sm:gap-2">
          {/* One button naming the other language: the header has no room for both. The mobile menu has the full switch. */}
          <button
            type="button"
            lang={de ? 'en' : 'de'}
            onClick={() => switchLocale(de ? 'en' : 'de')}
            aria-label={de ? 'EN: Switch to English' : 'DE: Zu Deutsch wechseln'}
            title={de ? 'English' : 'Deutsch'}
            className="hidden cursor-pointer rounded-lg px-2 py-2 text-[15px] font-medium text-[#dad0c2] transition-colors duration-200 hover:text-white lg:inline-flex"
          >
            {de ? 'EN' : 'DE'}
          </button>
          {/* Login keeps the existing application flow (APP_LINKS.login). */}
          <a
            href={APP_LINKS.login}
            className="hidden rounded-lg px-3 py-2 text-[15px] font-medium text-[#dad0c2] transition-colors duration-200 hover:text-white sm:inline-flex"
          >
            {copy.nav.login}
          </a>
          <a href={APP_LINKS.signUp} className="btn-primary px-4 py-2 text-[15px]">
            {copy.nav.getStarted}
          </a>

          {/* Animated hamburger (mobile/tablet) */}
          <button
            type="button"
            className="relative ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#3a322c] bg-transparent text-white transition-colors hover:bg-white/[0.08] cursor-pointer lg:hidden"
            aria-label={mobileOpen ? (de ? 'Menü schließen' : 'Close menu') : de ? 'Menü öffnen' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="relative block h-3.5 w-[18px]" aria-hidden="true">
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ease-out ${
                  mobileOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current transition-all duration-200 ${
                  mobileOpen ? 'scale-x-0 opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ease-out ${
                  mobileOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: positioned absolute (the header's backdrop-filter makes it the containing block) */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#3a322c] bg-[#14110f] transition-[opacity,translate,visibility] duration-300 ease-out lg:hidden ${
          mobileOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label={de ? 'Mobile Navigation' : 'Mobile'} className="container-x relative pb-28 pt-4">
          <LanguageSwitch large />
          <ul className="mt-2 divide-y divide-[#3a322c]">
            {menus.map((m, idx) => {
              const expanded = mobileSection === m.key;
              const sectionId = `mobile-section-${m.key}`;
              return (
                <li
                  key={m.key}
                  className={`transition-[opacity,translate] duration-500 ease-out ${mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                  style={{ transitionDelay: mobileOpen ? `${80 + idx * 50}ms` : '0ms' }}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={sectionId}
                    onClick={() => setMobileSection(expanded ? null : m.key)}
                    className="flex w-full items-center justify-between py-4 text-left font-display text-[18px] font-bold text-white cursor-pointer"
                  >
                    {m.label}
                    <ChevronDown
                      className={`h-4 w-4 text-[#ada295] transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={sectionId}
                    inert={!expanded}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="grid grid-cols-1 gap-0.5 pb-3 sm:grid-cols-2">
                        {m.items.map((item) => {
                          const t = text(item);
                          return (
                            <li key={item.label}>
                              <NavItemLink
                                item={item}
                                href={hrefFor(item)}
                                label={t.label}
                                description={t.description}
                                active={isActivePath(item.resolved)}
                                onNavigate={() => setMobileOpen(false)}
                                compact
                              />
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
            {pricingHref && (
              <li
                className={`transition-[opacity,translate] duration-500 ease-out ${mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                style={{ transitionDelay: mobileOpen ? `${80 + menus.length * 50}ms` : '0ms' }}
              >
                <AppLink
                  href={localHref(pricingHref)}
                  onClick={() => setMobileOpen(false)}
                  aria-current={pricingActive ? 'page' : undefined}
                  className="flex w-full items-center justify-between py-4 font-display text-[18px] font-bold text-white"
                >
                  {copy.nav.pricing}
                </AppLink>
              </li>
            )}
          </ul>

          <div
            className={`mt-6 grid grid-cols-1 gap-3 font-ui transition-[opacity,translate] duration-500 ease-out sm:grid-cols-2 ${
              mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
            style={{ transitionDelay: mobileOpen ? `${100 + menus.length * 50}ms` : '0ms' }}
          >
            <a href={APP_LINKS.signUp} className="btn-primary px-4 py-3 text-[15px]">
              {copy.nav.getStarted}
            </a>
            <a
              href={APP_LINKS.login}
              className="inline-flex items-center justify-center py-3 text-[15px] font-medium text-[#dad0c2] transition-colors hover:text-white"
            >
              {copy.nav.login}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
