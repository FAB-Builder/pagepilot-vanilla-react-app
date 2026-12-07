import { Section, Code } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function HeaderFooter() {
  return (
    <Section id="header-footer" title="Header & footer">
      <p>
        Every page of a website shows the same header and footer. You edit them once in the Menu
        and Footer tabs, and Page Pilot writes the change into every page.
      </p>

      <h3 className="font-semibold text-ink">Design</h3>
      <p>
        <strong>Header design</strong> and <strong>Footer design</strong> list the navigation and
        footer designs from your section library. The design you pick replaces the header or
        footer on every page. Until you pick a header design, every page uses the home page's
        header.
      </p>

      <h3 className="font-semibold text-ink">Links</h3>
      <TermList
        items={[
          { term: 'Add page link', detail: 'pick a page of the website. Its address follows the page, even after a rename.' },
          {
            term: 'Add other link',
            detail: (
              <>
                any address: <Code>https://…</Code>, <Code>#section</Code> or{' '}
                <Code>mailto:…</Code>.
              </>
            ),
          },
          { term: 'Label', detail: 'the text shown in the menu.' },
          { term: 'Goes to', detail: 'change where a link points, or choose Other link… for a free address.' },
          { term: 'Add dropdown item', detail: 'nest links under a header link to make a dropdown.' },
        ]}
      />

      <h3 className="font-semibold text-ink">Footer layout</h3>
      <TermList
        items={[
          { term: 'Inline links', detail: 'all footer links in one row.' },
          { term: 'Columns', detail: 'each link starts a column. Use Add link to this column to fill it.' },
        ]}
      />

      <BlockCallout variant="tip" title="Re-apply header & footer to all pages">
        If a page's header or footer was changed by hand and no longer matches, click{' '}
        <strong>Re-apply header &amp; footer to all pages</strong> in the Menu tab. It writes the
        website's current header and footer into every page again.
      </BlockCallout>
    </Section>
  );
}
