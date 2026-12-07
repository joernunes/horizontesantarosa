import type {ReactNode} from 'react';
import {useI18n} from '../lib/i18n';
import {useRouter} from '../lib/router';
import {Breadcrumbs} from './Breadcrumbs';
import {Container} from './Container';
import {SectionHeading} from './SectionHeading';

/** Cabeçalho de página secundária: breadcrumbs + rótulo + h1 + introdução (slot). */
export function PageHeader({title, eyebrow, children}: {title: string; eyebrow?: string; children?: ReactNode}) {
  const {t} = useI18n();
  const {href} = useRouter();
  return (
    <Container className="pt-10 md:pt-16">
      <Breadcrumbs items={[{label: t.common.nav.home, to: href({name: 'home'})}, {label: title}]} />
      <SectionHeading as="h1" eyebrow={eyebrow} title={title} className="mt-8 !max-w-3xl">
        {children}
      </SectionHeading>
    </Container>
  );
}
