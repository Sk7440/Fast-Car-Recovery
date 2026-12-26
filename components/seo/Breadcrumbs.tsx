import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { CONTAINER } from '@/components/ui/Blocks';
import type { Crumb } from '@/lib/schema';

interface BreadcrumbsProps {
  crumbs: readonly Crumb[];
  /** Inner width class; articles use a narrower column. */
  inner?: string;
}

/** Visible breadcrumb; the same crumbs feed the BreadcrumbList JSON-LD. */
export function Breadcrumbs({ crumbs, inner = CONTAINER }: BreadcrumbsProps) {
  return (
    <div className={`${inner} pt-6`}>
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex flex-nowrap items-center gap-1.5 overflow-x-auto text-zinc-600">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
                {last ? (
                  <span aria-current="page" className="font-medium text-zinc-800">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="inline-flex min-h-6 items-center hover:text-brand">
                      {crumb.name}
                    </Link>
                    <Icon name="chevron-right" size={14} className="text-zinc-400" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
