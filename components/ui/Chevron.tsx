interface ChevronProps {
  height?: number;
  className?: string;
  /** Slow drift (CSS, paused off-screen, off under reduced motion). */
  drift?: boolean;
}

/** Hazard chevron band. Edges and dividers only, never behind text. */
export function Chevron({ height = 12, className = '', drift = false }: ChevronProps) {
  return (
    <div
      aria-hidden="true"
      className={`chevron ${drift ? 'chevron-drift' : ''} ${className}`}
      style={{ height }}
      {...(drift ? { 'data-loop': '' } : {})}
    />
  );
}
