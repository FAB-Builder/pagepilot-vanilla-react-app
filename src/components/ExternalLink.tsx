import type { ReactNode } from 'react';

export default function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
    >
      {children}
    </a>
  );
}
