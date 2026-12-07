import { Section, Code } from '../../../components/DocSection';
import StepList from '../../../components/StepList';
import { PAGEPILOT_LIVE_HOST } from '../../../lib/ahd';

export default function Overview() {
  return (
    <Section id="overview" title="Overview">
      <p>
        A <strong>social card</strong> is a digital business card. It shows a person's name,
        title, contact details and links. Each card gets its own web address and QR code, so
        it can be shared from a phone, printed on a flyer or added to an email signature.
      </p>
      <p>
        Every card is a normal Page Pilot page tagged <Code>social-card</Code>. It is served
        at:
      </p>
      <pre className="rounded-lg bg-slate-100 px-4 py-3 font-mono text-sm text-slate-700">
        https://&#123;WORKSPACE_ID&#125;.{PAGEPILOT_LIVE_HOST}/card/&#123;link-name&#125;
      </pre>
      <StepList
        steps={[
          { title: 'Fill in the card', body: 'details, photo, links, theme and layout, with a live preview.' },
          { title: 'Turn on sharing and save', body: 'the card page goes live at its link.' },
          { title: 'Share it', body: 'copy the link or download the QR code.' },
        ]}
      />
    </Section>
  );
}
