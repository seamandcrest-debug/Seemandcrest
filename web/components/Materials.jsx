const MATERIALS = [
  { title: 'Melton Wool', src: '/images/mat-melton-wool.jpg', alt: 'Close-up of melton wool jacket fabric' },
  { title: 'Full-Grain Leather', src: '/images/mat-full-grain-leather.jpg', alt: 'Close-up of full-grain leather for jacket sleeves' },
  { title: 'Vegan Leather', src: '/images/mat-vegan-leather.jpg', alt: 'Close-up of vegan leather jacket material' },
  { title: 'Lining Options', src: '/images/mat-lining-options.jpg', alt: 'Jacket lining fabric options' },
];

const PATCHES = [
  { title: 'Custom Embroidery', src: '/images/patch-custom-embroidery.jpg', alt: 'Custom embroidery stitched on a jacket' },
  { title: 'Embroidered Patches', src: '/images/patch-embroidered.jpg', alt: 'Embroidered patches on jacket fabric' },
  { title: 'Chenille Patches', src: '/images/patch-chenille.jpg', alt: 'Chenille letter patches on a varsity jacket' },
  { title: 'Printed Patches', src: '/images/patch-printed.jpg', alt: 'Printed patches on jacket fabric' },
];

function Tiles({ items }) {
  return (
    <div className="look-grid">
      {items.map((item) => (
        <figure className="look-tile" key={item.title}>
          <img src={item.src} alt={item.alt} />
          <figcaption>{item.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Materials() {
  return (
    <section id="materials" className="section rv" aria-labelledby="materials-heading">
      <div className="wrap look-split">
        <div>
          <h2 id="materials-heading">Choose Materials &amp; Colors</h2>
          <p>Wool, leather, and linings. Build your custom letterman or bomber jacket.</p>
          <Tiles items={MATERIALS} />
          <a className="btn acc" href="/materials-colors">View Materials &amp; Colors</a>
        </div>
        <div>
          <h2>Add Patches &amp; Embroidery</h2>
          <p>Add letters, names, numbers, or embroidery. We stitch the design you approve.</p>
          <Tiles items={PATCHES} />
          <a className="btn acc" href="/patches-embroidery">Patches &amp; Embroidery Guide</a>
        </div>
      </div>
    </section>
  );
}
