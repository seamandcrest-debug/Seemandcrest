import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';
import ColorPreview from '../../components/ColorPreview';
import { MATERIALS, COLORS, TRIMS } from '../../lib/support';

const PATH = '/materials-colors';
export const metadata = pageMetadata(
  PATH,
  'Materials & Colors',
  'Explore jacket materials — melton wool, cowhide, lambskin, faux leather, satin, fleece, twill, nylon and denim — plus 24 colours and knit trim styles.',
  ['varsity jacket materials', 'letterman jacket colors', 'melton wool leather'],
);

export default function MaterialsColorsPage() {
  return (
    <ContentPage
      path={PATH}
      title="Materials & Colors"
      intro="Every jacket starts with the right fabric. Here is everything we cut from, the colours we stock and the knit trims that finish a varsity jacket."
      actions={<><a href="#colors">Try colours →</a><a href="#materials">Materials →</a><a href="#trims">Knit trims →</a></>}
    >
      <Section id="colors" title="Try a colour combination" lead="Pick body, sleeve and trim colours to preview a letterman. All 24 colours are available in wool; most are available in leather.">
        <ColorPreview />
      </Section>

      <Section id="materials" title="Materials" lead="What each fabric feels like and where we use it." tone="alt">
        <div className="cp-cards cp-cards-3">
          {MATERIALS.map(([n, d, use]) => (
            <div key={n}><h3>{n}</h3><p>{d}</p><small className="cp-tag">{use}</small></div>
          ))}
        </div>
      </Section>

      <Section id="palette" title="Colour palette" lead="Screens vary — ask for a physical swatch card before a large team order.">
        <ul className="cp-palette">
          {COLORS.map(([n, h]) => (
            <li key={n}><i style={{ background: h }} /><span>{n}</span><small>{h}</small></li>
          ))}
        </ul>
      </Section>

      <Section id="trims" title="Knit trim styles" lead="Collar, cuffs and hem are rib-knit in up to three colours." tone="alt">
        <div className="cp-cards">
          {TRIMS.map(([n, d]) => <div key={n}><h3>{n}</h3><p>{d}</p></div>)}
        </div>
      </Section>

      <CTA title="Want a physical swatch card?" text="We post wool, leather and knit samples for team and school orders." primary={['Request swatches', '/contact-us']} secondary={['Design a letterman', '/design-your-own/varsity-jackets']} />
    </ContentPage>
  );
}
