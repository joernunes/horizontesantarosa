import {RouterProvider, useRouter} from './lib/router';
import {useSeo} from './lib/useSeo';
import {SiteLayout} from './layouts/SiteLayout';
import {AccommodationPage} from './pages/AccommodationPage';
import {BookingPage} from './pages/BookingPage';
import {ExperiencesPage} from './pages/ExperiencesPage';
import {FaqPage} from './pages/FaqPage';
import {HomePage} from './pages/HomePage';
import {LocationPage} from './pages/LocationPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {ReviewsPage} from './pages/ReviewsPage';
import {RoomPage} from './pages/RoomPage';
import {ServicesPage} from './pages/ServicesPage';
import {StoryPage} from './pages/StoryPage';

function Pages() {
  const {lang, route} = useRouter();
  useSeo(lang, route);
  // key: recria o estado da página (ex.: formulário, FAQ) quando muda a rota ou a língua.
  const key = `${lang}:${JSON.stringify(route)}`;
  return (
    <SiteLayout>
      {route.name === 'home' ? <HomePage key={key} /> : null}
      {route.name === 'accommodation' ? <AccommodationPage key={key} /> : null}
      {route.name === 'room' ? <RoomPage key={key} slug={route.slug} /> : null}
      {route.name === 'experiences' ? <ExperiencesPage key={key} /> : null}
      {route.name === 'services' ? <ServicesPage key={key} /> : null}
      {route.name === 'story' ? <StoryPage key={key} /> : null}
      {route.name === 'location' ? <LocationPage key={key} /> : null}
      {route.name === 'faq' ? <FaqPage key={key} /> : null}
      {route.name === 'reviews' ? <ReviewsPage key={key} /> : null}
      {route.name === 'booking' ? <BookingPage key={key} /> : null}
      {route.name === 'notFound' ? <NotFoundPage key={key} /> : null}
    </SiteLayout>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Pages />
    </RouterProvider>
  );
}
