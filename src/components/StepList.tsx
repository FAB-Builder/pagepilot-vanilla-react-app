import type { ReactNode } from 'react';

export interface StepItem {
  title: ReactNode;
  body?: ReactNode;
}

export default function StepList({ steps }: { steps: StepItem[] }) {
  return (
    <ol className="my-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
      {steps.map((step, index) => (
        <li key={index}>
          <strong className="text-ink">
            {index + 1}. {step.title}
          </strong>
          {step.body && <> — {step.body}</>}
        </li>
      ))}
    </ol>
  );
}
