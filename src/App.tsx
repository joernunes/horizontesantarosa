/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Accommodation from './components/Accommodation';
import Services from './components/Services';
import Gallery from './components/Gallery';
import BookingSection from './components/BookingSection';
import LocationSection from './components/LocationSection';
import FAQSection from './components/FAQSection';
import Experience from './components/Experience';
import Discover from './components/Discover';
// import Property from './components/Property'; // oculta por agora
import Arrival from './components/Arrival';
import FinalCta from './components/FinalCta';
import AboutPage from './components/AboutPage';
import LegalPage from './components/LegalPage';
import DiscoverGallery from './components/DiscoverGallery';
import AccommodationPage from './components/AccommodationPage';
import HelpSection from './components/HelpSection';
import { currentPage } from './lib/pages';
import Footer from './components/Footer';
// import FloatingWhatsApp from './components/FloatingWhatsApp'; // oculto por agora

export default function App() {
  const page = currentPage();

  // A página é desenhada por JS: o scroll nativo para #secção falha ao chegar de outra página. Fazemos aqui.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ block: 'start' });
    const timers = [window.setTimeout(go, 150), window.setTimeout(go, 700)]; // 2.ª tentativa: imagens/fontes mudam a altura
    return () => timers.forEach(window.clearTimeout);
  }, []);
  return (
    <LanguageProvider>
      <div className="font-sans antialiased text-stone-900 bg-stone-50 selection:bg-emerald-800 selection:text-white relative">
        <Navbar />
        <main>
          {page === 'about' ? <><AboutPage /><Gallery /></> :
          page === 'accommodation' ? <AccommodationPage /> :
          page === 'terms' || page === 'privacy' ? <LegalPage id={page} /> :
          page === 'discover' ? <><Discover showCta={false} /><DiscoverGallery /><Services /></> :
          page === 'plan' ? <div className="pt-16 md:pt-20"><BookingSection /><Arrival /><LocationSection /><FAQSection /><HelpSection /></div> : <>
          <Hero />
          <About />
          {/* Secção "A Propriedade" ocultada por agora: <Property /> */}
          <Accommodation />
          <Experience />
          <Discover />
          <Gallery />
          <FinalCta />
          </>}
        </main>
        <Footer />
        {/* <FloatingWhatsApp /> — oculto por agora */}
      </div>
    </LanguageProvider>
  );
}
