import {Link} from '../lib/router';
import {useI18n} from '../lib/i18n';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({items}: {items: Crumb[]}) {
  const {t} = useI18n();
  return (
    <nav aria-label={t.common.breadcrumbs.label} className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-2">
              {c.to && !last ? (
                <Link to={c.to} className="underline-offset-4 hover:text-forest hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'text-ink' : ''}>
                  {c.label}
                </span>
              )}
              {!last ? <span aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
