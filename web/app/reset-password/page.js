import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import ResetPasswordForm from '../../components/ResetPasswordForm';

const PATH = '/reset-password';
export const metadata = {
  ...pageMetadata(PATH, 'Reset password', 'Choose a new Seam & Crest account password after confirming the email link.'),
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <ContentPage
      path={PATH}
      title="Reset password"
      intro="Confirm the email link, then save a new password."
    >
      <Section id="reset-password">
        <ResetPasswordForm />
      </Section>
    </ContentPage>
  );
}
