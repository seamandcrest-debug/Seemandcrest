import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';

const PATH = '/about';
export const metadata = pageMetadata(
  PATH,
  'About',
  'Seam & Crest makes custom varsity, bomber, puffer and denim jackets to order. Design online, approve the proof, then we cut and sew the jacket.',
  ['about seam and crest', 'custom jacket maker', 'atelier 7 jackets'],
);

export default function AboutPage() {
  return (
    <ContentPage
      path={PATH}
      title="About"
      intro="Seam & Crest makes custom varsity, bomber, puffer and denim jackets for individuals, schools, and teams. You design online, approve the proof, and we make the jacket to order."
    >
      <Section id="how" title="How an order works">
        <div className="cp-cards">
          <div>
            <h3>Design online</h3>
            <p>Set the silhouette, materials, colors, patches, names, and numbers in the design lab, or start from a collection style.</p>
          </div>
          <div>
            <h3>Approve the proof</h3>
            <p>We email a digital proof. Production starts only after you approve it.</p>
          </div>
          <div>
            <h3>Made to order</h3>
            <p>Each jacket is cut and sewn after the order. Production usually takes 10–12 days, then tracked shipping.</p>
          </div>
        </div>
      </Section>
      <CTA title="Start a jacket" text="Open the design lab and see the total before you order." primary={['Design your jacket', '/design-your-own/varsity-jackets']} secondary={['Contact us', '/contact-us']} />
    </ContentPage>
  );
}
