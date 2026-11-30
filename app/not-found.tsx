import Link from 'next/link';
import { CtaPair } from '@/components/cta/CtaPair';
import { Chevron } from '@/components/ui/Chevron';
import { AREAS, SERVICES } from '@/lib/catalog';

export const metadata = {
  title: { absolute: 'Page not found | Fast Car Recovery' },
  robots: { index: false },
};

/** A real 404 that still gets a stranded driver to dispatch. */
export default function NotFound() {
  return (
    <>
      <section className="container-site pt-[clamp(40px,6vw,88px)] pb-[clamp(40px,5vw,72px)]">
        <p className="label mb-4 text-muted">Error 404 · Page not found</p>
        <h1 className="h-display m-0 max-w-[900px] text-[clamp(46px,6.4vw,96px)]">Wrong turn. We can still help.</h1>
        <p className="mt-6 mb-0 max-w-[560px] text-lg text-body">
          That page doesn’t exist, but dispatch does. If you need a recovery truck right now, call or WhatsApp and tell us
          where you are.
        </p>
        <CtaPair placement="not_found" hero className="mt-8" />
      </section>
      <Chevron height={10} />
      <section className="bg-white py-[clamp(48px,6vw,80px)]">
        <div className="container-site grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10">
          <nav aria-label="Popular services">
            <h2 className="label m-0 mb-4 text-xs text-muted">Services</h2>
            <ul className="m-0 list-none p-0">
              {SERVICES.map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link href={`/services/${s.slug}`} className="flex min-h-12 items-center font-semibold text-ink no-underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Priority areas">
            <h2 className="label m-0 mb-4 text-xs text-muted">Priority areas · we cover all of Dubai</h2>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-4 p-0">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="flex min-h-12 items-center text-ink">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
