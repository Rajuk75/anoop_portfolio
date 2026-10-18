'use client';

import { useState } from 'react';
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
      className="w-full min-h-screen bg-[#08080a] text-white py-10 sm:py-20 md:py-28 lg:py-32 scroll-mt-20 flex flex-col justify-start md:justify-center"
    >
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto">
        {/* Top Eyebrow */}
        <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase mb-8">
          Profile &amp; Strategy
        </div>

        {/* 2-Column Minimal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative, Metrics & Skills */}
          <div className="flex flex-col space-y-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-white leading-tight">
              I&apos;m a Digital Marketing Professional crafting meaningful{' '}
              <span className="font-serif italic font-normal text-white">
                growth experiences.
              </span>
            </h2>

            <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed max-w-[62ch]">
              {about.map((p, idx) => (
                <p key={idx}>{p.en}</p>
              ))}
            </div>

            {/* 4 Metric Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-white/10">
              {metrics.map((m) => (
                <div key={m.label.en}>
                  <p className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-none mb-2">
                    {m.value}
                  </p>
                  <p className="text-xs text-zinc-400 leading-snug">
                    {m.label.en}
                  </p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                Core Competencies &amp; Skills
              </p>
              <ul className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li
                    key={s.en}
                    className="bg-white/[0.04] border border-white/10 rounded-full px-3.5 py-1.5 text-xs text-zinc-300"
                  >
                    {s.en}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Clean Minimal Contact Form */}
          <div className="bg-[#0f0f13] border border-white/10 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">
              Let&apos;s discuss your campaign.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
              Share your business goal and I&apos;ll get back to you with a roadmap.
            </p>

            {submitted ? (
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 text-center space-y-2">
                <p className="text-sm font-semibold text-white">Message Received</p>
                <p className="text-xs text-zinc-400">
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
                  className="mt-3 text-xs text-zinc-400 hover:text-white underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-[#141419] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Email or WhatsApp Number
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="email@company.com or phone"
                    className="w-full bg-[#141419] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Project or Business Goal
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly tell me what you are looking to achieve..."
                    className="w-full bg-[#141419] border border-white/10 rounded-lg p-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-3 px-5 rounded-lg text-xs uppercase tracking-wider transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
