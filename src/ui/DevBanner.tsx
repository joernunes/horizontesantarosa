import {SHOW_PLACEHOLDERS} from '../config/brand';
import {useI18n} from '../lib/i18n';
import {Container} from './Container';

/** Aviso interno: mostra que itens por verificar estão visíveis só na versão de desenvolvimento. */
export function DevBanner() {
  const {t} = useI18n();
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <Container className="mt-6">
      <p role="note" data-dev-banner className="border-l-2 border-earth bg-sand/50 px-4 py-3 text-xs text-muted">
        {t.devBanner}
      </p>
    </Container>
  );
}
