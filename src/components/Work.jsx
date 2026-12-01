'use client';

import { motion } from 'framer-motion';
import { workContent } from '@/constants/content';
import WorkGallery from './WorkGallery';

const careerSteps = [
  {
    step: '01',
    period: 'Feb 2024 – July 2025',
    location: 'Lucknow, India',
    company: 'XeLoop Media Pvt. Ltd.',
    role: 'Ad Operations & Mobile Performance Executive',
    metric: 'Media Buying & ROI',
    points: [
      'Executed and managed media buying campaigns to meet performance goals.',
      'Handled client communications for both Advertisers and Publishers, ensuring smooth collaboration.',
      'Optimized daily, monthly, and yearly revenue performance, maintaining profitability across campaigns.',
      'Conducted market research and implemented quality assurance to improve campaign effectiveness.',
    ],
    image: './assets/images/xeloop-logo.png',
    isLogo: true,
    bg: 'bg-[#E7D8FF] border-[#9F7AEA]',
    divider: 'border-[#9F7AEA]/60',
    pill: 'bg-white/85 text-[#5B21B6]',
  },
  {
    step: '02',
    period: '1 Sep 2025 – Present',
    location: 'Noida, Uttar Pradesh, India',
    company: 'GreenRootz Media',
    role: 'Performance & Affiliate Marketing',
    metric: 'PPC, Affiliate & Growth',
    points: [
      'Managed PPC and performance marketing campaigns across Google Ads and Meta Ads.',
      'Executed affiliate marketing, social media, content, and email marketing initiatives.',
      'Collaborated on full-funnel digital growth strategies for diverse client verticals.',
    ],
    image: './assets/images/greenrootz-logo.png',
    isLogo: true,
    bg: 'bg-[#FFE6D1] border-[#F97316]',
    divider: 'border-[#F97316]/50',
    pill: 'bg-white/85 text-[#9A3412]',
  },
];

export default function Work() {
  const { title, intro } = workContent;

  return (
    <section
      id="work"
      className="relative scroll-mt-20 bg-white text-[#0b1324] py-20 sm:py-28 overflow-x-clip"
    >
      {/* Top Section Header */}
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto mb-12 sm:mb-16 pb-8 border-b border-slate-200">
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
      </div>

      {/* Sticky Stacking Experience Cards (Right Below Work Line) */}
      <div className="w-[min(100%-2.5rem,1150px)] mx-auto mb-16 sm:mb-24">
        <div className="flex items-center justify-between mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Experience &amp; Career Journey
          </span>
        </div>

        <div className="flex flex-col gap-8 sm:gap-10 pb-8">
          {careerSteps.map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={item.step}
                style={{
                  top: `calc(5.75rem + ${idx * 24}px)`,
                  zIndex: idx + 1,
                }}
                className={`sticky group rounded-3xl border-2 border-dashed ${item.bg} p-5 sm:p-7 lg:p-8 shadow-[0_14px_40px_rgba(27,29,54,0.08)]`}
              >
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1.2fr] items-stretch gap-5 sm:gap-7 lg:gap-9">
                  {/* Photo / Logo (flat, blended into pastel card with no elevation) */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl ${
                      item.isLogo ? 'p-6 sm:p-8' : ''
                    } ${isEven ? 'md:order-3' : 'md:order-1'}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.company}
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        item.isLogo
                          ? 'object-contain mix-blend-multiply'
                          : 'object-cover'
                      }`}
                    />
                  </div>

                  {/* Center: Vertical Dashed Divider */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block md:order-2 border-l-2 border-dashed ${item.divider}`}
                  />

                  {/* Text: Company + Period + Metric + Role + Summary */}
                  <div
                    className={`flex flex-col justify-center py-2 ${
                      isEven ? 'md:order-1' : 'md:order-3'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-700">
                        {item.period} &bull; {item.location}
                      </span>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-extrabold ${item.pill}`}>
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      {item.company}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
                      {item.role}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs sm:text-sm font-medium leading-relaxed text-slate-700 max-w-xl list-disc pl-4">
                      {item.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reusable 3x3 Expanding Projects, Brands & Skills Gallery */}
      <WorkGallery />
    </section>
  );
}
