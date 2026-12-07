import type {ReactNode} from 'react';
import {useI18n} from '../lib/i18n';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';
import {Footer} from './Footer';
import {Header} from './Header';

/** Estrutura comum: ligação "saltar", cabeçalho, conteúdo, rodapé, CTA fixo (mobile) e botão flutuante (desktop). */
export function SiteLayout({children}: {children: ReactNode}) {
  const {t} = useI18n();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-forest focus:px-4 focus:py-3 focus:text-white">
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />

      {/* Barra fixa só em mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-ivory/95 p-3 backdrop-blur md:hidden" data-sticky-cta>
        <WhatsAppCTA variant="sticky" />
      </div>
      {/* Botão flutuante só em desktop */}
      <div className="fixed bottom-6 right-6 z-30 hidden md:block">
        <WhatsAppCTA variant="floating" />
      </div>
    </>
  );
}
