import React from 'react';
import { ExternalLink, Film, Image, Palette } from 'lucide-react';
import { PORTFOLIO_LINKS } from '../data/portfolioData';
import type { ActivePage } from './Navbar';

interface FooterProps {
  onNavigate?: (page: ActivePage, sectionHref?: string) => void;
}

const FOOTER_ICONS: Record<string, React.ReactNode> = {
  'yash-studio': <Image className="h-4 w-4" />,
  'yash-edits': <Film className="h-4 w-4" />,
  'canva-portfolio': <Palette className="h-4 w-4" />,
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, page: ActivePage, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(page, href);
  };

  return (
    <footer className="bg-white py-10 text-slate-900 border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row">
          <a
            href="#home"
            onClick={(e) => handleNav(e, 'home', '#home')}
            className="font-display text-2xl font-bold text-slate-900"
          >
            Yash Verma
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-600">
            <a href="#home" onClick={(e) => handleNav(e, 'home', '#home')} className="hover:text-[#1D7EDB]">
              Home
            </a>
            <a href="#work-hero" onClick={(e) => handleNav(e, 'work', '#work-hero')} className="hover:text-[#1D7EDB]">
              Work
            </a>
            <a href="#process" onClick={(e) => handleNav(e, 'home', '#process')} className="hover:text-[#1D7EDB]">
              About
            </a>
            <a href="#portfolios" onClick={(e) => handleNav(e, 'home', '#portfolios')} className="hover:text-[#1D7EDB]">
              Portfolios
            </a>
            <a href="#contact" onClick={(e) => handleNav(e, 'home', '#contact')} className="hover:text-[#1D7EDB]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {PORTFOLIO_LINKS.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                title={p.brand}
                aria-label={p.brand}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-[#1D7EDB]"
              >
                {FOOTER_ICONS[p.id] ?? <ExternalLink className="h-4 w-4" />}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>Copyright Yash Verma. All rights reserved.</p>
          <p>Yash Studio • Yash Edits Studio</p>
        </div>
      </div>
    </footer>
  );
};
