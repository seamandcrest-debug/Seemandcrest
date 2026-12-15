import CategoryPage, { categoryMetadata } from '../../components/CategoryPage';

export const metadata = categoryMetadata('denim-jackets');

export default function DenimJacketsPage() {
  return <CategoryPage slug="denim-jackets" />;
}
