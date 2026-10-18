'use client';

import { useState } from 'react';
import { images } from '@/constants/assets';

export default function Hero() {
  const { portrait } = images;
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[560px] sm:min-h-[600px] md:min-h-screen bg-[#08080a] text-white flex flex-col justify-between pb-0 overflow-x-clip"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] lg:w-[950px] xl:w-[1150px] h-[400px] lg:h-[600px] bg-gradient-to-r from-[#e63900] via-[#ff5500] to-[#ff7700] opacity-50 lg:opacity-60 blur-[130px] lg:blur-[170px] rounded-full -rotate-12" />
        <div className="absolute bottom-0 right-0 w-[450px] lg:w-[600px] h-[450px] lg:h-[600px] bg-[#ff4500] opacity-40 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[350px] h-[350px] bg-[#d93800] opacity-20 blur-[130px] rounded-full" />
      </div>

      <div className="w-[min(100%-2.5rem,1320px)] mx-auto flex-1 flex flex-col justify-start md:justify-center relative z-20 pt-24 sm:pt-28 md:pt-16 lg:pt-0 pb-6 md:py-12 pointer-events-auto">
        <div className="max-w-xl lg:max-w-2xl w-full">
          <div className="inline-flex items-center text-xs sm:text-sm font-semibold tracking-wider text-zinc-400 uppercase mb-3 sm:mb-5">
            <span>Digital Marketing Professional</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] font-bold font-display text-white tracking-tight leading-[1.08] mb-4 sm:mb-6">
            Hi, I&apos;m Anoop.<br />
            Building High-Growth<br />
            <span className="font-serif italic font-normal text-white">
              Marketing Experiences
            </span>
          </h1>

          <p className="text-zinc-300 sm:text-zinc-400 text-sm sm:text-base md:text-lg max-w-[46ch] leading-relaxed mb-6 sm:mb-8">
            I plan, run and measure digital campaigns for ambitious brands, blending strategy, performance, and steady customer growth.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            <a
              href="#contact"
              className="inline-flex items-center bg-white hover:bg-zinc-200 text-black px-6 sm:px-7 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-xl hover:scale-105 transition-all duration-200 whitespace-nowrap"
            >
              <span>Let&apos;s Build Together</span>
            </a>

            {submitted ? (
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2.5 rounded-full text-xs font-bold">
                <span>&check;</span>
                <span>Thank you! We&apos;ll be in touch.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
                className="flex items-center w-full sm:w-auto max-w-xs rounded-full bg-white p-1 shadow-lg"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email"
                  className="bg-transparent px-3 sm:px-4 py-1.5 text-xs sm:text-sm text-black outline-none flex-1 min-w-0 placeholder:text-zinc-400 font-medium"
                />
                <button
                  type="submit"
                  className="bg-[#ff4d15] hover:bg-[#ff3700] text-white px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 z-10 pointer-events-none select-none flex items-end justify-end leading-none overflow-hidden h-full max-h-screen w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait.src}
          alt={portrait.alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-[50vh] sm:h-[75vh] md:h-[88vh] lg:h-[95vh] xl:h-[98vh] max-h-screen w-auto max-w-[66vw] sm:max-w-[55vw] md:max-w-[48vw] lg:max-w-[48vw] object-contain object-right-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] filter contrast-[1.08] opacity-90 sm:opacity-100 transition-all duration-300 translate-x-6 sm:translate-x-8 md:translate-x-8 lg:translate-x-10 xl:translate-x-12"
        />
      </div>
    </section>
  );
}
