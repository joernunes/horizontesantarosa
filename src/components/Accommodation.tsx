import { Users, BedDouble, Wifi, Droplet, Coffee, CarFront, Stethoscope } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ROOMS, type RoomId, type Amenity } from '../config';

export default function Accommodation() {
  const { lang, t } = useLanguage();

  const rooms = (Object.keys(ROOMS) as RoomId[]).map((id) => ({
    id,
    name: ROOMS[id].name[lang],
    capacity: ROOMS[id].capacity,
    amenities: ROOMS[id].amenities,
    price: `${ROOMS[id].price}€`,
  }));

  const amenityIcon = (a: Amenity) => {
    const cls = 'w-4 h-4 text-emerald-700';
    switch (a) {
      case 'wifi': return <Wifi className={cls} />;
      case 'hotWater': return <Droplet className={cls} />;
      case 'breakfast': return <Coffee className={cls} />;
      case 'transfer': return <CarFront className={cls} />;
      case 'medical': return <Stethoscope className={cls} />;
    }
  };

  return (
    <section id="alojamento" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-emerald-800 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3">
            {t('accom.badge')}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4 tracking-tight">
            {t('accom.title')}
          </h2>
          <p className="text-stone-600 text-base md:text-lg font-light">
            {t('accom.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {rooms.map((room) => (
            <div key={room.id} className="group bg-stone-50 rounded-xl overflow-hidden border border-stone-200/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              
              <div>
                <div className="relative bg-gradient-to-br from-stone-100 via-emerald-950/5 to-stone-200/60 flex items-center justify-between p-6 border-b border-stone-200">
                  <div className="w-12 h-12 rounded-xl bg-white text-emerald-800 shadow-sm flex items-center justify-center">
                    <BedDouble className="w-6 h-6" />
                  </div>
                  <div className="bg-white/95 px-4 py-1.5 rounded-full text-sm font-bold text-stone-900 shadow-md">
                    {room.price} <span className="font-normal text-xs text-stone-500">{t('accom.perNight')}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-stone-900 mb-6 tracking-tight">{room.name}</h3>
                  
                  <div className="mb-8">
                    <div className="flex items-center gap-3 text-stone-600">
                      <Users className="w-5 h-5 text-emerald-700 shrink-0" />
                      <span className="text-sm font-medium">
                        {t('accom.capacity').replace('{n}', String(room.capacity))}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-4">
                      {t('accom.amenitiesTitle')}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {room.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-700">
                          {amenityIcon(amenity)}
                          <span>{t(`amenity.${amenity}`)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <a 
                  href="#reservar"
                  className="block w-full py-3.5 text-center rounded-xl font-semibold bg-stone-900 text-white hover:bg-emerald-800 transition-colors shadow-sm"
                >
                  {t('accom.checkAvailability')}
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
