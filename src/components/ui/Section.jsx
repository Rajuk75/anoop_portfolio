import Bilingual from './Bilingual';

export default function Section({ id, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`py-20 md:py-28 relative scroll-mt-20 bg-[#08080a] text-white ${className}`}>
      <div className="w-[min(100%-2.5rem,1200px)] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(220px,0.32fr)_1fr] gap-10 lg:gap-16 items-start">
        <header className="lg:sticky lg:top-28">
          <Bilingual
            as="h2"
            text={title}
            className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-[1.05]"
          />
          {intro && (
            <Bilingual
              as="p"
              text={intro}
              className="mt-4 text-zinc-400 text-base sm:text-lg max-w-[28ch] leading-relaxed"
            />
          )}
        </header>
        <div className="min-w-0 w-full">{children}</div>
      </div>
    </section>
  );
}
