import DocLayout, { type DocSection } from '../../../components/DocLayout';
import { Section } from '../../../components/DocSection';
import DocHeader from '../../../components/DocHeader';
import DocLink from '../../../components/DocLink';
import PropertyCard from '../../../components/PropertyCard';
import { BlockCallout } from '../shared/BlockCallout';
import { BLOCKS_SUBMODULES } from '../subModules';

const SECTIONS: DocSection[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'picking', label: 'Picking a card' },
  { id: 'after-insert', label: 'After you insert it' },
];

export default function SocialCardBlock() {
  return (
    <DocLayout title="Social Card" sections={SECTIONS} subModules={BLOCKS_SUBMODULES} subModulesLabel="Blocks">
      <article>
        <DocHeader title="Social Card Block">
          Places one of your <DocLink to="/social-card">social cards</DocLink> on any page, for
          example a team page or a contact page.
        </DocHeader>

        <Section id="overview" title="Overview">
          <p>
            You'll find it under <strong>Embeds/Integrations</strong> in the Add Block menu, as{' '}
            <strong>Social Card</strong>. On the canvas it shows <em>Pick a social card from the
            sidebar to insert it here</em> until you choose one.
          </p>
        </Section>

        <Section id="picking" title="Picking a card">
          <PropertyCard type="string">
            <strong>Social card</strong> — chosen from a dropdown of the cards in your workspace.
            Use the refresh button after creating a new card, or <strong>Create new social card</strong>{' '}
            to make one in a new tab.
          </PropertyCard>
        </Section>

        <Section id="after-insert" title="After you insert it">
          <p>
            Picking a card replaces this block with a copy of the card's own blocks: Containers,
            Headings, Text, Buttons and Images, with the card's details already filled in. The copy
            is selected so you can style it like any other content.
          </p>
          <BlockCallout variant="warning" title="The copy does not follow the card">
            Later edits to the social card do not reach pages that already contain a copy. To
            refresh it, delete the copy, add a new Social Card block and pick the card again.
          </BlockCallout>
        </Section>
      </article>
    </DocLayout>
  );
}
