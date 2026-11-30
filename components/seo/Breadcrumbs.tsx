import Link from 'next/link';
import type { Crumb } from '@/lib/schema';

interface BreadcrumbsProps {
  crumbs: readonly Crumb[];
  tone?: 'light' | 'dark';
  className?: string;
}

/** Visible breadcrumb; the same crumbs feed the BreadcrumbList JSON-LD. */
export function Breadcrumbs({ crumbs, tone = 'light', className = '' }: BreadcrumbsProps) {
  const colour = tone === 'dark' ? 'text-[#C9CED4]' : 'text-muted';
  return (
    <nav aria-label="Breadcrumb" className={`mb-7 font-mono text-[13px] font-medium ${colour} ${className}`}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 p-0">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="inline-flex items-center gap-2">
              {last ? (
                <span aria-current="page">{crumb.name}</span>
              ) : (
                <>
                  <Link href={crumb.path} className={`${colour} inline-flex min-h-6 items-center`}>
                    {crumb.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
