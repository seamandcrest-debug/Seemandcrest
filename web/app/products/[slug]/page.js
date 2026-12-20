import { notFound } from 'next/navigation';
import Nav from '../../../components/Nav';
import Footer from '../../../components/Footer';
import Reveal from '../../../components/Reveal';
import ProductView from '../../../components/ProductView';
import { allProductSlugs, findProduct, productFromLive } from '../../../lib/products';
import { fetchProduct } from '../../../lib/api';
import { socialMeta } from '../../../lib/seo';

async function loadProduct(slug) {
  try {
    const live = await fetchProduct(slug);
    if (live === null) return null;
    return productFromLive(live);
  } catch {
    return findProduct(slug);
  }
}

export const dynamicParams = true;
export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return allProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) return {};
  const title = product.name;
  const description = `${product.name} — ${product.material} in ${product.colorName}. Made to order from $${product.price}. Sizes XS–6XL.`;
  return {
    title,
    description,
    alternates: { canonical: `/products/${slug}` },
    ...socialMeta(title, description, `/products/${slug}`),
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) notFound();

  const crumbs = [
    ['Home', '/'],
    ...(product.parent ? [[product.parent.name, product.parent.href]] : []),
    [product.categoryName, product.categoryHref],
    [product.name, `/products/${slug}`],
  ];

  return (
    <>
      <Nav current={product.categoryHref} />
      <main id="top" className="pp-page">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map(([name, href], i) => (
                i === crumbs.length - 1
                  ? <li key={href} aria-current="page">{name}</li>
                  : <li key={href}><a href={href}>{name}</a></li>
              ))}
            </ol>
          </nav>
        </div>
        <ProductView product={product} />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
