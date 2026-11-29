import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Profile from '@/components/Profile';
import SmoothScroll from '@/components/SmoothScroll';

const Work = dynamic(() => import('@/components/Work'));
const Performance = dynamic(() => import('@/components/Performance'));
const Market = dynamic(() => import('@/components/Market'));
const Footer = dynamic(() => import('@/components/Footer'));

export default function Page() {
  return (
    <SmoothScroll>
      <Header />
      <main className="relative bg-[#f4f8ff] overflow-x-clip">
        <Hero />
        <Profile />
        <Work />
        <Performance />
        <Market />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
