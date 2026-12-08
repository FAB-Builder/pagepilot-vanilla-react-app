import { Section, Code } from '../../../components/DocSection';
import StepList from '../../../components/StepList';
import TermList from '../../../components/TermList';
import ExternalLink from '../../../components/ExternalLink';
import { BlockCallout } from '../../blocks/shared/BlockCallout';
import { PAGEPILOT_USERS_URL } from '../../../lib/ahd';

export default function ServiceAccount() {
  return (
    <Section id="service-account" title="Create a service account">
      <p>
        Skip this step if the service account already exists. Otherwise, create one in{' '}
        <ExternalLink href={PAGEPILOT_USERS_URL}>Page Pilot → Users</ExternalLink>.
      </p>
      <StepList
        steps={[
          { title: 'Turn on Show Service Accounts', body: 'the list now shows service accounts only.' },
          { title: 'Click Create Service Account', body: 'the create dialog opens.' },
          {
            title: 'Fill in the form',
            body: 'service account ID, role and expiration (see below).',
          },
          { title: 'Save', body: 'Page Pilot creates the account and shows its first token.' },
        ]}
      />
      <TermList
        items={[
          {
            term: 'Service Account ID',
            detail: (
              <>
                type a name and press Enter. If you leave out the domain, <Code>@fab-service.com</Code>{' '}
                is added. You can add several IDs at once.
              </>
            ),
          },
          {
            term: 'Role',
            detail: 'what the token can do. Give it the smallest role that does the job.',
          },
          {
            term: 'Expiration',
            detail: '30 days, 60 days, 90 days or No expiration.',
          },
        ]}
      />
      <BlockCallout variant="warning" title="Save the first token now">
        After you save, the dialog shows a token for each new service account. It will not be shown
        again. Copy it now, or generate a new one later.
      </BlockCallout>
    </Section>
  );
}
