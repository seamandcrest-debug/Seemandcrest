import { HERO } from '../lib/hero-config';

export default function AnnounceBar() {
  return (
    <p className="announce-bar">
      Free worldwide shipping on orders over ${HERO.freeShippingOver}
      <span aria-hidden="true"> | </span>
      Production in {HERO.productionDays} days
    </p>
  );
}
