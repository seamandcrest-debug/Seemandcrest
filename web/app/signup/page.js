import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import AuthForm from '../../components/AuthForm';

const PATH = '/signup';
export const metadata = {
  ...pageMetadata(PATH, 'Create an account', 'Create an optional Seam & Crest account to save your cart and see past orders.'),
  robots: { index: false, follow: false },
};

export default function SignupPage() {
  return (
    <ContentPage
      path={PATH}
      title="Create an account"
      intro="Signup is optional. Guest checkout and guest carts stay available."
    >
      <Section id="signup">
        <AuthForm mode="signup" />
      </Section>
    </ContentPage>
  );
}
