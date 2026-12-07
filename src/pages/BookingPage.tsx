import {useMemo, useState, type FormEvent} from 'react';
import {getRoomById} from '../data/accommodation/rooms';
import {isWhatsAppConfigured} from '../config/booking';
import {emptyForm, messageFor, roomOptions, serviceOptions, todayISO, validate, whatsAppUrlFor, type BookingForm, type FormErrors} from '../lib/booking';
import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import type {ServiceId} from '../data/services';
import {Breadcrumbs} from '../ui/Breadcrumbs';
import {Container} from '../ui/Container';
import {CheckboxGroup, SelectField, TextField} from '../ui/FormFields';
import {SectionHeading} from '../ui/SectionHeading';

type Field = keyof FormErrors;

/** D. Pré-reserva por WhatsApp: valida, gera a mensagem localizada e abre o WhatsApp oficial. Nunca confirma reservas. */
export function BookingPage() {
  const {t} = useI18n();
  const {href, search} = useRouter();
  const initialRoom = search.get('room') ?? '';
  const [form, setForm] = useState<BookingForm>(() => emptyForm(getRoomById(initialRoom) ? initialRoom : ''));
  const [touched, setTouched] = useState<Set<Field>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'dev'>('idle');

  const errors = useMemo(() => validate(form, t), [form, t]);
  const show = (k: Field) => (submitted || touched.has(k) ? errors[k] : undefined);
  const touch = (k: Field) => () => setTouched((s) => new Set(s).add(k));
  const set = <K extends keyof BookingForm>(k: K, v: BookingForm[K]) => {
    setStatus('idle');
    setForm((f) => ({...f, [k]: v}));
  };
  // Serviços já incluídos no quarto escolhido: aparecem marcados e bloqueados, e nunca como serviço adicional.
  const includedIds: ServiceId[] = getRoomById(form.room)?.includedServices.value ?? [];
  const onRoomChange = (room: string) => {
    const inc = getRoomById(room)?.includedServices.value ?? [];
    setStatus('idle');
    setForm((f) => ({...f, room, services: f.services.filter((s) => !inc.includes(s))}));
  };

  const configured = isWhatsAppConfigured();
  const today = todayISO();
  const message = messageFor(form, t);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      // Formulário incompleto: nada é enviado; leva o visitante ao primeiro campo em falta.
      setTimeout(() => document.querySelector<HTMLElement>('form [aria-invalid="true"]')?.focus(), 0);
      return;
    }
    const url = whatsAppUrlFor(form, t);
    if (!url) {
      setStatus('dev'); // sem número oficial: nada é enviado para o exterior
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('sent');
  };

  const b = t.booking;
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs items={[{label: t.common.nav.home, to: href({name: 'home'})}, {label: t.common.nav.booking}]} />
      <SectionHeading as="h1" eyebrow={b.eyebrow} title={b.title} className="mt-8">
        <p className="text-muted">{b.intro}</p>
      </SectionHeading>

      <p role="note" className="mt-6 border-l-2 border-earth bg-sand/50 px-4 py-3 text-sm" data-notice="not-a-booking">
        {b.notice}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <form onSubmit={onSubmit} noValidate aria-label={b.title} className="space-y-1">
          <SelectField label={b.fields.room} required value={form.room} onChange={(e) => onRoomChange(e.target.value)} onBlur={touch('room')} error={show('room')} name="room">
            <option value="">{b.fields.roomPlaceholder}</option>
            {roomOptions().map((id) => (
              <option key={id} value={id}>
                {t.rooms[id].name}
              </option>
            ))}
          </SelectField>

          <div className="grid gap-x-4 sm:grid-cols-2">
            <TextField label={b.fields.checkIn} required type="date" name="checkIn" min={today} value={form.checkIn} onChange={(e) => set('checkIn', e.target.value)} onBlur={touch('checkIn')} error={show('checkIn')} />
            <TextField label={b.fields.checkOut} required type="date" name="checkOut" min={form.checkIn || today} value={form.checkOut} onChange={(e) => set('checkOut', e.target.value)} onBlur={touch('checkOut')} error={show('checkOut')} />
          </div>

          <TextField label={b.fields.guests} required type="number" inputMode="numeric" min={1} step={1} name="guests" value={form.guests} onChange={(e) => set('guests', e.target.value)} onBlur={touch('guests')} error={show('guests')} />

          <CheckboxGroup
            legend={b.fields.services}
            options={serviceOptions().map((id) => {
              const locked = includedIds.includes(id);
              return {id, label: t.services[id].name, locked, note: locked ? b.fields.includedInRoom : undefined};
            })}
            value={form.services}
            onChange={(next) => set('services', next as ServiceId[])}
          />

          <div className="pt-3">
            <TextField label={b.fields.name} required name="name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} onBlur={touch('name')} error={show('name')} />
            <TextField label={b.fields.country} required name="country" autoComplete="country-name" value={form.country} onChange={(e) => set('country', e.target.value)} onBlur={touch('country')} error={show('country')} />
          </div>

          <button type="submit" aria-disabled={!configured} aria-describedby="booking-status" className="btn btn-primary w-full sm:w-auto">
            {b.submit}
          </button>

          <div id="booking-status" role="status" aria-live="polite" className="pt-3 text-sm">
            {!configured ? (
              <p data-state="dev" className="border border-dashed border-sand bg-white/60 px-4 py-3 text-muted">
                {b.devState}
              </p>
            ) : null}
            {status === 'sent' ? (
              <p data-state="sent" className="mt-3 border-l-2 border-forest bg-white px-4 py-3">
                {b.prepared}
              </p>
            ) : null}
          </div>
        </form>

        <aside aria-labelledby="preview-title" className="h-fit border border-sand bg-white p-6">
          <h2 id="preview-title" className="text-2xl">
            {b.preview}
          </h2>
          <pre data-message-preview className="mt-4 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-ink">
            {message}
          </pre>
        </aside>
      </div>
    </Container>
  );
}
