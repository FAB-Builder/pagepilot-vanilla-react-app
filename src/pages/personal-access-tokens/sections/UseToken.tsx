import { Section, Code } from '../../../components/DocSection';
import CodeSnippet from '../../../components/CodeSnippet';
import { AUTH_HEADER_SNIPPET, VERIFY_TOKEN_SNIPPET, FETCH_SNIPPET } from '../snippets';

export default function UseToken() {
  return (
    <Section id="use-token" title="Use the token">
      <p>
        Send the token in the <Code>Authorization</Code> header of every API request. You do not
        need a cookie or a login call.
      </p>
      <CodeSnippet code={AUTH_HEADER_SNIPPET} language="http" title="Header" />
      <p>
        To check that a token works, call <Code>/auth/me</Code>. It returns the service account the
        token belongs to.
      </p>
      <CodeSnippet code={VERIFY_TOKEN_SNIPPET} language="bash" title="Check the token" />
      <CodeSnippet code={FETCH_SNIPPET} language="ts" title="From code" />
      <p>
        AI clients that connect to the Page Pilot MCP server without OAuth can use the same header.
      </p>
    </Section>
  );
}
