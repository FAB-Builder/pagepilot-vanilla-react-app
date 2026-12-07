import { Section } from '../../../components/DocSection';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function WebsiteTemplates() {
  return (
    <Section id="website-templates" title="Website templates">
      <p>
        A <strong>website template</strong> is a saved, ordered list of page templates. The first
        one is the home page. It also stores the default values of every page's variables, so a
        new website starts filled in.
      </p>
      <p>
        While creating a website, change its pages or values and click{' '}
        <strong>Save as new template</strong>. Give the template:
      </p>
      <TermList
        items={[
          { term: 'Template name', detail: 'shown in the design list.' },
          { term: 'Description', detail: 'optional, shown with the preview.' },
          { term: 'Group', detail: 'templates are listed under their group, for example Healthcare.' },
          { term: 'Tags', detail: 'press Enter to add a tag. Tags filter the design list.' },
        ]}
      />
      <BlockCallout variant="warning" title="Global templates">
        Template managers can switch on <strong>Global</strong> to make a website template
        available to every workspace. Its page templates must be global too. Page Pilot makes
        them global when it can, and tells you which ones it could not change.
      </BlockCallout>
    </Section>
  );
}
