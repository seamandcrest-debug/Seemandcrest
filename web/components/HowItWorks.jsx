const STEPS = [
  {
    title: 'Choose a base',
    body: 'Select a varsity silhouette and a starting colorway from the shop — or jump straight into the design lab.',
  },
  {
    title: 'Build every detail',
    body: 'Set body and sleeve materials, rib colors, chenille or embroidery, names, and numbers with a live preview.',
  },
  {
    title: 'Order with clarity',
    body: 'See the real total as you add options. Production is made to order with tracked shipping and size guidance.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section rv" aria-labelledby="how-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="how-heading">How custom ordering works</h2>
          <p>A straight path from idea to jacket — without promo banners getting in the way.</p>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
