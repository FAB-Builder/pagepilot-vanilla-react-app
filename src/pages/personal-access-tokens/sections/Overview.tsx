import { Section, Code } from '../../../components/DocSection';
import StepList from '../../../components/StepList';

export default function Overview() {
  return (
    <Section id="overview" title="Overview">
      <p>
        A <strong>Personal Access Token (PAT)</strong> lets a script, CI job or AI agent call the
        Page Pilot API without a person signing in. It is sent as a Bearer token in the{' '}
        <Code>Authorization</Code> header.
      </p>
      <p>
        PATs belong to <strong>service accounts</strong>, not to normal users. A service account
        is a team member made for machines. It has its own email, roles and audit log, so you can
        see what it changed.
      </p>
      <StepList
        steps={[
          { title: 'Create a service account', body: 'give it a role and a token expiry.' },
          { title: 'Generate a PAT', body: 'open the service account and click Generate PAT.' },
          { title: 'Copy the token', body: 'it is shown only once.' },
          { title: 'Call the API', body: 'send the token as a Bearer header.' },
        ]}
      />
    </Section>
  );
}
