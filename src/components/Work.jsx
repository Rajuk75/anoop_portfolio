'use client';

import { useEffect, useRef } from 'react';
import gsap, { Expo } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { workContent } from '@/constants/content';
import { images } from '@/constants/assets';

gsap.registerPlugin(ScrollTrigger);

const floatingGalleryItems = [
  {
    src: './assets/images/beach.jpg',
    label: 'Retail Chain • 3.4x Orders',
    pos: 'right-[74%] top-[6%] w-[44%] sm:w-[48%]',
  },
  {
    src: './assets/images/airplane-window.jpg',
    label: 'Education • 2,400 Leads',
    pos: '-right-[54%] top-[2%] w-[42%] sm:w-[46%]',
  },
  {
    src: './assets/images/city-sunset.jpg',
    label: 'D2C Brand • 4.2x ROAS',
    pos: 'right-[78%] top-[62%] w-[46%] sm:w-[52%]',
  },
  {
    src: './assets/images/beach.jpg',
    label: 'App UA & Retention',
    pos: '-right-[58%] top-[58%] w-[44%] sm:w-[50%]',
  },
  {
    src: './assets/images/airplane-window.jpg',
    label: 'Performance Ads • 60% Lower CPL',
    pos: 'right-[20%] -top-[36%] w-[36%] sm:w-[40%]',
  },
  {
    src: './assets/images/city-sunset.jpg',
    label: 'Scale & Growth Strategy',
    pos: '-right-[20%] top-[88%] w-[38%] sm:w-[42%]',
  },
  {
    src: './assets/images/city-sunset.jpg',
    label: 'Omni-Channel Reach',
    pos: 'right-[120%] top-[32%] w-[38%] sm:w-[44%]',
  },
  {
    src: './assets/images/beach.jpg',
    label: 'Creative Testing Sprints',
    pos: '-right-[112%] top-[28%] w-[38%] sm:w-[44%]',
  },
  {
    src: './assets/images/airplane-window.jpg',
    label: 'Conversion Funnels',
    pos: 'right-[110%] top-[-18%] w-[34%] sm:w-[38%]',
  },
  {
    src: './assets/images/beach.jpg',
    label: 'Full-Funnel Analytics',
    pos: '-right-[108%] top-[80%] w-[36%] sm:w-[40%]',
  },
];

export default function Work() {
  const { title, intro, items } = workContent;
  const galleryRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.anoop-gallery-stage',
          start: 'top 50%',
          end: 'top -120%',
          scrub: 0.35,
        },
        defaults: {
          ease: Expo.easeOut,
        },
      });

      tl.fromTo(
        '.anoop-gallery-center',
        { scale: 0.9 },
        { scale: 1.08 },
        'spread'
      )
        .fromTo(
          '.anoop-gallery-item:nth-child(1)',
          { x: '15%', y: '15%', scale: 0.85 },
          { x: '-125%', y: '-70%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(2)',
          { x: '-15%', y: '15%', scale: 0.85 },
          { x: '125%', y: '-65%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(3)',
          { x: '15%', y: '-15%', scale: 0.85 },
          { x: '-130%', y: '55%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(4)',
          { x: '-15%', y: '-15%', scale: 0.85 },
          { x: '130%', y: '60%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(5)',
          { y: '20%', scale: 0.85 },
          { x: '-35%', y: '-95%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(6)',
          { y: '-20%', scale: 0.85 },
          { x: '35%', y: '85%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(7)',
          { x: '25%', scale: 0.8 },
          { x: '-145%', y: '-5%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(8)',
          { x: '-25%', scale: 0.8 },
          { x: '145%', y: '-5%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(9)',
          { x: '20%', y: '20%', scale: 0.8 },
          { x: '-135%', y: '-85%', scale: 1 },
          'spread'
        )
        .fromTo(
          '.anoop-gallery-item:nth-child(10)',
          { x: '-20%', y: '-20%', scale: 0.8 },
          { x: '135%', y: '80%', scale: 1 },
          'spread'
        );
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={galleryRef}
      id="work"
      className="relative scroll-mt-20 bg-white text-[#0b1324] py-20 sm:py-28 overflow-hidden"
    >
      {/* Top Section Header */}
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-2">
            Campaign Gallery
          </span>
          <motion.h2
            initial={{ y: '70%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-[#0b1324] leading-tight"
          >
            {title.en}
          </motion.h2>
        </div>
        <p className="text-slate-600 text-sm sm:text-base max-w-[44ch] leading-relaxed">
          {intro.en}
        </p>
      </div>

      {/* Square Floating Parallax Gallery */}
      <div className="anoop-gallery-stage w-full h-[85vh] sm:h-[130vh] flex items-center justify-center overflow-hidden">
        <div className="relative w-[46vw] sm:w-[24vw] max-w-[380px] aspect-square">
          {floatingGalleryItems.map((item, index) => (
            <div
              key={index}
              className={`anoop-gallery-item absolute aspect-square ${item.pos} rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-100`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="h-full w-full object-cover"
                src={item.src}
                alt={item.label}
              />
            </div>
          ))}

          {/* Center Square Showcase Image */}
          <div className="anoop-gallery-center relative z-10 h-full w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="h-full w-full object-cover"
              src={images.work.ecommerce.src}
              alt={images.work.ecommerce.alt}
            />
          </div>
        </div>
      </div>

      {/* Clean Case Study Highlights Strip Below Gallery */}
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <motion.div
            key={item.title.en}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-6 hover:border-blue-400 transition-colors"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
              {item.client.en}
            </span>
            <h3 className="text-lg font-bold font-display text-[#0b1324] mt-1.5 mb-2">
              {item.title.en}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {item.summary.en}
            </p>
            <span className="inline-block text-xs font-bold text-[#ff5500] bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
              {item.result.en}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
