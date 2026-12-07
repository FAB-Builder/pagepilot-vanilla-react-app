import { Section } from '../../../components/DocSection';
import DocLink from '../../../components/DocLink';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function FullPage() {
  return (
    <Section id="full-page" title="Full profile page & reuse">
      <p>
        The card is built from regular editor blocks such as Container, Heading, Text, Button and
        Image. Click <strong>Edit full profile page</strong> to open it in the page editor and add
        services, products, videos or anything else below the card.
      </p>
      <p>
        To put a card on another page, add the{' '}
        <DocLink to="/blocks/social-card">Social Card block</DocLink> and pick the card.
      </p>
      <BlockCallout variant="warning" title="Save the card first">
        Edit full profile page and the share link need a saved card. If you have unsaved changes,
        save them first.
      </BlockCallout>
    </Section>
  );
}
