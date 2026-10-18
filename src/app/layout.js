import { Bricolage_Grotesque, Manrope, Playfair_Display } from 'next/font/google';
import { site } from '@/constants/content';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-serif', style: ['italic', 'normal'], display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://anoopsrivastav.com'),
  title: {
    default: `${site.name} | ${site.role.en}`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    'Digital Marketing Professional',
    'Performance Marketing',
    'Campaign Strategy',
    'Growth Marketing',
    'Search Engine Optimization',
    'Social Media Ads',
    'ROI Growth',
    'Anoop Srivastav',
    'Digital Marketing India',
  ],
  authors: [{ name: site.name, url: 'https://anoopsrivastav.com' }],
  creator: site.name,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: `${site.name} | ${site.role.en}`,
    description: site.metaDescription,
    url: 'https://anoopsrivastav.com',
    siteName: `${site.name} Portfolio`,
    images: [
      {
        url: '/assets/images/city-sunset.jpg',
        width: 1200,
        height: 675,
        alt: `${site.name} - ${site.role.en}`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.role.en}`,
    description: site.metaDescription,
    images: ['/assets/images/city-sunset.jpg'],
    creator: '@anoopsrivastav',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
