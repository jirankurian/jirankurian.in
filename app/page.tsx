import Link from 'next/link';
import { ArrowRight, Layers, ShieldCheck, Cpu } from 'lucide-react';
import EcosystemExplorer from '@/components/EcosystemExplorer';
import { architecturalPillars, ecosystemProjects } from '@/lib/ecosystem';
import { founderConfig } from '@/lib/site-config';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[var(--container-max-width)] space-y-24 px-5 py-14 sm:px-8 sm:py-20">
      {/* Founder Hero */}
      <section aria-labelledby="hero-heading" className="space-y-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-glass-strong)] bg-[var(--surface-glass-secondary)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--accent-gold)]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
          {founderConfig.role} · {founderConfig.organization}
        </div>

        <div className="max-w-4xl space-y-5">
          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            {founderConfig.displayName}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
            Architecting sovereign, local-first software systems — uniting a pure-Rust intelligence
            substrate (<span className="text-[var(--text-primary)]">Ava Core</span>,{' '}
            <span className="text-[var(--text-primary)]">Ava</span>, and{' '}
            <span className="text-[var(--text-primary)]">Omega OS</span>), shared multi-device
            Spatial Glassmorphism foundations, and NSA CNSA 2.0 post-quantum security across the{' '}
            <span className="text-[var(--text-primary)]">Innvt</span> ecosystem.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#ecosystem"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-[var(--accent-on-gold)] transition-opacity hover:opacity-90"
          >
            Explore Ecosystem ({ecosystemProjects.length})
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <Link
            href="/principles"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass-subtle)] bg-[var(--surface-glass-secondary)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-glass-strong)]"
          >
            Architecture Principles
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass-subtle)] px-6 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-glass-strong)] hover:text-[var(--text-primary)]"
          >
            Contact
          </Link>
        </div>

        {/* High-level factual architecture overview strip */}
        <div className="grid gap-4 pt-4 sm:grid-cols-3">
          <div className="glass-card flex items-start gap-3.5 p-5">
            <Cpu aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Pure-Rust Core &amp; OS
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Ava Core, Ava, and Omega OS engineered for offline-first execution on Metal &amp;
                ARM64 NEON.
              </p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-3.5 p-5">
            <Layers
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-prism-text)]"
            />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {ecosystemProjects.length} Ecosystem Initiatives
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Umbrella platform, sovereign apps, real-physics metaverse engine, Bevy game &amp;
                partner portals.
              </p>
            </div>
          </div>
          <div className="glass-card flex items-start gap-3.5 p-5">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-brahmand-text)]"
            />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                NSA CNSA 2.0 Baseline
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                ML-KEM-1024, ML-DSA-87, SLH-DSA, AES-256-GCM, and SHA-384/512 standardized end to
                end.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Architectural Pillars */}
      <section aria-labelledby="pillars-heading" className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
              Foundations
            </p>
            <h2
              id="pillars-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Systems Architecture Pillars
            </h2>
          </div>
          <Link
            href="/principles"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-gold)] hover:underline"
          >
            Read full principles
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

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

      {/* Interactive Ecosystem Hub */}
      <section id="ecosystem" aria-labelledby="ecosystem-heading" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
              Ecosystem Hub
            </p>
            <h2
              id="ecosystem-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              The Innvt Ecosystem
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Fourteen coordinated platforms, engines, brands, and external partner initiatives
              architected around shared local-first engineering standards.
            </p>
          </div>
          <Link
            href="/ecosystem"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-gold)] hover:underline"
          >
            Full directory view
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <EcosystemExplorer />
      </section>

      {/* Honest Biography / Editorial Parameterization Card */}
      <section aria-labelledby="profile-heading">
        <div className="glass-card space-y-4 p-7 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
            Founder Note
          </p>
          <h2
            id="profile-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
          >
            About {founderConfig.fullName}
          </h2>
          {founderConfig.bioParagraphs ? (
            <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {founderConfig.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {founderConfig.editorialNotice}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
