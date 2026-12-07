import { Section } from '../../../components/DocSection';
import ApiTable from '../../../components/ApiTable';
import ExternalLink from '../../../components/ExternalLink';
import { BlockCallout } from '../../blocks/shared/BlockCallout';
import { PAGEPILOT_SOCIAL_CARD_URL } from '../../../lib/ahd';
import { CARD_FIELDS } from '../cardFields';

export default function CardDetails() {
  return (
    <Section id="details" title="Card details">
      <p>
        Open <ExternalLink href={PAGEPILOT_SOCIAL_CARD_URL}>Page Pilot → Social cards</ExternalLink>{' '}
        and create a card. The form is on the left and the <strong>Live preview</strong> is on the
        right. Switch the preview between <strong>Mobile</strong> and <strong>Desktop</strong>.
      </p>
      <p>
        A new card starts with the details from your account. Changes on the card never touch
        your account. Click <strong>Reset to account</strong> to copy your account details back in.
      </p>
      <ApiTable rows={CARD_FIELDS} />
      <BlockCallout title="Profile photo">
        The photo sits in a frame beside your details. Leave it empty to hide it. Photos, banners,
        logos and link icons must be image files smaller than 3 MB.
      </BlockCallout>
    </Section>
  );
}
