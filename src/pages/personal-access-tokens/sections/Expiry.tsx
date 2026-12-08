import { Section, Code } from '../../../components/DocSection';

export default function Expiry() {
  return (
    <Section id="expiry" title="Expiry & safety">
      <ul className="my-4 list-disc space-y-2 pl-6 text-sm text-slate-600">
        <li>
          When a token expires, the API returns <Code>401</Code>. Generate a new one and replace the
          old value wherever it is used.
        </li>
        <li>
          Keep tokens in environment variables or a secrets manager, for example{' '}
          <Code>PP_TOKEN</Code>. Never put them in front-end code, a page, or a git commit.
        </li>
        <li>
          If a token is pasted into a shared file, chat or log, treat it as leaked. Generate a new
          one and stop using the old one.
        </li>
        <li>
          Everything a token does is recorded in the service account's <strong>Audit Logs</strong>.
        </li>
      </ul>
    </Section>
  );
}
