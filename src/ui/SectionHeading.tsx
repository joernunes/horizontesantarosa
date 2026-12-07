import type {ReactNode} from 'react';

/** Título de secção editorial: rótulo pequeno + título serifado. */
export function SectionHeading({
  eyebrow,
  title,
  as: Tag = 'h2',
  light = false,
  children,
  className = '',
}: {
  eyebrow?: string;
  title: string;
  as?: 'h1' | 'h2' | 'h3';
  light?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow ? <p className={`eyebrow mb-3 ${light ? '!text-sand' : ''}`}>{eyebrow}</p> : null}
      <Tag className={`text-4xl md:text-5xl ${light ? '!text-ivory' : ''}`}>{title}</Tag>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}
