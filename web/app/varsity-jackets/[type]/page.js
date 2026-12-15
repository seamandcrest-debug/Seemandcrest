import { notFound } from 'next/navigation';
import CategoryPage, { categoryMetadata } from '../../../components/CategoryPage';
import { CATEGORIES, VARSITY_TYPE_SLUGS } from '../../../lib/categories';

export const dynamicParams = false;

export function generateStaticParams() {
  return VARSITY_TYPE_SLUGS.map((type) => ({ type }));
}

export async function generateMetadata({ params }) {
  const { type } = await params;
  return categoryMetadata(`varsity-jackets/${type}`);
}

export default async function VarsityTypePage({ params }) {
  const { type } = await params;
  const slug = `varsity-jackets/${type}`;
  if (!CATEGORIES[slug]) notFound();
  return <CategoryPage slug={slug} />;
}
