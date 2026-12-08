import { Section, Code } from '../../../components/DocSection';
import StepList from '../../../components/StepList';
import TermList from '../../../components/TermList';
import { BlockCallout } from '../../blocks/shared/BlockCallout';

export default function Generate() {
  return (
    <Section id="generate" title="Generate a PAT">
      <p>
        Use this to get a new token for an existing service account, for example when the old one
        expires or is lost.
      </p>
      <StepList
        steps={[
          { title: 'Open the service account', body: 'in the Users list, click View on the row.' },
          {
            title: 'Click Generate PAT',
            body: 'top right of the View Team Member page, next to Audit Logs.',
          },
          { title: 'Check the password and expiry', body: 'see the fields below.' },
          { title: 'Click Generate', body: 'the token appears under Generated Token.' },
          { title: 'Copy the token', body: 'use the copy icon next to it, then store it somewhere safe.' },
        ]}
      />
      <TermList
        items={[
          {
            term: 'Password',
            detail: (
              <>
                the service account password. It is filled in for you, so leave it as it is unless
                you changed it. Use the eye icon to show it.
              </>
            ),
          },
          {
            term: 'Expiry',
            detail: (
              <>
                how long the token works, as a number and a unit. The default is <Code>30d</Code>.
                Other examples: <Code>60d</Code>, <Code>90d</Code>.
              </>
            ),
          },
        ]}
      />
      <BlockCallout variant="warning" title="The token is shown once">
        Copy the token before you close the dialog. When you close it, the token is gone. You can
        only generate a new one.
      </BlockCallout>
    </Section>
  );
}
