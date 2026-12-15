const DESIGN = '/design-your-own/varsity-jackets';

const TYPES = [
  { title: 'Wool & leather', blurb: 'Classic letterman body with leather sleeves.', q: 'wool-leather' },
  { title: 'All-leather varsity', blurb: 'Full leather build with a heavier hand.', q: 'all-leather' },
  { title: 'All-wool varsity', blurb: 'Warm melton wool for school and team looks.', q: 'all-wool' },
  { title: 'Retro letterman', blurb: 'Shirt collar and heritage proportions.', q: 'retro' },
];

export default function Types() {
  return (
    <section className="section rv" id="styles" aria-labelledby="styles-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="styles-heading">Start with a varsity silhouette</h2>
          <p>Four clear paths — then finish colors, patches, and fit in the design lab.</p>
        </div>
        <div className="types">
          {TYPES.map((t) => (
            <a key={t.q} href={`${DESIGN}?type=${t.q}`}>
              <strong>{t.title}</strong>
              <span>{t.blurb}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
