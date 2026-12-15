import { DESIGN, menu } from '../lib/menus';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || '';
const mail = 'hello@atelier7.com';

const varsity = menu('Varsity Jackets');
const others = menu('Other Styles');
const design = menu('Design Your Own');
const support = menu('Support');

function Links({ items }) {
  return (
    <ul>
      {items.map(([label, href]) => (
        <li key={href}><a href={href}>{label}</a></li>
      ))}
    </ul>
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
              <a href="https://instagram.com/" rel="noopener noreferrer">Instagram</a>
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

        <div className="fb">
          <span>© {new Date().getFullYear()} Seam & Crest. All rights reserved.</span>
          <span>Made to order · Production 2–4 weeks</span>
        </div>
      </div>
    </footer>
  );
}
