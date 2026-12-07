import type {ReactNode} from 'react';

/** Contentor responsivo: largura máxima 1200px, margens laterais adaptáveis. */
export function Container({children, className = '', as: Tag = 'div'}: {children: ReactNode; className?: string; as?: 'div' | 'section' | 'header' | 'footer' | 'nav'}) {
  return <Tag className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</Tag>;
}
