import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export const ProcessSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="process" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            My Process
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 sm:text-base">
            <span className="line-through decoration-slate-400">
              Keeping it simple, because life&apos;s already complicated enough.
            </span>{' '}
            <span
              className="ml-1 inline-block text-xl sm:text-2xl font-bold text-[#1D7EDB] -rotate-3"
              style={{ fontFamily: '"Caveat", cursive' }}
            >
              Oops!
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: prefersReduced ? 0 : i * 0.08 }}
              className="flex flex-col items-center rounded-2xl border border-[#CBE4FF] border-b-4 border-b-[#3FA9F5] bg-[#EDF6FF] px-5 py-7 text-center transition hover:-translate-y-1"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white font-display text-base font-extrabold text-[#1D7EDB] shadow-sm">
                {i + 1}.
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

