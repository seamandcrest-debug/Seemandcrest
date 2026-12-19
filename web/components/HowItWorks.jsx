const STEPS = [
  {
    title: 'Choose a style',
    body: 'Pick varsity, bomber, or another silhouette, then set wool, leather, satin, or fleece.',
  },
  {
    title: 'Set the colors',
    body: 'Body, sleeves, collar, cuffs, and hem each take their own color.',
  },
  {
    title: 'Add identity',
    body: 'Chenille letters, names, numbers, and logos go on before anything is cut.',
  },
  {
    title: 'Preview and order',
    body: 'The live jacket and the total update together. One jacket or a full team set.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section rv" aria-labelledby="how-heading">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Online builder</span>
          <h2 id="how-heading">Design your own jacket</h2>
          <p>The same path for one person, a class, or a brand.</p>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step glass" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <div className="more-link">
          <a className="btn acc" href="/design-your-own/varsity-jackets">Open the builder</a>
        </div>
      </div>
    </section>
  );
}
