import { AREA_ITEMS, findAreaItem } from '@/lib/areas';
import { PHOTOS } from '@/lib/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og';

export const alt = 'Fast Car Recovery: car towing in your area of Dubai';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return AREA_ITEMS.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = findAreaItem(slug);
  return renderOg({
    eyebrow: '24/7 · Dubai',
    title: area ? `Car Towing & Recovery in ${area.name}` : 'Car Towing & Recovery in Dubai',
    // Our truck photo, never captioned with a place it wasn't taken.
    photoPath: PHOTOS.isuzuTruck.path,
  });
}
