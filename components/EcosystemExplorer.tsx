'use client';

import { useState } from 'react';
import {
  ecosystemDomainFilters,
  ecosystemProjects,
  type EcosystemDomain,
} from '@/lib/ecosystem';

type FilterId = 'all' | EcosystemDomain;

export default function EcosystemExplorer() {
  const [selectedDomain, setSelectedDomain] = useState<FilterId>('all');

  const visibleProjects =
    selectedDomain === 'all'
      ? ecosystemProjects
      : ecosystemProjects.filter((project) => project.domain === selectedDomain);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter ecosystem initiatives by domain"
        className="flex flex-wrap items-center gap-2"
      >
        {ecosystemDomainFilters.map((filter) => {
          const active = selectedDomain === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedDomain(filter.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                active
                  ? 'border border-[var(--border-glass-strong)] bg-[var(--surface-glass-secondary)] text-[var(--text-primary)] shadow-sm'
                  : 'border border-[var(--border-glass-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-glass-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article key={project.slug} className="glass-card flex flex-col justify-between p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.accentToken }}
                  />
                  {project.domainLabel}
                </span>
                <span className="rounded-full border border-[var(--border-glass-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  {project.stage}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {project.name}
                </h3>
                <p
                  className="mt-0.5 text-xs font-medium"
                  style={{ color: project.accentTextToken }}
                >
                  {project.category}
                </p>
              </div>

              <p className="text-sm font-medium leading-snug text-[var(--text-primary)]">
                {project.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
            </div>

            <div className="mt-5 border-t border-[var(--border-glass-subtle)] pt-3.5">
              <p className="font-mono text-[11px] text-[var(--text-muted)]">{project.stack}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
