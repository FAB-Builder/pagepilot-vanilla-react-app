import { Section } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function ManageCards() {
  return (
    <Section id="manage" title="Manage cards">
      <p>
        The Social cards list shows each card's name, title, link, status and last edit. Search by
        name. Each row has these actions:
      </p>
      <TermList
        items={[
          { term: 'Edit card', detail: 'open the card form.' },
          { term: 'Edit full page', detail: 'open the card page in the page editor.' },
          { term: 'Copy link / Open card', detail: 'share or view the live card.' },
          { term: 'Delete', detail: 'delete the card. Select several rows to delete them together.' },
        ]}
      />
      <BlockCallout variant="warning" title="Deleting a card breaks its link">
        Deleting a card deletes its page too, so its link and QR code stop working. Printed QR codes
        cannot be updated. To hide a card for a while, turn off sharing instead.
      </BlockCallout>
    </Section>
  );
}
