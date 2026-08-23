import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HOURS, SHOP } from "../data";
import { chicagoClock, getLeadTime, hoursTodayIndex, openStatus } from "../lib/shop";
import { useTheme } from "../lib/theme";
import { Cog, Mail, MenuIcon, Phone, Pin, XIcon } from "./Icons";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/booking", label: "Booking" },
  { to: "/contact", label: "Contact" },
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

/* ---------- theme toggle ---------- */
function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const light = theme === "light";
  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={light}
      title={light ? "Dark mode" : "Light mode"}
      className={`flex items-center justify-center border border-coal-700 text-bone transition-all duration-200 hover:border-blaze-500 hover:text-blaze-400 ${
        compact ? "h-10 w-10" : "h-10 gap-2.5 px-3.5"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-[18px] w-[18px] transition-transform duration-500 ease-out ${
          light ? "rotate-180" : "rotate-0"
        }`}
      >
        <rect x="4.5" y="4.5" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M19.5 4.5v15h-15Z" fill="currentColor" />
      </svg>
      {!compact && (
        <span className="font-mono text-[10px] font-medium tracking-[0.24em]">
          {light ? "DARK" : "LIGHT"}
        </span>
      )}
    </button>
  );
}

/* ---------- live status strip ---------- */
function StatusBar() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const st = openStatus(now);
  const lead = getLeadTime(now);

  return (
    <div className="relative z-50 border-b border-coal-700 bg-coal-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 font-mono text-[11px] tracking-[0.14em] sm:px-6">
        <span className="flex items-center gap-2.5 whitespace-nowrap">
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full ${st.open ? "bg-blaze-500 animate-ping-slow" : ""}`}
            />
            <span className={`relative inline-flex h-2 w-2 rounded-full ${st.open ? "bg-blaze-500" : "bg-coal-500"}`} />
          </span>
          <span className={st.open ? "text-blaze-400" : "text-bone-dim"}>{st.status}</span>
          <span className="hidden text-bone-faint sm:inline">· {st.detail}</span>
        </span>
        <span className="hidden text-bone-dim md:inline">{SHOP.address.toUpperCase()} · MPLS</span>
        <span className="flex items-center gap-4 whitespace-nowrap">
          <span className="hidden text-bone-faint lg:inline">LEAD {lead.label}</span>
          <span className="text-bone tabular-nums">{chicagoClock(now)} CT</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- header ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-coal-950/95 backdrop-blur-sm transition-colors ${
        scrolled ? "border-coal-700" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-3" aria-label="Cadence home">
          <Cog className="h-9 w-9 text-blaze-500 transition-transform duration-500 group-hover:rotate-45" />
          <span className="font-display text-[28px] leading-none tracking-[0.08em] text-bone">
            CADENCE
            <span className="ml-2 hidden align-middle font-mono text-[10px] tracking-[0.2em] text-bone-faint sm:inline">
              BIKE REPAIR CO.
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `relative font-mono text-xs font-medium tracking-[0.22em] uppercase transition-colors duration-200 ${
                  isActive ? "text-blaze-400" : "text-bone-dim hover:text-bone"
                }`
              }
            >
              {({ isActive }) => (
                <span className="flex items-center gap-2">
                  {isActive && <span className="h-1.5 w-1.5 bg-blaze-500" />}
                  {n.label}
                </span>
              )}
            </NavLink>
          ))}
          <ThemeToggle />
          <Link
            to="/booking"
            className="bg-blaze-500 px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-char transition-all duration-200 hover:bg-blaze-400 hover:-translate-y-0.5"
          >
            BOOK A SLOT
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 lg:hidden">
          <ThemeToggle compact />
          <button
            className="flex h-10 w-10 items-center justify-center border border-coal-700 text-bone"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* mobile panel */}
      <div
        className={`grid overflow-hidden border-coal-700 transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="flex flex-col px-4 py-4 sm:px-6" aria-label="Mobile">
            {NAV.map((n, i) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-coal-800 py-4 font-display text-3xl tracking-wide ${
                    isActive ? "text-blaze-400" : "text-bone"
                  }`
                }
              >
                <span>{n.label.toUpperCase()}</span>
                <span className="font-mono text-xs text-bone-faint">0{i + 1}</span>
              </NavLink>
            ))}
            <Link
              to="/booking"
              className="mt-4 bg-blaze-500 px-5 py-4 text-center font-mono text-sm font-semibold tracking-[0.18em] text-char"
            >
              BOOK A SLOT
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

/* ---------- footer ---------- */
function Footer() {
  const todayIdx = hoursTodayIndex();
  return (
    <footer className="relative border-t border-coal-700 bg-coal-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden py-6" aria-hidden="true">
          <p className="text-outline select-none whitespace-nowrap text-center font-display text-[19vw] leading-[0.85] tracking-[0.04em] lg:text-[11rem]">
            CADENCE
          </p>
        </div>

        <div className="grid gap-10 border-t border-coal-700 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">THE SHOP</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone-dim">
              A working bike shop for people who ride to work. Same-week turnaround, flat rates, and
              a lead time we publish every morning.
            </p>
            <p className="mt-6 font-mono text-xs tracking-[0.2em] text-bone-faint">EST. 2011 · MPLS</p>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-bone-faint">PAGES</p>
            <ul className="mt-4 space-y-2.5">
              {[{ to: "/", label: "Home" }, ...NAV].map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="text-sm text-bone-dim transition-colors hover:text-blaze-400"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-bone-faint">HOURS</p>
            <ul className="mt-4 space-y-1.5">
              {HOURS.map((h, i) => (
                <li
                  key={h.day}
                  className={`flex justify-between gap-4 font-mono text-[12px] tracking-wide ${
                    i === todayIdx ? "text-blaze-400" : "text-bone-dim"
                  }`}
                >
                  <span>{h.day.slice(0, 3).toUpperCase()}</span>
                  <span>{h.label.replace(" AM", "A").replace(" PM", "P").replace(" – ", "–")}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-bone-faint">FIND US</p>
            <ul className="mt-4 space-y-3 text-sm text-bone-dim">
              <li className="flex gap-3">
                <Pin className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                <span>
                  {SHOP.address}
                  <br />
                  {SHOP.city}
                </span>
              </li>
              <li>
                <a href={SHOP.phoneHref} className="flex gap-3 transition-colors hover:text-blaze-400">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                  {SHOP.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SHOP.email}`} className="flex gap-3 transition-colors hover:text-blaze-400">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                  {SHOP.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-coal-700 py-6 font-mono text-[11px] tracking-[0.14em] text-bone-faint">
          <span>© 2026 {SHOP.name.toUpperCase()} — MINNEAPOLIS, MN</span>
          <span className="text-blaze-500">SAME WEEK. EVERY WEEK.</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- noise overlay ---------- */
function Noise() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] mix-blend-overlay"
      style={{
        opacity: "var(--noise-op)",
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <StatusBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Noise />
    </div>
  );
}
