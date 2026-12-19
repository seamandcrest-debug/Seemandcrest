import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';

const PATH = '/privacy';
export const metadata = pageMetadata(
  PATH,
  'Privacy',
  'How Seam & Crest uses the name, contact details, address, newsletter email, and order information you send when you enquire, subscribe, or place an order.',
  ['privacy policy', 'jacket order privacy'],
);

export default function PrivacyPage() {
  return (
    <ContentPage
      path={PATH}
      title="Privacy"
      intro="This page explains what we collect when you contact us or place an order, and why we need it."
    >
      <Section id="collect" title="What we collect">
        <div className="cp-prose">
          <p>When you send an enquiry or place an order, we collect the details you enter: name, email, phone or WhatsApp number, country, city, delivery address, jacket design, quantity, payment choice, and any notes.</p>
          <p>If you join the newsletter, we keep the email address you enter so we can send the first-order offer and later order updates you asked for.</p>
          <p>We use that information to confirm the order, send the design proof, make the jacket, arrange shipping, and reply to your questions.</p>
        </div>
      </Section>
      <Section id="share" title="Who sees it" tone="alt">
        <div className="cp-prose">
          <p>We share delivery details with the courier so the jacket can reach you. We do not sell your contact list.</p>
          <p>If you message us on WhatsApp or email, that conversation stays with the order or enquiry it belongs to.</p>
        </div>
      </Section>
      <Section id="ask" title="Questions">
        <div className="cp-prose">
          <p>To ask what we hold about an order, email <a href="mailto:hello@atelier7.com">hello@atelier7.com</a> or use the <a href="/contact-us">contact form</a>.</p>
        </div>
      </Section>
    </ContentPage>
  );
}
