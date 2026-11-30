import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og';
import { AREA_ITEMS, findAreaItem } from '@/lib/areas';
import { PHOTOS } from '@/lib/images';

export const alt = 'Fast Car Recovery in your area of Dubai';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return AREA_ITEMS.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = findAreaItem(slug);
  return renderOg({
    eyebrow: 'Car recovery · Dubai',
    title: area ? `Car recovery in ${area.name}` : 'Car recovery in Dubai',
    // The truck photo is never captioned with a place it wasn't taken.
    photoPath: PHOTOS.isuzuTruck.path,
  });
}
