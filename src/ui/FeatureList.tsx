import {ContentSlot} from './ContentSlot';

export interface Feature {
  title: string;
  description: string;
}

/** Lista editorial numerada. Itens vazios aparecem como slots por preencher. */
export function FeatureList({items}: {items: Feature[]}) {
  return (
    <ol className="grid gap-px border-y border-sand md:grid-cols-3">
      {items.map((item, i) => (
        <li key={i} className="border-b border-sand py-6 last:border-b-0 md:border-b-0 md:border-r md:px-6 md:last:border-r-0 md:first:pl-0">
          <span className="font-serif text-2xl text-earth" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          {item.title ? <h3 className="mt-2 text-2xl">{item.title}</h3> : null}
          <ContentSlot value={item.description} compact className="mt-3" />
        </li>
      ))}
    </ol>
  );
}
