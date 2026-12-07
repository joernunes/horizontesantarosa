import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {Button} from '../ui/Button';
import {Container} from '../ui/Container';

export function NotFoundPage() {
  const {t} = useI18n();
  const {href} = useRouter();
  return (
    <Container className="py-24 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-5xl">{t.common.notFound.title}</h1>
      <p className="mt-4 text-muted">{t.common.notFound.body}</p>
      <div className="mt-8">
        <Button to={href({name: 'home'})}>{t.common.notFound.back}</Button>
      </div>
    </Container>
  );
}
