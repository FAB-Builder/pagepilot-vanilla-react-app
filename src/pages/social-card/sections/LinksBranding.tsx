import { Section } from '../../../components/DocSection';
import TermList from '../../../components/TermList';

export default function LinksBranding() {
  return (
    <Section id="links-branding" title="Links, banner & logo">
      <h3 className="font-semibold text-ink">Links</h3>
      <p>
        Click <strong>Add link</strong> and enter a name and URL. Add as many as you need: social
        profiles, your website, a booking page and so on.
      </p>
      <TermList
        items={[
          {
            term: 'Social profiles',
            detail:
              'links to Instagram, X (or Twitter), LinkedIn, Facebook, YouTube and GitHub are recognised from the URL and shown as icon buttons.',
          },
          { term: 'Other links', detail: 'shown as labelled chips.' },
          { term: 'Add icon', detail: 'upload your own icon for any link.' },
        ]}
      />
      <h3 className="font-semibold text-ink">Banner and logo</h3>
      <p>Both are optional.</p>
      <TermList
        items={[
          {
            term: 'Banner image',
            detail:
              'a wide picture shown softly behind the card. About 1600 × 620 pixels works best. The Business layout does not use a banner.',
          },
          { term: 'Logo', detail: "shown on the banner, for example your company's logo." },
        ]}
      />
    </Section>
  );
}
