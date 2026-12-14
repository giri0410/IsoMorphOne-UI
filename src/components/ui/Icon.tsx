import type { SVGProps } from 'react';

type IconName = 'check' | 'lock' | 'limit' | 'moon' | 'shield' | 'growth';

const paths: Record<IconName, JSX.Element> = {
  check: <path d="M5 12.5L10 17L19 7" />,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  limit: <><circle cx="12" cy="12" r="8.5" /><path d="M8 12h8" /></>,
  moon: <path d="M12 3a7 7 0 1 0 7 9 5.5 5.5 0 0 1-7-9Z" />,
  shield: <><path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3Z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  growth: <path d="M4 16L9.5 10L13 12.5L20 5" />,
};

interface Props extends SVGProps<SVGSVGElement> { name: IconName; size?: number; }

/** Stroke icons. Decorative by default; pass aria-label to make one meaningful. */
export function Icon({ name, size = 20, ...rest }: Props) {
  const labelled = Boolean(rest['aria-label']);
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labelled ? undefined : true} role={labelled ? 'img' : undefined} {...rest}>
      {paths[name]}
    </svg>
  );
}
