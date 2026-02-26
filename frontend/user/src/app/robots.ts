// Libraries
import { MetadataRoute } from 'next';

// Utils
import { EMPTY_STRING, UNDEFINED } from '@common/constants/defaults';

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.NEXT_PUBLIC_ENV === 'production';
  const siteUrl = process.env.NEXT_PUBLIC_FRONT_END_URL;

  return {
    rules: [
      {
        userAgent: '*',
        allow: isProd ? '/' : EMPTY_STRING,
        disallow: isProd ? EMPTY_STRING : '/',
      },
    ],
    sitemap: isProd ? `${siteUrl}/sitemap.xml` : UNDEFINED,
  };
}
