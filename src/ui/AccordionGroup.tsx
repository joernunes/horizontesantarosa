import type {ReactNode} from 'react';
import {AccordionItem} from './Accordion';

/** Grupo de acordeão (linha superior + itens). */
export function Accordion({children}: {children: ReactNode}) {
  return <div className="border-t border-sand">{children}</div>;
}
Accordion.Item = AccordionItem;
