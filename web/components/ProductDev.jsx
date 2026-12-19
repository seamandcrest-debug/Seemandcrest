'use client';
import CompareSlider from './CompareSlider';

const DESIGN = '/design-your-own/varsity-jackets';

const POINTS = [
  'Live design lab with honest pricing — sketch your letterman, then refine materials and patches.',
  'Melton wool bodies, leather or vegan sleeves, custom rib and chenille placements.',
  'Size guide plus made-to-measure options before anything is cut.',
  'Your preview and order summary act as the design proof for production.',
];

export default function ProductDev() {
  return (
    <section id="product-dev" className="section product-dev rv" aria-labelledby="product-dev-heading">
      <div className="wrap product-dev-grid glass">
        <div className="product-dev-copy">
          <p className="product-dev-kicker">Product development</p>
          <h2 id="product-dev-heading">From sketch to finished letterman — no guesswork</h2>
          <p className="product-dev-lead">
            Drag the slider: left reveals the real jacket, right reveals the design layout. Same path
            you take in our lab — start with a silhouette, then lock materials, colour, and identity
            before production.
          </p>
          <ul className="product-dev-list">
            {POINTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="product-dev-actions">
            <a className="btn acc" href={DESIGN}>
              Explore customisation
            </a>
            <a className="btn" href="#materials">
              View materials
            </a>
          </div>
        </div>
        <CompareSlider />
      </div>
    </section>
  );
}
