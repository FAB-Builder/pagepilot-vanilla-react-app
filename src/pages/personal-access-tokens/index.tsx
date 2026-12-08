import DocLayout from '../../components/DocLayout';
import DocHeader from '../../components/DocHeader';
import ExternalLink from '../../components/ExternalLink';
import { PAGEPILOT_USERS_URL } from '../../lib/ahd';
import { PAT_SECTIONS } from './sectionList';
import { Overview, ServiceAccount, Generate, UseToken, Expiry, Troubleshooting } from './sections';

export default function PersonalAccessTokens() {
  return (
    <DocLayout title="Personal Access Tokens" sections={PAT_SECTIONS}>
      <article>
        <DocHeader title="Personal Access Tokens">
          Create a service account in{' '}
          <ExternalLink href={PAGEPILOT_USERS_URL}>Page Pilot → Users</ExternalLink>, generate a
          token for it, and use the token to call the Page Pilot API from scripts and agents.
        </DocHeader>
        <Overview />
        <ServiceAccount />
        <Generate />
        <UseToken />
        <Expiry />
        <Troubleshooting />
      </article>
    </DocLayout>
  );
}
