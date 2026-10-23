import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import { getTopic, topicSlugsForLocale, topicLocales, type TopicLocale } from '@/lib/topics';
import TopicPage from '@/components/TopicPage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const TOPIC_LOCALES: TopicLocale[] = ['el', 'en'];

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
  return {
    title: content.title,
    description: content.description,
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
      <Header />
      <TopicPage locale={locale as TopicLocale} slug={path} content={content} siteUrl={siteConfig.url} />
      <Footer />
    </>
  );
}
