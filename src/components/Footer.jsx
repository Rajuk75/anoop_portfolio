'use client';

import { useState } from 'react';
import { site, nav } from '@/constants/content';

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const marqueeItems = [
    { text: "Let's build", accent: 'together!' },
    { text: "Let's build", accent: 'together!' },
    { text: "Let's build", accent: 'together!' },
    { text: "Let's build", accent: 'together!' },
    { text: "Let's build", accent: 'together!' },
    { text: "Let's build", accent: 'together!' },
  ];

  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-[#e4f0ff] via-[#f2f7ff] to-[#ffffff] text-[#0b1324] overflow-hidden pt-10 sm:pt-14 pb-8"
    >
      {/* Scrolling Marquee Ticker */}
      <div className="w-full overflow-hidden border-b border-slate-200/80 pb-8 sm:pb-12 mb-12 sm:mb-16 select-none">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="text-xl sm:text-3xl font-light text-[#ff5500]">&reg;</span>
              <span className="font-display font-bold text-[#0b1324]">{item.text}</span>
              <span className="font-serif italic font-normal text-blue-600">{item.accent}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="w-[min(100%-2.5rem,1200px)] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-start">
        {/* Left Column */}
        <div className="flex flex-col justify-between space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-xl md:text-2xl text-[#0b1324]">
                Anoop
              </span>
              <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[#0b1324] leading-tight mb-4">
              Let&apos;s work <span className="font-serif italic font-normal text-blue-600">together!</span>
            </h2>

            <a
              href={`mailto:${site.email}`}
              className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-slate-600 hover:text-[#ff5500] transition-colors break-all block"
            >
              {site.email}
            </a>
          </div>

          {submitted ? (
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold">
              <span>&check;</span>
              <span>Thank you! We will get in touch soon.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubmitted(true);
              }}
              className="flex items-center max-w-sm rounded-full bg-white border border-slate-200 p-1 shadow-md"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                className="bg-transparent px-4 py-2 text-sm text-[#0b1324] outline-none flex-1 min-w-0 placeholder:text-slate-400 font-medium"
              />
              <button
                type="submit"
                className="bg-[#0b1324] hover:bg-[#ff4d15] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Send
              </button>
            </form>
          )}

          <div className="pt-2 text-xs text-slate-500 font-medium">
            <p>&copy; {new Date().getFullYear()} {site.name}</p>
          </div>
        </div>

        {/* Right Column: Numbered Nav Links */}
        <div className="flex flex-col justify-between space-y-8">
          <nav aria-label="Footer Navigation" className="divide-y divide-slate-200 border-y border-slate-200">
            {nav.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center justify-between py-3.5 text-sm font-semibold text-slate-700 hover:text-[#0b1324] hover:pl-2 transition-all group"
              >
                <span>{item.label.en}</span>
                <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
