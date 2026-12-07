import { Section, Code } from '../../../components/DocSection';
import ExternalLink from '../../../components/ExternalLink';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';
import { PAGEPILOT_SITES_URL } from '../../../lib/ahd';

export default function CreateSite() {
  return (
    <Section id="create" title="Create a website">
      <p>
        Open <ExternalLink href={PAGEPILOT_SITES_URL}>Page Pilot → Websites</ExternalLink> and click{' '}
        <strong>Create website</strong>. The dialog has three steps.
      </p>

      <h3 className="font-semibold text-ink">1. Choose design</h3>
      <p>
        Pick a <strong>website template</strong> from the list. Each one is a ready set of pages,
        and the preview shows every page before you commit. Filter the list by group or tag, or
        search it. To build your own set of pages instead, choose <strong>Start from Scratch</strong>.
      </p>

      <h3 className="font-semibold text-ink">2. Your pages</h3>
      <TermList
        items={[
          { term: 'Website name', detail: 'the name shown in your list of websites.' },
          {
            term: 'Root path',
            detail: (
              <>
                follows the name until you change it. Your home page opens at this path, and the
                other pages sit under it, for example <Code>/acme</Code> and{' '}
                <Code>/acme/about</Code>.
              </>
            ),
          },
          {
            term: 'Pages',
            detail:
              'the first page is your home page. Rename, remove or add pages here, or click a preview to see the full page.',
          },
        ]}
      />
      <p>
        <strong>Add page</strong> lets you choose a page template or a <strong>Blank page</strong>.
        A blank page has nothing to fill in; you design it in the page editor after the website is
        created.
      </p>

      <h3 className="font-semibold text-ink">3. Fill in your content</h3>
      <p>
        Fill in each page's variables, with a live preview beside them. This works the same way
        as creating a single page from a template. To save typing, describe your business in{' '}
        <strong>Fill with AI</strong>. The AI then writes the variables for every page. Click{' '}
        <strong>See what it wrote</strong> to review the result, or <strong>Regenerate</strong> to
        try again.
      </p>
      <p>
        Click <strong>Create website</strong> to finish. Page Pilot creates every page as a draft,
        puts the same header and footer on each one, and opens the website editor.
      </p>

      <BlockCallout variant="warning" title="The root path must be free">
        If another page in your workspace already uses the root path, creation stops and tells
        you. Page Pilot never quietly moves your site to a different address. Choose another root
        path and try again.
      </BlockCallout>
    </Section>
  );
}
