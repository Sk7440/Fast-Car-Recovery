import { Icon } from './Icon';

interface FaqProps {
  items: ReadonlyArray<{ q: string; a: string }>;
  id?: string;
  className?: string;
}

/** Native <details>/<summary> accordion: works without JS, keyboard and screen-reader friendly. */
export function Faq({ items, id, className = 'mt-8' }: FaqProps) {
  return (
    <div id={id} className={`${className} divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white`}>
      {items.map((item) => (
        <details key={item.q} className="group px-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-ink">
            {item.q}
            <Icon name="chevron-down" size={20} className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-[15px] leading-relaxed text-zinc-600">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
