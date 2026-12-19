export const SITE = 'https://atelier7.com';
export const BRAND_NAME = 'ATELIER 7';

export const OG_IMAGE = {
  url: '/images/varsity-real.jpg',
  alt: 'Finished custom varsity jacket',
};

export function socialMeta(title, description, path) {
  const fullTitle = title.includes(BRAND_NAME) ? title : `${title} | ${BRAND_NAME}`;
  return {
    openGraph: {
      title: fullTitle,
      description,
      url: path === '/' ? SITE : `${SITE}${path}`,
      type: 'website',
      siteName: BRAND_NAME,
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
