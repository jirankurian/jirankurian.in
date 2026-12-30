import type { Metadata } from 'next';
import {
  ecosystemDomainFilters,
  ecosystemProjects,
  type EcosystemDomain,
} from '@/lib/ecosystem';

export const metadata: Metadata = {
  title: 'Ecosystem',
  description:
    'Complete directory of the 14 platforms, intelligence substrates, applications, engines, and partner portals across the Innvt ecosystem.',
};

const domainOrder: readonly EcosystemDomain[] = [
  'umbrella-os',
  'applications',
  'metaverse-games',
  'brands-partners',
];

const domainDescriptions: Record<EcosystemDomain, string> = {
  'umbrella-os':
    'Corporate umbrella, offline-first autonomous operating system, and pure-Rust AI substrate powering the entire ecosystem.',
  applications:
    'Local-first personal, civic, family, sports, commerce, and verifiable identity applications built on shared multi-device foundations.',
  'metaverse-games':
    'Real-physics spatial metaverse and pure-Rust Bevy governance simulation engines powered natively by Ava Core.',
  'brands-partners':
    'Independent ecosystem brands and flagship external institutions connected cleanly to Innvt platforms.',
};

export default function EcosystemPage() {
  return (
    <div className="mx-auto max-w-[var(--container-max-width)] space-y-16 px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
          Directory · {ecosystemProjects.length} Initiatives
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Innvt Ecosystem Directory
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">
          Every product, intelligence engine, brand, and partner portal follows uniform project
          structure, local-first client sovereignty, and NSA CNSA 2.0 post-quantum security
          standards.
        </p>
      </header>

      <div className="space-y-16">
        {domainOrder.map((domain) => {
          const filterMeta = ecosystemDomainFilters.find((item) => item.id === domain);
          const items = ecosystemProjects.filter((project) => project.domain === domain);
          return (
            <section key={domain} aria-labelledby={`section-${domain}`} className="space-y-6">
              <div className="space-y-1.5 border-b border-[var(--border-glass-subtle)] pb-4">
                <div className="flex items-center justify-between gap-4">
                  <h2
                    id={`section-${domain}`}
                    className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                  >
                    {filterMeta?.label}
                  </h2>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {items.length} {items.length === 1 ? 'initiative' : 'initiatives'}
                  </span>
                </div>
                <p className="max-w-3xl text-sm text-[var(--text-secondary)]">
                  {domainDescriptions[domain]}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {items.map((project) => (
                  <article key={project.slug} className="glass-card flex flex-col justify-between p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: project.accentTextToken }}
                        >
                          {project.category}
                        </span>
                        <span className="rounded-full border border-[var(--border-glass-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          {project.stage}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {project.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-[var(--border-glass-subtle)] pt-3">
                      <p className="font-mono text-xs text-[var(--text-muted)]">{project.stack}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
