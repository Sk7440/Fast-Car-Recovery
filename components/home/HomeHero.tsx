import { CtaPair } from '@/components/ui/CtaButtons';
import { LiveDot } from '@/components/ui/Blocks';
import { Img } from '@/components/ui/Img';
import { PHOTOS } from '@/lib/images';

/** Home hero: badge, H1, lead and CTAs first; truck photo as a small card on mobile, full column on desktop. */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-sky" aria-labelledby="home-h1">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pt-8 pb-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pt-16 lg:pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-line bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-navy-ink shadow-sm">
            <LiveDot label="Dispatch is online" />
            Dispatch online now, all over Dubai
          </span>
          <h1 id="home-h1" className="mt-5 text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Car Recovery & Towing in Dubai, Around the Clock
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
            Need car recovery near you in Dubai? Broken down, run flat or stuck in a car park — send us
            your location and we come to you, whether you need a tow, a jump start, a tyre change or fuel.
          </p>
          <CtaPair placement="hero" className="mt-8" />
        </div>
        {/* Text is the LCP element on mobile by design. The photo used to be
            a full-width priority image below the CTAs: its visible slice in
            the first viewport was larger than the H1/lead text blocks, so
            LCP waited on the image download and swung 2.19s-2.86s between
            CI runs even at 4.8KB. As a 280px lazy card its visible area
            (~280x150px) stays well under the lead paragraph (~380x140px),
            so LCP is the hero text paint. Desktop keeps the full column. */}
        <figure className="mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5 lg:aspect-[5/4]">
            <Img
              photo={PHOTOS.rangeRoverDay}
              sizes="(min-width: 1024px) 45vw, (min-width: 640px) 320px, 280px"
              quality={50}
              blur={false}
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs font-semibold tracking-wide text-zinc-600 lg:text-left">
            {PHOTOS.rangeRoverDay.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
