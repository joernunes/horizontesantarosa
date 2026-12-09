/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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
import Property from './components/Property';
import Arrival from './components/Arrival';
import FinalCta from './components/FinalCta';
import AboutPage from './components/AboutPage';
import AccommodationPage from './components/AccommodationPage';
import BookingBar from './components/BookingBar';
import { currentPage } from './lib/pages';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const page = currentPage();
  return (
    <LanguageProvider>
      <div className="font-sans antialiased text-stone-900 bg-stone-50 selection:bg-emerald-800 selection:text-white relative">
        <Navbar />
        <main>
          {page === 'about' ? <AboutPage /> :
          page === 'accommodation' ? <AccommodationPage /> :
          page === 'discover' ? <div className="pt-16 md:pt-20"><Discover /><Services /></div> :
          page === 'plan' ? <div className="pt-16 md:pt-20"><Arrival /><BookingSection /><LocationSection /><FAQSection /></div> : <>
          <Hero />
          <About />
          <Property />
          <Accommodation />
          <Experience />
          <Discover />
          <Services />
          <Arrival />
          <Gallery />
          <BookingSection />
          <LocationSection />
          <FAQSection />
          <FinalCta />
          </>}
        </main>
        <Footer />
        {page === 'accommodation' && <BookingBar />}
        <FloatingWhatsApp raised={page === 'accommodation'} />
      </div>
    </LanguageProvider>
  );
}
