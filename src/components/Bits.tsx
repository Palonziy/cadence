import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { mulberry32 } from "../lib/shop";
import { Asterisk } from "./Icons";

/* ---------- scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${
        on ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- animated number ---------- */
export function CountUp({
  to,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setVal(to);
          return;
        }
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(to * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  const display =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/* ---------- ticker marquee ---------- */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center">
          <span className="font-mono text-[13px] font-medium tracking-[0.22em] whitespace-nowrap px-6 py-3">
            {it}
          </span>
          <Asterisk className="h-3.5 w-3.5 text-blaze-500 shrink-0" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-coal-700 bg-coal-900 select-none">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ---------- seeded barcode ---------- */
export function Barcode({ seed, className = "h-10 w-40" }: { seed: number; className?: string }) {
  const rng = mulberry32(seed);
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  while (x < 96) {
    const w = 1 + Math.floor(rng() * 4);
    bars.push({ x, w });
    x += w + 1 + Math.floor(rng() * 3);
  }
  return (
    <svg viewBox="0 0 100 26" preserveAspectRatio="none" className={className} aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y="0" width={b.w} height="26" fill="currentColor" />
      ))}
    </svg>
  );
}

/* ---------- section header ---------- */
export function SectionHead({
  index,
  kicker,
  title,
  right,
}: {
  index: string;
  kicker: string;
  title: string;
  right?: ReactNode;
}) {
  return (
    <Reveal>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t-2 border-coal-700 pt-6">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.28em] text-blaze-500">
            {index} — {kicker}
          </p>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide text-bone sm:text-6xl lg:text-7xl">
            {title}
          </h2>
        </div>
        {right}
      </div>
    </Reveal>
  );
}

/* ---------- page title ---------- */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} — Cadence Bike Repair · Minneapolis`;
  }, [title]);
}

/* ---------- shared buttons ---------- */
export function BtnPrimary({
  to,
  href,
  onClick,
  children,
  type,
  disabled,
  className = "",
}: {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-3 bg-blaze-500 px-7 py-4 font-mono text-sm font-semibold tracking-[0.14em] text-coal-950 transition-all duration-200 hover:bg-blaze-400 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

export function BtnGhost({
  to,
  href,
  onClick,
  children,
  className = "",
}: {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-3 border border-coal-600 px-7 py-4 font-mono text-sm font-medium tracking-[0.14em] text-bone transition-all duration-200 hover:border-blaze-500 hover:text-blaze-400 ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
