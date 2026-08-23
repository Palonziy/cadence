type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
};

export const Cog = ({ className }: P) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="11.5" fill="none" stroke="currentColor" strokeWidth="4.4" strokeDasharray="4 3.1" />
    <circle cx="16" cy="16" r="4.6" fill="currentColor" />
  </svg>
);

export const Wrench = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M14.5 3.5a5 5 0 0 0-4.8 6.4L3 16.6 7.4 21l6.7-6.7a5 5 0 0 0 6.4-4.8l-3.4 3.4-2.6-2.6 3.4-3.4-3.4-3.4Z" />
  </svg>
);

export const WheelIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="1.6" />
    <path d="M12 3v7.4M12 13.6V21M3.4 9.2l7.2 2.3M13.4 12.5l7.2 2.3M5.6 18.4l5.3-5.3M13 10.9l5.4-5.3" strokeWidth="1.1" />
  </svg>
);

export const Brake = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3.5V6M20.5 12H18M12 20.5V18M3.5 12H6M18 6l-1.8 1.8M18 18l-1.8-1.8M6 18l1.8-1.8M6 6l1.8 1.8" strokeWidth="1.2" />
  </svg>
);

export const Chain = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M9.5 14.5 14.5 9.5" />
    <path d="M11 6.5 13 4.5a4 4 0 0 1 5.7 0l.8.8a4 4 0 0 1 0 5.7l-2 2" />
    <path d="M13 17.5 11 19.5a4 4 0 0 1-5.7 0l-.8-.8a4 4 0 0 1 0-5.7l2-2" />
  </svg>
);

export const Bolt = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />
  </svg>
);

export const Snow = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M12 2v20M4 6l16 12M20 6 4 18M12 2l-2 3h4l-2-3ZM12 22l-2-3h4l-2 3Z" strokeWidth="1.4" />
  </svg>
);

export const ClockIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.2L15.5 14" />
  </svg>
);

export const Phone = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M5 3h4l1.5 4.5L8 9.5a12 12 0 0 0 6.5 6.5l2-2.5L21 15v4a1.8 1.8 0 0 1-2 1.8C10.6 20.2 3.8 13.4 3.2 5A1.8 1.8 0 0 1 5 3Z" />
  </svg>
);

export const Mail = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <rect x="3" y="5" width="18" height="14" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const Pin = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
);

export const ArrowRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const Check = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
);

export const Asterisk = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
  </svg>
);

export const MenuIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const XIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="m5 5 14 14M19 5 5 19" />
  </svg>
);

export const CalendarIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <rect x="3" y="5" width="18" height="16" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

export const Stand = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <path d="M12 3v9M12 3h3M8 21l4-9 4 9M6 21h12" />
    <circle cx="12" cy="12" r="1.5" />
  </svg>
);

export const TextIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
    <rect x="7" y="2.5" width="10" height="19" />
    <path d="M10 5h4M10.5 18.5h3" />
  </svg>
);
