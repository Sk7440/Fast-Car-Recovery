import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import type { LegalDoc } from '@/lib/legal';
import type { Crumb } from '@/lib/schema';

interface LegalPageProps {
  title: string;
  crumbs: readonly Crumb[];
  doc: LegalDoc;
}

export function LegalPage({ title, crumbs, doc }: LegalPageProps) {
  return (
    <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(56px,6vw,96px)]">
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="h-display m-0 text-[clamp(44px,6vw,88px)]">{title}</h1>
      <p role="note" className="mt-6 mb-0 max-w-[760px] rounded-[8px] border-l-[6px] border-signal bg-white p-4 font-mono text-sm font-semibold">
        {doc.reviewNote}
      </p>
      <p className="mt-4 mb-10 text-sm text-muted">
        Last updated <time dateTime={doc.updatedAt}>{doc.updatedAt}</time>
      </p>
      <div className="max-w-[760px] text-lg leading-[1.7] text-body">
        {doc.sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="h-display m-0 mb-3 text-[28px] leading-[1.05] font-extrabold [font-stretch:78%]">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="m-0 mb-4">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
