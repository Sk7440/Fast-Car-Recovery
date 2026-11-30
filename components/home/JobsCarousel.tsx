'use client';

import type { ImgAttrs } from '@/lib/img';
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { PlainImg } from '@/components/ui/PlainImg';
import { prefersReducedMotion } from '@/components/motion/idle';

export interface CarouselPhoto {
  attrs: ImgAttrs;
  caption: string;
}

const DRAG_THRESHOLD = 6;
const FRICTION = 0.92;
const MIN_VELOCITY = 0.02; // px per ms

interface ScrollInfo {
  atStart: boolean;
  atEnd: boolean;
  progress: number;
  index: number;
}

/**
 * Native horizontal scroller with progressive enhancement (§10.1).
 * Vertical wheel / trackpad input is never intercepted: there is no wheel
 * handler, so the page scrolls. Only horizontal input moves the strip.
 */
export function JobsCarousel({ photos }: { photos: readonly CarouselPhoto[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const [info, setInfo] = useState<ScrollInfo>({ atStart: true, atEnd: false, progress: 0, index: 1 });
  const frame = useRef(0);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0, lastX: 0, lastT: 0, velocity: 0 });
  const momentum = useRef(0);

  const stepSize = useCallback((): number => {
    const track = trackRef.current;
    const card = track?.querySelector('li');
    if (!track || !card) return 300;
    const gap = parseFloat(getComputedStyle(track.querySelector('ul') ?? track).columnGap || '16') || 16;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const left = track.scrollLeft;
    const atStart = left <= 2;
    const atEnd = left >= max - 2;
    const index = atEnd ? photos.length : Math.min(photos.length, Math.round(left / stepSize()) + 1);
    setInfo({ atStart, atEnd, progress: max > 0 ? left / max : 1, index });
  }, [photos.length, stepSize]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(measure);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    const resize = new ResizeObserver(onScroll);
    resize.observe(track);
    return () => {
      track.removeEventListener('scroll', onScroll);
      resize.disconnect();
      cancelAnimationFrame(frame.current);
      cancelAnimationFrame(momentum.current);
    };
  }, [measure]);

  const behavior = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');

  const step = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * stepSize(), behavior: behavior() });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || event.target !== track) return;
    const keys: Record<string, () => void> = {
      ArrowRight: () => step(1),
      ArrowLeft: () => step(-1),
      Home: () => track.scrollTo({ left: 0, behavior: behavior() }),
      End: () => track.scrollTo({ left: track.scrollWidth, behavior: behavior() }),
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  // Drag to scroll — fine pointers (mouse) only; touch keeps native scrolling.
  const canDrag = (event: PointerEvent) =>
    event.pointerType === 'mouse' && event.button === 0 && window.matchMedia('(pointer: fine)').matches;

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !canDrag(event)) return;
    cancelAnimationFrame(momentum.current);
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      lastX: event.clientX,
      lastT: performance.now(),
      velocity: 0,
    };
    track.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const d = drag.current;
    if (!track || !d.active) return;
    const dx = event.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true;
      track.dataset.dragging = '';
    }
    if (!d.moved) return;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.velocity = (event.clientX - d.lastX) / dt;
    d.lastX = event.clientX;
    d.lastT = now;
    track.scrollLeft = d.startScroll - dx;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const d = drag.current;
    if (!track || !d.active) return;
    d.active = false;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    if (!d.moved) return;
    // Light momentum, then hand back to native scroll snapping.
    let velocity = prefersReducedMotion() ? 0 : d.velocity;
    let last = performance.now();
    const coast = (now: number) => {
      const dt = now - last;
      last = now;
      velocity *= FRICTION;
      track.scrollLeft -= velocity * dt;
      if (Math.abs(velocity) > MIN_VELOCITY) {
        momentum.current = requestAnimationFrame(coast);
      } else {
        delete track.dataset.dragging;
      }
    };
    momentum.current = requestAnimationFrame(coast);
  };

  // A drag longer than 6 px must not count as a click on anything inside.
  const onClickCapture = (event: React.MouseEvent) => {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  };

  const fade = info.atStart ? (info.atEnd ? 'none' : 'end') : info.atEnd ? 'start' : 'both';
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div>
      <div
        id={`${id}-track`}
        ref={trackRef}
        role="region"
        aria-label="Photos of recent recoveries"
        aria-roledescription="carousel"
        tabIndex={0}
        data-fade={fade}
        data-testid="jobs-track"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="jobs-track"
      >
        <ul className="m-0 flex w-max list-none gap-4 p-0">
          {photos.map((photo, i) => (
            <li key={photo.caption} data-reveal className="jobs-card" aria-label={`${i + 1} of ${photos.length}`}>
              <figure className="m-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-asphalt">
                  <div data-parallax className="absolute inset-x-0 -top-[6%] -bottom-[6%]">
                    <PlainImg attrs={photo.attrs} draggable={false} className="object-cover" />
                  </div>
                </div>
                <figcaption className="mt-2.5 font-mono text-xs font-semibold tracking-[0.05em] text-fog">
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-site mt-6 flex items-center gap-5">
        <p className="m-0 font-mono text-[13px] font-semibold tracking-[0.06em] text-fog" aria-hidden="true">
          <span className="text-concrete">{pad(info.index)}</span> / {pad(photos.length)}
        </p>
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-line-dark" aria-hidden="true">
          <div
            className="h-full origin-left bg-signal"
            data-testid="jobs-progress"
            style={{ transform: `scaleX(${Math.max(0.04, info.progress)})` }}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-controls={`${id}-track`}
            aria-label="Previous photo"
            disabled={info.atStart}
            onClick={() => step(-1)}
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-fog bg-transparent text-concrete disabled:cursor-not-allowed disabled:border-line-dark disabled:text-[#7C838C]"
          >
            <Icon name="arrow-left" />
          </button>
          <button
            type="button"
            aria-controls={`${id}-track`}
            aria-label="Next photo"
            disabled={info.atEnd}
            onClick={() => step(1)}
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-fog bg-transparent text-concrete disabled:cursor-not-allowed disabled:border-line-dark disabled:text-[#7C838C]"
          >
            <Icon name="arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}
