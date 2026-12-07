import { Section } from '../../../components/DocSection';
import TermList from '../../../components/TermList';

export default function ThemeLayout() {
  return (
    <Section id="theme-layout" title="Theme & layout">
      <h3 className="font-semibold text-ink">Theme</h3>
      <p>
        Pick one of the preset themes: Lavender, Violet, Cloud, Black &amp; White, Blush, Paper,
        Ink, Ocean or Forest. Or choose <strong>Custom</strong> and set your own{' '}
        <strong>Background</strong>, <strong>Text</strong> and <strong>Accent</strong> colors.
      </p>
      <h3 className="font-semibold text-ink">Layout</h3>
      <TermList
        items={[
          { term: 'Classic', detail: 'a glass panel with a tilted photo and waves.' },
          { term: 'Split', detail: 'a photo pane with a contact list and a QR code.' },
          {
            term: 'Business',
            detail:
              'photo and contacts beside your logo, company and address. It shows the address and website instead of the description.',
          },
        ]}
      />
    </Section>
  );
}
