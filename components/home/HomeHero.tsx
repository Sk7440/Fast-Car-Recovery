import { CtaPair } from '@/components/ui/CtaButtons';
import { LiveDot } from '@/components/ui/Blocks';
import { Img } from '@/components/ui/Img';
import { PHOTOS } from '@/lib/images';

/** Home hero: badge, H1, lead and CTAs on the left; our truck photo with two label cards on the right. */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-sky" aria-labelledby="home-h1">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pt-16 lg:pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-line bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-navy-ink shadow-sm">
            <LiveDot label="Dispatch is online" />
            Dispatch online now, all over Dubai
          </span>
          <h1 id="home-h1" className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Car Recovery & Towing in Dubai, Around the Clock
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
            Need car recovery near you in Dubai? Broken down, run flat or stuck in a car park — send us
            your location and we come to you, whether you need a tow, a jump start, a tyre change or fuel.
          </p>
          <CtaPair placement="hero" className="mt-8" />
        </div>
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5 lg:aspect-[5/4]">
            {/* LCP photo at quality 40 with no blur placeholder (home LCP
                2927ms in CI): blur data only adds HTML bytes before LCP.
                A 4/3 landscape crop of this portrait photo would cut the
                served bytes further; add it when the file can be committed. */}
            <Img photo={PHOTOS.isuzuTruck} sizes="(min-width: 1024px) 45vw, calc(100vw - 2rem)" priority quality={40} blur={false} className="object-cover" />
            <div
              role="group"
              aria-label="Towing and roadside help, any hour"
              className="absolute top-3 right-3 rounded-xl border border-[#cfe0f1] bg-sky-2 px-3.5 py-2.5 shadow-lg sm:top-5 sm:right-5"
            >
              <p className="text-base leading-tight font-extrabold text-navy-ink">Any hour, any day</p>
              <p className="mt-0.5 text-xs font-medium text-navy-ink">Towing & roadside help</p>
            </div>
            <div
              role="group"
              aria-label="Coverage across Dubai"
              className="absolute bottom-3 left-3 rounded-xl border border-sky-line bg-white px-3.5 py-2.5 shadow-lg sm:bottom-5 sm:left-5"
            >
              <p className="text-lg leading-tight font-extrabold text-navy-ink">Every Dubai district</p>
              <p className="mt-0.5 text-xs font-medium text-navy-ink">We come to your location</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
