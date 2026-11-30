import { JsonLd } from '@/components/seo/JsonLd';
import { LegalPage } from '@/components/ui/LegalPage';
import { PRIVACY } from '@/lib/legal';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

const PATH = '/privacy';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Privacy', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.privacy.title,
  description: PAGE_META.privacy.description,
  path: PATH,
});

export default function PrivacyPage() {
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.privacy.title, PAGE_META.privacy.description),
    breadcrumbNode(PATH, CRUMBS),
  ]);
  return (
    <>
      <JsonLd data={graph} />
      <LegalPage title="Privacy notice" crumbs={CRUMBS} doc={PRIVACY} />
    </>
  );
}
