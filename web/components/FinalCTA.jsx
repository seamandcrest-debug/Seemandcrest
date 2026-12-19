const DESIGN = '/design-your-own/varsity-jackets';

export default function FinalCTA() {
  return (
    <section className="final-cta rv" aria-labelledby="cta-heading">
      <div className="wrap glass">
        <h2 id="cta-heading">Ready to design your letterman?</h2>
        <p>
          Open the varsity design lab — set colors, leather, and patches with a live preview and a total you can trust.
        </p>
        <div className="row">
          <a className="btn acc" href={DESIGN}>Start designing</a>
          <a className="btn ghost" href="#products">See product list</a>
        </div>
      </div>
    </section>
  );
}
