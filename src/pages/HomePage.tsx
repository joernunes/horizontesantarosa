import {AccommodationOverview, ExperiencesPreview, FinalCta, Hero, Intro, LocationPreview, PropertyExperience, ReviewsPreview, ServicesPreview} from '../sections/home';

/** Ordem do percurso guiado: Hero humano, propriedade, alojamento, experiência da propriedade, ilha, serviços, opiniões, localização, CTA. */
export function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <AccommodationOverview />
      <PropertyExperience />
      <ExperiencesPreview />
      <ServicesPreview />
      <ReviewsPreview />
      <LocationPreview />
      <FinalCta />
    </>
  );
}
