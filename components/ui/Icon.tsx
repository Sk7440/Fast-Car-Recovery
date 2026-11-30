import type { SVGProps } from 'react';

/** Stroke icons drawn to match the design (2–2.4 px strokes on a 24 grid). */
const PATHS = {
  phone: { d: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'], stroke: 2.2 },
  whatsapp: { d: ['M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6z', 'M9 10c.5 2 2 3.5 4 4l1-1 2 1'], stroke: 2 },
  menu: { d: ['M4 7h16M4 12h16M4 17h16'], stroke: 2.2 },
  close: { d: ['M6 6l12 12M18 6L6 18'], stroke: 2.2 },
  arrow: { d: ['M5 12h14M13 6l6 6-6 6'], stroke: 2 },
  'arrow-left': { d: ['M19 12H5M11 6l-6 6 6 6'], stroke: 2 },
  check: { d: ['M5 12.5l4.5 4.5L19 7'], stroke: 2.4 },
  pin: { d: ['M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z', 'M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'], stroke: 2 },
  search: { d: ['M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'M20 20l-4-4'], stroke: 2 },
  mail: { d: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3 7l9 6 9-6'], stroke: 2 },
  warning: { d: ['M12 3l10 18H2z', 'M12 10v5M12 18v.01'], stroke: 2.2 },
  bolt: { d: ['M13 3L5 14h6l-1 7 8-11h-6z'], stroke: 2 },
  tyre: { d: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21'], stroke: 2 },
  fuel: { d: ['M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M7 8h5M15 8l3 3v7a1.5 1.5 0 0 0 3 0V9l-3-3'], stroke: 2 },
  key: { d: ['M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M11 12l9-9M17 6l3 3M14 9l2 2'], stroke: 2 },
  truck: { d: ['M2 17V7h11v10M13 10h4l4 4v3h-8', 'M6.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'], stroke: 2 },
  low: { d: ['M3 15h18M5 15l2-4h10l2 4M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'], stroke: 2 },
  parking: { d: ['M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z', 'M9 17V7h4a3 3 0 0 1 0 6H9'], stroke: 2 },
} as const;

export type IconName = keyof typeof PATHS;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
  /** Provide only when the icon carries meaning on its own. */
  title?: string;
}

export function Icon({ name, size = 20, title, ...rest }: IconProps) {
  const icon = PATHS[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={icon.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...rest}
    >
      {icon.d.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
