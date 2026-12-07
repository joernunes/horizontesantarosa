import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {ReviewsList} from '../sections/ReviewsSection';
import {Container} from '../ui/Container';
import {PageCta} from '../ui/PageCta';
import {PageHeader} from '../ui/PageHeader';

/** Opiniões: só mostra opiniões verificadas reais; sem elas, estado vazio neutro. */
export function ReviewsPage() {
  const {t} = useI18n();
  const {href} = useRouter();
  return (
    <>
      <PageHeader title={t.reviews.title} eyebrow={t.reviews.eyebrow} />
      <Container className="mt-10">
        <ReviewsList />
      </Container>
      <PageCta title={t.story.closing.title} text={t.story.closing.text} label={t.common.cta.contactWhatsApp} secondary={{to: href({name: 'accommodation'}), label: t.common.cta.exploreAccommodation}} />
    </>
  );
}
