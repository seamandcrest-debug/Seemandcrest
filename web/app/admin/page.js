import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import AdminPanel from '../../components/AdminPanel';

const PATH = '/admin';
export const metadata = {
  ...pageMetadata(PATH, 'Admin', 'Owner view for products, orders, enquiries, and newsletter signups.'),
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <ContentPage
      path={PATH}
      title="Admin"
      intro="Sign in with the owner Gmail and password. Add, edit, and delete products, upload product photos, then review orders, enquiries, and newsletter signups. This page is not linked from the store."
    >
      <Section id="admin">
        <AdminPanel />
      </Section>
    </ContentPage>
  );
}
