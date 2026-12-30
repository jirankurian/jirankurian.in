import Link from 'next/link';
import { founderConfig, primaryNavItems } from '@/lib/site-config';

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--border-glass-subtle)] bg-[var(--surface-glass-nav)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[var(--container-max-width)] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {founderConfig.displayName}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {founderConfig.role}, {founderConfig.organization} · {founderConfig.productionDomain} ·
            NSA CNSA 2.0 Security Standard
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-xs">
          {primaryNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
