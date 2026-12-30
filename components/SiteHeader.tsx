'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun } from 'lucide-react';
import { founderConfig, primaryNavItems } from '@/lib/site-config';
import { useTheme } from './ThemeProvider';

export default function SiteHeader() {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="mx-auto flex max-w-[var(--container-max-width)] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-glass-secondary)] font-mono text-xs font-bold tracking-wider text-[var(--accent-gold)] transition-transform duration-200 group-hover:scale-[1.03]"
          >
            {founderConfig.shortName}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-[var(--text-primary)]">
              Jiran Kurian
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {founderConfig.productionDomain}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {primaryNavItems.map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[var(--surface-glass-secondary)] text-[var(--text-primary)] ring-1 ring-[var(--border-glass-strong)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-glass-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-glass-subtle)] bg-[var(--surface-glass-secondary)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-glass-strong)]"
          >
            <Sun aria-hidden="true" className="theme-icon-dark h-4 w-4 text-[var(--accent-gold)]" />
            <Moon
              aria-hidden="true"
              className="theme-icon-light h-4 w-4 text-[var(--accent-prism-text)]"
            />
            <span className="theme-label-dark hidden sm:inline">Light</span>
            <span className="theme-label-light hidden sm:inline">Dark</span>
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      <nav
        aria-label="Mobile primary navigation"
        className="flex items-center justify-center gap-1 border-t border-[var(--border-glass-subtle)] px-3 py-2 md:hidden"
      >
        {primaryNavItems.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[var(--surface-glass-secondary)] text-[var(--text-primary)] ring-1 ring-[var(--border-glass-strong)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
