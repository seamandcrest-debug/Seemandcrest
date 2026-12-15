import './globals.css';
import { DEFS } from '../lib/defs';

const SITE = 'https://atelier7.com';

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'ATELIER 7 | Custom Varsity & Letterman Jackets',
    template: '%s | ATELIER 7',
  },
  description:
    'Design custom varsity and letterman jackets in melton wool and leather. Honest pricing, no fake discounts, made to order for schools, teams, and individuals. Ships worldwide.',
  keywords: [
    'custom varsity jacket',
    'letterman jacket',
    'custom letterman jacket',
    'wool leather varsity',
    'design your own varsity jacket',
    'school letterman jacket',
    'ATELIER 7',
  ],
  authors: [{ name: 'ATELIER 7' }],
  creator: 'ATELIER 7',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE,
    siteName: 'ATELIER 7',
    title: 'ATELIER 7 | Custom Varsity & Letterman Jackets',
    description:
      'Custom varsity and letterman jackets — wool, leather, and your colors. Design online. Made to order.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATELIER 7 | Custom Varsity & Letterman Jackets',
    description: 'Design a custom varsity jacket online. Melton wool, leather sleeves, honest pricing.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#f7f5f2' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div dangerouslySetInnerHTML={{ __html: DEFS }} />
        {children}
      </body>
    </html>
  );
}
