import DocLayout from '../../components/DocLayout';
import DocHeader from '../../components/DocHeader';
import ExternalLink from '../../components/ExternalLink';
import { PAGEPILOT_SITES_URL } from '../../lib/ahd';
import { WEBSITES_SECTIONS } from './sectionList';
import {
  Overview,
  CreateSite,
  SiteEditor,
  SharedVariables,
  ManagePages,
  HeaderFooter,
  Publish,
  WebsiteTemplates,
  ManageWebsites,
} from './sections';

export default function Websites() {
  return (
    <DocLayout title="Websites" sections={WEBSITES_SECTIONS}>
      <article>
        <DocHeader title="Websites">
          Build a multi-page site in <ExternalLink href={PAGEPILOT_SITES_URL}>Page Pilot → Websites</ExternalLink>{' '}
          with one menu, one footer and shared details across every page, then publish all of it
          in one step.
        </DocHeader>
        <Overview />
        <CreateSite />
        <SiteEditor />
        <SharedVariables />
        <ManagePages />
        <HeaderFooter />
        <Publish />
        <WebsiteTemplates />
        <ManageWebsites />
      </article>
    </DocLayout>
  );
}
