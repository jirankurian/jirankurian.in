export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://jirankurian.in'
).replace(/\/+$/, '');

export interface PublicSocialChannel {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface FounderSiteConfig {
  canonicalSiteUrl: string;
  productionDomain: string;
  fullName: string;
  shortName: string;
  displayName: string;
  role: string;
  organization: string;
  /**
   * All unconfirmed personal details intentionally remain null / empty until
   * directly supplied and approved by Jiran Kurian Puliyanmakkal (JP).
   * Tracked privately in Requirements/OPEN_QUESTIONS.md outside this repository.
   */
  bioParagraphs: readonly string[] | null;
  location: string | null;
  publicContactEmail: string | null;
  publicSocialChannels: readonly PublicSocialChannel[];
  editorialNotice: string;
}

export const founderConfig: FounderSiteConfig = {
  canonicalSiteUrl: SITE_URL,
  productionDomain: 'jirankurian.in',
  fullName: 'Jiran Kurian Puliyanmakkal',
  shortName: 'JP',
  displayName: 'Jiran Kurian Puliyanmakkal (JP)',
  role: 'Founder & Systems Architect',
  organization: 'Innvt',
  bioParagraphs: null,
  location: null,
  publicContactEmail: null,
  publicSocialChannels: [],
  editorialNotice:
    'Personal biography, portrait selection, and public contact channels are intentionally parameterized and will appear here once directly confirmed by JP.',
};

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNavItems: readonly NavItem[] = [
  { label: 'Overview', href: '/' },
  { label: 'Ecosystem', href: '/ecosystem' },
  { label: 'Principles', href: '/principles' },
  { label: 'Contact', href: '/contact' },
];

export const publicRoutePaths = ['/', '/ecosystem', '/principles', '/contact'] as const;
