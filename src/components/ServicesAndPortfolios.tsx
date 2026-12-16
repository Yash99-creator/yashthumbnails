import React from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { PORTFOLIO_LINKS, SERVICES } from '../data/portfolioData';

export const ServicesAndPortfolios: React.FC = () => {
  return (
    <>
      {/* My Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D7EDB]">
              My Services
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#173861] sm:text-4xl">
              Everything you need to win the click.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F8FC] p-6 sm:p-7 transition hover:border-[#2B8AE8]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#173861] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    {service.tag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#173861]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1D7EDB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore My Work */}
      <section id="portfolios" className="border-y border-slate-200 bg-[#F4F8FD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1D7EDB]">
                Portfolios
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#173861] sm:text-4xl">
                Explore My Work
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Browse dedicated showcases for thumbnails, creative edits, and graphic design.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PORTFOLIO_LINKS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#2B8AE8]"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D7EDB]">
                    {item.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#173861]">
                    {item.brand}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#49A5F5] to-[#1D7EDB] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
                >
                  <span>View Portfolio</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
