import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/membres/', '/admin/'],
    },
    sitemap: 'https://afcii.org/sitemap.xml',
  };
}