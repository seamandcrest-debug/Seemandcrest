import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import ProfileView from '../../components/ProfileView';

const PATH = '/profile';
export const metadata = {
  ...pageMetadata(PATH, 'Profile', 'See your Seam & Crest account details and previous orders.'),
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <ContentPage
      path={PATH}
      title="Profile"
      intro="Your account details and the jackets you have already ordered."
    >
      <Section id="profile">
        <ProfileView />
      </Section>
    </ContentPage>
  );
}
