import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import { getTopic, topicSlugsForLocale, topicLocales, type TopicLocale } from '@/lib/topics';
import TopicPage from '@/components/TopicPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { routing } from '@/i18n/routing';
import { getPlace } from '@/lib/nearby';

const TOPIC_LOCALES = routing.locales;

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string[] }> = [];
  for (const locale of TOPIC_LOCALES) {
    for (const slug of topicSlugsForLocale(locale)) {
      params.push({ locale, slug: slug.split('/') });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const path = slug.join('/');
  const content = getTopic(path, locale as TopicLocale);
  if (!content) return {};
  const locales = topicLocales(path);
  const def = locales.includes('el') ? 'el' : locales[0];
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${siteConfig.url}/${l}/${path}`;
  languages['x-default'] = `${siteConfig.url}/${def}/${path}`;
  const place = getPlace(path, locale as TopicLocale);
  return {
    title: content.title,
    description: content.description,
    openGraph: {
      title: content.title,
      description: content.description,
      url: `${siteConfig.url}/${locale}/${path}`,
      images: place?.image ? [{ url: place.image.src, alt: place.name }] : [],
    },
    alternates: {
      canonical: `${siteConfig.url}/${locale}/${path}`,
      languages,
    },
  };
}

export default async function TopicRoute({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  const path = slug.join('/');
  if (!TOPIC_LOCALES.includes(locale as TopicLocale)) notFound();
  const content = getTopic(path, locale as TopicLocale);
  if (!content) notFound();
  return (
    <>
      <Header availableLocales={topicLocales(path)} />
      <TopicPage locale={locale as TopicLocale} slug={path} content={content} siteUrl={siteConfig.url} />
      <Footer />
    </>
  );
}
