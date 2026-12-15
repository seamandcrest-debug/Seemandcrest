const WA = process.env.NEXT_PUBLIC_WHATSAPP || '';
const DESIGN = '/design-your-own/varsity-jackets';
const mail = 'hello@atelier7.com';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="ft">
          <div>
            <a className="logo" href="/">
              <img src="/images/logo.png" alt="Seam & Crest" />
            </a>
            <p className="blurb">
              Custom varsity and letterman jackets in melton wool and leather — designed online, made to order.
            </p>
          </div>
          <div>
            <h3>Shop</h3>
            <ul>
              <li><a href="/varsity-jackets">Varsity jackets</a></li>
              <li><a href="/bomber-jackets">Bomber jackets</a></li>
              <li><a href="/puffer-jackets">Puffer jackets</a></li>
              <li><a href="/denim-jackets">Denim jackets</a></li>
              <li><a href={DESIGN}>Design lab</a></li>
              <li><a href="/bulk-orders">Bulk orders</a></li>
            </ul>
          </div>
          <div>
            <h3>Support</h3>
            <ul>
              <li><a href="/size-guide">Size guide</a></li>
              <li><a href="/materials-colors">Materials & colors</a></li>
              <li><a href="/patches-embroidery">Embroidery & patches</a></li>
              <li><a href="/how-to-customize">How to customize</a></li>
              <li><a href="/faqs">FAQs</a></li>
              <li><a href="/customer-photos">Photo gallery</a></li>
              <li><a href="/track-order">Track your order</a></li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              {WA ? <li><a href={`https://wa.me/${WA}`}>WhatsApp</a></li> : null}
              <li><a href="/contact-us">Contact us</a></li>
              <li><a href={`mailto:${mail}`}>{mail}</a></li>
              <li><a href="https://instagram.com/" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} Seam & Crest. All rights reserved.</span>
          <span>Made to order · Typical production 2–4 weeks</span>
        </div>
      </div>
    </footer>
  );
}
