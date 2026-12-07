import { Section } from '../../../components/DocSection';
import StepList from '../../../components/StepList';

export default function Overview() {
  return (
    <Section id="overview" title="Overview">
      <p>
        A <strong>website</strong> is a group of Page Pilot pages that share one header menu, one
        footer and one set of business details. Change the phone number once and every page shows
        the new one. Add a page and it appears in the menu on every other page.
      </p>
      <p>
        Every page in a website is an ordinary Page Pilot page. You can still open it in the page
        editor, and your app can fetch it with the same APIs as any other page.
      </p>
      <StepList
        steps={[
          { title: 'Create', body: 'pick a website template or start from scratch, then fill in your content.' },
          { title: 'Edit', body: 'change shared details, pages, the menu and the footer from one screen.' },
          { title: 'Publish', body: 'run the pre-publish check and put every page live in one step.' },
        ]}
      />
    </Section>
  );
}
