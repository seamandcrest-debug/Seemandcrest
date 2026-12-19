const STEPS = [
  {
    title: 'DEFINE',
    body: 'Consult & Customize Design',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="20" y="6" width="24" height="16" rx="2" />
        <circle cx="32" cy="14" r="4" />
        <path d="M32 10v8M28 14h8" />
        <circle cx="14" cy="34" r="4" />
        <path d="M8 52c.5-7 2.8-10 6-10s5.5 3 6 10" />
        <circle cx="50" cy="34" r="4" />
        <path d="M44 52c.5-7 2.8-10 6-10s5.5 3 6 10" />
        <circle cx="32" cy="36" r="4.5" />
        <path d="M23 56c.8-8 4-12 9-12s8.2 4 9 12" />
        <path d="M26 28h12" />
      </svg>
    ),
  },
  {
    title: 'DESIGN',
    body: 'Pattern Creation & Material Selection',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="14" y="6" width="36" height="52" rx="5" />
        <path d="M22 16h20" />
        <path d="M24 24h6l2 4 2-4h6v6l3 3v14H21V33l3-3z" />
        <path d="M29 24v5h6v-5" />
        <circle cx="32" cy="52" r="1.6" />
      </svg>
    ),
  },
  {
    title: 'MANUFACTURE',
    body: 'Precision Handcrafting',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M8 48h40" />
        <path d="M12 48V30c0-3 2-5 5-5h14l5 7h10v16" />
        <path d="M20 25V14h12" />
        <path d="M32 14v8" />
        <circle cx="26" cy="20" r="2" />
        <path d="M46 18h10v20H46z" />
        <path d="M49 22v12M53 22v12" />
        <path d="M16 48v6M40 48v6" />
        <path d="M34 36h6" />
      </svg>
    ),
  },
  {
    title: 'QUALITY CHECK',
    body: 'Fit & Finish Assurance',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 18l7-5 7 5 4-2v7l-4 3v24H14V26l-4-3z" />
        <path d="M17 13v5" />
        <path d="M20 30h8" />
        <rect x="34" y="16" width="20" height="30" rx="2" />
        <path d="M40 16v-3h8v3" />
        <path d="M38 24h12M38 29h12M38 34h8" />
        <circle cx="46" cy="48" r="7" />
        <path d="M43 48l2.2 2.2 4.2-4.4" />
      </svg>
    ),
  },
  {
    title: 'DELIVER',
    body: 'Receive Your Bespoke Creation',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 30h44v24H10z" />
        <path d="M10 30l7-10h30l7 10" />
        <path d="M32 20v34" />
        <path d="M32 20c-7-1-9-7-4-9 3.5-1.5 4 4 4 9 0-5 .5-10.5 4-9 5 2 3 8-4 9z" />
      </svg>
    ),
  },
];

export default function ProcessPath() {
  return (
    <section className="process rv" aria-labelledby="process-heading">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Made to order</span>
          <h2 id="process-heading">From your design to delivery</h2>
          <p>You set the jacket, we make it, check the finish, and send it to you.</p>
        </div>
        <div className="process-stage">
          <svg className="process-wave" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M0 300 C 150 300, 190 220, 300 220 S 410 140, 500 140 S 610 210, 700 210 S 820 108, 1000 108"
              fill="none"
              stroke="#141210"
              strokeWidth="16"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 294 C 150 294, 190 214, 300 214 S 410 134, 500 134 S 610 204, 700 204 S 820 102, 1000 102"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="process-steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <span className="process-icon">{step.icon}</span>
                <strong>{step.title}</strong>
                <span className="process-bar"><i /></span>
                <span className="process-copy">{step.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
