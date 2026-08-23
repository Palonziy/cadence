import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Barcode, BtnGhost, BtnPrimary, Reveal, usePageTitle } from "../components/Bits";
import { ArrowRight, CalendarIcon, Check, Phone, Pin, Stand, TextIcon } from "../components/Icons";
import { SlotStrip } from "../components/LeadTicket";
import { CATEGORIES, HOURS, SERVICES, SHOP } from "../data";
import {
  addBusinessDays,
  fmtLong,
  getLeadTime,
  getShopDays,
  hoursTodayIndex,
  isoToDate,
} from "../lib/shop";

const BIKES = ["Commuter / hybrid", "Road", "Gravel / CX", "Mountain", "E-bike", "Cargo"];

type Ticket = { num: string; ready: string };

const inputCls =
  "w-full border border-coal-600 bg-coal-900 px-4 py-3.5 text-bone placeholder:text-bone-faint transition-colors duration-200 focus:border-blaze-500 focus:outline-none";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label className="font-mono text-[11px] font-medium tracking-[0.22em] text-bone-dim">{label}</label>
        {error && <span className="font-mono text-[10px] tracking-[0.12em] text-blaze-400">{error}</span>}
      </div>
      {children}
    </div>
  );
}

export default function Booking() {
  usePageTitle("Book a Slot");
  const [params] = useSearchParams();
  const days = useMemo(() => getShopDays(6), []);
  const lead = useMemo(() => getLeadTime(), []);
  const todayIdx = hoursTodayIndex();

  const paramService = params.get("service");
  const paramDay = params.get("day");

  const [service, setService] = useState(
    paramService && SERVICES.some((s) => s.id === paramService) ? paramService : ""
  );
  const [bike, setBike] = useState("");
  const [day, setDay] = useState(() => {
    const d = days.find((x) => x.iso === paramDay);
    return d && d.slots > 0 ? d.iso : "";
  });
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ticket, setTicket] = useState<Ticket | null>(null);

  const selectedService = SERVICES.find((s) => s.id === service);
  const selectedDay = days.find((d) => d.iso === day);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!service) errs.service = "PICK ONE";
    if (!bike) errs.bike = "PICK ONE";
    if (!day) errs.day = "PICK A DAY";
    if (name.trim().length < 2) errs.name = "REQUIRED";
    if (!/(@|\d{3})/.test(contact)) errs.contact = "EMAIL OR PHONE";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    window.setTimeout(() => {
      const ready = fmtLong(addBusinessDays(isoToDate(day), lead.max));
      setTicket({ num: `CD-${Math.floor(1000 + Math.random() * 9000)}`, ready });
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };

  const reset = () => {
    setService("");
    setBike("");
    setDay("");
    setName("");
    setContact("");
    setNotes("");
    setErrors({});
    setTicket(null);
    setStatus("idle");
  };

  return (
    <>
      {/* header */}
      <section className="border-b border-coal-700 bg-grid">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">BOOKING</p>
            <h1 className="mt-4 font-display leading-[0.88] tracking-wide text-bone">
              <span className="block text-7xl sm:text-8xl lg:text-[7rem]">CLAIM YOUR SLOT.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone-dim">
              Ninety seconds, no deposit. Your bike holds a place on the stand for the day you pick —
              we'll text you when it's ready to ride.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* ---------- form / confirmation ---------- */}
          <div className="lg:col-span-7">
            {status === "done" && ticket && selectedService && selectedDay ? (
              <Reveal>
                <div className="relative border border-coal-600 bg-coal-850">
                  <div className="border-b border-dashed border-coal-600 px-6 py-5 sm:px-8">
                    <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.24em] text-blaze-500">
                      <span className="h-1.5 w-1.5 animate-blink bg-blaze-500" />
                      CONFIRMED — YOU'RE ON THE BOARD
                    </p>
                    <p className="mt-2 font-display text-7xl tracking-wide text-bone sm:text-8xl">
                      {ticket.num}
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2">
                    {[
                      ["SERVICE", `${selectedService.name.toUpperCase()}${selectedService.price > 0 ? ` — $${selectedService.price} LABOR` : " — FREE"}`],
                      ["BIKE", bike.toUpperCase()],
                      ["DROP-OFF", `${selectedDay.weekday} ${selectedDay.month} ${selectedDay.dayNum}, AT THE COUNTER`],
                      ["ESTIMATED READY", ticket.ready.toUpperCase()],
                    ].map(([k, v]) => (
                      <div key={k} className="border-b border-coal-700 px-6 py-4 sm:px-8 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-dashed [&:nth-child(odd)]:border-coal-600">
                        <p className="font-mono text-[10px] tracking-[0.22em] text-bone-faint">{k}</p>
                        <p className="mt-1 font-mono text-sm font-medium tracking-wide text-bone">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8">
                    <Barcode seed={parseInt(ticket.num.slice(3), 10) * 17 + 3} className="h-9 w-32 text-bone-dim" />
                    <p className="font-mono text-[10px] tracking-[0.2em] text-bone-faint">
                      SHOW THIS AT THE COUNTER · WE TEXT WHEN IT'S READY
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 border-t border-dashed border-coal-600 px-6 py-6 sm:px-8">
                    <BtnGhost onClick={reset}>BOOK ANOTHER SLOT</BtnGhost>
                    <Link
                      to="/"
                      className="inline-flex items-center gap-3 px-2 py-4 font-mono text-sm tracking-[0.14em] text-bone-dim transition-colors hover:text-blaze-400"
                    >
                      BACK TO THE SHOP <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <ul className="mt-8 space-y-3">
                  {[
                    "Bring the bike in anytime during open hours on your drop-off day.",
                    "If we find work beyond your booking, we call before touching it.",
                    "Running late? Your slot holds until close — just text the shop.",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-bone-dim">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="space-y-10">
                  {/* service */}
                  <Reveal>
                    <Field label="01 — WHAT DOES IT NEED?" error={errors.service}>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${inputCls} appearance-none ${service ? "" : "text-bone-faint"}`}
                      >
                        <option value="" disabled>
                          Choose a service…
                        </option>
                        {CATEGORIES.map((c) => (
                          <optgroup key={c} label={c.toUpperCase()}>
                            {SERVICES.filter((s) => s.category === c).map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name} — {s.price === 0 ? "FREE" : `$${s.price}`}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {selectedService && (
                        <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-bone-faint">
                          TYPICALLY {selectedService.duration.toUpperCase()} ·{" "}
                          {selectedService.price === 0
                            ? "NO CHARGE"
                            : `$${selectedService.price} FLAT LABOR${selectedService.priceNote ? ` (${selectedService.priceNote.toUpperCase()})` : ""}`}
                        </p>
                      )}
                    </Field>
                  </Reveal>

                  {/* bike */}
                  <Reveal delay={60}>
                    <Field label="02 — WHAT ARE WE WORKING ON?" error={errors.bike}>
                      <div className="flex flex-wrap gap-2">
                        {BIKES.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBike(b)}
                            aria-pressed={bike === b}
                            className={`border px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-all duration-200 ${
                              bike === b
                                ? "border-blaze-500 bg-blaze-500 text-coal-950"
                                : "border-coal-600 text-bone-dim hover:border-bone-faint hover:text-bone"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </Reveal>

                  {/* day */}
                  <Reveal delay={120}>
                    <Field label="03 — PICK YOUR DROP-OFF DAY" error={errors.day}>
                      <SlotStrip days={days} selected={day || null} onSelect={setDay} />
                      <p className="mt-3 font-mono text-[11px] tracking-[0.16em] text-bone-faint">
                        SLOT COUNTS UPDATE DAILY · CLOSED SUNDAYS
                      </p>
                    </Field>
                  </Reveal>

                  {/* contact */}
                  <Reveal delay={180}>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="04 — YOUR NAME" error={errors.name}>
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Rider"
                          className={inputCls}
                          autoComplete="name"
                        />
                      </Field>
                      <Field label="05 — EMAIL OR PHONE" error={errors.contact}>
                        <input
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="alex@… or 612-…"
                          className={inputCls}
                        />
                      </Field>
                    </div>
                  </Reveal>

                  <Reveal delay={240}>
                    <Field label="06 — ANYTHING WE SHOULD KNOW? (OPTIONAL)">
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        placeholder="Creak from the bottom bracket when climbing, rear brake rubs after rain…"
                        className={`${inputCls} resize-none`}
                      />
                    </Field>
                  </Reveal>

                  <Reveal delay={300}>
                    <div className="flex flex-wrap items-center gap-5 border-t-2 border-coal-700 pt-8">
                      <BtnPrimary type="submit" disabled={status === "sending"}>
                        {status === "sending" ? (
                          <>
                            <span className="h-4 w-4 animate-spin-slow border-2 border-coal-950 border-t-transparent" />
                            HOLDING YOUR SPOT…
                          </>
                        ) : (
                          <>
                            CONFIRM DROP-OFF
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </>
                        )}
                      </BtnPrimary>
                      <p className="font-mono text-[11px] leading-relaxed tracking-[0.14em] text-bone-faint">
                        NO DEPOSIT · NO SPAM — ONE TEXT WHEN IT'S READY.
                      </p>
                    </div>
                  </Reveal>
                </div>
              </form>
            )}
          </div>

          {/* ---------- sidebar ---------- */}
          <aside className="lg:col-span-5">
            <Reveal delay={100} className="space-y-6 lg:sticky lg:top-32">
              <div className="border border-coal-600 bg-coal-850">
                <div className="flex items-center justify-between border-b border-dashed border-coal-600 px-6 py-4">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-bone-faint">LIVE BOARD</span>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-blaze-500">{lead.updated}</span>
                </div>
                <div className="px-6 py-5">
                  <p className="font-mono text-[11px] tracking-[0.24em] text-bone-faint">CURRENT LEAD TIME</p>
                  <p className="mt-1 font-display text-6xl leading-none text-bone">
                    {lead.min}–{lead.max} <span className="text-2xl text-blaze-500">DAYS</span>
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-bone-dim">
                    <li className="flex items-start gap-3">
                      <Stand className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                      Six mechanics, one queue — booked slots go on the stand first.
                    </li>
                    <li className="flex items-start gap-3">
                      <TextIcon className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                      You'll get a text at every step: inspected, approved, done.
                    </li>
                    <li className="flex items-start gap-3">
                      <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                      Estimate lands inside the posted window about 9 times in 10.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border border-coal-600 bg-coal-850 px-6 py-5">
                <p className="font-mono text-[10px] tracking-[0.24em] text-bone-faint">THE SHOP</p>
                <p className="mt-3 flex items-start gap-3 text-sm text-bone-dim">
                  <Pin className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                  <span>
                    {SHOP.address}, {SHOP.city}
                    <br />
                    <span className="text-bone-faint">{SHOP.corner}</span>
                  </span>
                </p>
                <a
                  href={SHOP.phoneHref}
                  className="mt-4 flex items-center gap-3 font-mono text-base text-bone transition-colors hover:text-blaze-400"
                >
                  <Phone className="h-4 w-4 text-blaze-500" />
                  {SHOP.phone}
                </a>
                <div className="mt-4 border-t border-dashed border-coal-600 pt-4">
                  <p className="flex justify-between font-mono text-[11px] tracking-wide text-bone-dim">
                    <span>TODAY ({HOURS[todayIdx].day.slice(0, 3).toUpperCase()})</span>
                    <span className="text-blaze-400">{HOURS[todayIdx].label}</span>
                  </p>
                </div>
              </div>

              <div className="border border-dashed border-coal-600 px-6 py-5">
                <p className="font-mono text-[10px] tracking-[0.24em] text-blaze-500">RATHER TALK IT THROUGH?</p>
                <p className="mt-2 text-sm leading-relaxed text-bone-dim">
                  Not sure which service fits? Call the front desk — a mechanic answers, not a phone
                  tree. Walk-ins without a booking are welcome all week.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
