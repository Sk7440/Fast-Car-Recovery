interface FaqProps {
  items: ReadonlyArray<{ q: string; a: string }>;
  id?: string;
}

/**
 * Native <details>/<summary>: works without JS, keyboard and screen-reader
 * friendly. The open/close height animates in CSS (::details-content), and
 * only when the user allows motion.
 */
export function Faq({ items, id }: FaqProps) {
  return (
    <div id={id} className="faq border-t-2 border-ink">
      {items.map((item) => (
        <details key={item.q} className="border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="faq-plus font-display text-[28px] leading-none font-normal">
              +
            </span>
          </summary>
          <p className="m-0 pb-5 text-base leading-relaxed text-body">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
