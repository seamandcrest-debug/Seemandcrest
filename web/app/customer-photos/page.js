import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';
import Gallery from '../../components/Gallery';

const PATH = '/customer-photos';
export const metadata = pageMetadata(
  PATH,
  'Photo Gallery',
  'Workshop photos and design renders of custom varsity, letterman, bomber, puffer and denim jackets made by Seam & Crest.',
  ['custom varsity jacket photos', 'letterman jacket gallery', 'custom jacket examples'],
);

export default function GalleryPage() {
  return (
    <ContentPage
      path={PATH}
      title="Photo Gallery"
      intro="Workshop photos and design renders from our collections. Tap any image to enlarge it, then use the arrows or your keyboard to browse."
    >
      <Section id="gallery">
        <Gallery />
      </Section>
      <CTA title="Got your jacket?" text="Send us a photo and we will feature it here — with your permission." primary={['Share your photo', '/contact-us']} secondary={['Design your own', '/design-your-own/varsity-jackets']} />
    </ContentPage>
  );
}
