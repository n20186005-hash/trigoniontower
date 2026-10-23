import type { TopicContent, TopicLocale } from '@/lib/topics';
import { CONTENT } from '@/lib/topics';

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
    <main className="section-padding">
      <div className="max-w-3xl mx-auto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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

        <p
          className="text-base leading-relaxed mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          {content.intro}
        </p>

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
              FAQ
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

        <p className="text-xs mt-10" style={{ color: 'var(--text-muted)' }}>
          {content.updated ? `Updated ${content.updated}. ` : ''}
          Content is compiled from public sources for trip planning; verify opening times, tickets and
          transport locally before you travel.
        </p>
      </div>
    </main>
  );
}
