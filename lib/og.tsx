import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from './site';

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

const BRAND = '#e11924';
const INK = '#0f1115';
const SKY = '#f4f8fc';

const fromPublic = (path: string) => readFile(join(process.cwd(), 'public', path.replace(/^\//, '')));

interface OgInput {
  eyebrow: string;
  title: string;
  /** Public path of one of our own photos. */
  photoPath: string;
}

/** 1200×630 template: sky panel with logo, red eyebrow, page title and phone; our photo on the right. */
export async function renderOg({ eyebrow, title, photoPath }: OgInput): Promise<ImageResponse> {
  const [photo, logo] = await Promise.all([fromPublic(photoPath), fromPublic(site.brand.logo)]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;
  const logoSrc = `data:image/svg+xml;base64,${logo.toString('base64')}`;
  const size = title.length > 48 ? 54 : title.length > 30 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: SKY }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 680, padding: '56px 56px 60px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={logoSrc} width={240} height={72} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 22, letterSpacing: 3, color: BRAND, fontWeight: 700, marginBottom: 18, textTransform: 'uppercase' }}>{eyebrow}</div>
            <div style={{ fontSize: size, lineHeight: 1.05, fontWeight: 800, color: INK, letterSpacing: -1.5 }}>{title}</div>
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#ffffff' }}>
            <span style={{ background: BRAND, padding: '12px 24px', borderRadius: 999 }}>Call {site.phone.display}</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={photoSrc} width={520} height={630} alt="" style={{ objectFit: 'cover', width: 520, height: 630 }} />
      </div>
    ),
    { ...OG_SIZE },
  );
}
