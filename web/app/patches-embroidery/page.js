import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';
import { PATCHES, PLACEMENTS } from '../../lib/support';

const PATH = '/patches-embroidery';
export const metadata = pageMetadata(
  PATH,
  'Embroidery & Patches',
  'Chenille letters, embroidered names, woven, leather, 3D puff and printed patches for custom jackets. Placement guide, sizes, prices and artwork requirements.',
  ['chenille patches', 'letterman jacket patches', 'custom embroidery jacket', 'varsity letter'],
);

export default function PatchesPage() {
  return (
    <ContentPage
      path={PATH}
      title="Embroidery & Patches"
      intro="Names, letters, numbers and crests are what make a jacket yours. Here are the patch types we make, where they go and what we need from you."
      actions={<><a href="#types">Patch types →</a><a href="#placement">Placement →</a><a href="#artwork">Artwork →</a></>}
    >
      <Section id="types" title="Patch types" lead="Prices are per patch on a single jacket. Team orders get volume pricing.">
        <div className="cp-cards cp-cards-3">
          {PATCHES.map(([n, d, use, from]) => (
            <div key={n}>
              <h3>{n}</h3>
              <p>{d}</p>
              <dl className="cp-dl"><div><dt>Best for</dt><dd>{use}</dd></div><div><dt>From</dt><dd>${from}</dd></div></dl>
            </div>
          ))}
        </div>
      </Section>

      <Section id="placement" title="Placement guide" lead="The six most popular spots and the maximum size for each." tone="alt">
        <div className="cp-table-wrap">
          <table className="cp-table">
            <thead><tr><th>Placement</th><th>Typical use</th><th>Max size</th></tr></thead>
            <tbody>
              {PLACEMENTS.map(([p, u, s]) => <tr key={p}><th scope="row">{p}</th><td>{u}</td><td>{s}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="artwork" title="Sending your artwork">
        <div className="cp-cards cp-cards-3">
          <div><h3>Best files</h3><p>Vector files (AI, EPS, SVG or PDF) give the sharpest result. We also accept high-resolution PNG or JPG.</p></div>
          <div><h3>No artwork?</h3><p>Send a sketch, photo or description. Our designers redraw it for chenille or embroidery at no extra cost.</p></div>
          <div><h3>Colours</h3><p>Chenille comes in 24 felt and yarn colours; embroidery supports up to 12 thread colours per patch.</p></div>
        </div>
      </Section>

      <CTA title="Ready to add your letters?" text="Place patches in the design lab with a live preview, or send us your logo for a free proof." primary={['Open the design lab', '/design-your-own/varsity-jackets']} secondary={['Send artwork', '/contact-us']} />
    </ContentPage>
  );
}
