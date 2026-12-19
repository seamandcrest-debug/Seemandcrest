import { VARSITY_MENU } from './categories';

export const DESIGN = '/design-your-own/varsity-jackets';

export const MENUS = [
  { label: 'Varsity Jackets', href: '/varsity-jackets', items: VARSITY_MENU },
  {
    label: 'Other Styles',
    items: [
      ['Bomber Jackets', '/bomber-jackets'],
      ['Puffer Jackets', '/puffer-jackets'],
      ['Denim Jackets', '/denim-jackets'],
    ],
  },
  { label: 'Design Your Own', items: [['Letterman Jacket', DESIGN]] },
  { label: 'Bulk Orders', href: '/bulk-orders' },
  {
    label: 'Support',
    items: [
      ['Size Guide', '/size-guide'],
      ['Materials & Colors', '/materials-colors'],
      ['Embroidery & Patches', '/patches-embroidery'],
      ['How to Customize', '/how-to-customize'],
      ['FAQs', '/faqs'],
      ['Customer Reviews', '/reviews'],
      ['Photo Gallery', '/customer-photos'],
      ['Track Your Order', '/track-order'],
      ['Contact Us', '/contact-us'],
    ],
  },
];

export const menu = (label) => MENUS.find((m) => m.label === label);
