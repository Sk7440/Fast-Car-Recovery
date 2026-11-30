'use client';

import { useEffect, useRef } from 'react';

/**
 * Sets html[data-scrolled] once the page scrolls past 8 px, using an
 * IntersectionObserver on a sentinel instead of a scroll listener.
 */
export function HeaderScrollWatcher() {
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = sentinel.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) delete root.dataset.scrolled;
      else root.dataset.scrolled = '';
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete root.dataset.scrolled;
    };
  }, []);

  return (
    <div
      ref={sentinel}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 h-2 w-px"
    />
  );
}
