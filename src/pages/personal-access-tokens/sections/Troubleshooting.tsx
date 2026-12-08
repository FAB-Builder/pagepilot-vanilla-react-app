import { Section, Code } from '../../../components/DocSection';
import TermList from '../../../components/TermList';

export default function Troubleshooting() {
  return (
    <Section id="troubleshooting" title="Troubleshooting">
      <TermList
        items={[
          {
            term: 'No Generate PAT button',
            detail:
              'the button only shows on service accounts, and only if your role can edit users. Normal users cannot have a PAT.',
          },
          {
            term: '"Password is required to generate PAT"',
            detail: 'the Password field is empty. Enter the service account password and try again.',
          },
          {
            term: <Code>401 Unauthorized</Code>,
            detail: 'the token is wrong, expired, or missing the Bearer prefix. Generate a new one.',
          },
          {
            term: <Code>403 Forbidden</Code>,
            detail: "the token works, but the service account's role does not allow this action.",
          },
        ]}
      />
    </Section>
  );
}
