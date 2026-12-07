import {useMemo, useState} from 'react';
import {Search} from 'lucide-react';
import {FAQ_CATEGORIES, type FaqCategory} from '../data/faq';
import {buildFaqIndex, searchFaq} from '../lib/faq';
import {useI18n} from '../lib/i18n';
import {Accordion} from '../ui/AccordionGroup';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {PageCta} from '../ui/PageCta';
import {PageHeader} from '../ui/PageHeader';

/** FAQ: navegação por categoria, pesquisa e acordeão. Perguntas traduzidas; respostas pendentes até confirmação. */
export function FaqPage() {
  const {t} = useI18n();
  const f = t.faq;
  const index = useMemo(() => buildFaqIndex(t), [t]);
  const [category, setCategory] = useState<FaqCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<Set<string>>(new Set());

  const results = searchFaq(index, query, category);
  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const chip = (active: boolean) =>
    `min-h-11 border px-4 text-sm font-medium transition-colors ${active ? 'border-forest bg-forest text-white' : 'border-sand bg-white text-ink hover:border-forest'}`;

  return (
    <>
      <PageHeader title={f.title} eyebrow={f.eyebrow}>
        <ContentSlot value={t.content.faq.intro} label={t.slots.intro} className="text-lg" />
      </PageHeader>

      <Container className="mt-10">
        <div className="max-w-xl">
          <label htmlFor="faq-search" className="mb-1.5 block text-sm font-medium">
            {f.searchLabel}
          </label>
          <div className="relative">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={f.searchPlaceholder}
              className="block min-h-12 w-full border border-sand bg-white py-3 pl-10 pr-3.5 text-base placeholder:text-muted focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
            />
          </div>
        </div>

        <div role="group" aria-label={f.categoriesLabel} className="mt-6 flex flex-wrap gap-2">
          <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')} className={chip(category === 'all')}>
            {f.all}
          </button>
          {FAQ_CATEGORIES.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>
              {f.categories[c]}
            </button>
          ))}
        </div>

        <div className="mt-10" aria-live="polite">
          {results.length === 0 ? (
            <p data-empty="faq" className="border border-dashed border-sand bg-white/60 px-5 py-8 text-center text-sm text-muted">
              {f.noResults}
            </p>
          ) : (
            FAQ_CATEGORIES.filter((c) => results.some((r) => r.category === c)).map((c) => (
              <section key={c} data-faq-category={c} className="mb-10" aria-labelledby={`faq-cat-${c}`}>
                <h2 id={`faq-cat-${c}`} className="mb-2 text-3xl">
                  {f.categories[c]}
                </h2>
                <Accordion>
                  {results
                    .filter((r) => r.category === c)
                    .map((r) => (
                      <Accordion.Item key={r.id} id={`faq-${r.id}`} title={r.question} open={open.has(r.id)} onToggle={() => toggle(r.id)}>
                        <ContentSlot value={r.answer} label={t.slots.answer} compact />
                      </Accordion.Item>
                    ))}
                </Accordion>
              </section>
            ))
          )}
        </div>
      </Container>

      <PageCta title={f.cta.title} text={f.cta.text} topic={f.title} label={t.common.cta.contactWhatsApp} />
    </>
  );
}
