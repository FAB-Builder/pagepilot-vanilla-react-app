import { PAGEPILOT_API_HOST } from '../../lib/ahd';

export const AUTH_HEADER_SNIPPET = `Authorization: Bearer <YOUR_PAT>`;

export const VERIFY_TOKEN_SNIPPET = `curl ${PAGEPILOT_API_HOST}/auth/me \\
  -H "Authorization: Bearer $PP_TOKEN"`;

export const FETCH_SNIPPET = `const response = await fetch('${PAGEPILOT_API_HOST}/auth/me', {
  headers: { Authorization: \`Bearer \${process.env.PP_TOKEN}\` },
});`;
