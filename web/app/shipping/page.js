import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';

const PATH = '/shipping';
export const metadata = pageMetadata(
  PATH,
  'Shipping',
  'Production takes 10–12 days after proof approval. Tracked worldwide shipping then takes 3–10 business days with FedEx, DHL or UPS.',
  ['jacket shipping', 'worldwide jacket delivery', 'varsity jacket shipping'],
);

export default function ShippingPage() {
  return (
    <ContentPage
      path={PATH}
      title="Shipping"
      intro="Jackets are made to order. Production usually takes 10–12 days after you approve the proof, then tracked shipping takes 3–10 business days."
    >
      <Section id="times" title="Times and carriers">
        <div className="cp-cards">
          <div>
            <h3>Production</h3>
            <p>Usually 10–12 days after proof approval. Rush production is available on request.</p>
          </div>
          <div>
            <h3>Delivery</h3>
            <p>3–10 business days with FedEx, DHL or UPS. You receive a tracking number when the jacket ships.</p>
          </div>
          <div>
            <h3>Worldwide</h3>
            <p>We ship worldwide. Free worldwide shipping applies on orders over $150. Import duties, if any, are charged by your local customs office.</p>
          </div>
        </div>
      </Section>
      <CTA title="Need an update on an order?" text="Track the order, or send us the order number and we will check it." primary={['Track your order', '/track-order']} secondary={['Contact us', '/contact-us']} />
    </ContentPage>
  );
}
