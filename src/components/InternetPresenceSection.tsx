import React from 'react';
import { ExternalLink, Film, Image, Mail } from 'lucide-react';
import { PORTFOLIO_LINKS } from '../data/portfolioData';

const ICONS: Record<string, React.ReactNode> = {
  'yash-studio': <Image className="h-6 w-6 text-[#1D7EDB]" />,
  'yash-edits': <Film className="h-6 w-6 text-indigo-600" />,
};

export const InternetPresenceSection: React.FC = () => {
  const featuredPortfolios = PORTFOLIO_LINKS.filter((item) => item.id !== 'canva-portfolio');

  return (
    <section id="portfolios" className="bg-[#153762] py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          More Work
        </h2>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {featuredPortfolios.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 text-slate-900 shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                  {ICONS[item.id]}
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  {item.badge}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-display text-lg font-bold text-slate-900">{item.brand}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.description}</p>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#1D7EDB] hover:bg-[#EBF5FF] hover:text-[#1D7EDB]"
              >
                <span>View Portfolio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Wide Bright Blue Contact Banner Card aligned to max-w-4xl */}
        <div className="mx-auto mt-6 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#2891EC] to-[#0C6CC8] px-6 py-5 shadow-xl sm:flex-row">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs text-sky-100">Direct Collaboration &amp; Inquiries</div>
              <div className="font-display text-base sm:text-lg font-bold text-white">
                Yash Verma • Yash Studio &amp; Edits
              </div>
            </div>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 shadow transition hover:bg-sky-50"
          >
            Send Message
          </a>
        </div>
      </div>
    </section>
  );
};
