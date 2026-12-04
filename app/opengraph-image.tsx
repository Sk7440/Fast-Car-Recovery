import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og';
import { PHOTOS } from '@/lib/images';

export const alt = 'Fast Car Recovery: car recovery in Dubai';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({ eyebrow: 'Vehicle recovery · All of Dubai', title: 'Car recovery in Dubai', photoPath: PHOTOS.rangeRoverNight.path });
}
