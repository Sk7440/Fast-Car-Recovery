import Link from 'next/link';
import { CtaPair } from '@/components/ui/CtaButtons';
import { AREAS, SERVICES } from '@/lib/catalog';
import { site } from '@/lib/site';

export const metadata = {
  title: { absolute: `Page not found – ${site.name}` },
  robots: { index: false },
};

/** A real 404 that still gets a stranded driver to help. */
export default function NotFound() {
  return (
    <>
      <section className="bg-sky">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">Error 404</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            This page took a wrong turn
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
            The page you wanted is not here, but we still are. If you need a truck right now, call or WhatsApp us with your
            location.
          </p>
          <CtaPair placement="not-found" className="mt-8" />
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <nav aria-label="Services">
            <h2 className="text-lg font-bold text-ink">Services</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-zinc-700 hover:text-brand">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Areas">
            <h2 className="text-lg font-bold text-ink">Areas</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/locations/${a.slug}`} className="text-zinc-700 hover:text-brand">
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
