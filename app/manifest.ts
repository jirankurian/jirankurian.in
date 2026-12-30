import type { MetadataRoute } from 'next';
import { founderConfig } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${founderConfig.fullName} — Founder & Systems Architect`,
    short_name: founderConfig.shortName,
    description:
      'Personal founder & systems-architect portfolio and Innvt ecosystem hub for Jiran Kurian Puliyanmakkal (JP).',
    start_url: '/',
    display: 'standalone',
    background_color: '#07080d',
    theme_color: '#07080d',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
