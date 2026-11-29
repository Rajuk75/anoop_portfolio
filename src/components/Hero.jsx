'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { images } from '@/constants/assets';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { portrait } = images;
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Masked text reveal (camera_ui / Exoape style)
      gsap.fromTo(
        '.hero-eyebrow span',
        { y: '100%', rotate: 6 },
        {
          y: 0,
          rotate: 0,
          duration: 1.4,
          delay: 0.15,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.hero-heading span',
        { y: '100%', rotate: 8 },
        {
          y: 0,
          rotate: 0,
          duration: 1.8,
          stagger: 0.12,
          delay: 0.25,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.hero-para span',
        { y: '100%', rotate: 5 },
        {
          y: 0,
          rotate: 0,
          duration: 1.5,
          stagger: 0.1,
          delay: 0.55,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.hero-cta-row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          delay: 0.75,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        '.hero-portrait-img',
        { scale: 1.05, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.4,
          delay: 0.2,
          ease: 'power3.out',
        }
      );

      // Scroll parallax
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      tl.to(
        '.hero-text-container',
        {
          yPercent: -22,
        },
        0
      );

      tl.to(
        '.hero-portrait-img',
        {
          scale: 1.05,
          opacity: 0.75,
        },
        0
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative sm:min-h-screen bg-gradient-to-b from-[#dbeafe] via-[#eff6ff] to-[#ffffff] text-[#0b1324] flex flex-col justify-between pb-0 overflow-hidden"
    >
      {/* Subtle Bright Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] lg:w-[950px] xl:w-[1150px] h-[400px] lg:h-[600px] bg-gradient-to-r from-[#93c5fd]/40 via-[#bfdbfe]/50 to-[#fed7aa]/40 blur-[130px] lg:blur-[170px] rounded-full -rotate-12" />
      </div>

      {/* Main Content */}
      <div className="hero-text-container w-[min(100%-2.5rem,1320px)] mx-auto sm:flex-1 flex flex-col justify-start sm:justify-center relative z-20 pt-28 sm:pt-32 pb-4 sm:pb-16 pointer-events-auto">
        <div className="max-w-3xl w-full">
          {/* Eyebrow */}
          <div className="hero-eyebrow overflow-hidden mb-3 sm:mb-6">
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-sm font-bold tracking-widest text-blue-700 uppercase origin-left">
              <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
              Anoop Srivastav • App &amp; Growth Marketing
            </span>
          </div>

          {/* Giant Punchy Heading (camera_ui style) */}
          <div className="mb-5 sm:mb-8">
            {['Scale', 'Every', 'Campaign'].map((word, idx) => (
              <h1
                key={word}
                className={`hero-heading text-[3.1rem] sm:text-[clamp(4.5rem,9vw,8.25rem)] font-display font-bold tracking-tighter leading-[1.02] overflow-hidden ${
                  idx === 2 ? 'font-serif italic font-normal text-blue-600 pb-2' : 'text-[#0b1324]'
                }`}
              >
                <span className="block origin-left">{word}</span>
              </h1>
            ))}
          </div>

          {/* Punchy 2-line Copy with 8px gap */}
          <div className="space-y-2 max-w-[36ch] sm:max-w-[46ch] text-slate-700 text-xs sm:text-lg leading-relaxed mb-6 sm:mb-9">
            <p className="hero-para overflow-hidden">
              <span className="block origin-left">
                Turning ad spend into measurable app installs,
                <br className="sm:hidden" /> qualified leads, and 4.2x+ ROI.
              </span>
            </p>
            <p className="hero-para overflow-hidden">
              <span className="block origin-left">
                Built for ambitious brands ready to
                <br className="sm:hidden" /> dominate digital growth.
              </span>
            </p>
          </div>

          {/* CTA Button */}
          <div className="hero-cta-row flex items-center pt-1">
            <a
              href="#work"
              className="inline-flex items-center bg-[#ff4d15] hover:bg-[#0b1324] text-white px-6 sm:px-7 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#ff4d15]/25 hover:shadow-xl hover:shadow-[#0b1324]/25 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 whitespace-nowrap"
            >
              <span>Explore Work</span>
            </a>
          </div>
        </div>
      </div>

      {/* Original Right-Bottom Cutout Portrait */}
      <div className="relative sm:absolute right-0 bottom-0 z-10 pointer-events-none select-none flex items-end justify-end leading-none overflow-hidden sm:h-full sm:max-h-screen w-full -mt-64 sm:mt-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait.src}
          alt={portrait.alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="hero-portrait-img h-[44vh] sm:h-[75vh] md:h-[88vh] lg:h-[95vh] xl:h-[98vh] max-h-screen w-auto max-w-[78vw] sm:max-w-[55vw] md:max-w-[48vw] lg:max-w-[48vw] object-contain object-right-bottom drop-shadow-[0_25px_50px_rgba(15,23,42,0.22)] opacity-95 sm:opacity-100 transition-all duration-300 translate-x-6 sm:translate-x-8 md:translate-x-8 lg:translate-x-10 xl:translate-x-12"
        />
      </div>
    </section>
  );
}
