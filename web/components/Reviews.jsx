import ReviewCards from './ReviewCards';
import { HOME_REVIEWS } from '../lib/reviews';

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews rv" aria-labelledby="reviews-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="reviews-heading">What Our Customers Say</h2>
        </div>
        <ReviewCards reviews={HOME_REVIEWS} carousel />
        <div className="reviews-more">
          <a className="btn acc" href="/reviews">Read Customer Reviews</a>
        </div>
      </div>
    </section>
  );
}
