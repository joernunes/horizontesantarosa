import type {Experience} from '../data/experiences';
import {useI18n} from '../lib/i18n';
import {ContentSlot} from './ContentSlot';
import {Gallery} from './Gallery';
import {Picture} from './Picture';
import {StatusBadge} from './StatusBadge';
import {WhatsAppCTA} from './WhatsAppCTA';

function Row({label, value, slotLabel}: {label: string; value: string; slotLabel: string}) {
  return (
    <div className="border-b border-sand py-2 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="mt-1">
        <ContentSlot value={value} label={slotLabel} compact />
      </dd>
    </div>
  );
}

/** Cartão de experiência reutilizável: tudo configurável (dados + content.experiences.items[id]). */
export function ExperienceCard({exp}: {exp: Experience}) {
  const {t} = useI18n();
  const text = t.content.experiences.items[exp.id] ?? {title: '', description: '', location: '', duration: '', practical: ''};
  const title = text.title || t.experiences.categories[exp.category];
  return (
    <article data-experience={exp.id} data-kind={exp.kind} data-status={exp.status} className="flex flex-col border border-sand bg-white">
      <Picture image={exp.image} ratio="aspect-[4/3]" label={t.slots.photo} />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow">{t.experiences.categories[exp.category]}</span>
          {exp.status !== 'confirmed' ? <StatusBadge status="pending" /> : null}
        </div>
        <h3 className="mt-2 text-3xl">{title}</h3>
        <p className="mt-1 text-xs uppercase tracking-wider text-muted">{t.experiences.card.kind[exp.kind]}</p>
        <ContentSlot value={text.description} label={t.slots.experienceInfo} compact className="mt-4" />
        <dl className="mt-4">
          <Row label={t.fields.location} value={text.location} slotLabel={t.slots.experienceInfo} />
          <Row label={t.fields.duration} value={text.duration} slotLabel={t.slots.experienceInfo} />
          <Row label={t.fields.practical} value={text.practical} slotLabel={t.slots.experienceInfo} />
        </dl>
        {exp.gallery.length ? (
          <div className="mt-4">
            <Gallery images={exp.gallery} variant="preview" />
          </div>
        ) : null}
        <div className="mt-5 pt-1">
          {exp.enquiryAvailable ? (
            <>
              <p className="mb-3 text-sm text-muted">{t.experiences.card.enquiryYes}</p>
              <WhatsAppCTA variant="room" topic={title} label={t.common.cta.enquire} />
            </>
          ) : (
            <p className="text-sm text-muted">{t.experiences.card.enquiryUnknown}</p>
          )}
        </div>
      </div>
    </article>
  );
}
