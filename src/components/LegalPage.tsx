import { useLanguage, type Language } from '../context/LanguageContext';
import { EMAIL, WHATSAPP_NUMBER } from '../config';
import { pagePath } from '../lib/pages';
import Eyebrow from './Eyebrow';

type LegalId = 'terms' | 'privacy';
interface Section { h: string; p: string }
interface Doc { eyebrow: string; title: string; intro: string; sections: Section[] }

/** Só afirmações confirmadas: preços, horários e política de cancelamento/animais
 *  não constam aqui até a guest house os validar. */
const CONTENT: Record<LegalId, Record<Language, Doc>> = {
  terms: {
    pt: {
      eyebrow: 'Informação legal',
      title: 'Termos de Reserva',
      intro: 'Como funciona o pedido de reserva na Horizonte Santa Rosa.',
      sections: [
        { h: 'Um pedido não é uma reserva', p: 'O formulário do site envia um pedido de reserva à guest house, por WhatsApp ou por e-mail. Enviar o pedido não confirma a estadia: a reserva só fica confirmada quando a equipa responder a confirmar a disponibilidade e as condições.' },
        { h: 'Valores indicados', p: 'Os valores mostrados no site, incluindo o total estimado no formulário, são indicativos, em euros e por noite. O valor final é o confirmado pela guest house na resposta ao seu pedido.' },
        { h: 'Horários', p: 'Check-in entre as 15:00 e as 20:00. Check-out até às 11:00.' },
        { h: 'Condições da estadia', p: 'As condições aplicáveis à sua estadia, incluindo as de alteração e cancelamento, são comunicadas pela guest house na confirmação. Se tiver dúvidas antes de enviar o pedido, pode escrever-nos.' },
      ],
    },
    en: {
      eyebrow: 'Legal information',
      title: 'Booking Terms',
      intro: 'How the booking enquiry works at Horizonte Santa Rosa.',
      sections: [
        { h: 'An enquiry is not a booking', p: 'The form on this site sends a booking enquiry to the guest house, by WhatsApp or email. Sending it does not confirm your stay: a booking is only confirmed once the team replies confirming availability and conditions.' },
        { h: 'Prices shown', p: 'The amounts shown on this site, including the estimated total in the form, are indicative, in euros and per night. The final amount is the one confirmed by the guest house in its reply.' },
        { h: 'Times', p: 'Check-in between 15:00 and 20:00. Check-out until 11:00.' },
        { h: 'Conditions of your stay', p: 'The conditions that apply to your stay, including changes and cancellation, are communicated by the guest house in its confirmation. If you have questions before sending your enquiry, you can write to us.' },
      ],
    },
    fr: {
      eyebrow: 'Informations légales',
      title: 'Conditions de réservation',
      intro: 'Comment fonctionne la demande de réservation à Horizonte Santa Rosa.',
      sections: [
        { h: 'Une demande n’est pas une réservation', p: 'Le formulaire du site envoie une demande de réservation à la maison d’hôtes, par WhatsApp ou par e-mail. L’envoyer ne confirme pas votre séjour : la réservation n’est confirmée que lorsque l’équipe répond en confirmant la disponibilité et les conditions.' },
        { h: 'Montants indiqués', p: 'Les montants affichés sur ce site, y compris le total estimé dans le formulaire, sont indicatifs, en euros et par nuit. Le montant final est celui confirmé par la maison d’hôtes dans sa réponse.' },
        { h: 'Horaires', p: 'Arrivée entre 15h00 et 20h00. Départ avant 11h00.' },
        { h: 'Conditions de votre séjour', p: 'Les conditions applicables à votre séjour, y compris la modification et l’annulation, sont communiquées par la maison d’hôtes dans sa confirmation. Pour toute question avant d’envoyer votre demande, vous pouvez nous écrire.' },
      ],
    },
  },
  privacy: {
    pt: {
      eyebrow: 'Informação legal',
      title: 'Política de Privacidade',
      intro: 'Que dados recolhemos através do site e o que fazemos com eles.',
      sections: [
        { h: 'Quem somos', p: `Horizonte Santa Rosa Guest House, na ilha do Príncipe. Contacto para questões de privacidade: ${EMAIL}.` },
        { h: 'Que dados recolhemos', p: 'Apenas os que escreve no pedido de reserva: nome, país de residência, e-mail, número de WhatsApp, datas, quarto, número de hóspedes e pedidos especiais. O site não usa cookies de publicidade. Usa o Microsoft Clarity, uma ferramenta de análise que regista de forma agregada como o site é utilizado (cliques, deslocação na página, navegação) e pode gravar sessões de utilização para melhorar o site; para isso pode definir cookies e a Microsoft trata esses dados em nosso nome. A sua escolha de idioma fica guardada no seu navegador.' },
        { h: 'Como funciona o pedido', p: 'Se escolher o WhatsApp, o formulário abre a aplicação com a mensagem preparada, e esta só é enviada se a enviar; os dados passam então pelo WhatsApp/Meta. Se escolher o e-mail, o pedido é enviado através do serviço Web3Forms, que o entrega à guest house por e-mail; os dados passam por esse serviço apenas para esse efeito.' },
        { h: 'Para que usamos os dados', p: 'Apenas para responder ao seu pedido e gerir a sua estadia. Conservamo-los pelo tempo necessário para esse fim e para cumprir obrigações legais.' },
        { h: 'Mapa e serviços de terceiros', p: 'O mapa do Google só é carregado quando clica para o ver; nesse momento o Google pode receber o seu endereço IP e definir cookies.' },
        { h: 'Os seus direitos', p: `Pode pedir acesso, retificação ou eliminação dos seus dados, e opor-se ao tratamento, escrevendo para ${EMAIL}. Pode também apresentar reclamação à autoridade de proteção de dados do seu país.` },
      ],
    },
    en: {
      eyebrow: 'Legal information',
      title: 'Privacy Policy',
      intro: 'What data we collect through this site and what we do with it.',
      sections: [
        { h: 'Who we are', p: `Horizonte Santa Rosa Guest House, on Príncipe Island. Privacy contact: ${EMAIL}.` },
        { h: 'Data we collect', p: 'Only what you type into the booking enquiry: name, country of residence, email, WhatsApp number, dates, room, number of guests and special requests. This site uses no advertising cookies. It uses Microsoft Clarity, an analytics tool that records how the site is used in aggregate (clicks, scrolling, navigation) and may record usage sessions to help us improve the site; for this it may set cookies, and Microsoft processes that data on our behalf. Your language choice is stored in your own browser.' },
        { h: 'How the enquiry works', p: 'If you choose WhatsApp, the form opens the app with a prepared message, which is only sent if you send it; your data then travels through WhatsApp/Meta. If you choose email, your enquiry is sent through the Web3Forms service, which delivers it to the guest house by email; your data passes through that service only for this purpose.' },
        { h: 'What we use it for', p: 'Only to answer your enquiry and manage your stay. We keep it as long as needed for that purpose and to meet legal obligations.' },
        { h: 'Map and third-party services', p: 'The Google map loads only when you click to view it; at that point Google may receive your IP address and set cookies.' },
        { h: 'Your rights', p: `You may request access, correction or deletion of your data, and object to processing, by writing to ${EMAIL}. You may also complain to the data protection authority in your country.` },
      ],
    },
    fr: {
      eyebrow: 'Informations légales',
      title: 'Politique de confidentialité',
      intro: 'Quelles données nous collectons via ce site et ce que nous en faisons.',
      sections: [
        { h: 'Qui sommes-nous', p: `Maison d’hôtes Horizonte Santa Rosa, sur l’île de Príncipe. Contact pour la confidentialité : ${EMAIL}.` },
        { h: 'Données collectées', p: 'Uniquement celles que vous saisissez dans la demande de réservation : nom, pays de résidence, e-mail, numéro WhatsApp, dates, hébergement, nombre de personnes et demandes particulières. Ce site n’utilise aucun cookie publicitaire. Il utilise Microsoft Clarity, un outil d’analyse qui enregistre de manière agrégée l’utilisation du site (clics, défilement, navigation) et peut enregistrer des sessions pour nous aider à l’améliorer ; il peut pour cela déposer des cookies, et Microsoft traite ces données en notre nom. Votre choix de langue est conservé dans votre navigateur.' },
        { h: 'Fonctionnement de la demande', p: 'Si vous choisissez WhatsApp, le formulaire ouvre l’application avec un message préparé, qui n’est envoyé que si vous l’envoyez ; vos données transitent alors par WhatsApp/Meta. Si vous choisissez l’e-mail, votre demande est envoyée via le service Web3Forms, qui la transmet à la maison d’hôtes par e-mail ; vos données transitent par ce service uniquement à cette fin.' },
        { h: 'Pourquoi nous les utilisons', p: 'Uniquement pour répondre à votre demande et gérer votre séjour, pendant la durée nécessaire et pour respecter nos obligations légales.' },
        { h: 'Carte et services tiers', p: 'La carte Google ne se charge que lorsque vous cliquez pour l’afficher ; Google peut alors recevoir votre adresse IP et déposer des cookies.' },
        { h: 'Vos droits', p: `Vous pouvez demander l’accès, la rectification ou la suppression de vos données, et vous opposer à leur traitement, en écrivant à ${EMAIL}. Vous pouvez aussi saisir l’autorité de protection des données de votre pays.` },
      ],
    },
  },
};

export default function LegalPage({ id }: { id: LegalId }) {
  const { lang, tr } = useLanguage();
  const c = CONTENT[id][lang];
  const other: LegalId = id === 'terms' ? 'privacy' : 'terms';

  return (
    <div className="bg-stone-50 pt-28 md:pt-36">
      <article className="mx-auto max-w-3xl px-5 pb-20 sm:px-8 md:pb-28">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h1 className="mt-6 text-4xl text-stone-900 md:text-6xl">{c.title}</h1>
        <p className="mt-6 text-lg font-light leading-relaxed text-stone-600">{c.intro}</p>

        <div className="mt-12 border-t border-stone-200">
          {c.sections.map((s, i) => (
            <section key={s.h} className="grid gap-3 border-b border-stone-200 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
              <h2 className="font-serif text-2xl text-stone-900">
                <span className="mr-3 text-sm text-forest">{String(i + 1).padStart(2, '0')}</span>{s.h}
              </h2>
              <p className="leading-relaxed text-stone-600">{s.p}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs font-semibold uppercase tracking-[0.16em]">
          <a href={`mailto:${EMAIL}`} className="border-b border-forest pb-1 text-forest hover:border-forest/60">{tr('Escrever-nos', 'Email us', 'Nous écrire')}</a>
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="border-b border-forest pb-1 text-forest hover:border-forest/60">WhatsApp</a>
          <a href={pagePath(other, lang)} className="text-stone-500 hover:text-forest">
            {CONTENT[other][lang].title} →
          </a>
        </div>
      </article>
    </div>
  );
}
