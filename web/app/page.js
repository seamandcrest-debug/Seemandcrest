import './home-glass.css';
import AnnounceBar from '../components/AnnounceBar';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import TrustStrip from '../components/TrustStrip';
import BrandStrip from '../components/BrandStrip';
import Products from '../components/Products';
import Trust from '../components/Trust';
import PromiseStrip from '../components/PromiseStrip';
import Reviews from '../components/Reviews';
import CustomerCreations from '../components/CustomerCreations';
import HowItWorks from '../components/HowItWorks';
import ProductDev from '../components/ProductDev';
import Materials from '../components/Materials';
import ProcessPath from '../components/ProcessPath';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import JsonLd from '../components/JsonLd';
import { socialMeta } from '../lib/seo';

const HOME_TITLE = 'Custom Varsity & Letterman Jackets';
const HOME_DESCRIPTION =
  'Design a custom varsity or letterman jacket online. Melton wool, leather sleeves, proof before production, and worldwide shipping. Made to order from $179.';

export const metadata = {
  title: { absolute: 'ATELIER 7 | Custom Varsity & Letterman Jackets' },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  ...socialMeta(HOME_TITLE, HOME_DESCRIPTION, '/'),
};

export default function Home() {
  return (
    <div className="home-glass">
      <div className="wash" aria-hidden="true" />
      <JsonLd />
      <AnnounceBar />
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <BrandStrip />
        <Trust />
        <Products />
        <HowItWorks />
        <Materials />
        <ProcessPath />
        <section className="section" aria-labelledby="bulk-heading">
          <div className="wrap band glass rv">
            <div>
              <span className="kicker">Schools and teams</span>
              <h2 id="bulk-heading">Bulk orders, one shared design</h2>
              <p>Outfit a school, club, or staff in varsity, bomber, or fleece. Sizes XS–6XL, names and numbers per jacket, and a quote before production.</p>
            </div>
            <div className="band-actions">
              <a className="btn acc" href="/bulk-orders">Request a bulk quote</a>
              <a className="btn" href="/size-guide">Size guide</a>
            </div>
          </div>
        </section>
        <ProductDev />
        <PromiseStrip />
        <CustomerCreations />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <Reveal />
    </div>
  );
}
