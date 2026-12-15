import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import EnquiryForm from '../../components/EnquiryForm';

const PATH = '/contact-us';
const MAIL = 'hello@atelier7.com';
const WA = process.env.NEXT_PUBLIC_WHATSAPP || '';

export const metadata = pageMetadata(
  PATH,
  'Contact Us',
  'Contact Seam & Crest about custom jackets, design help, sizing, orders, shipping or returns. We reply within one business day.',
);

export default function ContactPage() {
  return (
    <ContentPage
      path={PATH}
      title="Contact Us"
      intro="Questions about a design, sizing or an existing order? Send us a message and a real person will reply within one business day."
    >
      <Section id="contact">
        <div className="cp-split">
          <EnquiryForm kind="contact" />
          <aside className="cp-aside">
            <h2>Other ways to reach us</h2>
            <dl className="cp-dl">
              <div><dt>Email</dt><dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd></div>
              {WA ? <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${WA}`}>Chat with us</a></dd></div> : null}
              <div><dt>Hours</dt><dd>Mon–Fri, 9:00–18:00</dd></div>
              <div><dt>Reply time</dt><dd>Within 1 business day</dd></div>
            </dl>
            <h3>Quick links</h3>
            <ul>
              <li><a href="/track-order">Track your order</a></li>
              <li><a href="/size-guide">Size guide</a></li>
              <li><a href="/faqs">FAQs</a></li>
              <li><a href="/bulk-orders">Bulk & team orders</a></li>
            </ul>
          </aside>
        </div>
      </Section>
    </ContentPage>
  );
}
