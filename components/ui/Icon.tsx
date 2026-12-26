import type { SVGProps } from 'react';
import type { IconName } from '@/lib/icons';

export type { IconName };

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
  /** Provide only when the icon carries meaning on its own. */
  title?: string;
}

/** Icon via the layout sprite (IconSprite): a <use> reference, no path data. */
export function Icon({ name, size = 20, title, strokeWidth = 2, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`ic${className ? ` ${className}` : ''}`}
      {...(strokeWidth !== 2 ? { strokeWidth } : {})}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...rest}
    >
      <use href={`#icon-${name}`} />
    </svg>
  );
}
