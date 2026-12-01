'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioGalleryData } from '@/constants/content';

gsap.registerPlugin(ScrollTrigger);

function CardIcon({ type }) {
  const cls = 'w-5 h-5 stroke-[2]';
  switch (type) {
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'target':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'link':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'trend':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 7 13.5 15.5 8.5 10.5 2 17" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7h6v6" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <polygon strokeLinecap="round" strokeLinejoin="round" points="12 2 2 7 12 12 22 7 12 2" />
          <polyline strokeLinecap="round" strokeLinejoin="round" points="2 12 12 17 22 12" />
          <polyline strokeLinecap="round" strokeLinejoin="round" points="2 17 12 22 22 17" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={cls}>
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <line x1="10" y1="18" x2="14" y2="18" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function WorkGallery() {
  const sectionRef = useRef(null);
  const { centerCard, cards, tools, expertise } = portfolioGalleryData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = [
        { sel: '.anoop-gal-0', x: '-106%', y: '-106%' },
        { sel: '.anoop-gal-1', x: '0%', y: '-106%' },
        { sel: '.anoop-gal-2', x: '106%', y: '-106%' },
        { sel: '.anoop-gal-3', x: '-106%', y: '0%' },
        { sel: '.anoop-gal-4', x: '106%', y: '0%' },
        { sel: '.anoop-gal-5', x: '-106%', y: '106%' },
        { sel: '.anoop-gal-6', x: '0%', y: '106%' },
        { sel: '.anoop-gal-7', x: '106%', y: '106%' },
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.anoop-3x3-stage',
          start: 'top 95%',
          end: 'center 52%',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'none' },
      });

      tl.fromTo('.anoop-gal-center', { scale: 0.94 }, { scale: 1 }, 'spread');

      targets.forEach(({ sel, x, y }) => {
        tl.fromTo(
          sel,
          { x: '0%', y: '0%', scale: 0.85, opacity: 0.25 },
          { x, y, scale: 1, opacity: 1 },
          'spread'
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="w-full">
      {/* Section Heading */}
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto mb-6 sm:mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-1">
            Projects &amp; Brand Impact
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-black text-[#0b1324]">
            Key Campaigns, Brands &amp; Ownership
          </h3>
        </div>
      </div>

      {/* Desktop / Tablet: Flat Pastel 3x3 Expanding Grid (tall stage so top row stays below navbar) */}
      <div className="anoop-3x3-stage hidden sm:flex w-full h-[740px] lg:h-[810px] pt-12 items-center justify-center overflow-hidden px-4">
        <div className="relative w-[29vw] max-w-[390px] h-[212px] lg:h-[230px]">
          {cards.map((card, idx) => (
            <div
              key={card.title}
              className={`anoop-gal-${idx} absolute inset-0 rounded-2xl ${card.bg} p-5 lg:p-6 flex flex-col justify-between z-10 will-change-transform`}
            >
              {/* Top: Title + Corner Icon */}
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-display text-base lg:text-[1.1rem] font-black text-[#1B1D36] leading-snug pr-1">
                    {card.title}
                  </h4>
                  <div className={`h-10 w-10 shrink-0 rounded-xl ${card.panelBg} flex items-center justify-center`}>
                    <CardIcon type={card.iconType} />
                  </div>
                </div>

                {/* Description right below title (no empty middle gap) */}
                <p className="mt-2.5 text-xs lg:text-[13.5px] font-medium leading-relaxed text-[#4b4d63] line-clamp-4">
                  {card.desc}
                </p>
              </div>

              {card.brands && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {card.brands.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-bold text-[#1B1D36]"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Center Highlight Card */}
          <div className="anoop-gal-center relative z-20 h-full w-full rounded-2xl bg-[#16192C] text-white p-5 lg:p-6 flex flex-col justify-between will-change-transform">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-display text-lg lg:text-xl font-black leading-snug text-white pr-1">
                  {centerCard.title}
                </h4>
                <div className="h-10 w-10 shrink-0 rounded-xl bg-white/10 text-orange-400 flex items-center justify-center">
                  <CardIcon type="trend" />
                </div>
              </div>
              <p className="mt-2.5 text-xs lg:text-[13.5px] text-slate-300 leading-relaxed line-clamp-3">
                {centerCard.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {centerCard.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold text-white"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Sticky Stacking Cards (each card slides up from below and sticks over the previous) */}
      <div className="sm:hidden w-[min(100%-2.5rem,1320px)] mx-auto flex flex-col gap-5 pb-4">
        {[
          { ...centerCard, isCenter: true },
          ...cards,
        ].map((card, idx) => (
          <div
            key={card.title}
            style={{
              top: `calc(76px + ${idx * 8}px)`,
              zIndex: idx + 1,
            }}
            className={`sticky rounded-2xl p-5 min-h-[210px] flex flex-col justify-between border shadow-[0_-8px_24px_-10px_rgba(15,23,42,0.12)] ${
              card.isCenter
                ? 'bg-[#16192C] text-white border-white/10'
                : `${card.bg} border-black/5`
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <h4
                  className={`font-display text-base font-black leading-snug ${
                    card.isCenter ? 'text-white' : 'text-[#1B1D36]'
                  }`}
                >
                  {card.title}
                </h4>
                <div
                  className={`h-9 w-9 shrink-0 rounded-xl flex items-center justify-center ${
                    card.isCenter ? 'bg-white/10 text-orange-400' : card.panelBg
                  }`}
                >
                  <CardIcon type={card.isCenter ? 'trend' : card.iconType} />
                </div>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  card.isCenter ? 'text-slate-300' : 'font-medium text-[#4b4d63]'
                }`}
              >
                {card.desc}
              </p>
            </div>

            {card.badges && (
              <div className="flex flex-wrap gap-1.5 pt-3">
                {card.badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold text-white"
                  >
                    {b}
                  </span>
                ))}
              </div>
            )}

            {card.brands && (
              <div className="flex flex-wrap gap-1.5 pt-3">
                {card.brands.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-bold text-[#1B1D36]"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Strip: Platforms/Tools & Core Skills */}
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 block mb-3">
            Platforms &amp; Tools
          </span>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs font-bold text-[#0b1324]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#ff5500] block mb-3">
            Core Expertise &amp; Management
          </span>
          <div className="flex flex-wrap gap-2">
            {expertise.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-orange-50 border border-orange-200 px-3.5 py-1.5 text-xs font-bold text-[#9A3412]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
