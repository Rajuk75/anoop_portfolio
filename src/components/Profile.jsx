'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { profileContent, performanceContent } from '@/constants/content';

export default function Profile() {
  const { about, skills } = profileContent;
  const { metrics } = performanceContent;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && contact) {
      setSubmitted(true);
    }
  };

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

          {/* Right Column: Clean White Inquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)]"
          >
            <h3 className="text-xl sm:text-2xl font-bold font-display text-[#0b1324] mb-2">
              Let&apos;s discuss your campaign.
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">
              Share your business or app growth goal and I&apos;ll get back to you with a roadmap.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-2">
                <p className="text-sm font-semibold text-emerald-900">Message Received</p>
                <p className="text-xs text-emerald-700">
                  Thank you, {name}. I&apos;ll reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setMessage('');
                  }}
                  className="mt-3 text-xs text-emerald-700 hover:text-emerald-900 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Email or WhatsApp Number
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@company.com or phone"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Project or Business Goal
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly tell me what you are looking to achieve..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-[#0b1324] placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0b1324] hover:bg-[#ff4d15] text-white font-semibold py-3 px-5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
