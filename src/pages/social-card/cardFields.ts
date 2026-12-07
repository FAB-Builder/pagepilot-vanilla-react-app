import type { ApiRow } from '../../components/ApiTable';

export const CARD_FIELDS: ApiRow[] = [
  { property: 'Name', description: 'Required. The main line of the card.', type: 'text, max 50' },
  { property: 'Title', description: 'Job title, shown under the name.', type: 'text, max 60' },
  { property: 'Company name', description: 'Shown with the title, and beside the logo in the Business layout.', type: 'text, max 60' },
  { property: 'Business description', description: 'A short paragraph about you or your business.', type: 'text, max 200' },
  { property: 'Email', description: 'Shown as an email contact action.', type: 'text, max 100' },
  { property: 'Phone', description: 'Leave it empty to hide it.', type: 'text, max 20' },
  { property: 'WhatsApp number', description: 'Country code and number with no spaces, for example 919876543210.', type: 'text, max 15' },
  { property: 'Address', description: 'Shown in the Business layout only.', type: 'text, max 150' },
  { property: 'Website', description: 'Shown in the Business layout only.', type: 'text, max 200' },
];
