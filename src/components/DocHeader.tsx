import type { ReactNode } from 'react';

export default function DocHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="mb-8 border-b border-slate-200 pb-6">
      <h1 className="mt-1 w-fit text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-lg leading-relaxed text-slate-600">{children}</p>
    </header>
  );
}
