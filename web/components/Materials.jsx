const ITEMS = [
  { title: 'Melton wool', body: 'Dense, warm body fabric that holds shape for classic letterman jackets.' },
  { title: 'Leather sleeves', body: 'Cowhide or lambskin options for durability and a heritage finish.' },
  { title: 'Chenille & embroidery', body: 'Letters, numbers, and logos stitched for schools, teams, and clubs.' },
  { title: 'Honest extras', body: 'Patches and personalization update the price as you design — no surprise checkout math.' },
];

export default function Materials() {
  return (
    <section id="materials" className="section rv" aria-labelledby="materials-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="materials-heading">Materials that match the letterman look</h2>
          <p>Built for varsity first — not a generic leather catalog with a varsity filter tacked on.</p>
        </div>
        <div className="mats">
          {ITEMS.map((m) => (
            <div className="mat" key={m.title}>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
