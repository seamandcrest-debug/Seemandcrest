const ITEMS = [
  {
    title: '10–12 day turnaround',
    body: 'Made to order and ready in 10 to 12 days.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="17" r="9" />
        <path d="M16 12.5V17l3.2 2" />
        <path d="M12 5.5h8" />
        <path d="M16 5.5v2.2" />
      </svg>
    ),
  },
  {
    title: '500+ happy customers',
    body: 'Individuals, schools, and teams who ordered with us.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="20.5" cy="13" r="2.6" />
        <path d="M5.5 24c.6-4 3.2-6.2 6.5-6.2s5.9 2.2 6.5 6.2" />
        <path d="M18.2 18.4c2.4.3 4.4 2 5 5.6" />
      </svg>
    ),
  },
  {
    title: 'Worldwide Delivery',
    body: 'FREE and express delivery options.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="9.5" />
        <path d="M6.5 16h19" />
        <path d="M16 6.5c2.6 2.8 4 6 4 9.5s-1.4 6.7-4 9.5c-2.6-2.8-4-6-4-9.5s1.4-6.7 4-9.5z" />
      </svg>
    ),
  },
  {
    title: 'Proof before we cut',
    body: 'You approve the jacket before production starts.',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M9 5.5h10.5L24 10v16.5H9z" />
        <path d="M19.5 5.5V10H24" />
        <path d="M12.5 18.2l2.4 2.4 5-5.2" />
      </svg>
    ),
  },
];

export default function PromiseStrip() {
  return (
    <section className="promise rv" aria-labelledby="promise-heading">
      <div className="wrap">
        <p className="promise-lead" id="promise-heading">
          Custom varsity jackets for individuals, schools, and teams. Design online, approve the proof, then we make it to order.
        </p>
        <ul className="promise-row">
          {ITEMS.map((item) => (
            <li className="glass" key={item.title}>
              <span className="promise-icon">{item.icon}</span>
              <strong>{item.title}</strong>
              <span>{item.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
