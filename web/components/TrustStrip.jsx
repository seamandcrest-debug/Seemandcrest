const ITEMS = [
  'Proof approval before production',
  'Free size alteration',
  'Card, bank transfer, or COD',
  'Reply within 1 business day',
];

export default function TrustStrip() {
  return (
    <div className="trust-strip" role="region" aria-label="Order assurances">
      <ul className="wrap trust-strip-row">
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
