import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';

const PATH = '/terms';
export const metadata = pageMetadata(
  PATH,
  'Terms',
  'Order terms for custom Seam & Crest jackets: made to order, proof approval before production, and the payment methods shown at checkout.',
  ['order terms', 'custom jacket terms'],
);

export default function TermsPage() {
  return (
    <ContentPage
      path={PATH}
      title="Terms"
      intro="These terms cover custom jacket orders placed with Seam & Crest."
    >
      <Section id="orders" title="Orders">
        <div className="cp-prose">
          <p>Jackets are made to order. The design lab shows the running total before you place the order. Payment options are cash on delivery, bank transfer, and card.</p>
          <p>We email a digital proof. Production starts only after you approve it. You can change the order before proof approval. After production starts, changes may not be possible.</p>
        </div>
      </Section>
      <Section id="timing" title="Timing and delivery" tone="alt">
        <div className="cp-prose">
          <p>Production usually takes 10–12 days after proof approval. Shipping then takes 3–10 business days with FedEx, DHL or UPS. Import duties, if any, are charged by the local customs office.</p>
          <p>Returns and size issues follow the <a href="/returns">returns page</a>. Shipping details are on the <a href="/shipping">shipping page</a>.</p>
        </div>
      </Section>
    </ContentPage>
  );
}
