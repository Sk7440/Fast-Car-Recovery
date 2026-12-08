import { findGuide, GUIDES } from '@/lib/guides';
import { PHOTOS } from '@/lib/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og';

export const alt = 'Fast Car Recovery driver guide';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = findGuide(slug);
  const photo = guide && !guide.image.stock ? guide.image : PHOTOS.isuzuTruck;
  return renderOg({ eyebrow: 'Driver guide · Dubai', title: guide?.title ?? 'Driver guides', photoPath: photo.path });
}
