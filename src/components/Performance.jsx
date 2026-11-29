'use client';

import { motion } from 'framer-motion';
import { performanceContent } from '@/constants/content';
import Section from './ui/Section';

export default function Performance() {
  const { title, intro, metrics, growth } = performanceContent;
  const max = Math.max(...growth.rows.map((r) => r.value));

  return (
    <Section id="performance" title={title} intro={intro}>
      {/* 4 Impact Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {metrics.map((m, idx) => (
          <motion.div
            key={m.label.en}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-[#0f0f13] border border-white/10 rounded-2xl p-5 sm:p-6 hover:shadow-2xl hover:border-[#ff5500]/50 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff3700] to-[#ff7700] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white group-hover:text-[#ff5500] transition-colors leading-none">
              {m.value}
            </p>
            <div className="mt-3">
              <p className="text-xs sm:text-sm font-medium text-zinc-400 leading-snug">
                {m.label.en}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Growth Metric Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 bg-[#0f0f13] border border-white/10 rounded-2xl p-5 sm:p-8 shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
          <h3 className="text-base sm:text-lg font-bold font-display text-white">
            {growth.title.en}
          </h3>
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#ff5500] bg-[#ff5500]/15 px-3 py-1 rounded-full">
            Annual Scaled Index
          </span>
        </div>
        <ul className="grid gap-4">
          {growth.rows.map((r, idx) => (
            <li
              key={r.year}
              className="grid grid-cols-[3rem_1fr_3.5rem] items-center gap-4 sm:gap-6 font-semibold text-sm sm:text-base text-zinc-200"
            >
              <span className="font-display font-bold text-zinc-300">{r.year}</span>
              <span className="h-4 bg-white/10 rounded-full overflow-hidden p-[2px] border border-white/5 flex items-center">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(r.value / max) * 100}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 1.0,
                    delay: idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block h-full rounded-full bg-gradient-to-r from-[#e63900] via-[#ff5500] to-[#ff8800] shadow-sm"
                />
              </span>
              <span className="text-right font-display font-extrabold text-white text-sm sm:text-base">
                {r.value}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
