import { digitalMarketContent } from '@/constants/content';

export default function DigitalMarket() {
  const { title, intro, services } = digitalMarketContent;

  return (
    <section
      id="digital-market"
      className="relative w-full min-h-screen overflow-hidden bg-[#08080a] text-white py-24 sm:py-28 md:py-36 flex flex-col justify-center scroll-mt-20"
    >
      {/* Real Photography Background - Vivid and Clearly Visible */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/city-sunset.jpg"
          alt="Modern architectural technology skyline sunset"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="w-full h-full object-cover opacity-80"
        />
        {/* Balanced Dark Glass Tint to Keep Background Photo Rich & Vivid */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080a]/90 via-black/50 to-[#08080a]/90" />
        {/* Warm Golden Hour Ambient Glow behind cards */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] lg:w-[900px] h-[400px] bg-[#ff5500]/20 blur-[140px] rounded-full pointer-events-none" />
      </div>

      {/* Full Content Container */}
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto relative z-10">
        {/* Top Header */}
        <div className="mb-12 sm:mb-16 pb-8 border-b border-white/20 flex flex-col md:flex-row md:items-end justify-between gap-6 backdrop-blur-sm">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-tight drop-shadow-md">
              {title.en}
            </h2>
          </div>
          <p className="text-zinc-200 text-sm sm:text-base max-w-[44ch] leading-relaxed drop-shadow-sm font-medium">
            {intro.en}
          </p>
        </div>

        {/* 6 High-Contrast Glassmorphic Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((s) => {
            const channelList = s.channels.split(',').map((c) => c.trim());
            return (
              <article
                key={s.title.en}
                className="bg-[#0c0c14]/85 backdrop-blur-xl border border-white/20 hover:border-[#ff5500] hover:bg-[#0c0c14]/95 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.7)] hover:shadow-[0_25px_60px_rgba(255,85,0,0.25)] transition-all duration-300 group"
              >
                <div>
                  {/* Glowing Orange Card Top Accent Line */}
                  <div className="w-10 h-1 bg-[#ff5500] rounded-full mb-5 group-hover:w-16 transition-all duration-300 shadow-sm shadow-[#ff5500]/50" />

                  {/* Title & Arrow */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-xl font-bold font-display text-white group-hover:text-[#ff5500] transition-colors leading-snug">
                      {s.title.en}
                    </h3>
                    <span className="text-zinc-400 group-hover:text-[#ff5500] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-base font-bold">
                      ↗
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
                    {s.text.en}
                  </p>
                </div>

                {/* Platforms & Stack Tags */}
                <div className="mt-auto pt-4 border-t border-white/15">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2.5">
                    Platforms &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {channelList.map((ch) => (
                      <span
                        key={ch}
                        className="text-[11px] font-semibold text-zinc-100 bg-white/10 hover:bg-white/20 border border-white/20 rounded-md px-2.5 py-1 transition-colors"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
