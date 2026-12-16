import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export type ActivePage = 'home' | 'work';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionHref?: string) => void;
}

const NAV_LINKS: { label: string; page: ActivePage; href: string }[] = [
  { label: 'Home', page: 'home', href: '#home' },
  { label: 'Work', page: 'work', href: '#work-hero' },
  { label: 'About', page: 'home', href: '#process' },
  { label: 'Portfolios', page: 'home', href: '#portfolios' },
  { label: 'Contact', page: 'home', href: '#contact' },
];

const DARK_SECTION_IDS = new Set([
  'home',
  'designs-in-action',
  'portfolio-gallery',
  'work',
  'portfolios',
]);

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const prefersReduced = useReducedMotion();
  const [activeLabel, setActiveLabel] = useState<string>(activePage === 'work' ? 'Work' : 'Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overDark, setOverDark] = useState(activePage === 'home');

  const currentHighlight =
    activePage === 'work' ? 'Work' : activeLabel === 'Work' ? 'Home' : activeLabel;

  useEffect(() => {
    let rafId = 0;

    const checkSurface = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const elements = document.elementsFromPoint(window.innerWidth / 2, 42);
        const section = elements.find((el) => el.tagName === 'SECTION') as HTMLElement | undefined;
        if (section?.id && DARK_SECTION_IDS.has(section.id)) {
          setOverDark(true);
          return;
        }
        if (section) {
          const bg = window.getComputedStyle(section).backgroundColor;
          const match = bg.match(/\d+/g);
          if (match && Number(match[0]) < 80 && Number(match[1]) < 90) {
            setOverDark(true);
            return;
          }
          setOverDark(false);
          return;
        }
        setOverDark(activePage === 'home' && window.scrollY < 620);
      });
    };

    checkSurface();
    window.addEventListener('scroll', checkSurface, { passive: true });
    window.addEventListener('resize', checkSurface, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkSurface);
      window.removeEventListener('resize', checkSurface);
    };
  }, [activePage]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    page: ActivePage,
    href: string
  ) => {
    e.preventDefault();
    setActiveLabel(label);
    setMobileOpen(false);
    if (activePage === 'work' && label === 'Contact') {
      onNavigate('work', '#contact');
      return;
    }
    onNavigate(page, href);
  };

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-50">
      {/* Subtle SVG Lens Refraction Filter for Desktop Liquid Glass */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id="liquid-glass-refraction" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.045"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="3.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Desktop Centered Floating Apple Refractive Liquid Glass Pill */}
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto hidden md:flex fixed top-5 left-1/2 -translate-x-1/2 z-50 px-2 py-1.5 items-center gap-1 sm:gap-2 overflow-hidden rounded-full border border-white/30 backdrop-blur-md backdrop-saturate-[180%] backdrop-contrast-[108%] shadow-[0_12px_28px_rgba(6,18,38,0.28),inset_0_1px_0.5px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(255,255,255,0.12)] transition-colors duration-300 ${
          overDark ? 'bg-white/[0.08]' : 'bg-slate-900/[0.06]'
        }`}
      >
        {/* Subtle curved lens refraction layer */}
        <div
          aria-hidden="true"
          style={{ filter: 'url(#liquid-glass-refraction)' }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.1),transparent_65%)]"
        />

        {/* Delicate Top-Edge Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/15 via-transparent to-transparent"
        />

        {NAV_LINKS.map((link) => {
          const isActive = currentHighlight === link.label;
          return (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.label, link.page, link.href)}
              className={`relative z-10 whitespace-nowrap rounded-full px-4 sm:px-5 py-2 text-sm transition-all duration-200 ${
                isActive
                  ? 'font-semibold text-white'
                  : overDark
                  ? 'font-medium text-white/95 hover:bg-white/15 hover:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]'
                  : 'font-medium text-slate-900 hover:bg-slate-900/10 hover:text-slate-950'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="liquidGlassActivePill"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 -z-10 rounded-full border border-white/35 bg-gradient-to-b from-[#4DA6FF] to-[#2B8BE6] shadow-[0_4px_12px_rgba(56,152,236,0.4),inset_0_1px_0.5px_rgba(255,255,255,0.35)]"
                />
              )}
              {link.label}
            </a>
          );
        })}
      </nav>

      {/* Mobile Clean 3-Line Hamburger Icon in Top-Right Corner */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        className={`pointer-events-auto md:hidden fixed top-5 right-5 z-50 rounded-full p-2.5 border border-white/50 backdrop-blur-md backdrop-saturate-[180%] transition ${
          overDark || mobileOpen
            ? 'bg-white/[0.12] text-white shadow-md'
            : 'bg-slate-900/[0.08] text-slate-900 shadow-md'
        }`}
        aria-label="Toggle navigation menu"
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Full-Width Dark-Navy Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-[#193352]/95 px-5 pt-16 pb-6 shadow-2xl backdrop-blur-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = currentHighlight === link.label;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.label, link.page, link.href)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'border border-white/50 bg-gradient-to-b from-white/35 via-[#4DA6FF]/65 to-[#1E7CE0]/85 text-white shadow-sm'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
