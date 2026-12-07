import {EXPERIENCES, type ExperienceKind} from '../data/experiences';
import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {isVisible} from '../lib/visibility';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {DevBanner} from '../ui/DevBanner';
import {ExperienceCard} from '../ui/ExperienceCard';
import {PageCta} from '../ui/PageCta';
import {PageHeader} from '../ui/PageHeader';

const KINDS: ExperienceKind[] = ['inspiration', 'offered', 'external'];

/** Experiências: três grupos distintos (inspiração geral · oferecido por nós · recomendações externas). */
export function ExperiencesPage() {
  const {t} = useI18n();
  const {href} = useRouter();
  const e = t.experiences;
  return (
    <>
      <PageHeader title={e.title} eyebrow={e.eyebrow}>
        <ContentSlot value={t.content.experiences.intro} label={t.slots.intro} className="text-lg" />
      </PageHeader>
      <DevBanner />

      {KINDS.map((kind) => {
        const items = EXPERIENCES.filter((x) => x.kind === kind && isVisible(x.status));
        const g = e.groups[kind];
        return (
          <section key={kind} data-group={kind} className="mt-14" aria-labelledby={`group-${kind}`}>
            <Container>
              <h2 id={`group-${kind}`} className="text-4xl">
                {g.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted">{g.note}</p>
              {items.length ? (
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((x) => (
                    <ExperienceCard key={x.id} exp={x} />
                  ))}
                </div>
              ) : (
                <p data-empty={kind} role="note" className="mt-8 border border-dashed border-sand bg-white/60 px-5 py-8 text-center text-sm text-muted">
                  {'empty' in g ? g.empty : ''}
                </p>
              )}
            </Container>
          </section>
        );
      })}

      <PageCta title={e.cta.title} text={e.cta.text} topic={e.title} label={t.common.cta.contactWhatsApp} secondary={{to: href({name: 'booking'}), label: t.common.cta.planStay}} />
    </>
  );
}
