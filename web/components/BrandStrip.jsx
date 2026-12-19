const BRANDS = [
  { name: 'Northline Club', src: '/images/brands/northline-club.png' },
  { name: 'Cedar & Hide', src: '/images/brands/cedar-hide.png' },
  { name: 'Harbor Row', src: '/images/brands/harbor-row.png' },
  { name: 'Red Oak Goods', src: '/images/brands/red-oak-goods.png' },
  { name: 'Pine Street', src: '/images/brands/pine-street.png' },
  { name: 'Lakeshore Co.', src: '/images/brands/lakeshore-co.png' },
  { name: 'Maple Yard', src: '/images/brands/maple-yard.png' },
  { name: 'Iron Twill', src: '/images/brands/iron-twill.png' },
];

export default function BrandStrip() {
  return (
    <section className="brand-strip rv" aria-labelledby="brand-strip-heading">
      <div className="wrap">
        <h2 id="brand-strip-heading">Schools, teams, and local brands</h2>
        <ul className="brand-strip-row">
          {BRANDS.map((brand) => (
            <li key={brand.src}>
              <img src={brand.src} alt={brand.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
