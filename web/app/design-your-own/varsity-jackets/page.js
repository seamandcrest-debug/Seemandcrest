import Nav from '../../../components/Nav';
import Footer from '../../../components/Footer';
import DesignLab from '../../../components/DesignLab';
import Reveal from '../../../components/Reveal';
import { BRAND } from '../../../lib/jacket';

const SITE = 'https://atelier7.com';
const PATH = '/design-your-own/varsity-jackets';
const URL = `${SITE}${PATH}`;

export const metadata = {
  title: 'Design Your Own Varsity Jacket',
  description:
    'Design a custom varsity or letterman jacket online. Melton wool, leather sleeves, live preview, honest pricing — no fake discounts. Made to order.',
  keywords: [
    'design your own varsity jacket',
    'custom letterman jacket builder',
    'varsity jacket design lab',
    'custom wool leather varsity',
    'letterman jacket online',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: 'Design Your Own Varsity Jacket | ATELIER 7',
    description:
      'Live varsity design lab — materials, colours, patches, size, and checkout. Honest prices.',
    url: URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Design Your Own Varsity Jacket | ATELIER 7',
    description: 'Locked varsity design lab with live preview and honest totals.',
  },
};

const LAB_JSON = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: 'Design Your Own Varsity Jacket',
      description:
        'Interactive varsity and letterman jacket design lab with live preview and honest pricing.',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@type': 'Thing', name: 'Custom varsity jacket' },
    },
    {
      '@type': 'HowTo',
      name: 'How to design a letterman jacket online',
      description: `Use the ${BRAND} varsity design lab to configure materials, colours, patches, and size.`,
      step: [
        { '@type': 'HowToStep', name: 'Pick a varsity build', text: 'Choose wool & leather, vegan, heritage, or retro collar.' },
        { '@type': 'HowToStep', name: 'Set materials and colour', text: 'Select leather type, body colour, hardware, and lining.' },
        { '@type': 'HowToStep', name: 'Add names and patches', text: 'Add monogram, patches, and details with live preview.' },
        { '@type': 'HowToStep', name: 'Size and order', text: 'Choose size or custom measure, then place your order.' },
      ],
      totalTime: 'PT15M',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is this only for varsity jackets?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. The lab is locked to varsity and letterman styles so every control stays relevant.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does a custom varsity jacket cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The running total updates live as you configure materials and details. Base builds typically start around $219–$359 depending on leather.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you use fake sale prices?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. ATELIER 7 shows honest live totals with a price breakdown — no crossed-out discount theatre.',
          },
        },
      ],
    },
  ],
};

export default async function VarsityDesignPage({ searchParams }) {
  const sp = await searchParams;
  const start = typeof sp?.start === 'string' ? sp.start : undefined;
  const type = typeof sp?.type === 'string' ? sp.type : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LAB_JSON) }}
      />
      <Nav variant="lab" />
      <main id="top">
        <DesignLab start={start} type={type} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
