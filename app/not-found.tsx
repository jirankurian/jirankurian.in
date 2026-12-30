import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">404</p>
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Page not found
      </h1>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        The requested route does not exist on this site. Return to the overview or browse the full
        Innvt ecosystem directory.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/"
          className="rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-gold)]"
        >
          Back to Overview
        </Link>
        <Link
          href="/ecosystem"
          className="rounded-full border border-[var(--border-glass-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-glass-strong)]"
        >
          View Ecosystem
        </Link>
      </div>
    </div>
  );
}
