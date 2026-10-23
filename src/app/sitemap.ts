import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config';
import { TOPIC_SLUGS, CONTENT, topicLocales } from '@/lib/topics';

// Keep in sync with the routes under src/app/[locale]/
const pages = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

function topicEntries(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const slug of TOPIC_SLUGS) {
    const locales = topicLocales(slug); // only locales that have content
    if (locales.length === 0) continue;
    const def = locales.includes('el') ? 'el' : locales[0];
    for (const locale of locales) {
      const languages: Record<string, string> = {};
      for (const l of locales) languages[l] = `${siteConfig.url}/${l}/${slug}`;
      languages['x-default'] = `${siteConfig.url}/${def}/${slug}`;
      entries.push({
        url: `${siteConfig.url}/${locale}/${slug}`,
        lastModified: new Date(siteConfig.contentUpdated),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
        alternates: { languages },
      });
    }
  }
  return entries;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${page}`,
      lastModified: new Date(siteConfig.contentUpdated),
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : 0.3,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${siteConfig.url}/${l}${page}`])
        ),
      },
    }))
  );
  return [...staticPages, ...topicEntries()];
}
