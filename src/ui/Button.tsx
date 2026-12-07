import type {ButtonHTMLAttributes, ReactNode} from 'react';
import {Link} from '../lib/router';

type Variant = 'primary' | 'secondary' | 'light';

const cls = (variant: Variant, className = '') => `btn btn-${variant} ${className}`;

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

/** Botão ou ligação com o mesmo aspeto. `to` = ligação interna; `href` = externa. */
export function Button({
  variant = 'primary',
  className,
  children,
  to,
  href,
  ...rest
}: BaseProps & {to?: string; href?: string} & ButtonHTMLAttributes<HTMLButtonElement>) {
  if (to) {
    return (
      <Link to={to} className={cls(variant, className)}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls(variant, className)} {...rest}>
      {children}
    </button>
  );
}
