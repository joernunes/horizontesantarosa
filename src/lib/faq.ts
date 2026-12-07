import {FAQ_ITEMS, type FaqCategory} from '../data/faq';
import type {Dictionary} from '../locales/en';

export interface FaqEntry {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  /** Texto normalizado para pesquisa (sem acentos, minúsculas). */
  haystack: string;
}

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[-‐’']/g, '');

/** Índice de FAQ por língua. Preparado para pesquisa: a resposta vazia (pendente) continua pesquisável pela pergunta. */
export function buildFaqIndex(t: Dictionary): FaqEntry[] {
  return FAQ_ITEMS.map((i) => {
    const question = t.faq.questions[i.id as keyof Dictionary['faq']['questions']] ?? i.id;
    const answer = t.content.faq.answers[i.id] ?? '';
    return {id: i.id, category: i.category, question, answer, haystack: norm(`${question} ${answer}`)};
  });
}

export function searchFaq(index: FaqEntry[], query: string, category: FaqCategory | 'all'): FaqEntry[] {
  const q = norm(query.trim());
  return index.filter((e) => (category === 'all' || e.category === category) && (!q || q.split(/\s+/).every((w) => e.haystack.includes(w))));
}
