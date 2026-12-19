import { DESIGN, menu } from '../lib/menus';
import NewsletterForm from './NewsletterForm';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || '';
const mail = 'hello@atelier7.com';

const varsity = menu('Varsity Jackets');
const others = menu('Other Styles');
const design = menu('Design Your Own');
const support = menu('Support');

const HELP = [
  ['Shipping', '/shipping'],
  ['Returns', '/returns'],
  ['Size Guide', '/size-guide'],
  ['Track Order', '/track-order'],
  ['About', '/about'],
  ['Contact', '/contact-us'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
];

const SOCIAL = [
  ['Instagram', 'https://instagram.com/'],
  ['Facebook', 'https://facebook.com/'],
  ['TikTok', 'https://tiktok.com/'],
  ['YouTube', 'https://youtube.com/'],
];

function Links({ items }) {
  return (
    <ul>
      {items.map(([label, href]) => (
        <li key={href}><a href={href}>{label}</a></li>
      ))}
    </ul>
  );
}

function PayIcon({ name, children }) {
  return (
    <span className="ft-pay-icon" title={name}>
      {children}
      <span className="sr-only">{name}</span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="ft-cta">
          <div>
            <h2>Kitting out a team, school or club?</h2>
            <p>Bulk pricing from 10 jackets, a free digital mockup and a sample before full production.</p>
          </div>
          <div className="ft-cta-btns">
            <a className="btn acc" href="/bulk-orders">Get a bulk quote</a>
            <a className="btn ft-ghost" href={DESIGN}>Design your own</a>
          </div>
        </div>

        <section className="ft-news" aria-labelledby="newsletter-heading">
          <div>
            <h2 id="newsletter-heading">Get 10% off your first order</h2>
            <p>Leave your email and we will send the first-order offer. No spam, and you can ask us to remove it anytime.</p>
          </div>
          <NewsletterForm />
        </section>

        <div className="ft">
          <div className="ft-brand">
            <a className="logo" href="/">
              <img src="/images/logo.png" alt="Seam & Crest" />
            </a>
            <p className="blurb">
              Custom varsity, bomber, puffer and denim jackets — designed online, made to order.
            </p>
            <ul className="ft-contact">
              <li><a href={`mailto:${mail}`}>{mail}</a></li>
              {WA ? <li><a href={`https://wa.me/${WA}`} rel="noopener noreferrer">WhatsApp us</a></li> : null}
              <li><a href="/contact-us">Contact form →</a></li>
            </ul>
            <div className="ft-social">
              {SOCIAL.map(([label, href]) => (
                <a key={label} href={href} rel="noopener noreferrer" aria-label={label}>{label}</a>
              ))}
            </div>
          </div>

          <nav aria-label="Varsity jackets">
            <h3><a href={varsity.href}>{varsity.label}</a></h3>
            <Links items={varsity.items} />
          </nav>

          <nav aria-label="Other styles and ordering">
            <h3>{others.label}</h3>
            <Links items={others.items} />
            <h3 className="ft-sub">{design.label}</h3>
            <Links items={design.items} />
            <h3 className="ft-sub"><a href="/bulk-orders">Bulk Orders</a></h3>
          </nav>

          <nav aria-label="Support">
            <h3>{support.label}</h3>
            <Links items={support.items} />
          </nav>
        </div>

        <div className="ft-pay" aria-label="Payment methods">
          <PayIcon name="Visa">
            <svg viewBox="0 0 48 16" width="42" height="14" aria-hidden="true">
              <text x="0" y="13" fill="currentColor" fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif">VISA</text>
            </svg>
          </PayIcon>
          <PayIcon name="Mastercard">
            <svg viewBox="0 0 36 22" width="32" height="20" aria-hidden="true">
              <circle cx="13" cy="11" r="8" fill="#eb001b" />
              <circle cx="23" cy="11" r="8" fill="#f79e1b" />
            </svg>
          </PayIcon>
          <PayIcon name="Bank transfer">
            <span>Bank transfer</span>
          </PayIcon>
          <PayIcon name="Cash on delivery">
            <span>COD</span>
          </PayIcon>
        </div>

        <nav className="ft-help" aria-label="Help and policies">
          {HELP.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>

        <div className="fb">
          <span>© {new Date().getFullYear()} Seam & Crest. All rights reserved.</span>
          <span>Made to order · Production 10–12 days</span>
        </div>
      </div>
    </footer>
  );
}
