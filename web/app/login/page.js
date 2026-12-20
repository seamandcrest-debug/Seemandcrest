import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import AuthForm from '../../components/AuthForm';

const PATH = '/login';
export const metadata = {
  ...pageMetadata(PATH, 'Sign in', 'Sign in to save your cart and see past Seam & Crest orders. Checkout still works as a guest.'),
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <ContentPage
      path={PATH}
      title="Sign in"
      intro="An account is optional. You can add to cart and place an order without signing in."
    >
      <Section id="login">
        <AuthForm mode="login" />
      </Section>
    </ContentPage>
  );
}
