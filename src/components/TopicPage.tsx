import type { TopicContent, TopicLocale } from '@/lib/topics';
import { CONTENT } from '@/lib/topics';
import { getPlace, nearbyLabels } from '@/lib/nearby';
import Image from 'next/image';

const LABELS: Record<TopicLocale, { related: string; onThisPage: string; back: string }> = {
  el: { related: 'Σχετικές σελίδες', onThisPage: 'Σε αυτή τη σελίδα', back: 'Αρχική' },
  en: { related: 'Related pages', onThisPage: 'On this page', back: 'Home' },
  zh: { related: '相关页面', onThisPage: '本页内容', back: '首页' },
};

export default function TopicPage({
  locale,
  slug,
  content,
  siteUrl,
}: {
  locale: TopicLocale;
  slug: string;
  content: TopicContent;
  siteUrl: string;
}) {
  const labels = LABELS[locale];
  const visit = nearbyLabels[locale];
  const place = getPlace(slug, locale);
  const url = `${siteUrl}/${locale}/${slug}`;
  const related = (content.related || [])
    .map((r) => ({ slug: r, c: CONTENT[r]?.[locale] }))
    .filter((r) => r.c) as Array<{ slug: string; c: TopicContent }>;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: content.title,
        description: content.description,
        ...(place ? { mainEntity: { '@id': `${url}#place` } } : {}),
        inLanguage: locale === 'el' ? 'el-GR' : locale === 'en' ? 'en-US' : 'zh-CN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: labels.back,
            item: `${siteUrl}/${locale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: content.title,
            item: url,
          },
        ],
      },
      ...(place ? [{
        '@type': 'TouristAttraction',
        '@id': `${url}#place`,
        name: place.name,
        alternateName: place.localName,
        hasMap: place.map,
        ...(place.image ? { image: new URL(place.image.src, siteUrl).href } : {}),
      }] : []),
      ...(content.faq.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: content.faq.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="section-padding mt-16">
      <div className="max-w-3xl mx-auto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />

        {/* Breadcrumb */}
        <nav className="text-sm mb-6" style={{ color: 'var(--text-muted)' }} aria-label="breadcrumb">
          <a href={`/${locale}`} style={{ color: 'var(--accent)' }}>
            {labels.back}
          </a>
          <span className="mx-2">/</span>
          <span>{content.title}</span>
        </nav>

        <h1
          className="font-display text-3xl sm:text-4xl font-semibold mb-4"
          style={{ color: 'var(--text-primary)' }}
        >
          {content.title}
        </h1>

        {place && (
          <div className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <p className="mb-2">{place.localName} · {place.area}</p>
            <p className="mb-2">{place.hours}</p>
            <a href={place.map} className="underline" style={{ color: 'var(--accent)' }}>{visit.map} · {place.name}</a>
          </div>
        )}
        {place?.image && (
          <figure className="mb-8">
            <Image src={place.image.src} alt={place.name} width={800} height={600} unoptimized
              className="max-h-[30rem] h-auto w-full rounded-xl object-contain" />
            <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              {place.name} · <a href={place.image.file} className="underline">{visit.photoSource}</a>
            </figcaption>
          </figure>
        )}
        {place && (
          <section className="mb-8 rounded-xl p-5 leading-relaxed" style={{ background: 'var(--card-bg)' }}
            aria-labelledby="about-place">
            <h2 id="about-place" className="font-display text-2xl font-semibold mb-3">
              {visit.about}{locale === 'zh' ? '' : ' '}{place.name}
            </h2>
            {place.authority && <p className="mb-2">{place.authority}</p>}
            <p>{place.history}</p>
          </section>
        )}
        {content.intro !== place?.tip && (
          <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            {content.intro}
          </p>
        )}

        {place && (
          <>
            <section className="mb-8">
              <h2 className="font-display text-2xl font-semibold mb-3">{visit.basics}</h2>
              <dl className="divide-y rounded-xl p-4" style={{ background: 'var(--card-bg)' }}>
                {[[visit.address, place.address], [visit.area, place.area], [visit.time, place.time],
                  [visit.hours, place.hours], [visit.tickets, place.tickets]].map(([title, value]) => (
                  <div key={title} className="grid gap-1 py-2 sm:grid-cols-2">
                    <dt className="font-medium">{title}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a href={place.source} className="mt-3 inline-block underline" style={{ color: 'var(--accent)' }}>{visit.source}</a>
            </section>
            <section className="mb-8">
              <h2 className="font-display text-2xl font-semibold mb-3">{visit.transport}</h2>
              <p>{place.transport}</p>
              <a href={place.fromTower} className="mt-2 inline-block underline">{visit.fromTower}</a>
            </section>
            <section className="mb-8">
              <h2 className="font-display text-2xl font-semibold mb-3">{visit.route}</h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>{visit.start} {place.address}</li>
                <li>{place.tip}</li>
                {place.next && (
                  <li>
                    {visit.continueWalk} <a className="underline" href={`/${locale}/${place.next.slug}`}>{place.next.name}</a>
                    {' · '}<a className="underline" href={place.next.walkingMap}>{visit.directions}</a>
                  </li>
                )}
              </ol>
            </section>
            <section className="mb-8">
              <h2 className="font-display text-2xl font-semibold mb-3">{visit.photo}</h2>
              <p>{place.photo}</p>
            </section>
          </>
        )}

        {content.sections.map((s) => (
          <section key={s.id || s.title} className="mb-8">
            {s.id ? (
              <h2
                id={s.id}
                className="font-display text-2xl font-semibold mb-3"
                style={{ color: 'var(--text-primary)' }}
              >
                {s.title}
              </h2>
            ) : (
              <h2
                className="font-display text-2xl font-semibold mb-3"
                style={{ color: 'var(--text-primary)' }}
              >
                {s.title}
              </h2>
            )}
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {s.body}
            </p>
          </section>
        ))}

        {content.faq.length > 0 && (
          <section className="mb-8">
            <h2
              className="font-display text-2xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {locale === 'zh' ? '常见问题' : locale === 'el' ? 'Συχνές ερωτήσεις' : 'Frequently asked questions'}
            </h2>
            <div className="space-y-3">
              {content.faq.map((f, i) => (
                <details
                  key={i}
                  className="rounded-xl p-4"
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <summary className="font-semibold cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                    {f.q}
                  </summary>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mb-8">
            <h2
              className="font-display text-2xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {labels.related}
            </h2>
            <ul className="space-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <a
                    href={`/${locale}/${r.slug}`}
                    className="text-sm font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    {r.c.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {place && (
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold mb-3">{visit.reviews}</h2>
            <p className="mb-2">{place.address}</p>
            <a href={place.map} className="underline" style={{ color: 'var(--accent)' }}>{visit.reviewLink}</a>
          </section>
        )}
      </div>
    </main>
  );
}
