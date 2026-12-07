import { Section } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function ManagePages() {
  return (
    <Section id="pages" title="Manage pages">
      <p>
        The Pages tab lists every page of the website in menu order. Open a page's menu to act on
        it.
      </p>
      <TermList
        items={[
          {
            term: 'Add page',
            detail:
              'from one of your page templates or as a blank page. Designs related to this website are suggested first. The new page gets the website header and footer, and its shared details are filled in from Site info.',
          },
          { term: 'Edit page content', detail: 'open the page in the page editor to change its design.' },
          {
            term: 'Rename',
            detail:
              'change the page name and, under the advanced options, its address. The old address keeps working, so links you already shared do not break.',
          },
          { term: 'Make home page', detail: 'the home page opens at the website root path.' },
          { term: 'Move up / Move down', detail: 'change the order of pages in the menu.' },
          {
            term: 'Shown in menu / Hidden from menu',
            detail: 'keep a page in the website without listing it in the header menu.',
          },
          {
            term: 'Delete',
            detail: 'delete the page and remove it from your menus. The home page cannot be deleted.',
          },
        ]}
      />
      <BlockCallout title="Edits made in the page editor flow back">
        If you change the menu or a shared variable while editing a single page, saving that page
        applies the change to the rest of the website as well.
      </BlockCallout>
      <BlockCallout variant="tip" title="Keeping a website template up to date">
        If you manage website templates, the website came from one, and you add pages, the Pages tab
        offers <strong>Update template</strong>. It adds the new pages to the template, so websites
        created from it later include them. A global template changes for every workspace.
      </BlockCallout>
    </Section>
  );
}
