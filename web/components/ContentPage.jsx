import Nav from './Nav';
import Footer from './Footer';
import Reveal from './Reveal';

const SITE = 'https://atelier7.com';

export function pageMetadata(path, title, description, keywords = []) {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Seam & Crest`, description, url: `${SITE}${path}`, type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | Seam & Crest`, description },
  };
}

export default function ContentPage({ path, title, intro, json, children, actions }) {
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: title, item: `${SITE}${path}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json ? [crumbs, json] : crumbs) }} />
      <Nav current={path} />
      <main id="top" className="cp">
        <header className="cat-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href="/">Home</a></li>
                <li aria-current="page">{title}</li>
              </ol>
            </nav>
            <h1>{title}</h1>
            {intro ? <p className="cat-intro">{intro}</p> : null}
            {actions ? <div className="cat-links">{actions}</div> : null}
          </div>
        </header>
        {children}
      </main>
      <Footer />
      <Reveal />
    </>
  );
}

export function Section({ id, title, lead, children, tone }) {
  return (
    <section id={id} className={'section cp-sec rv' + (tone ? ` cp-${tone}` : '')} aria-labelledby={id && title ? `${id}-h` : undefined}>
      <div className="wrap">
        {title ? (
          <div className="section-head">
            <h2 id={id ? `${id}-h` : undefined}>{title}</h2>
            {lead ? <p>{lead}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function CTA({ title, text, primary, secondary }) {
  return (
    <section className="final-cta rv">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="row">
          <a className="btn acc" href={primary[1]}>{primary[0]}</a>
          {secondary ? <a className="btn ghost" href={secondary[1]}>{secondary[0]}</a> : null}
        </div>
      </div>
    </section>
  );
}
