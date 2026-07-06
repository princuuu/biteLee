import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://bitelee.app',
      lastModified: new Date(),
    },
    {
      url: 'https://bitelee.app/qr',
      lastModified: new Date(),
    },
  ];
}
