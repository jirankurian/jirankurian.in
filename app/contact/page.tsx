import type { Metadata } from 'next';
import { Globe, Mail, ShieldAlert, ExternalLink } from 'lucide-react';
import { founderConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Verified domain and parameterized public contact information for ${founderConfig.displayName}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[var(--container-max-width)] space-y-12 px-5 py-14 sm:px-8 sm:py-20">
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-gold)]">
          Contact &amp; Verification
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Contact
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">
          Official web presence for{' '}
          <span className="font-medium text-[var(--text-primary)]">
            {founderConfig.displayName}
          </span>
          . Only explicitly verified public channels are published here.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="glass-card space-y-4 p-6">
          <div className="flex items-center gap-3">
            <Globe aria-hidden="true" className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Canonical Domain</h2>
          </div>
          <p className="font-mono text-sm text-[var(--text-primary)]">
            {founderConfig.productionDomain}
          </p>
          {founderConfig.location ? (
            <p className="text-sm text-[var(--text-secondary)]">
              Location: {founderConfig.location}
            </p>
          ) : null}
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Served over TLS 1.3 with strict security headers and zero third-party analytics or
            tracking scripts.
          </p>
        </section>

        <section className="glass-card space-y-4 p-6">
          <div className="flex items-center gap-3">
            <Mail aria-hidden="true" className="h-5 w-5 text-[var(--accent-prism-text)]" />
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Public Channels</h2>
          </div>

          {founderConfig.publicContactEmail ? (
            <p className="text-sm text-[var(--text-secondary)]">
              Email:{' '}
              <a
                href={`mailto:${founderConfig.publicContactEmail}`}
                className="font-mono text-[var(--accent-gold)] hover:underline"
              >
                {founderConfig.publicContactEmail}
              </a>
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Direct public email and social profile links are awaiting confirmation from JP and
              will be enabled once verified.
            </p>
          )}

          {founderConfig.publicSocialChannels.length > 0 ? (
            <ul className="space-y-2 pt-2">
              {founderConfig.publicSocialChannels.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                  >
                    <span>{channel.label}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {channel.handle}
                    </span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      </div>

      <section className="glass-card flex items-start gap-4 p-6">
        <ShieldAlert
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-brahmand-text)]"
        />
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Security Vulnerability Disclosure
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Please report any security issues affecting this website or any Innvt repository
            privately via GitHub Private Vulnerability Reporting as documented in{' '}
            <code className="font-mono text-xs text-[var(--text-primary)]">SECURITY.md</code>. Do
            not open public issues for security vulnerabilities.
          </p>
        </div>
      </section>
    </div>
  );
}
