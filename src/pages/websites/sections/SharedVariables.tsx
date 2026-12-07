import { Section } from '../../../components/DocSection';
import DocLink from '../../../components/DocLink';
import TermList from '../../../components/TermList';

export default function SharedVariables() {
  return (
    <Section id="variables" title="Variables & site info">
      <p>
        When pages come from <DocLink to="/pages/template-variables">templates</DocLink>, their
        variables are collected into one list for the whole website. Two variables with the same
        name are the same variable, so a <strong>Business name</strong> used on five pages is filled
        in once.
      </p>
      <TermList
        items={[
          {
            term: 'Variables tab',
            detail:
              'every variable of the website. Shared values update every page. A list changes only the page it is on. The page in the preview updates right away.',
          },
          {
            term: 'Site info tab',
            detail:
              'a quick form for the shared text, number and image values. Change a value and it updates on every page.',
          },
        ]}
      />
      <p>
        Lists and dates are edited from the page that shows them. Site info marks them with a
        short note instead of an input. If your pages have no variables yet, Site info stays empty
        until you add some, for example a business name or a phone number.
      </p>
    </Section>
  );
}
