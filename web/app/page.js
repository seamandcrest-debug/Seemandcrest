import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Types from '../components/Types';
import ShopByType from '../components/ShopByType';
import Products from '../components/Products';
import Trust from '../components/Trust';
import HowItWorks from '../components/HowItWorks';
import ProductDev from '../components/ProductDev';
import Materials from '../components/Materials';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import JsonLd from '../components/JsonLd';

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <Trust />
        <ShopByType />
        <Types />
        <Products />
        <HowItWorks />
        <ProductDev />
        <Materials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
