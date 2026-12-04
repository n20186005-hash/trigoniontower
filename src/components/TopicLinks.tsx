import { nearbyLabels } from '@/lib/nearby';
import { CONTENT, type TopicContent, type TopicLocale } from '@/lib/topics';

const HEADINGS: Record<TopicLocale, string> = {
  el: 'Εξερευνήστε την Άνω Πόλη',
  en: 'Explore Ano Poli',
  zh: '探索上城区',
};

export default function TopicLinks({
  locale,
  slugs,
  nearby = false,
}: {
  locale: TopicLocale;
  slugs: string[];
  nearby?: boolean;
}) {
  const items = slugs
    .map((slug) => ({ slug, content: CONTENT[slug]?.[locale] as TopicContent | undefined }))
    .filter((x): x is { slug: string; content: TopicContent } => Boolean(x.content));

  if (items.length === 0) return null;

  const headingId = nearby ? 'nearby-attractions-heading' : 'topic-links-heading';

  return (
    <section className="section-padding" aria-labelledby={headingId}>
      <div className="max-w-5xl mx-auto">
        <h2
          id={headingId}
          className="font-display text-2xl sm:text-3xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {nearby ? nearbyLabels[locale].nearby : HEADINGS[locale]}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it) => (
            <a
              key={it.slug}
              href={`/${locale}/${it.slug}`}
              className="block rounded-xl p-5 transition-shadow hover:shadow-md"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
              }}
            >
              <span className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {it.content.title}
              </span>
              <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {it.content.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
