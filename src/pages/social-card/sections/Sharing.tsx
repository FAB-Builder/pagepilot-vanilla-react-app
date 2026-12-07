import { Section, Code } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function Sharing() {
  return (
    <Section id="sharing" title="Sharing, link & QR code">
      <TermList
        items={[
          {
            term: 'Enable sharing',
            detail:
              'on: the card page is public at its link. Off: the page is kept as a draft, so the link does not open.',
          },
          {
            term: 'Link name',
            detail: (
              <>
                the last part of the address, for example <Code>ajay-goswami</Code> in{' '}
                <Code>card/ajay-goswami</Code>. It must not be used by any other page in your
                workspace.
              </>
            ),
          },
          { term: 'Copy link / Open', detail: 'copy the card address or open the live card.' },
          { term: 'Download QR', detail: 'download the QR code as an image for print or slides.' },
        ]}
      />
      <p>
        Nothing goes live until you click <strong>Save changes</strong> in the save bar.{' '}
        <strong>Discard</strong> throws away unsaved edits. The link and QR code appear after the
        first save.
      </p>
      <BlockCallout variant="tip" title="Layout update available">
        When Page Pilot improves the card design, the save bar shows{' '}
        <em>Layout update available. Save to apply it</em>. Save the card once to move it to the
        new design. Your details stay the same.
      </BlockCallout>
    </Section>
  );
}
