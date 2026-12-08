import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import type { LegalDoc } from '@/lib/legal';
import type { Crumb } from '@/lib/schema';

interface LegalPageProps {
  title: string;
  crumbs: readonly Crumb[];
  doc: LegalDoc;
}

export function LegalPage({ title, crumbs, doc }: LegalPageProps) {
  const narrow = 'mx-auto max-w-3xl px-4 sm:px-6 lg:px-8';
  return (
    <article className="bg-white pb-16 lg:pb-24" aria-labelledby="legal-h1">
      <Breadcrumbs crumbs={crumbs} inner={narrow} />
      <div className={`${narrow} pt-8`}>
        <h1 id="legal-h1" className="text-4xl leading-[1.1] font-extrabold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm text-zinc-600">
          Last updated <time dateTime={doc.updatedAt}>{doc.updatedAt}</time>
        </p>
        <div className="mt-10 space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold tracking-tight text-ink">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-[17px] leading-relaxed text-zinc-700">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
