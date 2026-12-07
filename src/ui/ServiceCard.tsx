import {BedDouble, Coffee, HeartHandshake, Info, Plane, Sparkles, type LucideIcon} from 'lucide-react';
import type {ServiceIcon, ServiceItem} from '../data/services/catalog';
import {formatPrice, useI18n} from '../lib/i18n';
import {ContentSlot} from './ContentSlot';
import {StatusBadge} from './StatusBadge';
import {WhatsAppCTA} from './WhatsAppCTA';

const ICONS: Record<ServiceIcon, LucideIcon> = {bed: BedDouble, coffee: Coffee, plane: Plane, care: HeartHandshake, plus: Sparkles, info: Info};

/** Cartão de serviço: ícone, título, estado, descrição, condições, preço opcional e pedido de informação. */
export function ServiceCard({item}: {item: ServiceItem}) {
  const {lang, t} = useI18n();
  const Icon = ICONS[item.icon];
  const title = t.servicesPage.sections[item.id];
  const text = t.content.servicesPage.items[item.id] ?? {description: '', conditions: ''};
  return (
    <article id={item.id} data-service={item.id} data-status={item.status} className="scroll-mt-28 border border-sand bg-white p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center bg-sand/60 text-forest" aria-hidden="true">
          <Icon size={24} />
        </span>
        <StatusBadge status={item.status} />
      </div>
      <h3 className="mt-5 text-3xl">{title}</h3>
      <ContentSlot value={text.description} label={t.slots.serviceInfo} compact className="mt-3" />

      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-muted">{t.fields.availability}</dt>
          <dd className="mt-1">{t.status[item.status]}</dd>
        </div>
        <div>
          <dt className="font-medium text-muted">{t.fields.conditions}</dt>
          <dd className="mt-1">
            <ContentSlot value={text.conditions} label={t.slots.serviceInfo} compact />
          </dd>
        </div>
        {item.price ? (
          <div>
            <dt className="font-medium text-muted">{t.fields.price}</dt>
            <dd className="mt-1">
              {formatPrice(item.price.amount, lang, item.price.currency)} {t.servicesPage.unit[item.price.unit]}
            </dd>
          </div>
        ) : null}
      </dl>

      {item.status !== 'unavailable' ? (
        <div className="mt-6">
          <WhatsAppCTA variant="room" topic={title} label={t.servicesPage.enquire} />
        </div>
      ) : null}
    </article>
  );
}
