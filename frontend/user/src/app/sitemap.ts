// Libraries
import type { MetadataRoute } from 'next';

// Utils
import { EMPTY_ARRAY } from '@common/constants/defaults';

export const revalidate = 30; // 30 seconds

// Check output of this function in the browser console
// http://localhost:3000/sitemap.xml
// http://localhost:3000/robots.txt
// http://localhost:3000/llms.txt

export default function sitemap(): MetadataRoute.Sitemap {
  const isProd = process.env.NEXT_PUBLIC_ENV === 'production';
  const siteUrl = process.env.NEXT_PUBLIC_FRONT_END_URL;

  if (!isProd) return EMPTY_ARRAY;

  const staticRoutes: MetadataRoute.Sitemap = ['', '/login'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 1,
  }));

  return staticRoutes;
}
