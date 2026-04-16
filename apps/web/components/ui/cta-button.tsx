'use client';

import { track } from '@/lib/analytics';

export function CtaButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      onClick={() => track('cta_click', { location: 'hero' })}
      className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_8px_30px_rgba(56,189,248,0.35)] transition hover:scale-[1.02]"
    >
      {children}
    </a>
  );
}
