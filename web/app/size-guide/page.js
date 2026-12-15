import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';
import SizeFinder from '../../components/SizeFinder';
import { SIZE_CHART, MEASURE_STEPS } from '../../lib/support';

const PATH = '/size-guide';
export const metadata = pageMetadata(
  PATH,
  'Jacket Size Guide',
  'Find your varsity, bomber, puffer or denim jacket size. Unisex XS–6XL size chart in inches and cm, how to measure, and a quick size finder.',
  ['varsity jacket size chart', 'letterman jacket sizing', 'jacket size guide'],
);

export default function SizeGuidePage() {
  return (
    <ContentPage
      path={PATH}
      title="Size Guide"
      intro="All Seam & Crest jackets are cut in unisex sizes from XS to 6XL. Measure yourself once, then use the finder or the chart below. Between sizes? Choose the larger one."
      actions={<><a href="#chart">Size chart →</a><a href="#measure">How to measure →</a><a href="/design-your-own/varsity-jackets">Made-to-measure →</a></>}
    >
      <Section id="finder" title="Find your size in 10 seconds" lead="Enter your chest measurement and how you like your jacket to fit.">
        <SizeFinder />
      </Section>

      <Section id="chart" title="Unisex size chart" lead="Garment measurements in inches (cm in brackets). Chest is the body measurement each size fits.">
        <div className="cp-table-wrap">
          <table className="cp-table">
            <thead>
              <tr><th>Size</th><th>Chest up to</th><th>Shoulder</th><th>Sleeve</th><th>Body length</th></tr>
            </thead>
            <tbody>
              {SIZE_CHART.map(([s, chest, sh, sl, len]) => (
                <tr key={s}>
                  <th scope="row">{s}</th>
                  <td>{chest}" <small>({Math.round(chest * 2.54)})</small></td>
                  <td>{sh}" <small>({Math.round(sh * 2.54)})</small></td>
                  <td>{sl}" <small>({Math.round(sl * 2.54)})</small></td>
                  <td>{len}" <small>({Math.round(len * 2.54)})</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="measure" title="How to measure" lead="Use a soft tape measure over a thin T-shirt. Ask a friend to help for the most accurate result." tone="alt">
        <ol className="cp-steps">
          {MEASURE_STEPS.map(([t, d], i) => (
            <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section id="fit" title="Fit by style">
        <div className="cp-cards">
          <div><h3>Varsity</h3><p>Classic, slightly boxy fit at the hip. Size up one if you wear hoodies underneath.</p></div>
          <div><h3>Bomber</h3><p>Sits at the waist with ribbed cuffs. True to size for a light layer underneath.</p></div>
          <div><h3>Puffer</h3><p>Cut with room for layering. Size down one for a closer fit.</p></div>
          <div><h3>Denim</h3><p>Ends at the hip. True to size over a tee; size up over a sweater.</p></div>
        </div>
      </Section>

      <CTA title="Not a standard size?" text="Choose made-to-measure in the design lab and we cut your jacket to your exact measurements." primary={['Open the design lab', '/design-your-own/varsity-jackets']} secondary={['Ask a sizing question', '/contact-us']} />
    </ContentPage>
  );
}
