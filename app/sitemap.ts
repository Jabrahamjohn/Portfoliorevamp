import { MetadataRoute } from 'next';
import cybersecurityData from '../content/cybersecurity.json';

const BASE_URL = 'https://aj.ajnetworks.co';

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemap: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/ajnetworks`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cybersecurity`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/engineering`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/certifications`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/cv`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // Add dynamic labs
  cybersecurityData.labs.forEach((lab: any) => {
    sitemap.push({
      url: `${BASE_URL}/cybersecurity/labs/${lab.id}`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    });
  });

  // Add dynamic writeups
  cybersecurityData.writeups.forEach((writeup: any) => {
    sitemap.push({
      url: `${BASE_URL}/cybersecurity/writeups/${writeup.id}`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    });
  });

  return sitemap;
}
