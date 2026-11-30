import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from './site';

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

const fromPublic = (path: string) => readFile(join(process.cwd(), 'public', path.replace(/^\//, '')));

const CHEVRON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="20"><defs><pattern id="c" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="28" fill="#FFC400"/><rect x="14" width="14" height="28" fill="#121417"/></pattern></defs><rect width="1200" height="20" fill="url(#c)"/></svg>`;

interface OgInput {
  eyebrow: string;
  title: string;
  /** Public path of a real job photo. */
  photoPath: string;
}

/** 1200×630 brand template: concrete ground, chevron edge, logo, page H1, a real photo crop. */
export async function renderOg({ eyebrow, title, photoPath }: OgInput): Promise<ImageResponse> {
  const [photo, logo] = await Promise.all([fromPublic(photoPath), fromPublic(site.brand.logo)]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;
  const logoSrc = `data:image/svg+xml;base64,${logo.toString('base64')}`;
  const chevronSrc = `data:image/svg+xml;base64,${Buffer.from(CHEVRON_SVG).toString('base64')}`;
  const size = title.length > 48 ? 64 : title.length > 30 ? 76 : 92;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: site.brand.ogTemplateBg, position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720, padding: '56px 56px 76px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={logoSrc} width={240} height={72} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 22, letterSpacing: 3, color: '#555B63', marginBottom: 18, textTransform: 'uppercase' }}>{eyebrow}</div>
            <div style={{ fontSize: size, lineHeight: 0.95, fontWeight: 800, color: '#121417', textTransform: 'uppercase', letterSpacing: -1 }}>
              {title}
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#121417' }}>
            <span style={{ background: '#FFC400', padding: '8px 14px', borderRadius: 6 }}>Call {site.phone.display}</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={photoSrc} width={480} height={610} alt="" style={{ objectFit: 'cover', width: 480, height: 610 }} />
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={chevronSrc} width={1200} height={20} alt="" style={{ position: 'absolute', left: 0, bottom: 0 }} />
      </div>
    ),
    { ...OG_SIZE },
  );
}
