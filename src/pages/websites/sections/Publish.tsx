import { Section, Code } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';
import { PAGEPILOT_LIVE_HOST } from '../../../lib/ahd';

export default function Publish() {
  return (
    <Section id="publish" title="Publish">
      <p>
        Click <strong>Publish website</strong> in the editor. Page Pilot checks the website first,
        then puts every page live in one step.
      </p>
      <TermList
        items={[
          { term: 'Empty page (warning)', detail: 'a page has no content yet. You can still publish.' },
          {
            term: 'Missing title (warning)',
            detail: 'a page has no title. Titles help people and search engines. You can still publish.',
          },
          {
            term: 'Broken menu link (blocks publishing)',
            detail: 'a menu links to a page that no longer exists. Fix or remove the link, then publish again.',
          },
        ]}
      />
      <p>
        When publishing succeeds, the dialog shows <strong>Your website is live</strong> with a
        link to the home page. Published pages are served at{' '}
        <Code>
          https://&#123;WORKSPACE_ID&#125;.{PAGEPILOT_LIVE_HOST}/&#123;slug&#125;
        </Code>
        .
      </p>
      <BlockCallout title="Publishing is all or nothing">
        Publish always puts every page of the website live together, so visitors never land on a
        menu link to a page that is still a draft.
      </BlockCallout>
    </Section>
  );
}
