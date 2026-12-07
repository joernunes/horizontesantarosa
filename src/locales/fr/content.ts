import type {Dictionary} from '../en';

/** CONTENU FACTUEL (FR). '' = à renseigner. Uniquement des informations confirmées par l'établissement. */
export const content: Dictionary['content'] = {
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
    },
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
    },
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
    },
  },
};
