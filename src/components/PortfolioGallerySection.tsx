import React, { useMemo, useState } from 'react';
import { ArrowDown, CheckCircle2, Eye, Sparkles, X } from 'lucide-react';
import {
  WORK_CATEGORIES,
  WORK_THUMBNAILS,
  type WorkCategory,
  type WorkThumbnailItem,
} from '../data/workData';

interface PortfolioGallerySectionProps {
  id?: string;
  initialCount?: number;
}

export const PortfolioGallerySection: React.FC<PortfolioGallerySectionProps> = ({
  id = 'designs-in-action',
  initialCount = 9,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | WorkCategory>('All');
  const [expanded, setExpanded] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<WorkThumbnailItem | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const filteredThumbnails = useMemo(() => {
    if (activeCategory === 'All') return WORK_THUMBNAILS;
    return WORK_THUMBNAILS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const displayedThumbnails = expanded
    ? filteredThumbnails
    : filteredThumbnails.slice(0, initialCount);

  return (
    <section id={id} className="bg-gradient-to-b from-[#19385C] to-[#234B78] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            My Designs in Action
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200/90">
            Whether it&apos;s tech, comedy, or e-commerce, each thumbnail is designed to stand out
            in the feed, generate curiosity, and drive clicks.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {WORK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setExpanded(false);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#3898EC] text-white shadow-[0_6px_18px_rgba(56,152,236,0.4)]'
                    : 'bg-white/10 text-white/90 hover:bg-white/20 backdrop-blur-sm'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3-Column YouTube Card Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedThumbnails.map((item) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group cursor-pointer rounded-2xl bg-white p-3 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-900">
                {brokenIds[item.id] ? (
                  <div className="flex h-full w-full items-center justify-center bg-slate-900 p-4 text-center">
                    <span className="text-xs font-semibold text-slate-400">{item.title}</span>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    onError={() => setBrokenIds((prev) => ({ ...prev, [item.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-hover:brightness-105"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                    <Sparkles className="h-3 w-3 text-[#3898EC]" />
                    CTR Strategy
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3898EC] px-2.5 py-1 text-[10px] font-semibold text-white shadow">
                    <Eye className="h-3 w-3" />
                    View Full
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2.5 px-1">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#19385C] font-display text-xs font-bold text-white">
                  {item.handle.slice(1, 3).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-neutral-900 text-sm">
                    {item.title}
                  </h3>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-neutral-500">
                    <span>{item.handle}</span>
                    <CheckCircle2 className="h-3 w-3 text-[#3898EC]" />
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      {item.views}
                    </span>
                    <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[10px] font-semibold text-[#1D7EDB]">
                      {item.tagLabel}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View More Toggle */}
        {filteredThumbnails.length > initialCount && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-semibold text-neutral-900 shadow-lg transition hover:bg-sky-50 cursor-pointer"
            >
              <span>
                {expanded
                  ? 'Show Fewer Designs'
                  : `View More (${filteredThumbnails.length - initialCount} more)`}
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3898EC] text-white">
                <ArrowDown
                  className={`h-3 w-3 transition-transform duration-300 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-4 sm:p-6 shadow-2xl text-neutral-900"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 rounded-full bg-neutral-900/80 p-2 text-white hover:bg-neutral-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-neutral-900">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-neutral-900">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-neutral-500">
                  {lightboxItem.handle} • {lightboxItem.ctrNote}
                </p>
              </div>
              <span className="rounded-full bg-[#3898EC]/15 px-3 py-1 text-xs font-bold text-[#1D7EDB]">
                {lightboxItem.views}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
