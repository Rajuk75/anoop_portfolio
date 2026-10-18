'use client';

import { useState } from 'react';
import { site, nav } from '@/constants/content';

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const marqueeItems = [
    { text: "Let's build", accent: "together!" },
    { text: "Let's build", accent: "together!" },
    { text: "Let's build", accent: "together!" },
    { text: "Let's build", accent: "together!" },
    { text: "Let's build", accent: "together!" },
    { text: "Let's build", accent: "together!" },
  ];

  return (
    <footer id="contact" className="relative bg-[#08080a] text-white overflow-hidden border-t border-white/10 pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* 1. Scrolling Marquee Ticker (Reference Image 1) */}
      <div className="w-full overflow-hidden border-b border-white/10 pb-8 sm:pb-12 mb-12 sm:mb-16 select-none">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white/90">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="text-xl sm:text-3xl font-light text-[#ff5500]">&reg;</span>
              <span className="font-display font-bold text-white">{item.text}</span>
              <span className="font-serif italic font-normal text-white/80">{item.accent}</span>
            </div>
          ))}
        </div>
      </div>


      {/* 2. Main Footer Content */}
      <div className="w-[min(100%-2.5rem,1200px)] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-start">
        {/* Left Column */}
        <div className="flex flex-col justify-between space-y-8">
          <div>
            {/* Brand */}
            <div className="flex items-center mb-6">
              <span className="font-display font-bold text-xl md:text-2xl text-white">Anoop</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-4">
              Let&apos;s work <span className="font-serif italic font-normal">together!</span>
            </h2>

            {/* Big Email Link */}
            <a
              href={`mailto:${site.email}`}
              className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-zinc-300 hover:text-[#ff5500] transition-colors break-all block"
            >
              {site.email}
            </a>
          </div>

          {/* Email Subscription Pill (Reference Style) */}
            {submitted ? (
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-full text-xs font-bold">
                <span>&check;</span>
                <span>Thank you! We will get in touch soon.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
                className="flex items-center max-w-sm rounded-full bg-white p-1 shadow-lg"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email"
                  className="bg-transparent px-4 py-2 text-sm text-black outline-none flex-1 placeholder:text-zinc-400 font-medium"
                />
                <button
                  type="submit"
                  className="bg-[#ff4d15] hover:bg-[#ff3700] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Send
                </button>
              </form>
            )}

          {/* Shortened Copyright */}
          <div className="pt-2 text-xs text-zinc-500 font-medium">
            <p>&copy; {new Date().getFullYear()} {site.name}</p>
          </div>
        </div>

        {/* Right Column: Numbered Nav Links */}
        <div className="flex flex-col justify-between space-y-8">
          {/* Quick Links with Dividers and Numbers */}
          <nav aria-label="Footer Navigation" className="divide-y divide-white/10 border-y border-white/10">
            {nav.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center justify-between py-3.5 text-sm font-semibold text-zinc-300 hover:text-white hover:pl-2 transition-all group"
              >
                <span>{item.label.en}</span>
                <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Large Background Watermark Typography */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none overflow-hidden z-0 leading-none"
      >
        <span className="block font-display font-black text-[11vw] sm:text-[12.5vw] lg:text-[13vw] tracking-tighter text-white/[0.04] uppercase whitespace-nowrap translate-y-2 sm:translate-y-4">
          ANOOP SRIVASTAV
        </span>
      </div>
    </footer>
  );
}
