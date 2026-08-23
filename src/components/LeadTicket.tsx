import { Link } from "react-router-dom";
import type { ShopDay } from "../lib/shop";
import { getLeadTime, getShopDays, openStatus, totalWeekSlots } from "../lib/shop";
import { Barcode } from "./Bits";

function Notch({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-coal-600 bg-coal-950 ${
        side === "left" ? "-left-2.5" : "-right-2.5"
      }`}
    />
  );
}

function SlotsBars({ n }: { n: number }) {
  return (
    <span className="flex items-end gap-[3px]" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          className={`w-[5px] ${i % 2 === 0 ? "h-2.5" : "h-4"} ${i < n ? "bg-blaze-500" : "bg-coal-700"}`}
        />
      ))}
    </span>
  );
}

/* ---------- the service-ticket widget ---------- */
export function LeadTicket({ className = "" }: { className?: string }) {
  const lead = getLeadTime();
  const now = new Date();
  const st = openStatus(now);
  const week = Math.ceil(
    (now.getTime() - new Date(now.getFullYear(), 0, 1).getTime()) / (7 * 86400000)
  );
  const total = totalWeekSlots(getShopDays(6));

  return (
    <div
      className={`group relative border border-coal-600 bg-coal-850 shadow-[0_24px_60px_-24px_var(--shadow-strong)] transition-transform duration-500 ${className}`}
    >
      <Notch side="left" />
      <Notch side="right" />

      {/* ticket head */}
      <div className="flex items-center justify-between px-6 pt-5 font-mono text-[10px] tracking-[0.24em] text-bone-faint">
        <span>CADENCE BIKE REPAIR CO.</span>
        <span className="text-blaze-500">№ {String(week).padStart(2, "0")}-2026</span>
      </div>

      {/* lead time */}
      <div className="px-6 pb-6 pt-4">
        <p className="font-mono text-[11px] tracking-[0.28em] text-bone-faint">CURRENT LEAD TIME</p>
        <p className="mt-1 flex items-baseline gap-3">
          <span className="font-display text-[86px] leading-[0.85] text-bone sm:text-[104px]">
            {lead.min}–{lead.max}
          </span>
          <span className="font-display text-4xl tracking-wide text-blaze-500">DAYS</span>
        </p>
        <p className="mt-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-bone-dim">
          <span className={`h-1.5 w-1.5 rounded-full ${st.open ? "bg-blaze-500 animate-blink" : "bg-coal-500"}`} />
          {lead.updated} · {st.open ? `SHOP ${st.status}, ${st.detail}` : `SHOP ${st.status} — ${st.detail}`}
        </p>
      </div>

      <div className="relative mx-6 border-t border-dashed border-coal-600" />

      {/* board summary */}
      <div className="grid grid-cols-2 divide-x divide-dashed divide-coal-600">
        <div className="px-6 py-5">
          <p className="font-mono text-[10px] tracking-[0.24em] text-bone-faint">SLOTS THIS WEEK</p>
          <p className="mt-1 font-display text-4xl text-bone">
            {total}
            <span className="ml-2 text-lg text-bone-dim">OPEN</span>
          </p>
        </div>
        <div className="px-6 py-5">
          <p className="font-mono text-[10px] tracking-[0.24em] text-bone-faint">STRAIGHT FROM</p>
          <p className="mt-1 font-display text-4xl text-bone">
            WALK-IN<span className="ml-2 text-lg text-bone-dim">OK</span>
          </p>
        </div>
      </div>

      <div className="relative mx-6 border-t border-dashed border-coal-600" />

      {/* stub */}
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <Barcode seed={week * 991 + 7} className="h-8 w-28 text-bone-dim" />
        <span className="font-mono text-[10px] tracking-[0.24em] text-bone-faint">
          SAME WEEK · EVERY WEEK
        </span>
      </div>
    </div>
  );
}

/* ---------- the day board ---------- */
export function SlotStrip({
  days,
  selected,
  onSelect,
}: {
  days: ShopDay[];
  selected?: string | null;
  onSelect?: (iso: string) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
      {days.map((d) => {
        const full = d.slots === 0;
        const isSel = selected === d.iso;
        const inner = (
          <>
            <span className="flex items-center justify-between">
              <span className={`font-mono text-[11px] tracking-[0.2em] ${d.isToday ? "text-blaze-400" : "text-bone-dim"}`}>
                {d.weekday}
              </span>
              {d.isToday && (
                <span className="font-mono text-[9px] tracking-[0.14em] text-blaze-500">TODAY</span>
              )}
            </span>
            <span className="mt-2 block font-display text-3xl leading-none text-bone">
              {d.dayNum}
              <span className="ml-1 text-sm text-bone-faint">{d.month}</span>
            </span>
            <span className="mt-3 block">
              <SlotsBars n={d.slots} />
            </span>
            <span
              className={`mt-2 block font-mono text-[10px] tracking-[0.18em] ${
                full ? "text-bone-faint line-through" : isSel ? "text-blaze-400" : "text-bone-dim"
              }`}
            >
              {full ? "FULL" : `${d.slots} LEFT`}
            </span>
          </>
        );
        const cls = `relative block w-full border px-3 py-3.5 text-left transition-all duration-200 ${
          full
            ? "cursor-not-allowed border-coal-800 bg-coal-900/60 opacity-50"
            : isSel
              ? "border-blaze-500 bg-coal-800"
              : "border-coal-700 bg-coal-850 hover:border-bone-faint hover:bg-coal-800 hover:-translate-y-0.5"
        }`;

        if (onSelect && !full) {
          return (
            <button key={d.iso} type="button" onClick={() => onSelect(d.iso)} className={cls} aria-pressed={isSel}>
              {inner}
            </button>
          );
        }
        if (full) {
          return (
            <div key={d.iso} className={cls} aria-disabled="true">
              {inner}
            </div>
          );
        }
        return (
          <Link key={d.iso} to={`/booking?day=${d.iso}`} className={cls}>
            {inner}
          </Link>
        );
      })}
    </div>
  );
}
