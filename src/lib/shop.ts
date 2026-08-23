/* Cadence shop state — deterministic per-day so the board feels live
   but stays consistent across the whole session. Times are Minneapolis
   (America/Chicago). */

export type LeadTime = {
  min: number;
  max: number;
  label: string; // "2–3 DAYS"
  updated: string; // "Updated Tue 8:00 AM"
};

export type ShopDay = {
  iso: string;
  weekday: string; // "TUE"
  dayNum: number; // 17
  month: string; // "JUN"
  slots: number;
  isToday: boolean;
};

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** Deterministic PRNG so "today's board" is stable for the day. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dateSeed(d: Date): number {
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

/** What day is it in Minneapolis right now? */
export function chicagoToday(now = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return new Date(get("year"), get("month") - 1, get("day"));
}

export function chicagoWeekdayIndex(now = new Date()): number {
  const wd = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short" }).format(now);
  return WEEKDAYS.indexOf(wd.toUpperCase());
}

/** 0-based index into the Monday-first HOURS array. */
export function hoursTodayIndex(now = new Date()): number {
  return (chicagoWeekdayIndex(now) + 6) % 7;
}

export function chicagoClock(now = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(now);
}

function hourLabel(h: number): string {
  if (h === 12) return "12 PM";
  return h > 12 ? `${h - 12} PM` : `${h} AM`;
}

/** Shop hours: Mon–Fri 8–6, Sat 9–4, Sun closed. Returns [open, close) or null. */
export function hoursFor(weekdayIndex: number): [number, number] | null {
  if (weekdayIndex === 0) return null;
  if (weekdayIndex === 6) return [9, 16];
  return [8, 18];
}

export type OpenStatus = { open: boolean; status: string; detail: string };

export function openStatus(now = new Date()): OpenStatus {
  const wd = chicagoWeekdayIndex(now);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const t = hour + minute / 60;
  const today = hoursFor(wd);

  if (today && t >= today[0] && t < today[1]) {
    return { open: true, status: "OPEN NOW", detail: `CLOSES ${hourLabel(today[1])}` };
  }

  // find next opening within 7 days
  for (let i = 0; i < 8; i++) {
    const d = (wd + i) % 7;
    const h = hoursFor(d);
    if (!h) continue;
    if (i === 0 && t < h[0]) return { open: false, status: "CLOSED", detail: `OPENS ${hourLabel(h[0])} TODAY` };
    if (i > 0) return { open: false, status: "CLOSED", detail: `OPENS ${hourLabel(h[0])} ${WEEKDAYS[d]}` };
  }
  return { open: false, status: "CLOSED", detail: "CALL AHEAD" };
}

/** Lead time this week — seeded by ISO week so it changes week to week. */
export function getLeadTime(now = new Date()): LeadTime {
  const start = new Date(now.getFullYear(), 0, 1);
  const doy = Math.floor((now.getTime() - start.getTime()) / 86400000);
  const week = Math.floor(doy / 7) + now.getFullYear() * 53;
  const rng = mulberry32(week * 7919 + 13);
  const min = 2 + Math.floor(rng() * 2); // 2–3
  const max = min + (rng() > 0.45 ? 1 : 0);
  const wd = WEEKDAYS[chicagoWeekdayIndex(now)];
  return { min, max, label: `${min}–${max} DAYS`, updated: `UPDATED ${wd} 8:00 AM` };
}

/** Next 6 open (non-Sunday) days with seeded slot counts. */
export function getShopDays(count = 6, now = new Date()): ShopDay[] {
  const base = chicagoToday(now);
  const st = openStatus(now);
  const hourNum = Number(chicagoClock(now).slice(0, 2));
  const days: ShopDay[] = [];
  for (let i = 0; days.length < count && i < 12; i++) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    if (d.getDay() === 0) continue;
    const rng = mulberry32(dateSeed(d));
    let slots = 2 + Math.floor(rng() * 6); // 2–7
    if (rng() < 0.16) slots = 0; // occasionally booked solid
    if (i === 0 && (!st.open || hourNum >= 15)) slots = Math.max(0, slots - 3); // late-day walk-ins ate them
    days.push({
      iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      weekday: WEEKDAYS[d.getDay()],
      dayNum: d.getDate(),
      month: MONTHS[d.getMonth()],
      slots: Math.min(7, slots),
      isToday: i === 0,
    });
  }
  return days;
}

export function totalWeekSlots(days: ShopDay[]): number {
  return days.reduce((n, d) => n + d.slots, 0);
}

/** Add N business days (skips Sundays) — used for pickup estimates. */
export function addBusinessDays(from: Date, days: number): Date {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) left--;
  }
  return d;
}

export function fmtLong(d: Date): string {
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" }).format(d);
}

export function isoToDate(iso: string): Date {
  const [y, m, dd] = iso.split("-").map(Number);
  return new Date(y, m - 1, dd);
}
