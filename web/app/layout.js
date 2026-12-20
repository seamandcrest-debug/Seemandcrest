import './globals.css';
import { DEFS } from '../lib/defs';
import WhatsAppButton from '../components/WhatsAppButton';
import CartBoot from '../components/CartBoot';
import { SITE, socialMeta } from '../lib/seo';

const HOME_TITLE = 'ATELIER 7 | Custom Varsity & Letterman Jackets';
const HOME_DESCRIPTION =
  'Design custom varsity and letterman jackets in melton wool and leather. Honest pricing, no fake discounts, made to order for schools, teams, and individuals. Ships worldwide.';

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: HOME_TITLE,
    template: '%s | ATELIER 7',
  },
  description: HOME_DESCRIPTION,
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
  icons: { icon: '/images/logo.png', apple: '/images/logo.png' },
  ...socialMeta(HOME_TITLE, 'Custom varsity and letterman jackets — wool, leather, and your colors. Design online. Made to order.', '/'),
  twitter: {
    ...socialMeta(HOME_TITLE, 'Design a custom varsity jacket online. Melton wool, leather sleeves, honest pricing.', '/').twitter,
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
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
        <CartBoot />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
