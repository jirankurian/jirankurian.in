import type { Metadata } from 'next';
import { architecturalPillars } from '@/lib/ecosystem';

export const metadata: Metadata = {
  title: 'Principles',
  description:
    'Core engineering and design principles guiding the Innvt ecosystem: local-first sovereignty, open-source client boundary, uniform structure, and NSA CNSA 2.0 post-quantum security.',
};

const governanceCommitments = [
  {
    title: 'Open-Source Forever Client Boundary',
    body: 'Client applications and engines that run locally on user hardware without requiring an Innvt server are architected for transparent Apache-2.0 open-source stewardship, cleanly air-gapped from strictly private core infrastructure and server backends.',
  },
  {
    title: 'Uniform Canonical Project Architecture',
    body: 'Every project shares one predictable physical repository structure, sole canonical checklist, automated zero-leak boundary guards, and non-root container deployment contract.',
  },
  {
    title: 'Cross-Platform Parity by Construction',
    body: 'Shared capabilities are consolidated once into core platform foundations rather than forked per device, preserving consistent ergonomics across desktop, mobile, tablet, foldable, wearable, spatial XR, and web.',
  },
  {
    title: 'Calm, Visual-First Craft',
    body: 'Interfaces prioritize clarity, WCAG AA/AAA contrast across Dark and Light Spatial Glassmorphism, keyboard accessibility, and zero telemetry clutter over noisy growth patterns.',
  },
] as const;

export default function PrinciplesPage() {
  return (
    <div className="mx-auto max-w-[var(--container-max-width)] space-y-16 px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
          Engineering &amp; Design Philosophy
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Principles
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">
          Foundational engineering invariants applied uniformly across every application, operating
          system layer, metaverse engine, and web portal in the Innvt ecosystem.
        </p>
      </header>

      <section aria-labelledby="core-pillars-title" className="space-y-6">
        <h2
          id="core-pillars-title"
          className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Four Technical Pillars
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {architecturalPillars.map((pillar) => (
            <article key={pillar.id} className="glass-card space-y-3 p-6">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
                  {pillar.index}
                </span>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{pillar.title}</h3>
              </div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{pillar.summary}</p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {pillar.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="governance-title" className="space-y-6">
        <h2
          id="governance-title"
          className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Governance &amp; Craft Invariants
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {governanceCommitments.map((item) => (
            <article key={item.title} className="glass-card space-y-2.5 p-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
