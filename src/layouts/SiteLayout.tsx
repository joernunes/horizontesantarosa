import {useEffect, useState, type ReactNode} from 'react';
import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {WhatsAppCTA} from '../ui/WhatsAppCTA';
import {Footer} from './Footer';
import {Header} from './Header';

/** Estrutura comum: ligação "saltar", cabeçalho, conteúdo, rodapé, CTA fixo (mobile) e botão flutuante (desktop). */
export function SiteLayout({children}: {children: ReactNode}) {
  const {t} = useI18n();
  const {route} = useRouter();
  // Na pré-reserva o canal é o formulário: os botões fixos de WhatsApp saem para não enviar mensagens vazias.
  const onBooking = route.name === 'booking';

  // Na homepage a barra fixa (mobile) fica escondida enquanto o hero está à vista, para não tapar o conteúdo;
  // aparece assim que o visitante faz scroll e o hero deixa de ocupar a janela.
  const onHome = route.name === 'home';
  const [pastHero, setPastHero] = useState(!onHome);
  useEffect(() => {
    if (!onHome) {
      setPastHero(true);
      return;
    }
    const check = () => {
      const hero = document.querySelector('main section');
      setPastHero(hero ? hero.getBoundingClientRect().bottom <= window.innerHeight * 0.6 : true);
    };
    check();
    window.addEventListener('scroll', check, {passive: true});
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [onHome]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-forest focus:px-4 focus:py-3 focus:text-white">
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />

      {onBooking ? null : (
        <>
          {/* Barra fixa só em mobile */}
          <div
            className={`fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-ivory/95 p-3 backdrop-blur transition-transform duration-200 md:hidden ${pastHero ? 'translate-y-0' : 'translate-y-full'}`}
            data-sticky-cta
            data-visible={pastHero}
            aria-hidden={!pastHero}
            inert={!pastHero}
          >
            <WhatsAppCTA variant="sticky" />
          </div>
          {/* Botão flutuante só em desktop */}
          <div className={`fixed bottom-6 right-6 z-30 hidden transition-opacity duration-200 md:block ${pastHero ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden={!pastHero} inert={!pastHero}>
            <WhatsAppCTA variant="floating" />
          </div>
        </>
      )}
    </>
  );
}
