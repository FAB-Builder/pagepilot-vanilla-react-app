import { Section } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function SiteEditor() {
  return (
    <Section id="editor" title="The website editor">
      <p>
        Open a website from the list to edit it. The left side has five tabs, and the right side
        shows a live preview of the selected page. Switch the preview between Desktop, Tablet and
        Mobile with the device buttons. Clicking a link in the preview opens that page, so you can
        move through the site the way a visitor would.
      </p>
      <TermList
        items={[
          { term: 'Variables', detail: 'every variable on every page, in one panel.' },
          { term: 'Pages', detail: 'add, rename, reorder and remove pages, and choose the home page.' },
          { term: 'Menu', detail: 'the header design and the links in the top menu.' },
          { term: 'Footer', detail: 'the footer design, its links and how they are laid out.' },
          { term: 'Site info', detail: 'shared details such as your business name or phone number.' },
        ]}
      />
      <BlockCallout variant="tip" title="Changes save on their own">
        The editor saves as you work, and the status bar shows when every change is saved.
        Changes to the menu, footer or shared details update every page that uses them.
      </BlockCallout>
    </Section>
  );
}
