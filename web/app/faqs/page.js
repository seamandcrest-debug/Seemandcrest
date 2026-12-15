import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';
import FaqSearch from '../../components/FaqSearch';
import { FAQ_GROUPS } from '../../lib/support';

const PATH = '/faqs';
export const metadata = pageMetadata(
  PATH,
  'Frequently Asked Questions',
  'Answers about ordering custom jackets, design proofs, patches, sizing, production times, shipping, returns and care.',
  ['custom jacket faq', 'varsity jacket questions', 'letterman jacket shipping'],
);

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap(([, items]) => items.map(([q, a]) => ({
    '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
  }))),
};

export default function FaqsPage() {
  return (
    <ContentPage
      path={PATH}
      title="FAQs"
      intro="Everything people usually ask before ordering. Search or pick a topic — and if your question is not here, ask us."
      json={JSON_LD}
    >
      <Section id="questions">
        <FaqSearch />
      </Section>
      <CTA title="Still have a question?" text="A real person replies within one business day." primary={['Contact us', '/contact-us']} secondary={['Track an order', '/track-order']} />
    </ContentPage>
  );
}
