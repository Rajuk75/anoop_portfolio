import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Profile from '@/components/Profile';

// Lazy load below-the-fold sections using next/dynamic
const Work = dynamic(() => import('@/components/Work'));
const Performance = dynamic(() => import('@/components/Performance'));
const Market = dynamic(() => import('@/components/Market'));
const DigitalMarket = dynamic(() => import('@/components/DigitalMarket'));
const Footer = dynamic(() => import('@/components/Footer'));

export default function Page() {
  return (
    <>
      <main className="relative bg-[#08080a]">
        {/* Sticky Hero & Navbar Stage (Both stay pinned together as one unit) */}
        <div className="sticky top-0 z-0 w-full min-h-[560px] sm:min-h-[600px] md:min-h-screen relative">
          <Header />
          <Hero />
        </div>

        {/* Curtain Wrapper (Rounded top curve rolling over sticky hero) */}
        <div className="relative z-10 bg-[#08080a] rounded-t-3xl sm:rounded-t-[36px] overflow-hidden border-t border-white/10">
          <Profile />
          <Work />
          <Performance />
          <Market />
          <DigitalMarket />
        </div>
      </main>
      <Footer />
    </>
  );
}
