const POINTS = [
  ['Full custom options', 'Colors, sleeve materials, rib trim, patches, names, and numbers.'],
  ['Built to last', 'Melton wool, leather options, and stitched chenille and embroidery.'],
  ['No minimum order', 'One jacket for yourself, or a full set for a school or team.'],
  ['Clear timelines', 'Made to order in about 10–12 days, then tracked shipping.'],
];

export default function Trust() {
  return (
    <div className="trust rv" role="region" aria-label="Why Seam and Crest">
      <div className="wrap trust-row">
        {POINTS.map(([title, body]) => (
          <p className="glass" key={title}>
            <strong>{title}</strong>
            {body}
          </p>
        ))}
      </div>
    </div>
  );
}
