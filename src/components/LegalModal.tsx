import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EMAIL } from '../config';

export type LegalDoc = 'privacy' | 'terms';

interface Section {
  h: string;
  p: string;
}

const CONTENT: Record<LegalDoc, Record<'pt' | 'en' | 'fr', { title: string; sections: Section[] }>> = {
  privacy: {
    pt: {
      title: 'Política de Privacidade',
      sections: [
        { h: 'Quem somos', p: `Horizonte Santa Rosa Guest House. Contacto para questões de privacidade: ${EMAIL}.` },
        { h: 'Que dados recolhemos', p: 'Apenas os que o visitante escreve no pedido de reserva: nome, telefone, email, datas, quarto, número de hóspedes e observações. O site não usa cookies de publicidade nem de análise. Guardamos a sua escolha de idioma no próprio navegador (armazenamento local).' },
        { h: 'Como funciona o pedido de reserva', p: 'O formulário não envia dados para os nossos servidores: abre o WhatsApp ou o seu programa de email com a mensagem preparada, e só é enviada se o visitante a enviar. Os dados passam então pelos serviços que escolher (WhatsApp/Meta ou o seu fornecedor de email).' },
        { h: 'Finalidade e conservação', p: 'Usamos os dados apenas para responder ao pedido e gerir a estadia. Conservamo-los pelo tempo necessário para esse fim e para cumprir obrigações legais.' },
        { h: 'Mapa e serviços de terceiros', p: 'O mapa do Google só é carregado quando o visitante clica para o ver; nesse momento o Google pode receber o seu endereço IP e definir cookies. O tipo de letra é servido pelo próprio site.' },
        { h: 'Os seus direitos', p: `Pode pedir acesso, retificação ou eliminação dos seus dados, e opor-se ao tratamento, escrevendo para ${EMAIL}. Pode também apresentar reclamação à autoridade de proteção de dados do seu país.` },
      ],
    },
    en: {
      title: 'Privacy Policy',
      sections: [
        { h: 'Who we are', p: `Horizonte Santa Rosa Guest House. Privacy contact: ${EMAIL}.` },
        { h: 'Data we collect', p: 'Only what visitors type into the booking request: name, phone, email, dates, room, number of guests and notes. This site uses no advertising or analytics cookies. Your language choice is stored in your own browser (local storage).' },
        { h: 'How the booking request works', p: 'The form does not send data to our servers: it opens WhatsApp or your email app with a prepared message, which is only sent if you send it. Your data then travels through the service you choose (WhatsApp/Meta or your email provider).' },
        { h: 'Purpose and retention', p: 'We use the data only to answer your request and manage your stay. We keep it as long as needed for that purpose and to meet legal obligations.' },
        { h: 'Map and third-party services', p: 'The Google map loads only when you click to view it; at that point Google may receive your IP address and set cookies. The typeface is served from this site.' },
        { h: 'Your rights', p: `You may request access, correction or deletion of your data, and object to processing, by writing to ${EMAIL}. You may also complain to the data protection authority in your country.` },
      ],
    },
    fr: {
      title: 'Politique de confidentialité',
      sections: [
        { h: 'Qui sommes-nous', p: `Maison d’hôtes Horizonte Santa Rosa. Contact pour la confidentialité : ${EMAIL}.` },
        { h: 'Données collectées', p: 'Uniquement celles que le visiteur saisit dans la demande de réservation : nom, téléphone, e-mail, dates, hébergement, nombre de personnes et remarques. Ce site n’utilise aucun cookie publicitaire ni d’analyse. Votre choix de langue est conservé dans votre navigateur (stockage local et cookie fonctionnel).' },
        { h: 'Fonctionnement de la demande de réservation', p: 'Le formulaire n’envoie aucune donnée à nos serveurs : il ouvre WhatsApp ou votre application de messagerie avec un message préparé, qui n’est envoyé que si vous l’envoyez. Vos données transitent alors par le service que vous choisissez (WhatsApp/Meta ou votre fournisseur de messagerie).' },
        { h: 'Finalité et conservation', p: 'Nous utilisons ces données uniquement pour répondre à votre demande et gérer votre séjour, pendant la durée nécessaire et pour respecter nos obligations légales.' },
        { h: 'Carte et services tiers', p: 'La carte Google ne se charge que lorsque vous cliquez pour l’afficher ; Google peut alors recevoir votre adresse IP et déposer des cookies. La police de caractères est servie par le site lui-même.' },
        { h: 'Vos droits', p: `Vous pouvez demander l’accès, la rectification ou la suppression de vos données, et vous opposer à leur traitement, en écrivant à ${EMAIL}. Vous pouvez aussi saisir l’autorité de protection des données de votre pays.` },
      ],
    },
  },
  terms: {
    pt: {
      title: 'Termos de Reserva e Cancelamento',
      sections: [
        { h: 'Pedido de reserva', p: 'O simulador do site dá um valor estimado e não constitui uma reserva. A reserva só fica confirmada quando a guest house responder a confirmar disponibilidade e condições.' },
        { h: 'Preços', p: 'Os preços são indicados em euros, por noite, com pequeno-almoço incluído. O valor final é o confirmado na resposta da guest house.' },
        { h: 'Horários', p: 'Check-in entre as 15:00 e as 20:00. Check-out até às 11:00.' },
        { h: 'Cancelamento', p: 'Cancelamento gratuito até 5 dias antes do check-in. Depois disso, ou em caso de não comparência, é cobrada a primeira noite.' },
        { h: 'Animais', p: 'Animais de pequeno e médio porte são aceites mediante aviso prévio na reserva.' },
      ],
    },
    en: {
      title: 'Booking & Cancellation Terms',
      sections: [
        { h: 'Booking request', p: 'The simulator on this site shows an estimated price and is not a booking. A booking is only confirmed once the guest house replies confirming availability and conditions.' },
        { h: 'Prices', p: 'Prices are in euros, per night, breakfast included. The final amount is the one confirmed in the guest house reply.' },
        { h: 'Times', p: 'Check-in between 15:00 and 20:00. Check-out until 11:00.' },
        { h: 'Cancellation', p: 'Free cancellation up to 5 days before check-in. After that, or for no-shows, the first night is charged.' },
        { h: 'Pets', p: 'Small and medium-sized pets are welcome with advance notice when booking.' },
      ],
    },
    fr: {
      title: 'Conditions de réservation et d’annulation',
      sections: [
        { h: 'Demande de réservation', p: 'Le simulateur du site donne un prix estimé et ne constitue pas une réservation. La réservation n’est confirmée que lorsque la maison d’hôtes répond en confirmant disponibilité et conditions.' },
        { h: 'Prix', p: 'Les prix sont en euros, par nuit, petit-déjeuner inclus. Le montant final est celui confirmé dans la réponse de la maison d’hôtes.' },
        { h: 'Horaires', p: 'Arrivée entre 15h00 et 20h00. Départ avant 11h00.' },
        { h: 'Annulation', p: 'Annulation gratuite jusqu’à 5 jours avant l’arrivée. Passé ce délai, ou en cas de non-présentation, la première nuit est facturée.' },
        { h: 'Animaux', p: 'Les animaux de petite et moyenne taille sont acceptés sur préavis lors de la réservation.' },
      ],
    },
  },
};

export default function LegalModal({ doc, onClose }: { doc: LegalDoc | null; onClose: () => void }) {
  const { lang, tr } = useLanguage();

  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, onClose]);

  if (!doc) return null;
  const c = CONTENT[doc][lang];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <div
        className="bg-white text-stone-800 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-stone-500 hover:bg-stone-100"
          aria-label={tr('Fechar', 'Close', 'Fermer')}
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-stone-900 mb-5 pr-8">{c.title}</h2>
        <div className="space-y-4 text-sm leading-relaxed">
          {c.sections.map((s) => (
            <div key={s.h}>
              <h3 className="font-semibold text-stone-900">{s.h}</h3>
              <p className="text-stone-600 font-light">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
