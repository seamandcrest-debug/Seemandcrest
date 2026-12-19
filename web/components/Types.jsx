import { DEF, jsvg } from '../lib/jacket';

const TYPES = [
  {
    title: 'Wool & leather',
    blurb: 'Classic wool body with leather sleeves.',
    href: '/varsity-jackets/wool-leather',
    color: '#1b2740',
    leather: 'cow',
  },
  {
    title: 'All-leather varsity',
    blurb: 'Full leather build with a heavy feel.',
    href: '/varsity-jackets/all-leather',
    color: '#14110f',
    leather: 'cow',
  },
  {
    title: 'All-wool varsity',
    blurb: 'Warm melton wool for school jackets.',
    href: '/varsity-jackets/all-wool',
    color: '#5a1a24',
    leather: 'cow',
  },
  {
    title: 'Satin baseball',
    blurb: 'Lightweight satin with a glossy finish.',
    href: '/varsity-jackets/satin',
    color: '#1f4fa3',
    leather: 'pu',
    finish: 'Glossy',
  },
];

export default function Types() {
  return (
    <section className="section rv" id="styles" aria-labelledby="styles-heading">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Popular picks</span>
          <h2 id="styles-heading">Start with a jacket you already love</h2>
          <p>Four builds. Open one, then finish colors, patches, and fit.</p>
        </div>
        <div className="types">
          {TYPES.map((t) => (
            <a className="glass" key={t.href} href={t.href}>
              <div
                className="type-media"
                aria-hidden="true"
                dangerouslySetInnerHTML={{
                  __html: jsvg({
                    ...DEF,
                    style: 'varsity',
                    leatherType: t.leather,
                    finish: t.finish || 'Matte',
                    colorName: 'Custom',
                    color: t.color,
                    collar: 'Notch',
                  }),
                }}
              />
              <strong>{t.title}</strong>
              <span>{t.blurb}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
