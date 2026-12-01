'use client';

import { motion } from 'framer-motion';
import { profileContent, performanceContent } from '@/constants/content';
import CampaignInquiryForm from './CampaignInquiryForm';

export default function Profile() {
  const { about, skills } = profileContent;
  const { metrics } = performanceContent;

  return (
    <section
      id="profile"
      className="w-full bg-[#dbeafe] bg-gradient-to-b from-[#dbeafe] via-[#eff6ff] to-[#ffffff] text-[#0b1324] py-16 sm:py-24 md:py-28 scroll-mt-20"
    >
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-bold tracking-wider text-blue-600 uppercase mb-6 sm:mb-8"
        >
          Profile &amp; Strategy
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="flex flex-col space-y-7 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-[#0b1324] leading-tight overflow-hidden">
              <motion.span
                initial={{ y: '70%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block origin-left"
              >
                I&apos;m a Digital Marketing &amp; App Performance Manager crafting{' '}
                <span className="font-serif italic font-normal text-blue-600">
                  scalable growth.
                </span>
              </motion.span>
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed max-w-[62ch]"
            >
              {about.map((p, idx) => (
                <p key={idx}>{p.en}</p>
              ))}
            </motion.div>

            {/* 4 Metric Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 py-6 border-y border-slate-200">
              {metrics.map((m, idx) => (
                <motion.div
                  key={m.label.en}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <p className="font-display font-bold text-3xl sm:text-4xl text-[#0b1324] tracking-tight leading-none mb-2">
                    {m.value}
                  </p>
                  <p className="text-xs text-slate-500 leading-snug">
                    {m.label.en}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Core Competencies &amp; Skills
              </p>
              <ul className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li
                    key={s.en}
                    className="bg-white border border-slate-200 hover:border-blue-400 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition-colors"
                  >
                    {s.en}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Flat Background-Matched Campaign Inquiry Form */}
          <CampaignInquiryForm />
        </div>
      </div>
    </section>
  );
}
