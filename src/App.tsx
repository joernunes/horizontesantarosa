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
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <LanguageProvider>
      <div className="font-sans antialiased text-stone-900 bg-stone-50 selection:bg-emerald-800 selection:text-white relative">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Accommodation />
          <Services />
          <Gallery />
          <BookingSection />
          <LocationSection />
          <FAQSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </LanguageProvider>
  );
}
