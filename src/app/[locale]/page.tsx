import { routing } from '@/i18n/routing';
import { siteConfig, heroImageAbsolute } from '@/config';
import { getMessages, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TableOfContents from '@/components/TableOfContents';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import WeatherSection from '@/components/WeatherSection';
import InfoSection from '@/components/InfoSection';
import HistorySection from '@/components/HistorySection';
import HeritageSection from '@/components/HeritageSection';
import LegendsSection from '@/components/LegendsSection';
import RouteSection from '@/components/RouteSection';
import ItinerariesSection from '@/components/ItinerariesSection';
import SeasonalStrategySection from '@/components/SeasonalStrategySection';
import FacilitiesSection from '@/components/FacilitiesSection';
import EtiquetteSection from '@/components/EtiquetteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import SourcesSection from '@/components/SourcesSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';
import TopicLinks from '@/components/TopicLinks';
import { featuredNearby } from '@/lib/nearby';
import { topicSlugsForLocale, type TopicLocale } from '@/lib/topics';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(await getMessages(), locale, `${siteConfig.url}/${locale}`);

  return (
    <>
      <Header />
      <main>
        {jsonLd.map((object) => (
          <script key={object['@type'].toString()} type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(object).replace(/</g, '\\u003c') }} />
        ))}
        <Hero />
        <TableOfContents />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <WeatherSection />
        <InfoSection />
        <HistorySection />
        <HeritageSection />
        <LegendsSection />
        <RouteSection />
        <ItinerariesSection />
        <SeasonalStrategySection />
        <FacilitiesSection />
        <EtiquetteSection />
        <PhotoSpotsSection />
        <Gallery />
        <Reviews />
        <FAQ />
        <SourcesSection />
        <MapEmbed />
        <TopicLinks locale={locale as TopicLocale} nearby slugs={['nearby', ...featuredNearby]} />
        <TopicLinks
          locale={locale as 'el' | 'en' | 'zh'}
          slugs={topicSlugsForLocale(locale as TopicLocale).filter((slug) => slug !== 'nearby' && !slug.startsWith('nearby/'))}
        />
      </main>
      <Footer />
    </>
  );
}

function buildJsonLd(messages: Awaited<ReturnType<typeof getMessages>>, locale: string, selfUrl: string) {
  const text = messages as unknown as typeof import('@/messages/en.json');
  const faqItems = (text.faq.items || []) as Array<{ q: string; a: string }>;

  const touristAttraction = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${siteConfig.url}/#attraction`,
    name: siteConfig.attractionFullName,
    alternateName: [
      siteConfig.attractionShortName,
      siteConfig.attractionGreekName,
      `${siteConfig.city} ${siteConfig.attractionFullName}`,
      'Trigonion-Turm',
      'Trigonenturm',
      'Trigonion Kulesi',
      'Torre della Catena',
    ],
    description: text.meta.description,
    telephone: siteConfig.phone,
    url: siteConfig.url,
    image: [heroImageAbsolute],
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.stateProvince,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.latitude,
      longitude: siteConfig.longitude,
    },
    hasMap: siteConfig.mapsUrl,
    sameAs: [siteConfig.mapsUrl, siteConfig.govtTourismUrl],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  // Publisher identity — identifies the independent editorial project (E-E-A-T)
  const organization = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'NGO'],
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.organizationName,
    alternateName: siteConfig.siteName,
    url: siteConfig.url,
    description: text.footer.organizationDescription,
  };

  const webSite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.siteName,
    inLanguage: routing.locales,
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };

  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${selfUrl}#webpage`,
    url: selfUrl,
    name: text.meta.title,
    description: text.meta.description,
    inLanguage: locale,
    dateModified: siteConfig.contentUpdated,
    isPartOf: {
      '@id': `${siteConfig.url}/#website`,
    },
    about: {
      '@id': `${siteConfig.url}/#attraction`,
    },
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };

  return [touristAttraction, faqPage, organization, webSite, webPage];
}
