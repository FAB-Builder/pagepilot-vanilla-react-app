import DocLayout from '../../components/DocLayout';
import DocHeader from '../../components/DocHeader';
import ExternalLink from '../../components/ExternalLink';
import { PAGEPILOT_SOCIAL_CARD_URL } from '../../lib/ahd';
import { SOCIAL_CARD_SECTIONS } from './sectionList';
import {
  Overview,
  CardDetails,
  LinksBranding,
  ThemeLayout,
  Sharing,
  FullPage,
  ManageCards,
} from './sections';

export default function SocialCard() {
  return (
    <DocLayout title="Social Cards" sections={SOCIAL_CARD_SECTIONS}>
      <article>
        <DocHeader title="Social Cards">
          Make digital business cards for your team in{' '}
          <ExternalLink href={PAGEPILOT_SOCIAL_CARD_URL}>Page Pilot → Social cards</ExternalLink>.
          Each card gets its own link and QR code, and opens as a full Page Pilot page.
        </DocHeader>
        <Overview />
        <CardDetails />
        <LinksBranding />
        <ThemeLayout />
        <Sharing />
        <FullPage />
        <ManageCards />
      </article>
    </DocLayout>
  );
}
