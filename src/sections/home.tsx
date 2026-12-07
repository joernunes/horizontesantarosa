import {EXPERIENCES} from '../data/experiences';
import {PROPERTY_IMAGES} from '../data/property';
import {ROOMS} from '../data/accommodation/rooms';
import {SERVICE_ITEMS} from '../data/services/catalog';
import {useI18n} from '../lib/i18n';
import {Link, useRouter} from '../lib/router';
import {isVisible} from '../lib/visibility';
import {Button} from '../ui/Button';
import {Container} from '../ui/Container';
import {ContentSlot} from '../ui/ContentSlot';
import {Picture} from '../ui/Picture';
import {RoomCard} from '../ui/RoomCard';
import {SectionHeading} from '../ui/SectionHeading';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';
import {ReviewsList} from './ReviewsSection';

const SECTION = 'py-16 md:py-24';

/**
 * 2. Hero: fotografia a toda a janela, por baixo do cabeçalho transparente. Texto curto e centrado no fundo,
 * com um escurecimento suave só onde há texto. Em mobile a fotografia é reenquadrada para manter a porta e a varanda.
 */
export function Hero() {
  const {t} = useI18n();
  const {href} = useRouter();
  const h = t.home.hero;
  return (
    <section aria-labelledby="hero-title" className="relative -mt-16 flex min-h-svh flex-col justify-end overflow-hidden bg-forest md:-mt-20">
      <Picture image={PROPERTY_IMAGES.hero} ratio="!absolute inset-0" priority position="object-[42%_50%] md:object-center" label={`A1 · ${t.slots.photo}`} />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <Container className="relative pb-12 pt-32 text-center md:pb-20">
        <h1 id="hero-title" className="mx-auto max-w-3xl !text-white text-[2.4rem] leading-[1.05] md:text-7xl">
          {h.headline}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-white/90 md:mt-5 md:text-lg">{h.supporting}</p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-9">
          <Button to={href({name: 'accommodation'})} className="w-full !border-ivory !bg-ivory !text-forest hover:!bg-white sm:w-auto">
            {h.ctaPrimary}
          </Button>
          <Button to={href({name: 'booking'})} variant="secondary" className="w-full !border-white/80 !text-white hover:!bg-white hover:!text-forest sm:w-auto">
            {h.ctaSecondary}
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 3. Introdução */
export function Intro() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.intro;
  return (
    <section className={SECTION} aria-labelledby="intro-title">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Picture image={PROPERTY_IMAGES.intro} ratio="aspect-[4/5]" className="md:order-2" label={`B1 · ${t.slots.photo}`} />
        <div>
          <SectionHeading eyebrow={s.eyebrow} title={s.title}>
            <ContentSlot value={s.body} className="text-lg" label={s.title} />
          </SectionHeading>
          <div className="mt-8">
            <Button to={href({name: 'story'})} variant="secondary">
              {s.cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** 4. Visão geral do alojamento (cartões a partir dos dados centrais). */
export function AccommodationOverview() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.accommodation;
  return (
    <section className={`${SECTION} bg-white/50`} aria-labelledby="accom-title">
      <Container>
        <SectionHeading eyebrow={s.eyebrow} title={s.title}>
          <ContentSlot value={s.intro} compact />
        </SectionHeading>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ROOMS.map((r) => (
            <RoomCard key={r.id} room={r} />
          ))}
        </div>
        <div className="mt-10">
          <Button to={href({name: 'accommodation'})} variant="secondary">
            {s.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 4. A experiência da propriedade: composição editorial (espaços, detalhes, momentos). */
export function PropertyExperience() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.property;
  const ph = t.slots.photo;
  return (
    <section className={SECTION} aria-labelledby="property-title">
      <Container className="grid gap-10 md:grid-cols-12 md:gap-8">
        <Picture image={PROPERTY_IMAGES.story} ratio="aspect-[4/5]" className="md:col-span-5" label={`B2 · ${ph}`} />
        <div className="md:col-span-7 md:pl-8">
          <SectionHeading eyebrow={s.eyebrow} title={s.title}>
            <ContentSlot value={s.body} className="text-lg" label={s.title} />
          </SectionHeading>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <Picture image={PROPERTY_IMAGES.detail} ratio="aspect-square" label={`D1 · ${ph}`} />
            <Picture image={PROPERTY_IMAGES.moment} ratio="aspect-square" label={`A2 · ${ph}`} />
          </div>
          <div className="mt-8">
            <Button to={href({name: 'story'})} variant="secondary">
              {s.cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** 6. Pré-visualização de experiências: 3 categorias de inspiração + ligação à página. */
export function ExperiencesPreview() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.experiences;
  const items = EXPERIENCES.filter((x) => x.kind === 'inspiration' && isVisible(x.status)).slice(0, 3);
  return (
    <section className={`${SECTION} bg-sand/40`} aria-labelledby="experiences-title">
      <Container>
        <SectionHeading eyebrow={s.eyebrow} title={s.title}>
          <p className="text-muted">{t.homeMore.experiences.intro}</p>
        </SectionHeading>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((x) => (
            <li key={x.id}>
              <Link to={href({name: 'experiences'})} tabIndex={-1} aria-hidden="true">
                <Picture image={x.image} ratio="aspect-[4/3]" label={t.slots.photo} />
              </Link>
              <h3 className="mt-4 text-2xl">{t.content.experiences.items[x.id]?.title || t.experiences.categories[x.category]}</h3>
              <ContentSlot value={t.content.experiences.items[x.id]?.description} label={t.slots.experienceInfo} compact className="mt-3" />
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button to={href({name: 'experiences'})} variant="secondary">
            {t.homeMore.experiences.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 7. A nossa história (pré-visualização) */
export function StoryPreview() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.story;
  return (
    <section className={SECTION} aria-labelledby="story-title">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Picture image={PROPERTY_IMAGES.story} ratio="aspect-[4/5]" />
        <div>
          <SectionHeading eyebrow={s.eyebrow} title={s.title}>
            <ContentSlot value={s.body} className="text-lg" label={t.slots.propertyStory} />
          </SectionHeading>
          <div className="mt-8">
            <Button to={href({name: 'story'})} variant="secondary">
              {t.homeMore.story.cta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Serviços (pré-visualização): só os títulos das secções, sem afirmar disponibilidade. */
export function ServicesPreview() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.homeMore.services;
  const items = SERVICE_ITEMS.filter((x) => isVisible(x.status));
  if (!items.length) return null;
  return (
    <section className={`${SECTION} bg-white/50`} aria-labelledby="services-preview-title">
      <Container>
        <SectionHeading eyebrow={s.eyebrow} title={s.title} />
        <ul className="mt-10 grid border-y border-sand sm:grid-cols-2 lg:grid-cols-3">
          {items.map((x) => (
            <li key={x.id} className="border-b border-sand last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0">
              <Link to={`${href({name: 'services'})}#${x.id}`} className="flex min-h-14 items-center justify-between gap-4 px-1 py-4 font-serif text-2xl text-forest hover:underline">
                {t.servicesPage.sections[x.id]}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button to={href({name: 'services'})} variant="secondary">
            {s.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 8. Opiniões: só opiniões verificadas reais; sem elas, estado vazio neutro. */
export function ReviewsPreview() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.reviews;
  return (
    <section className={SECTION} aria-labelledby="reviews-title">
      <Container>
        <SectionHeading eyebrow={s.eyebrow} title={s.title} />
        <div className="mt-8">
          <ReviewsList limit={3} />
        </div>
        <div className="mt-8">
          <Button to={href({name: 'reviews'})} variant="secondary">
            {t.homeMore.reviews.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** 9. Localização (pré-visualização, sem morada nem mapa até haver dados confirmados) */
export function LocationPreview() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.location;
  return (
    <section className={`${SECTION} bg-sand/40`} aria-labelledby="location-title">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionHeading eyebrow={s.eyebrow} title={s.title}>
            <ContentSlot value={s.body} className="text-lg" label={t.slots.locationInfo} />
          </SectionHeading>
          <div className="mt-8">
            <Button to={href({name: 'location'})} variant="secondary">
              {t.homeMore.location.cta}
            </Button>
          </div>
        </div>
        <Picture image={PROPERTY_IMAGES.location} ratio="aspect-[4/3]" />
      </Container>
    </section>
  );
}

/** 10. CTA final de WhatsApp */
export function FinalCta() {
  const {t} = useI18n();
  const {href} = useRouter();
  const s = t.home.finalCta;
  return (
    <section className="bg-forest py-16 text-ivory md:py-24" aria-labelledby="final-cta-title">
      <Container className="max-w-3xl text-center">
        <h2 id="final-cta-title" className="!text-ivory text-4xl md:text-5xl">
          {s.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sand">{s.text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-start">
          <WhatsAppCTA variant="final" label={s.cta} />
          <Button to={href({name: 'booking'})} variant="secondary" className="!border-ivory !text-ivory hover:!bg-ivory hover:!text-forest">
            {t.common.cta.preBook}
          </Button>
        </div>
      </Container>
    </section>
  );
}
