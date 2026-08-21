import type { SVGProps } from 'react';

export function Logomark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 96" role="img" aria-label="Persistence" {...props}>
      <defs>
        <linearGradient id="ps-mark-a" x1="0" x2="1">
          <stop stopColor="#713cf0" />
          <stop offset="1" stopColor="#5925dc" />
        </linearGradient>
        <linearGradient id="ps-mark-b" x1="0" x2="1">
          <stop stopColor="#a58bea" />
          <stop offset="1" stopColor="#8b6bdc" />
        </linearGradient>
      </defs>
      <path fill="url(#ps-mark-a)" d="M6 17h65c25 0 43 18 43 41S96 91 76 91h-8c13-8 20-19 20-33 0-9-7-15-18-15H20z" />
      <path fill="url(#ps-mark-b)" d="M21 43h49c11 0 18 6 18 15 0 14-7 25-20 33H48z" />
      <path fill="#c8b9ef" d="M48 68h27c9 0 15 6 15 14 0 7-6 12-14 12H62c-8 0-14-6-14-14z" />
    </svg>
  );
}

export function Logo({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return (
    <span className="ps-logo" aria-label="Persistence">
      <Logomark aria-hidden="true" />
      {!compact && <span style={{ color: inverse ? '#fff' : 'var(--ps-text-primary)' }}>Persistence</span>}
    </span>
  );
}
