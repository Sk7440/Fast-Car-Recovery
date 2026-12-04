import { CtaPair } from '@/components/cta/CtaPair';
import { Chevron } from '@/components/ui/Chevron';
import { Img } from '@/components/ui/Img';
import { alwaysOpen, policy } from '@/lib/claims';
import { PHOTOS } from '@/lib/images';

/**
 * Home hero. The H1 and the main photo are never hidden or faded: the
 * highlight bar wipes in behind visible text and the photo settles from a
 * 1.04 scale, both in CSS so the LCP never waits on JavaScript.
 */
export function Hero() {
  const open = alwaysOpen();
  const status = open ? 'Dispatch line open · 24/7 · Dubai' : 'Dispatch line · All of Dubai';
  const priceLine = policy('priceAgreedBeforeLoading') ? ' and agree the price with you before we load' : '';
  const main = PHOTOS.flatbedRecoveryTruckPickup;
  const inset = PHOTOS.camaroLow;

  return (
    <section aria-labelledby="hero-h" className="container-site pt-[clamp(32px,5vw,72px)] pb-[clamp(40px,5vw,80px)]">
      <div className="flex flex-wrap items-center gap-[clamp(32px,5vw,72px)]">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="mb-5 inline-flex items-center gap-2.5 rounded-[4px] border border-line bg-white px-3 py-[9px] font-mono text-[13px] leading-none font-semibold tracking-[0.06em] uppercase">
            <span aria-hidden="true" className="status-dot size-2 rounded-full bg-signal ring-[3px] ring-ink" />
            {status}
          </p>
          <h1 id="hero-h" className="h-display h1 m-0">
            Car recovery
            <br />
            in Dubai.
            <br />
            <span className="hl">
              <span className="hl-bar" aria-hidden="true" />
              {open ? 'Any hour.' : 'Call dispatch.'}
            </span>
          </h1>
          <p className="mt-6 mb-0 max-w-[540px] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-body">
            Car towing and roadside assistance anywhere in Dubai. Tell us what happened and where you are, and we send the
            nearest available truck{priceLine}.
          </p>
          <CtaPair placement="hero" hero className="mt-8" waLabel="WhatsApp us" />
          <p className="mt-4 mb-0 text-sm text-muted">
            No forms, no app, no account.{' '}
            <a href="#dispatch" className="font-semibold text-ink">
              Or build your message in 10 seconds ↓
            </a>
          </p>
        </div>

        <div className="relative min-w-0 flex-[1_1_400px] pb-10 pl-10">
          <figure className="relative m-0 aspect-[4/5] overflow-hidden rounded-[6px] bg-ink">
            <Img
              photo={main}
              priority
              quality={60}
              sizes="(min-width: 1280px) 560px, (min-width: 761px) 45vw, 90vw"
              className="hero-photo object-cover"
            />
            <Chevron height={12} drift className="absolute inset-x-0 bottom-0" />
            <figcaption className="absolute top-4 left-4 rounded-[4px] bg-ink/85 px-2.5 py-2 font-mono text-xs leading-none font-semibold tracking-[0.05em] text-concrete">
              {main.caption}
            </figcaption>
          </figure>
          <div className="hero-inset absolute bottom-0 left-0 aspect-[3/4] w-[44%] overflow-hidden rounded-[6px] border-[6px] border-concrete shadow-[0_12px_32px_rgb(18_20_23/0.25)]">
            <Img photo={inset} sizes="(min-width: 1280px) 250px, 40vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
