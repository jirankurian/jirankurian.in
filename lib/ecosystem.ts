export type EcosystemDomain =
  | 'umbrella-os'
  | 'applications'
  | 'metaverse-games'
  | 'brands-partners';

export type LifecycleStage = 'Active Development' | 'Upcoming' | 'Ecosystem Initiative';

export interface EcosystemProject {
  slug: string;
  name: string;
  domain: EcosystemDomain;
  domainLabel: string;
  category: string;
  tagline: string;
  summary: string;
  stack: string;
  stage: LifecycleStage;
  accentToken: string;
  accentTextToken: string;
}

export interface ArchitecturalPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const ecosystemDomainFilters: ReadonlyArray<{
  id: 'all' | EcosystemDomain;
  label: string;
}> = [
  { id: 'all', label: 'All (14)' },
  { id: 'umbrella-os', label: 'Umbrella & OS' },
  { id: 'applications', label: 'Applications' },
  { id: 'metaverse-games', label: 'Metaverse & Games' },
  { id: 'brands-partners', label: 'Brands & Partners' },
];

export const ecosystemProjects: readonly EcosystemProject[] = [
  {
    slug: 'innvt',
    name: 'Innvt',
    domain: 'umbrella-os',
    domainLabel: 'Umbrella & OS',
    category: 'Corporate & Ecosystem Umbrella',
    tagline: 'Build Beyond — sovereign local-first systems & shared spatial foundations.',
    summary:
      'Parent ecosystem uniting pure-Rust local intelligence (Ava Core, Ava, Omega OS), shared multi-device Spatial Glassmorphism foundations (Framework), and sovereign consumer and institutional software.',
    stack: 'Umbrella · Framework · CNSA 2.0',
    stage: 'Active Development',
    accentToken: 'var(--accent-gold)',
    accentTextToken: 'var(--accent-gold)',
  },
  {
    slug: 'omega-os',
    name: 'Omega OS',
    domain: 'umbrella-os',
    domainLabel: 'Umbrella & OS',
    category: 'General Intelligence OS',
    tagline: 'Offline-first autonomous operating system with rescue-plane armor.',
    summary:
      'Integrates Ava, Ava Core, 5-zone MemKernel, and air-gap-gated crawl infrastructure beneath all OS layers while keeping core rescue services isolated with A/B rollback resilience.',
    stack: 'Pure Rust · Linux OS · Rescue Isolation',
    stage: 'Active Development',
    accentToken: 'var(--brand-omega)',
    accentTextToken: 'var(--brand-omega-text)',
  },
  {
    slug: 'ava',
    name: 'Ava',
    domain: 'umbrella-os',
    domainLabel: 'Umbrella & OS',
    category: 'Standalone Rust AI & FFI Substrate',
    tagline: 'Local-first + cloud AI assistant powered by Ava Core and MemKernel.',
    summary:
      'Standalone pure-Rust AI system backed by Ava Core (56+ certified offline specialist models on Metal & ARM64 NEON), a clean-room Rust Firecrawl engine, and compiled libava_mobile_ffi bindings.',
    stack: 'Pure Rust · Ava Core · libava_mobile_ffi',
    stage: 'Active Development',
    accentToken: 'var(--brand-ava)',
    accentTextToken: 'var(--brand-ava-text)',
  },
  {
    slug: 'tapal',
    name: 'Tapal',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Email & Communications',
    tagline: 'Private, local-first email built for clarity.',
    summary:
      'Local-first email and communications client engineered for speed, user custody of messages, open protocol interoperability, and multi-device parity.',
    stack: 'Framework · Ava FFI · Local-First',
    stage: 'Active Development',
    accentToken: 'var(--brand-tapal)',
    accentTextToken: 'var(--brand-tapal-text)',
  },
  {
    slug: 'aquavelle',
    name: 'Aquavelle',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Water & Commerce',
    tagline: 'Clean hydration commerce and delivery operations.',
    summary:
      'Sustainable hydration commerce, transparent logistics workflows, and dependable delivery operations built on shared Innvt foundations.',
    stack: 'Framework · Ava FFI · Commerce Ops',
    stage: 'Active Development',
    accentToken: 'var(--brand-aquavelle)',
    accentTextToken: 'var(--brand-aquavelle-text)',
  },
  {
    slug: 'kanakkupilla',
    name: 'Kanakkupilla',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Personal Finance & Wealth',
    tagline: 'Private personal finance and wealth clarity.',
    summary:
      'Local-first personal accounting, multi-currency ledger clarity, and household wealth stewardship built with zero ad-tech surveillance.',
    stack: 'Framework · Ava FFI · Encrypted Ledger',
    stage: 'Active Development',
    accentToken: 'var(--brand-kanakkupilla)',
    accentTextToken: 'var(--brand-kanakkupilla-text)',
  },
  {
    slug: 'rashtreeya',
    name: 'Rashtreeya',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Civic & Political Literacy',
    tagline: 'Strictly non-partisan civic & political literacy.',
    summary:
      'Local-first civic literacy platform crafted in Indian Tricolour Civic Glassmorphism, launching across India’s 22 scheduled languages and scaling globally.',
    stack: 'Framework · Ava + MemKernel · 22 Indic Languages',
    stage: 'Active Development',
    accentToken: 'var(--brand-rashtreeya)',
    accentTextToken: 'var(--brand-rashtreeya-text)',
  },
  {
    slug: 'palma',
    name: 'Palma',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Family & Ancestral Heritage',
    tagline: 'Connecting Generations. Uniting Families.',
    summary:
      'Local-first multi-generational family trees, preserved stories, ancestral roots, milestones, and family gatherings in Heritage Nilavilakku Maroon Glass.',
    stack: 'Framework · Ava + MemKernel · Local-First',
    stage: 'Active Development',
    accentToken: 'var(--brand-palma)',
    accentTextToken: 'var(--brand-palma-text)',
  },
  {
    slug: 'godha',
    name: 'Godha',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Sports & Championships',
    tagline: 'Achieve beyond your imagination.',
    summary:
      'End-to-end sports training centres, athlete development, and precision championship operations in Kinetic Championship Volt Glass, extensible via Godha Connect.',
    stack: 'Framework · Ava · Godha Connect',
    stage: 'Active Development',
    accentToken: 'var(--brand-godha)',
    accentTextToken: 'var(--brand-godha-text)',
  },
  {
    slug: 'folium',
    name: 'Folium',
    domain: 'applications',
    domainLabel: 'Applications',
    category: 'Global ID & Portfolio',
    tagline: 'Global ID & Genuine Portfolio — built on verified proof, not claims.',
    summary:
      'Cryptographic Global ID, portable verified achievement portfolio, and enterprise credentialing crafted in Sovereign Verified Teal Glass.',
    stack: 'Framework · Ava FFI · Cryptographic Proof',
    stage: 'Active Development',
    accentToken: 'var(--brand-folium)',
    accentTextToken: 'var(--brand-folium-text)',
  },
  {
    slug: 'brahmand',
    name: 'Brahmand',
    domain: 'metaverse-games',
    domainLabel: 'Metaverse & Games',
    category: 'Metaverse & Omniverse Engine',
    tagline: 'Real-Physics AR/VR + 2D Spatial Metaverse & Omniverse Engine.',
    summary:
      'Pure-Rust + wgpu/Metal engine powered natively by Ava, starting with a 1:1 true-scale photorealistic live Solar System driven by real ephemerides and numerical physics across desktop, mobile, Vision Pro, Android XR, and Quest.',
    stack: 'Pure Rust · wgpu/Metal · Ava Core',
    stage: 'Active Development',
    accentToken: 'var(--brand-brahmand)',
    accentTextToken: 'var(--brand-brahmand-text)',
  },
  {
    slug: 'ministers-of-state',
    name: 'MinistersOfState',
    domain: 'metaverse-games',
    domainLabel: 'Metaverse & Games',
    category: 'Bevy Pure-Rust Strategy Game',
    tagline: 'Pure-Rust political & governance strategy simulation.',
    summary:
      'Governance and strategy game & engine built on Bevy in pure Rust, powered natively by Ava, Ava Core, and MemKernel, linking one-way read-only with Rashtreeya.',
    stack: 'Bevy Pure Rust · Ava Core · MemKernel',
    stage: 'Upcoming',
    accentToken: 'var(--brand-minister)',
    accentTextToken: 'var(--brand-minister-text)',
  },
  {
    slug: 'veillumina',
    name: 'Veillumina',
    domain: 'brands-partners',
    domainLabel: 'Brands & Partners',
    category: 'Ecosystem Brand',
    tagline: 'Independent ecosystem initiative under unified Innvt web & security standards.',
    summary:
      'Dedicated brand presence (veillumina.in) engineered on the standardized Next.js App Router architecture and NSA CNSA 2.0 security baseline. Editorial overview pending final brand copy.',
    stack: 'Next.js · CNSA 2.0 Governance',
    stage: 'Ecosystem Initiative',
    accentToken: 'var(--accent-prism)',
    accentTextToken: 'var(--accent-prism-text)',
  },
  {
    slug: 'puliyanmakkal-shotokan-karate',
    name: 'Puliyanmakkal Shotokan Karate',
    domain: 'brands-partners',
    domainLabel: 'Brands & Partners',
    category: 'Flagship External Partner #1',
    tagline: 'Registered Shotokan Karate association connected to Godha Connect.',
    summary:
      'Flagship External Partner #1 demonstrating how independent sports institutions integrate cleanly with Godha’s multi-tenant dojo platform while retaining full ownership of their brand and public presence.',
    stack: 'Godha Connect · Next.js · Partner Portal',
    stage: 'Active Development',
    accentToken: 'var(--brand-palma)',
    accentTextToken: 'var(--brand-palma-text)',
  },
];

export const architecturalPillars: readonly ArchitecturalPillar[] = [
  {
    id: 'local-first',
    index: '01',
    title: 'Local-First Sovereignty',
    summary: 'Software that works offline on the user’s own hardware first.',
    detail:
      'Every client application is architected to remain useful without mandatory proprietary cloud lock-in, keeping personal communication, finances, heritage, and identity under direct user custody.',
  },
  {
    id: 'rust-intelligence',
    index: '02',
    title: 'Pure-Rust Intelligence Substrate',
    summary: 'Unified offline + cloud intelligence compiled once and shared everywhere.',
    detail:
      'Ava Core, 5-zone MemKernel, Ava, and Omega OS form a single vertically integrated pure-Rust substrate running natively on Apple Metal and ARM64 NEON with strict rescue-plane boundaries.',
  },
  {
    id: 'spatial-glass',
    index: '03',
    title: 'Write-Once Multi-Device Spatial Glass',
    summary: 'Calm, high-contrast Dark & Light craft across every screen class.',
    detail:
      'Shared visual grammar, keyboard/accessibility ergonomics, and cross-platform architecture scale consistently from desktops and phones to foldables, watches, web, and XR headsets.',
  },
  {
    id: 'cnsa-2',
    index: '04',
    title: 'NSA CNSA 2.0 Post-Quantum Security',
    summary: 'Post-quantum cryptography and zero-leak governance from Day 1.',
    detail:
      'Standardized across the ecosystem on NIST FIPS 203 ML-KEM-1024, FIPS 204 ML-DSA-87, FIPS 205 SLH-DSA, AES-256-GCM, SHA-384/SHA-512, and automated full-history zero-leak enforcement.',
  },
];
