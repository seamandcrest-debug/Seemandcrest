import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import EnquiryForm from '../../components/EnquiryForm';
import { BULK_TIERS } from '../../lib/support';

const PATH = '/bulk-orders';
export const metadata = pageMetadata(
  PATH,
  'Bulk & Team Orders',
  'Custom varsity, bomber, puffer and denim jackets in bulk for schools, teams, companies and private-label brands. Volume pricing from 10 jackets, free design proof.',
  ['bulk varsity jackets', 'team letterman jackets', 'wholesale custom jackets', 'private label jackets'],
);

const SEGMENTS = [
  ['Schools & Teams', 'Letterman jackets for graduating classes, sports teams, bands and clubs — each with its own name and number.', ['Individual names & numbers at no extra setup', 'School crest digitized once, reused every year', 'Size kits available for fitting days']],
  ['Corporate', 'Branded jackets for staff, events and client gifts in your brand colours.', ['Logo embroidery or chenille', 'Mixed styles in one order', 'Gift-ready packaging on request']],
  ['Private Label', 'Your brand, made by our workshop — from sample to production run.', ['Custom woven labels & hang tags', 'Sampling before production', 'Repeatable specs for re-orders']],
];

const PROCESS = [
  ['Send your brief', 'Quantity, style, colours, logo and deadline.'],
  ['Free proof & quote', 'Within 24–48 hours, with per-jacket pricing.'],
  ['Sample (optional)', 'A physical sample for orders of 50+.'],
  ['Production', '3–5 weeks depending on quantity.'],
  ['Delivery', 'One shipment, or split by location.'],
];

export default function BulkOrdersPage() {
  return (
    <ContentPage
      path={PATH}
      title="Bulk & Team Orders"
      intro="Jackets for a whole school, team or company, made to one standard with individual names and numbers. Volume pricing starts at 10 jackets, and the design proof is always free."
      actions={<><a href="#quote">Get a quote →</a><a href="#pricing">Volume pricing →</a><a href="#process">How it works →</a></>}
    >
      <Section id="who" title="Who we make for">
        <div className="cp-cards cp-cards-3">
          {SEGMENTS.map(([t, d, list]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
              <ul className="cp-ticks">{list.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="pricing" title="Volume pricing" lead="Discounts apply to the jacket base price. Every jacket can still be personalized." tone="alt">
        <div className="cp-table-wrap">
          <table className="cp-table">
            <thead><tr><th>Quantity</th><th>Discount</th><th>Included</th></tr></thead>
            <tbody>
              {BULK_TIERS.map(([q, d, inc]) => <tr key={q}><th scope="row">{q}</th><td><strong>{d}</strong></td><td>{inc}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="process" title="How bulk orders work">
        <ol className="cp-steps cp-steps-grid cp-steps-5">
          {PROCESS.map(([t, d], i) => (
            <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section id="quote" title="Request a bulk quote" lead="Tell us what you need — we reply with a proof and pricing within one business day." tone="alt">
        <div className="cp-split">
          <EnquiryForm kind="bulk" />
          <aside className="cp-aside">
            <h2>What to include</h2>
            <ul className="cp-ticks">
              <li>Your logo or crest (any format)</li>
              <li>Body, sleeve and trim colours</li>
              <li>Approximate size breakdown</li>
              <li>Names / numbers list, if any</li>
              <li>The date you need the jackets</li>
            </ul>
            <p>Prefer email? Write to <a href="mailto:hello@atelier7.com">hello@atelier7.com</a>.</p>
          </aside>
        </div>
      </Section>
    </ContentPage>
  );
}
