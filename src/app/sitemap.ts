import { MetadataRoute } from 'next'

const SITE_URL = 'https://garagexpress.ca'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/fr/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          fr: `${SITE_URL}/fr/`,
          en: `${SITE_URL}/en/`,
        },
      },
    },
    {
      url: `${SITE_URL}/en/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          fr: `${SITE_URL}/fr/`,
          en: `${SITE_URL}/en/`,
        },
      },
    },
    {
      url: `${SITE_URL}/gpp`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]
}
