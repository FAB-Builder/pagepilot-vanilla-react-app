import type { ReactNode } from 'react';

export interface TermItem {
  term: ReactNode;
  detail: ReactNode;
}

export default function TermList({ items }: { items: TermItem[] }) {
  return (
    <ul className="my-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
      {items.map((item, index) => (
        <li key={index}>
          <strong className="text-ink">{item.term}</strong> — {item.detail}
        </li>
      ))}
    </ul>
  );
}
