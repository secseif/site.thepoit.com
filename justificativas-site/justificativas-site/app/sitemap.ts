import type { MetadataRoute } from 'next';
import { SITE_URL, PDF } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: agora, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}${PDF}`, lastModified: agora, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
