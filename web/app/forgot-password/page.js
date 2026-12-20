import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import ForgotPasswordForm from '../../components/ForgotPasswordForm';

const PATH = '/forgot-password';
export const metadata = {
  ...pageMetadata(PATH, 'Forgot password', 'Reset your Seam & Crest account password with an email confirmation link.'),
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <ContentPage
      path={PATH}
      title="Forgot password"
      intro="We will email a confirmation link so you can choose a new password."
    >
      <Section id="forgot-password">
        <ForgotPasswordForm />
      </Section>
    </ContentPage>
  );
}
