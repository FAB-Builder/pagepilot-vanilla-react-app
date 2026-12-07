import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default function DocLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
      {children}
    </Link>
  );
}
