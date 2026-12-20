import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import TrackOrder from '../../components/TrackOrder';

const PATH = '/track-order';
export const metadata = {
  ...pageMetadata(PATH, 'Track Your Order', 'Check the status of your Seam & Crest order with your order number and email.'),
  robots: { index: false, follow: false },
};

export default function TrackOrderPage() {
  return (
    <ContentPage
      path={PATH}
      title="Track Your Order"
      intro="See where your jacket is — from proof approval to production and delivery."
    >
      <Section id="track">
        <TrackOrder />
      </Section>
      <Section id="help" tone="alt" title="Need help with an order?">
        <div className="cp-cards cp-cards-3">
          <div><h3>Lost your order number?</h3><p>It is in your confirmation email and starts with ORD-. Search your inbox for “Seam & Crest”.</p></div>
          <div><h3>Shipped but not moving?</h3><p>Carrier tracking can take 24–48 hours to update after pickup.</p></div>
          <div><h3>Something else?</h3><p><a href="/contact-us">Contact us</a> with your order number and we will look into it.</p></div>
        </div>
      </Section>
    </ContentPage>
  );
}
