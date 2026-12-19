function Stars({ rating }) {
  return (
    <p className="review-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? 'on' : ''} aria-hidden="true">★</span>
      ))}
    </p>
  );
}

export default function ReviewCards({ reviews, carousel = false }) {
  return (
    <div className={carousel ? 'review-grid review-carousel' : 'review-grid'}>
      {reviews.map((review) => (
        <article className="review-card" key={review.name}>
          <div className="review-who">
            <span className="review-avatar" aria-hidden="true">{review.initials}</span>
            <div>
              <strong>{review.name}</strong>
              {review.country ? <span className="review-country">{review.country}</span> : null}
            </div>
          </div>
          <Stars rating={review.rating} />
          <p className="review-quote">{review.quote}</p>
        </article>
      ))}
    </div>
  );
}
