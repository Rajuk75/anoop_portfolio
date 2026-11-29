'use client';

import { motion } from 'framer-motion';
import { marketContent } from '@/constants/content';
import Section from './ui/Section';

export default function Market() {
  const { title, intro, items } = marketContent;

  return (
    <Section id="market" title={title} intro={intro}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <motion.article
            key={item.title.en}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-[#0f0f13] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:shadow-2xl hover:border-[#ff5500]/50 transition-all duration-300 group"
          >
            <div>
              <span className="font-display font-black text-4xl text-white/15 group-hover:text-[#ff5500]/30 transition-colors block mb-4">
                0{idx + 1}
              </span>
              <h3 className="text-xl font-bold font-display text-white group-hover:text-[#ff5500] transition-colors mb-3 leading-snug">
                {item.title.en}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {item.text.en}
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center text-xs font-bold uppercase tracking-wider text-[#ff5500]">
              <span>Strategic Pillar</span>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
