'use client';

import { useEffect, useState } from 'react';
import { nav } from '@/constants/content';
import Bilingual from './ui/Bilingual';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[999] px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-500 flex items-center justify-between gap-3 text-[#0b1324] ${
          scrolled
            ? 'max-w-5xl px-4 sm:px-6 py-2.5 rounded-full bg-white/85 backdrop-blur-xl border border-white/90 shadow-[0_10px_35px_rgba(15,23,42,0.08)]'
            : 'w-[min(100%-0.5rem,1320px)] px-2 sm:px-4 py-2.5 rounded-full bg-transparent'
        }`}
      >
        {/* Left: Mobile Hamburger + Desktop Nav */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="flex md:hidden flex-col justify-center items-center w-9 h-9 rounded-full bg-white/80 hover:bg-white border border-slate-200 text-[#0b1324] p-2 focus:outline-none transition-colors shadow-sm"
          >
            <span
              className={`block w-4 h-0.5 bg-[#0b1324] transition-transform duration-200 ${
                mobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
              }`}
            />
            <span
              className={`block w-4 h-0.5 bg-[#0b1324] transition-opacity duration-200 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block w-4 h-0.5 bg-[#0b1324] transition-transform duration-200 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'
              }`}
            />
          </button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link hover:text-[#0b1324] transition-colors"
              >
                <Bilingual text={item.label} />
              </a>
            ))}
          </nav>
        </div>

        {/* Right CTA */}
        <div className="flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-[#0b1324] hover:bg-[#ff4d15] text-white px-4 py-2 md:px-5 md:py-2 rounded-full text-[11px] md:text-xs font-bold uppercase tracking-wider shadow-sm hover:scale-105 transition-all duration-200"
          >
            <span>Connect</span>
          </a>
        </div>
      </div>

      {/* Mobile Menu Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden w-[min(100%-0.5rem,1320px)] mx-auto mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl p-4 shadow-2xl flex flex-col gap-1">
          <nav className="flex flex-col divide-y divide-slate-100">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-[#0b1324] hover:text-[#ff5500] transition-colors py-3"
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
