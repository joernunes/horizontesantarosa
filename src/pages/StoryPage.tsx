import {STORY_GALLERY, STORY_IMAGES, TEAM_SLOTS} from '../data/story';
import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {PageCta} from '../ui/PageCta';
import {PageHeader} from '../ui/PageHeader';
import {Picture} from '../ui/Picture';
import {SectionHeading} from '../ui/SectionHeading';

const SECTION = 'py-14 md:py-24';

/** Página editorial "A nossa história": estrutura completa, conteúdo factual por fornecer. */
export function StoryPage() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.story;
  const c = t.content.story;
  return (
    <>
      <PageHeader title={s.title} />

      {/* 1. Fotografia de abertura */}
      <Container className="mt-8">
        <Picture image={STORY_IMAGES.hero} ratio="aspect-[4/3] md:aspect-[21/9]" priority label={t.slots.photo} />
      </Container>

      {/* 2. Introdução + missão */}
      <section className={SECTION} aria-labelledby="story-intro">
        <Container className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHeading eyebrow={s.intro.eyebrow} title={s.intro.title} />
          </div>
          <div className="space-y-8 md:col-span-6 md:col-start-7">
            <ContentSlot value={c.intro} label={t.slots.intro} className="text-lg" />
            <div className="border-t border-sand pt-6">
              <h3 className="text-2xl">{s.labels.mission}</h3>
              <ContentSlot value={c.mission} label={t.slots.mission} compact className="mt-3" />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. A história da propriedade (assimétrico: imagem larga à direita, a sair do texto) */}
      <section className={`${SECTION} bg-sand/40`} aria-labelledby="story-origin">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <SectionHeading eyebrow={s.origin.eyebrow} title={s.origin.title}>
              <ContentSlot value={c.origin} label={t.slots.propertyStory} className="text-lg" />
            </SectionHeading>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Picture image={STORY_IMAGES.origin} ratio="aspect-[4/5]" label={t.slots.photo} />
          </div>
        </Container>
      </section>

      {/* 4. As pessoas por trás da hospitalidade */}
      <section className={SECTION} aria-labelledby="story-people">
        <Container>
          <SectionHeading eyebrow={s.people.eyebrow} title={s.people.title} />
          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <figure className="md:col-span-4">
              <Picture image={TEAM_SLOTS[0].image} ratio="aspect-[4/5]" label={t.slots.hostPhoto} />
              <figcaption className="mt-3">
                <h3 className="text-2xl">{s.labels.host}</h3>
                <ContentSlot value={c.founder} label={t.slots.hostInfo} compact className="mt-2" />
              </figcaption>
            </figure>
            <figure className="md:col-span-4 md:col-start-6 md:mt-16">
              <Picture image={TEAM_SLOTS[1].image} ratio="aspect-[4/5]" label={t.slots.teamPhoto} />
              <figcaption className="mt-3">
                <h3 className="text-2xl">{s.labels.team}</h3>
                <ContentSlot value={c.teamNote} label={t.slots.teamPhoto} compact className="mt-2" />
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* 5. Ligação à ilha do Príncipe */}
      <section className={`${SECTION} bg-sand/40`} aria-labelledby="story-island">
        <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <Picture image={STORY_IMAGES.island} ratio="aspect-[4/3]" label={t.slots.photo} />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <SectionHeading eyebrow={s.island.eyebrow} title={s.island.title}>
              <ContentSlot value={c.localConnection} label={t.slots.localConnection} className="text-lg" />
            </SectionHeading>
          </div>
        </Container>
      </section>

      {/* 6. A nossa forma de receber */}
      <section className={SECTION} aria-labelledby="story-approach">
        <Container className="grid items-start gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <SectionHeading eyebrow={s.approach.eyebrow} title={s.approach.title}>
              <ContentSlot value={c.approach} label={t.slots.approach} className="text-lg" />
            </SectionHeading>
            <div className="mt-8 border-t border-sand pt-6">
              <h3 className="text-2xl">{s.labels.philosophy}</h3>
              <ContentSlot value={c.philosophy} label={t.slots.philosophy} compact className="mt-3" />
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <Picture image={STORY_IMAGES.approach} ratio="aspect-[4/5]" label={t.slots.photo} />
          </div>
        </Container>
      </section>

      {/* 7. Galeria */}
      <section className="pb-6" aria-labelledby="story-gallery">
        <Container>
          <SectionHeading eyebrow={s.gallery.eyebrow} title={s.gallery.title} />
          <ul className="mt-10 grid grid-cols-2 gap-2 md:grid-cols-4">
            {STORY_GALLERY.map((img, i) => (
              <li key={i} className={i === 0 ? 'col-span-2 row-span-2' : i === 3 ? 'md:col-span-2' : ''}>
                <Picture image={img} ratio={i === 0 ? 'aspect-[4/3] md:aspect-square' : 'aspect-[4/3]'} className="h-full" label={t.slots.photo} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 8. Fecho */}
      <PageCta title={s.closing.title} text={s.closing.text} secondary={{to: href({name: 'accommodation'}), label: t.common.cta.exploreAccommodation}} />
    </>
  );
}
