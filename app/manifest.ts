import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: 'Fast Car Recovery',
    description: 'Vehicle recovery and roadside assistance across Dubai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#E11924',
    lang: 'en-AE',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/fcr-app-icon.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
