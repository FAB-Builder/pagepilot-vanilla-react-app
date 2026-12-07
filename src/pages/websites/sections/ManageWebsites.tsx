import { Section } from '../../../components/DocSection';
import DocLink from '../../../components/DocLink';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function ManageWebsites() {
  return (
    <Section id="manage" title="Manage websites & fetch pages">
      <p>
        The Websites list shows each website's name, home page, number of pages, status and last
        edit. Search by name, open a website to edit it, or open its live site.
      </p>
      <TermList
        items={[
          {
            term: 'Delete',
            detail:
              'removes the website and all of its pages for good. Select several rows to delete them together.',
          },
        ]}
      />
      <BlockCallout variant="warning" title="Deleting a website deletes its pages">
        The confirmation dialog lists how many pages will go. Any app or menu that links to those
        pages stops working.
      </BlockCallout>
      <h3 className="font-semibold text-ink">Fetch website pages in your app</h3>
      <p>
        Website pages are ordinary Page Pilot pages, so the{' '}
        <DocLink to="/pages/fetch-pages">Fetch Pages</DocLink> APIs work on them unchanged. Fetch a
        page by its slug, for example <strong>acme/about</strong>. The header and footer are
        already inside each page's sections, so render the page as it comes.
      </p>
    </Section>
  );
}
