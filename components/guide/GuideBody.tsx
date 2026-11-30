import type { GuideBlock } from '@/lib/guides';
import { Icon } from '@/components/ui/Icon';

/** Renders a guide's typed blocks as readable long-form HTML. */
export function GuideBody({ blocks }: { blocks: readonly GuideBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={block.id} id={block.id} className="h-display mt-10 mb-3 text-[32px] leading-[1.05] font-extrabold [font-stretch:78%] first:mt-0">
                {block.text}
              </h2>
            );
          case 'p':
            return (
              <p key={i} className="m-0 mb-5">
                {block.text}
              </p>
            );
          case 'ul':
            return (
              <ul key={i} className="m-0 mb-8 pl-[22px]">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case 'note':
            return (
              <div key={i} role="note" className="mb-10 flex gap-4 rounded-[8px] bg-signal px-[22px] py-5 text-ink">
                <Icon name="warning" size={28} className="flex-none" />
                <p className="m-0 text-[17px] leading-normal">
                  <strong>{block.lead}</strong> {block.text}
                </p>
              </div>
            );
          case 'dont':
            return (
              <section key={i} aria-label={block.title} className="mt-8 mb-2 rounded-[8px] bg-ink p-7 text-concrete">
                <p className="h-display m-0 mb-3.5 text-[28px] leading-[1.05] text-signal [font-stretch:78%]">{block.title}</p>
                <ul className="m-0 pl-[22px] text-[17px] leading-[1.7]">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            );
        }
      })}
    </>
  );
}
