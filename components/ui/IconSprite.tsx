import { ICON_PATHS, type IconName } from '@/lib/icons';

/** All icon paths once per page; Icon components reference these symbols.
 * Home renders 119 icons: inline paths cost ~37KB raw in the HTML body and
 * again in the RSC payload, delaying LCP under simulated throttling. */
export function IconSprite() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        {(Object.keys(ICON_PATHS) as IconName[]).map((name) => (
          <symbol key={name} id={`icon-${name}`} viewBox="0 0 24 24">
            {ICON_PATHS[name].map((d) => (
              <path key={d} d={d} />
            ))}
          </symbol>
        ))}
      </defs>
    </svg>
  );
}
