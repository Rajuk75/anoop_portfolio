import Image from 'next/image';
import { workContent } from '@/constants/content';
import { images } from '@/constants/assets';

export default function Work() {
  const { title, intro, items } = workContent;

  return (
    <section id="work" className="py-20 md:py-28 relative scroll-mt-20 bg-[#08080a] text-white">
      <div className="w-[min(100%-2.5rem,1320px)] mx-auto">
        {/* Top Full-Width Section Header */}
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-tight">
              {title.en}
            </h2>
          </div>
          <p className="text-zinc-400 text-sm sm:text-base max-w-[44ch] leading-relaxed">
            {intro.en}
          </p>
        </div>

        {/* Full-Width Grid: Maximum Card Width */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item) => {
            const img = images.work[item.image];
            return (
              <article
                key={item.title.en}
                className="relative overflow-hidden rounded-2xl bg-[#0f0f13] border border-white/10 group min-h-[400px] sm:min-h-[460px] flex flex-col justify-between p-6 sm:p-8 shadow-2xl hover:border-[#ff5500]/60 transition-all duration-500 cursor-pointer"
              >
                {/* Full-bleed Background Project Visual */}
                <div className="absolute inset-0 z-0 overflow-hidden bg-black">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-80 group-hover:opacity-45"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/65 to-black/30 z-0" />
                </div>

                {/* Bottom Content with Hover Reveal */}
                <div className="relative z-10 flex flex-col justify-end">
                  {/* Title (Always visible) */}
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-[#ff5500] transition-colors duration-300 leading-snug mb-2">
                    {item.title.en}
                  </h3>

                  {/* Hidden Text & Result that smoothly reveal on hover */}
                  <div className="max-h-0 sm:max-h-0 group-hover:max-h-56 transition-all duration-500 ease-in-out overflow-hidden opacity-0 group-hover:opacity-100">
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-2 pb-4">
                      {item.summary.en}
                    </p>

                    {/* Key Result Banner */}
                    <div className="inline-flex items-center bg-[#ff5500]/20 border border-[#ff5500]/40 text-white font-bold text-xs sm:text-sm px-3.5 py-1.5 rounded-lg shadow-sm">
                      <span>{item.result.en}</span>
                    </div>
                  </div>

                  {/* Subtitle hint when not hovered */}
                  <div className="group-hover:hidden transition-all duration-300 pt-2 flex items-center text-xs font-semibold text-zinc-400">
                    <span className="truncate">{item.result.en}</span>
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
