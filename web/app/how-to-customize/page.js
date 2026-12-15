import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';
import { CUSTOMIZE_STEPS } from '../../lib/support';

const PATH = '/how-to-customize';
export const metadata = pageMetadata(
  PATH,
  'How to Customize Your Jacket',
  'Step-by-step guide to customizing a varsity, bomber, puffer or denim jacket: choose a build, colours, patches and size, approve your proof, and get it delivered.',
  ['how to customize a varsity jacket', 'design letterman jacket', 'custom jacket process'],
);

const HOWTO = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to customize a jacket with Seam & Crest',
  totalTime: 'P4W',
  step: CUSTOMIZE_STEPS.map(([name, text]) => ({ '@type': 'HowToStep', name, text })),
};

export default function HowToCustomizePage() {
  return (
    <ContentPage
      path={PATH}
      title="How to Customize"
      intro="From first idea to the jacket on your back in six steps. You approve every detail before we cut a single panel."
      json={HOWTO}
      actions={<><a href="/design-your-own/varsity-jackets">Start designing →</a><a href="/patches-embroidery">Patch options →</a><a href="/size-guide">Size guide →</a></>}
    >
      <Section id="steps" title="Six steps to your jacket">
        <ol className="cp-steps cp-steps-grid">
          {CUSTOMIZE_STEPS.map(([t, d], i) => (
            <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </Section>

      <Section id="ways" title="Two ways to customize" tone="alt">
        <div className="cp-cards cp-cards-2">
          <div>
            <h3>Design it yourself</h3>
            <p>Use the varsity design lab to choose materials, colours, patches and size with a live preview and a running total. Order directly when you are done.</p>
            <a className="product-cta" href="/design-your-own/varsity-jackets">Open the design lab →</a>
          </div>
          <div>
            <h3>Let us design it</h3>
            <p>Send your logo, colours and ideas. A designer prepares a proof for you within 24–48 hours — free, with no obligation.</p>
            <a className="product-cta" href="/contact-us">Talk to a designer →</a>
          </div>
        </div>
      </Section>

      <Section id="timeline" title="Timeline">
        <div className="cp-timeline">
          <div><strong>Day 1–2</strong><span>Digital proof</span></div>
          <div><strong>Week 1–4</strong><span>Cutting, sewing & embroidery</span></div>
          <div><strong>+3–10 days</strong><span>Tracked delivery</span></div>
        </div>
      </Section>

      <CTA title="Start your jacket today" text="It takes about 15 minutes in the design lab." primary={['Start designing', '/design-your-own/varsity-jackets']} secondary={['Browse varsity jackets', '/varsity-jackets']} />
    </ContentPage>
  );
}
