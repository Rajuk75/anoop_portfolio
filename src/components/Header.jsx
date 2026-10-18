'use client';

import { useState } from 'react';
import { nav } from '@/constants/content';
import Bilingual from './ui/Bilingual';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-40 bg-transparent py-4 md:py-6">
      <div className="w-[min(100%-2rem,1320px)] mx-auto flex items-center justify-between gap-3">
        {/* Mobile 3-Bar Hamburger Button (Placed on left in mobile view) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="flex md:hidden flex-col justify-center items-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white p-2 focus:outline-none transition-colors"
        >
          <span
            className={`block w-4 h-0.5 bg-white transition-transform duration-200 ${
              mobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
            }`}
          />
          <span
            className={`block w-4 h-0.5 bg-white transition-opacity duration-200 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-4 h-0.5 bg-white transition-transform duration-200 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'
            }`}
          />
        </button>

        {/* Desktop Center Clean Text Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="hover:text-white transition-colors"
            >
              <Bilingual text={item.label} />
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-[#ff4d15] hover:bg-[#ff3b00] text-white px-4 py-1.5 md:px-5 md:py-2.5 rounded-full text-[11px] md:text-xs font-bold uppercase tracking-wider shadow-md shadow-[#ff4d15]/20 hover:scale-105 transition-all duration-200"
          >
            <span>Connect</span>
          </a>
        </div>
      </div>

      {/* Mobile Menu Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden w-[min(100%-2rem,1320px)] mx-auto mt-2 bg-[#0c0c14]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl flex flex-col gap-3">
          <nav className="flex flex-col divide-y divide-white/10">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-zinc-200 hover:text-[#ff5500] transition-colors py-2.5"
              >
                <Bilingual text={item.label} />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
