import type { SVGProps } from 'react';

/** Outline icons on a 24 grid, 2 px stroke, round caps. Drawn for this site. */
const PATHS = {
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'],
  whatsapp: [
    'M3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 8 19.3z',
    'M9.2 8.6c.2-.4.5-.5.8-.5h.5l.9 2.1-.6.8c.5 1.1 1.4 2 2.5 2.5l.8-.6 2.1.9v.5c0 .6-.6 1.4-1.6 1.4-3.2 0-6-2.8-6-6 0-.4.2-.8.6-1.1',
  ],
  menu: ['M4 7h16M4 12h16M4 17h16'],
  close: ['M6 6l12 12M18 6L6 18'],
  arrow: ['M5 12h14M13 6l6 6-6 6'],
  'chevron-down': ['M6 9l6 6 6-6'],
  'chevron-right': ['M9 6l6 6-6 6'],
  check: ['M5 12.5l4.5 4.5L19 7'],
  'check-circle': ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8.5 12.5l2.5 2.5 4.5-5'],
  pin: ['M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z', 'M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  mail: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3 7l9 6 9-6'],
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 7v5l3 2'],
  calendar: ['M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z', 'M4 10h16M8 3v4M16 3v4'],
  shield: ['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', 'M9 12l2 2 4-4'],
  map: ['M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z', 'M9 4v14M15 6v14'],
  route: ['M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M6 15V9a3 3 0 0 1 3-3h1M18 9v6a3 3 0 0 1-3 3h-1'],
  chat: ['M4 5h16v11H9l-5 4z', 'M8 10h8M8 13h5'],
  users: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c1.8.8 3 2.7 3 5'],
  car: ['M3 16v-3l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v3', 'M3 16h18M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 12h14'],
  suv: ['M3 16V10l2-4h10l4 4h2v6', 'M3 16h18M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM3 10h16'],
  van: ['M2 16V6h12l4 4h4v6', 'M2 16h20M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 6v5h8'],
  low: ['M3 15h18M5 15l2-4h10l2 4', 'M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z'],
  parking: ['M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z', 'M9 17V7h4a3 3 0 0 1 0 6H9'],
  road: ['M8 3L4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3'],
  warning: ['M12 3l10 18H2z', 'M12 10v5M12 18v.01'],
  /* Service icons. */
  truck: ['M2 17V7h11v10M13 10h4l4 4v3h-8', 'M6.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  flatbed: ['M2 15h14l2-4h3v4', 'M2 15l3-4h9', 'M6 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM18 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M6 11V8h5v3'],
  crash: ['M4 17v-3l2-4h7l3 4v3', 'M4 17h12', 'M7 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM14 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M18 4l1 3 3 .5-2.5 2 .5 3-2-1.5'],
  bike: ['M5.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM18.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M5.5 14.5l4-6h5l4 6M9.5 8.5L12 14.5h2.5', 'M14 5h3l1.5 3.5'],
  wrench: ['M14.5 6.5a4 4 0 0 0-5.3 5.3L3.5 17.5a2 2 0 0 0 3 3l5.7-5.7a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z'],
  bolt: ['M13 3L5 14h6l-1 7 8-11h-6z'],
  tyre: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21'],
  fuel: ['M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M7 8h5', 'M15 8l3 3v7a1.5 1.5 0 0 0 3 0V9l-3-3'],
  key: ['M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M11 12l9-9M17 6l3 3M14 9l2 2'],
  garage: ['M3 21V9l9-5 9 5v12', 'M7 21v-8h10v8M7 16h10'],
} as const;

export type IconName = keyof typeof PATHS;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
  /** Provide only when the icon carries meaning on its own. */
  title?: string;
}

export function Icon({ name, size = 20, title, strokeWidth = 2, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...rest}
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
