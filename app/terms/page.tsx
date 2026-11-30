import { JsonLd } from '@/components/seo/JsonLd';
import { LegalPage } from '@/components/ui/LegalPage';
import { TERMS } from '@/lib/legal';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

const PATH = '/terms';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Terms', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.terms.title,
  description: PAGE_META.terms.description,
  path: PATH,
});

export default function TermsPage() {
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.terms.title, PAGE_META.terms.description),
    breadcrumbNode(PATH, CRUMBS),
  ]);
  return (
    <>
      <JsonLd data={graph} />
      <LegalPage title="Terms of service" crumbs={CRUMBS} doc={TERMS} />
    </>
  );
}
