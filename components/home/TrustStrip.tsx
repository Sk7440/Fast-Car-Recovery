import { alwaysOpen, policy } from '@/lib/claims';
import { site } from '@/lib/site';

/** Each item comes from config and renders only when its fact holds. No counting numbers. */
export function TrustStrip() {
  const items = [
    { show: true, title: 'Recovery truck', body: 'All four wheels on the deck, never dragged' },
    { show: true, title: site.coverage.summary, body: 'Anywhere in Dubai, not just a list of areas' },
    { show: alwaysOpen(), title: 'Any hour', body: 'Dispatch line, weekends and public holidays included' },
    { show: policy('priceAgreedBeforeLoading'), title: 'Price first', body: 'You agree the total before we load the car' },
  ].filter((item) => item.show);

  return (
    <section aria-label="What you can count on" className="border-b border-line bg-white">
      <ul className="container-site m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] py-0">
        {items.map((item) => (
          <li key={item.title} data-reveal className="border-line px-0 py-7 sm:px-6 [&:not(:last-child)]:border-b sm:[&:not(:last-child)]:border-r sm:[&:not(:last-child)]:border-b-0">
            <p className="m-0 font-display text-[30px] leading-none font-extrabold [font-stretch:75%]">{item.title}</p>
            <p className="mt-2 mb-0 text-[15px] text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
