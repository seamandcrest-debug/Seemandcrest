const FAQS = [
  {
    q: 'Can I order just one custom varsity jacket?',
    a: 'Yes. There is no minimum order. Design a single letterman jacket for yourself, or build a matching set for a team, class, or club.',
  },
  {
    q: 'How do I design a letterman jacket online?',
    a: 'Open the varsity design lab, choose your silhouette and materials, set body and sleeve colors, add names or patches, preview the jacket, then place your order. The preview and order summary act as your design proof.',
  },
  {
    q: 'What materials can I choose?',
    a: 'Classic builds use melton wool bodies with cowhide or lambskin sleeves. Vegan leather and all-wool options are available depending on the style you start from in the design lab.',
  },
  {
    q: 'How much does a custom varsity jacket cost?',
    a: 'Base jackets on this page show honest from-prices. Embroidery, chenille, names, and special materials update the total as you configure — so you see the real number before checkout.',
  },
  {
    q: 'How long does production take?',
    a: 'Most made-to-order varsity jackets take about 10–12 days in production, plus courier transit. Rush options may be available depending on capacity — ask before you order if you have a hard deadline.',
  },
  {
    q: 'Can schools and teams order together?',
    a: 'Yes. Keep one shared design and vary sizes, names, or numbers per jacket. For larger bulk runs, contact us for a written quote with timeline and packaging details.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section rv" aria-labelledby="faq-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="faq-heading">Frequently asked questions</h2>
          <p>Straight answers for individuals, schools, and teams ordering custom varsity jackets.</p>
        </div>
        <div className="faq">
          {FAQS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
