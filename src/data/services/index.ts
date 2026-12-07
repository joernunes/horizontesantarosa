/**
 * Serviços adicionais que o formulário de pré-reserva permite pedir.
 * Derivados apenas dos nomes provisórios dos quartos ("+ Transfer", "+ Assistência Médica").
 * TODO: o cliente confirma a lista final, descrições e eventuais custos.
 */
export type ServiceId = 'transfer' | 'medical';

export interface Service {
  id: ServiceId;
  verified: boolean;
}

export const SERVICES: Service[] = [
  {id: 'transfer', verified: false},
  {id: 'medical', verified: false},
];
