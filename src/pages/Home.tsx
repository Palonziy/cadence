import { Link } from "react-router-dom";
import {
  BtnGhost,
  BtnPrimary,
  CountUp,
  Marquee,
  Reveal,
  SectionHead,
  usePageTitle,
} from "../components/Bits";
import { LeadTicket, SlotStrip } from "../components/LeadTicket";
import { ArrowRight, ArrowUpRight, ClockIcon, Phone, Pin } from "../components/Icons";
import { HOURS, QUICK_SERVICES, SERVICES, SHOP, STATS, TESTIMONIALS, TICKER } from "../data";
import { getLeadTime, getShopDays, hoursTodayIndex } from "../lib/shop";

const IMG_WORKSHOP =
  "https://image.qwenlm.ai/generated-images/2da27093-3ab9-4525-b9df-857b177575b9/_result.png";

const STEPS = [
  {
    n: "01",
    title: "DROP OFF OR BOOK ONLINE",
    body: "Claim a slot in under a minute — pick the service, pick the morning that fits your commute. Walk-ins are welcome too, but a booked slot skips the intake line and holds your place on the stand.",
    meta: "2 MIN · NO DEPOSIT",
  },
  {
    n: "02",
    title: "IT GOES ON THE STAND",
    body: "We inspect every bike before a wrench turns. Anything beyond your booked price gets called in for approval first — no surprise line items, ever. You get a text when the work is done.",
    meta: "TEXT UPDATES · APPROVAL OVER $25",
  },
  {
    n: "03",
    title: "RIDE OUT THE SAME WEEK",
    body: "Pick up on the day we promised, pay at the counter, and get a printed summary of what we did and why. Every repair carries a 90-day labor warranty. Most bikes beat the posted lead time.",
    meta: "90-DAY WARRANTY · PAY AT PICKUP",
  },
];

function Opener() {
  const lead = getLeadTime();
  return (
    <section className="relative overflow-hidden border-b border-coal-700 bg-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-blaze-500/10 blur-[130px]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.28em] text-bone-dim">
              <span className="text-blaze-500">MINNEAPOLIS</span>
              <span className="h-px w-8 bg-coal-600" />
              <span>EST. 2011</span>
              <span className="h-px w-8 bg-coal-600" />
              <span>BUILT FOR COMMUTERS</span>
            </p>
          </Reveal>
          <h1 className="mt-6 font-display leading-[0.86] tracking-wide text-bone">
            <Reveal delay={80}>
              <span className="block text-[19vw] sm:text-8xl lg:text-[6.6rem]">WALK IT IN BROKE.</span>
            </Reveal>
            <Reveal delay={160}>
              <span className="block text-[19vw] sm:text-8xl lg:text-[6.6rem]">RIDE IT OUT</span>
            </Reveal>
            <Reveal delay={240}>
              <span className="block text-[19vw] text-blaze-500 sm:text-8xl lg:text-[6.6rem]">THIS WEEK.</span>
            </Reveal>
          </h1>
          <Reveal delay={320}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone-dim">
              Cadence is a working bike shop on Lyndale — six mechanics, one queue, and a lead time
              we publish every morning at 8 AM. Currently turning bikes around in{" "}
              <strong className="font-semibold text-bone">{lead.label.toLowerCase()}</strong>.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <BtnPrimary to="/booking">
                BOOK A SLOT
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </BtnPrimary>
              <BtnGhost to="/pricing">SEE PRICES</BtnGhost>
            </div>
            <p className="mt-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-bone-faint">
              <ClockIcon className="h-3.5 w-3.5 text-blaze-500" />
              WALK-INS WELCOME — BOOKED SLOTS SKIP THE LINE
            </p>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5 lg:pl-6">
          <Reveal delay={300} className="lg:sticky lg:top-32">
            <LeadTicket className="rotate-2 hover:rotate-0 lg:mt-4" />
            <p className="mt-6 flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-bone-faint lg:mt-4">
              <span>LIVE FROM THE SHOP FLOOR</span>
              <Link to="/booking" className="flex items-center gap-1.5 text-blaze-500 transition-colors hover:text-blaze-400">
                GRAB A DAY <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHead index="01" kicker="THE ROUTINE" title="IN TUESDAY. OUT THURSDAY." />
      <div>
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 100}>
            <div className="group grid gap-4 border-b border-coal-700 py-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <span className="font-display text-7xl leading-none text-coal-600 transition-colors duration-300 group-hover:text-blaze-500 lg:text-8xl">
                  {s.n}
                </span>
              </div>
              <div className="md:col-span-6">
                <h3 className="font-display text-3xl tracking-wide text-bone lg:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-bone-dim">{s.body}</p>
              </div>
              <div className="flex items-start md:col-span-3 md:justify-end">
                <span className="border border-coal-700 px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-bone-faint transition-colors duration-300 group-hover:border-blaze-500/50 group-hover:text-blaze-400">
                  {s.meta}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function QuickRates() {
  const picks = QUICK_SERVICES.map((id) => SERVICES.find((s) => s.id === id)!);
  return (
    <section className="border-y border-coal-700 bg-coal-900">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead
          index="02"
          kicker="USUAL SUSPECTS"
          title="WHAT COMMUTERS BRING US"
          right={
            <Link
              to="/pricing"
              className="group flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bone-dim transition-colors hover:text-blaze-400"
            >
              FULL PRICE LIST
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />
        <div className="border-t border-coal-700">
          {picks.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <Link
                to="/pricing"
                className="group grid items-center gap-2 border-b border-coal-700 px-2 py-6 transition-colors duration-200 hover:bg-coal-850 sm:grid-cols-12 sm:px-4"
              >
                <div className="sm:col-span-5">
                  <h3 className="font-display text-3xl tracking-wide text-bone transition-colors duration-200 group-hover:text-blaze-400">
                    {s.name.toUpperCase()}
                  </h3>
                </div>
                <p className="text-sm text-bone-dim sm:col-span-5">{s.blurb}</p>
                <div className="flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-4">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-bone-faint">
                    {s.duration.toUpperCase()}
                  </span>
                  <span className="font-mono text-xl font-semibold text-bone transition-colors duration-200 group-hover:text-blaze-500">
                    {s.price === 0 ? "FREE" : `$${s.price}`}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-bone-faint transition-all duration-200 group-hover:text-blaze-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadBoard() {
  const days = getShopDays(6);
  const lead = getLeadTime();
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHead index="03" kicker="BEFORE YOU RIDE OVER" title="CHECK THE BOARD" />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <p className="font-mono text-[11px] tracking-[0.28em] text-bone-faint">TODAY'S LEAD TIME</p>
          <p className="mt-2 font-display leading-[0.85] text-bone">
            <span className="text-[7rem] sm:text-[8.5rem]">{lead.min}–{lead.max}</span>
            <span className="ml-3 text-4xl text-blaze-500">DAYS</span>
          </p>
          <p className="mt-6 max-w-sm leading-relaxed text-bone-dim">
            Drop-off days below show real slot counts, updated each morning. Tap a day with openings
            and it'll be waiting for you on the booking page — no re-typing, no hold music.
          </p>
          <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-bone-faint">{lead.updated}</p>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-8">
          <SlotStrip days={days} />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-dashed border-coal-600 px-5 py-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-bone-dim">
              FULL DAY? WALK-INS STILL WELCOME — THE BOARD JUST FILLS FASTER IN SPRING & OCTOBER.
            </p>
            <BtnPrimary to="/booking" className="px-5 py-3 text-xs">
              BOOK A SLOT
            </BtnPrimary>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="border-y border-coal-700 bg-coal-900">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-coal-700 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className={`px-6 py-10 ${i >= 2 ? "border-t border-coal-700 lg:border-t-0" : ""}`}>
            <Reveal delay={i * 80}>
              <p className="font-display text-5xl text-bone lg:text-6xl">
                <CountUp to={s.value} decimals={s.decimals ?? 0} suffix="" />
                <span className="text-blaze-500">{s.suffix}</span>
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-bone-faint">
                {s.label}
              </p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <SectionHead index="04" kicker="WORD ON THE GREENWAY" title="RIDERS KEEP THE RECEIPTS" />
      <div className="grid gap-10 md:grid-cols-12">
        {TESTIMONIALS.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 120}
            className={
              i === 0
                ? "md:col-span-6"
                : i === 1
                  ? "md:col-span-5 md:col-start-8 md:mt-16"
                  : "md:col-span-6 md:col-start-4 md:-mt-6"
            }
          >
            <figure className="group relative border border-coal-700 bg-coal-850 p-7 transition-all duration-300 hover:border-blaze-500/60 hover:-translate-y-1">
              <span aria-hidden="true" className="font-display text-7xl leading-none text-blaze-500">
                “
              </span>
              <blockquote className="-mt-5 text-lg leading-relaxed text-bone">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-dashed border-coal-600 pt-4">
                <span className="h-2 w-2 bg-blaze-500" />
                <span>
                  <span className="block font-mono text-xs font-semibold tracking-[0.16em] text-bone">
                    {t.name.toUpperCase()}
                  </span>
                  <span className="mt-0.5 block text-sm text-bone-faint">{t.detail}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function VisitBand() {
  const todayIdx = hoursTodayIndex();
  return (
    <section className="border-t border-coal-700 bg-coal-900">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <Reveal className="relative overflow-hidden border-b border-coal-700 lg:border-b-0 lg:border-r">
          <img
            src={IMG_WORKSHOP}
            alt="A Cadence mechanic truing a wheel under an orange work lamp"
            className="h-full min-h-[22rem] w-full object-cover grayscale-[0.35]"
            loading="lazy"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-blaze-500/10 mix-blend-overlay" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-coal-950/70 to-transparent" />
          <p className="absolute bottom-5 left-6 font-mono text-[11px] tracking-[0.24em] text-bone/80">
            THE FLOOR, 5:47 PM ON A TUESDAY
          </p>
        </Reveal>

        <div className="px-4 py-16 sm:px-10 lg:py-20">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">05 — COME BY</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide text-bone sm:text-6xl lg:text-7xl">
              LYNDALE & 29TH.
              <br />
              FOLLOW THE STANDS.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="flex items-start gap-3 text-bone-dim">
                  <Pin className="mt-1 h-4 w-4 shrink-0 text-blaze-500" />
                  <span>
                    {SHOP.address}
                    <br />
                    {SHOP.city}
                    <br />
                    <span className="text-sm text-bone-faint">{SHOP.corner}</span>
                  </span>
                </p>
                <a
                  href={SHOP.phoneHref}
                  className="mt-5 flex items-center gap-3 font-mono text-lg text-bone transition-colors hover:text-blaze-400"
                >
                  <Phone className="h-4 w-4 text-blaze-500" />
                  {SHOP.phone}
                </a>
                <a
                  href={SHOP.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-bone-dim transition-colors hover:text-blaze-400"
                >
                  GET DIRECTIONS
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
              <div>
                <ul className="space-y-1.5 border-l-2 border-coal-700 pl-4">
                  {HOURS.map((h, i) => (
                    <li
                      key={h.day}
                      className={`flex justify-between gap-3 font-mono text-[12px] tracking-wide ${
                        i === todayIdx ? "text-blaze-400" : "text-bone-dim"
                      }`}
                    >
                      <span>{h.day.slice(0, 3).toUpperCase()}.</span>
                      <span>{h.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-10 flex flex-wrap gap-4">
              <BtnPrimary to="/booking">BOOK A SLOT</BtnPrimary>
              <BtnGhost to="/contact">ALL CONTACTS</BtnGhost>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageTitle("Same-Week Bike Repair");
  return (
    <>
      <Opener />
      <Marquee items={TICKER} />
      <HowItWorks />
      <QuickRates />
      <LeadBoard />
      <StatsBand />
      <Testimonials />
      <VisitBand />
    </>
  );
}
