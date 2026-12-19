const PHOTOS = [
  { src: '/images/creation-group.jpg', alt: 'Three people wearing custom varsity jackets', className: 'creation-group' },
  { src: '/images/creation-street.jpg', alt: 'Customer wearing a navy varsity jacket', className: 'creation-street' },
  { src: '/images/creation-friends.jpg', alt: 'Friends wearing black and cream varsity jackets', className: 'creation-friends' },
  { src: '/images/creation-portrait.jpg', alt: 'Customer wearing a burgundy varsity jacket', className: 'creation-portrait' },
  { src: '/images/creation-pair.jpg', alt: 'Two people wearing red and navy varsity jackets', className: 'creation-pair' },
  { src: '/images/creation-back.jpg', alt: 'Back of a blue and gold varsity jacket with chenille lettering', className: 'creation-back' },
];

export default function CustomerCreations() {
  return (
    <section id="creations" className="section creations rv" aria-labelledby="creations-heading">
      <div className="wrap">
        <div className="section-head creations-head">
          <h2 id="creations-heading">Customer Creations</h2>
          <p>Custom varsity and letterman jackets, designed online and worn after delivery.</p>
        </div>
        <div className="creation-mosaic">
          {PHOTOS.map((photo) => (
            <figure className={`creation-tile ${photo.className}`} key={photo.src}>
              <img src={photo.src} alt={photo.alt} />
            </figure>
          ))}
        </div>
        <div className="reviews-more">
          <a className="btn acc" href="/customer-photos">Browse Customer Photos</a>
        </div>
      </div>
    </section>
  );
}
