import ContentPage, { Section, CTA, pageMetadata } from '../../components/ContentPage';

const PATH = '/returns';
export const metadata = pageMetadata(
  PATH,
  'Returns',
  'Personalized jackets cannot be returned unless there is a manufacturing defect or an error on our side. Size issues can be raised within 7 days of delivery.',
  ['custom jacket returns', 'jacket size alteration', 'letterman jacket returns'],
);

export default function ReturnsPage() {
  return (
    <ContentPage
      path={PATH}
      title="Returns"
      intro="Custom jackets are made to your design, so returns work differently from ready-made clothing."
    >
      <Section id="policy" title="What we can do">
        <div className="cp-cards">
          <div>
            <h3>Custom orders</h3>
            <p>Personalized jackets cannot be returned unless there is a manufacturing defect or an error on our side. We remake or repair at no cost in those cases.</p>
          </div>
          <div>
            <h3>Size issues</h3>
            <p>Contact us within 7 days of delivery. We offer one free alteration or a discounted remake for size issues.</p>
          </div>
          <div>
            <h3>Before production</h3>
            <p>You can change the order any time before you approve the proof. After production starts, changes may not be possible.</p>
          </div>
        </div>
      </Section>
      <CTA title="Need help with fit or a defect?" text="Send the order number and photos if something arrived wrong." primary={['Contact us', '/contact-us']} secondary={['Size guide', '/size-guide']} />
    </ContentPage>
  );
}
