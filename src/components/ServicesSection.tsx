import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Lightbulb, PenTool, BarChart3 } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white pt-6 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          My Services
        </h2>

        <div className="mt-12 space-y-8">
          {/* Card 1: Ideation & Strategy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="md:sticky md:top-24 z-10 grid items-center gap-8 rounded-3xl border-2 border-[#BAE6FD] bg-white p-7 sm:p-10 shadow-[0_10px_0_#BAE6FD] md:grid-cols-12"
          >
            <div className="md:col-span-7">
              <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Ideation &amp; Strategy
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                I study your video&apos;s core idea through your script or concept, research the
                target audience, and understand the story and vibe—ensuring every thumbnail angle
                speaks directly to what makes viewers click.
              </p>

              <div className="mt-5">
                <h4 className="font-display text-sm font-bold text-slate-900">
                  Optional Add-Ons
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  <li>
                    <span className="font-semibold text-slate-800">Hook Improvement:</span>{' '}
                    Helping align your opening visual hook with your thumbnail promise.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-800">Title Ideas:</span>{' '}
                    Suggesting catchy, high-performing titles that pair seamlessly with the artwork.
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center md:col-span-5">
              <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-[#F0F8FF] border border-[#BAE6FD]">
                <Lightbulb className="h-24 w-24 text-[#FACC15] fill-[#FEF08A]" strokeWidth={1.8} />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Design & Creative Edits */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="md:sticky md:top-28 z-20 grid items-center gap-8 rounded-3xl border-2 border-[#BAE6FD] bg-white p-7 sm:p-10 shadow-[0_10px_0_#BAE6FD] md:grid-cols-12"
          >
            <div className="md:col-span-7">
              <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Thumbnail Design &amp; Creative Edits
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                I design clean, high-contrast, scroll-stopping 16:9 thumbnails and craft creative
                edits—either based on your brief or built from concepts we develop together.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Every frame focuses on clarity, strong visual hierarchy, and emotional impact so
                your packaging stands out instantly on both mobile feeds and desktop homepages.
              </p>
            </div>

            <div className="flex justify-center md:col-span-5">
              <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-[#F0F8FF] border border-[#BAE6FD]">
                <PenTool className="h-24 w-24 text-[#1D7EDB] fill-[#BAE6FD]" strokeWidth={1.8} />
              </div>
            </div>
          </motion.div>

          {/* Card 3: Performance Tracking & Channel Growth */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="md:sticky md:top-32 z-30 grid items-center gap-8 rounded-3xl border-2 border-[#BAE6FD] bg-white p-7 sm:p-10 shadow-[0_10px_0_#BAE6FD] md:grid-cols-12"
          >
            <div className="md:col-span-7">
              <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Channel Growth &amp; Optimization
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                I offer ongoing packaging and A/B testing support where we track a video&apos;s
                initial performance and refine thumbnail or title pairings across recurring uploads—as
                done with creators like <span className="font-semibold text-slate-900">nikhil ecommerce</span>{' '}
                and <span className="font-semibold text-slate-900">ecommeet</span>.
              </p>
            </div>

            <div className="flex justify-center md:col-span-5">
              <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-[#F0F8FF] border border-[#BAE6FD]">
                <BarChart3 className="h-24 w-24 text-[#10B981]" strokeWidth={1.8} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
