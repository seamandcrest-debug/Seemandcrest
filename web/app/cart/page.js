import ContentPage, { Section, pageMetadata } from '../../components/ContentPage';
import CartView from '../../components/CartView';

const PATH = '/cart';
export const metadata = {
  ...pageMetadata(PATH, 'Cart', 'Review jackets in your cart and check out as a guest or with an account.'),
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <ContentPage
      path={PATH}
      title="Cart"
      intro="Add jackets without an account. Sign in only if you want the cart saved to your profile."
    >
      <Section id="cart">
        <CartView />
      </Section>
    </ContentPage>
  );
}
