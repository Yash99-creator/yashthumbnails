import React from 'react';
import { ExternalLink, Quote, CheckCircle2 } from 'lucide-react';
import { COLLABORATIONS, PORTFOLIO_LINKS } from '../data/portfolioData';

export const ImpactAndWorkSection: React.FC = () => {
  return (
    <section id="work" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Impact & Portfolio Links Strip */}
        <div className="grid gap-5 md:grid-cols-3">
          {PORTFOLIO_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F8FC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#2B8AE8] hover:shadow-[0_14px_35px_rgba(23,56,97,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#173861] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    {item.badge}
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2B8AE8]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#173861]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
              <div className="mt-5 text-xs font-semibold text-[#1D7EDB] group-hover:underline">
                {item.brand} →
              </div>
            </a>
          ))}
        </div>

        {/* Creator Collaborations & Testimonials */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1D7EDB]">
              Creator Collaborations
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#173861] sm:text-4xl">
              Trusted by Creators &amp; Channels
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Partnering with growing YouTube channels to sharpen their packaging, thumbnails, and
              creative edits.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {COLLABORATIONS.map((collab) => (
              <article
                key={collab.channel}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm transition hover:border-[#2B8AE8]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#173861]">
                        {collab.channel}
                      </h3>
                      <p className="text-xs font-semibold text-[#1D7EDB]">{collab.focus}</p>
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                      {collab.metric}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F8FC] p-4">
                    <Quote className="h-5 w-5 shrink-0 text-[#2B8AE8]" />
                    <p className="text-sm leading-relaxed text-slate-700 italic">
                      &ldquo;{collab.quote}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {collab.deliverables.map((del) => (
                    <span
                      key={del}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1D7EDB]" />
                      {del}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
