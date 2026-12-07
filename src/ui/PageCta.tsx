import {Container} from './Container';
import {Button} from './Button';
import {WhatsAppCTA} from './WhatsAppCTA';

/** Fecho contextual de página: um CTA de WhatsApp (com tema opcional) e, se houver, uma ligação secundária. */
export function PageCta({title, text, topic, label, secondary}: {title: string; text: string; topic?: string; label?: string; secondary?: {to: string; label: string}}) {
  return (
    <section className="mt-20 bg-forest py-14 text-ivory md:py-20" aria-labelledby="page-cta-title">
      <Container className="max-w-3xl text-center">
        <h2 id="page-cta-title" className="!text-ivory text-4xl md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sand">{text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-start">
          <WhatsAppCTA variant="final" topic={topic} label={label} />
          {secondary ? (
            <Button to={secondary.to} variant="secondary" className="!border-ivory !text-ivory hover:!bg-ivory hover:!text-forest">
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
