import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og';
import { PHOTOS } from '@/lib/images';
import { findServiceItem, SERVICE_ITEMS } from '@/lib/services';

export const alt = 'Fast Car Recovery service in Dubai';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return SERVICE_ITEMS.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = findServiceItem(slug);
  // Real job photos only: on-the-spot services fall back to the truck itself.
  const photo = service && !service.photo.stock ? service.photo : PHOTOS.isuzuTruck;
  return renderOg({
    eyebrow: 'Service · All of Dubai',
    title: service ? `${service.h1Name} in Dubai` : 'Car recovery in Dubai',
    photoPath: photo.path,
  });
}
