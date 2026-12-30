'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
        Unexpected Error
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Something went wrong
      </h1>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        An unexpected rendering error occurred. You can retry loading this view safely.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-[var(--accent-gold)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-gold)]"
      >
        Try again
      </button>
    </div>
  );
}
