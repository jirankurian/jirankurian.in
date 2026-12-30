import type { MetadataRoute } from 'next';
import { publicRoutePaths, SITE_URL } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return publicRoutePaths.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: now,
    priority: path === '/' ? 1 : 0.8,
  }));
}
