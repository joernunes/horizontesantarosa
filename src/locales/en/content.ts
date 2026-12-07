/**
 * CONTEÚDO FACTUAL (EN), separado dos rótulos de interface.
 * '' = por preencher (a interface mostra um marcador). NUNCA preencher com texto inventado:
 * só com informação confirmada pela propriedade.
 */
export interface ExperienceText {
  title: string;
  description: string;
  location: string;
  duration: string;
  practical: string;
}

export const content = {
  story: {intro: '', origin: '', founder: '', mission: '', philosophy: '', localConnection: '', approach: '', teamNote: ''},
  experiences: {
    intro: '',
    items: {
      beaches: {title: '', description: '', location: '', duration: '', practical: ''},
      nature: {title: '', description: '', location: '', duration: '', practical: ''},
      hiking: {title: '', description: '', location: '', duration: '', practical: ''},
      culture: {title: '', description: '', location: '', duration: '', practical: ''},
      food: {title: '', description: '', location: '', duration: '', practical: ''},
      discovery: {title: '', description: '', location: '', duration: '', practical: ''},
    } as Record<string, ExperienceText>,
  },
  servicesPage: {
    intro: '',
    items: {
      amenities: {description: '', conditions: ''},
      breakfast: {description: '', conditions: ''},
      transfers: {description: '', conditions: ''},
      assistance: {description: '', conditions: ''},
      additional: {description: '', conditions: ''},
      practical: {description: '', conditions: ''},
    } as Record<string, {description: string; conditions: string}>,
  },
  location: {destination: '', property: '', arrival: '', airport: '', transport: ''},
  faq: {
    intro: '',
    answers: {
      howBook: '',
      howConfirmed: '',
      modifyEnquiry: '',
      whatIncluded: '',
      facilities: '',
      roomOptions: '',
      howReach: '',
      airportTransfer: '',
      breakfast: '',
      wifi: '',
      assistance: '',
      paymentMethods: '',
      paymentConditions: '',
      cancellation: '',
      checkInOut: '',
    } as Record<string, string>,
  },
};
