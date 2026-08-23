import { Link } from "react-router-dom";
import { BtnPrimary, Reveal, SectionHead, usePageTitle } from "../components/Bits";
import { ArrowRight, ArrowUpRight, Check } from "../components/Icons";
import { CATEGORIES, COMBOS, SERVICES, SHOP } from "../data";
import { getLeadTime } from "../lib/shop";

function Header() {
  const lead = getLeadTime();
  return (
    <section className="relative overflow-hidden border-b border-coal-700 bg-grid">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">PRICING</p>
          <h1 className="mt-4 font-display leading-[0.88] tracking-wide text-bone">
            <span className="block text-7xl sm:text-8xl lg:text-[7rem]">FLAT RATES.</span>
            <span className="block text-7xl text-blaze-500 sm:text-8xl lg:text-[7rem]">NO FOG.</span>
          </h1>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <p className="max-w-xl text-lg leading-relaxed text-bone-dim lg:col-span-7">
              Every labor price on this page is the price — posted on the wall in the shop and
              printed on your ticket. Parts are separate, quoted in advance, and never installed
              without a yes from you. If the final bill comes in under the quote, you pay the lower
              number.
            </p>
            <div className="flex items-start gap-6 lg:col-span-5 lg:justify-end">
              <div className="border border-coal-600 bg-coal-850 px-5 py-4">
                <p className="font-mono text-[10px] tracking-[0.22em] text-bone-faint">CURRENT LEAD TIME</p>
                <p className="mt-1 font-display text-4xl text-bone">
                  {lead.label.replace(" DAYS", "")}
                  <span className="ml-2 text-xl text-blaze-500">DAYS</span>
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-bone-faint">{lead.updated}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RateTables() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      {CATEGORIES.map((cat) => {
        const items = SERVICES.filter((s) => s.category === cat);
        return (
          <div key={cat} className="mb-14 last:mb-0">
            <Reveal>
              <div className="mb-3 flex items-baseline gap-4">
                <h2 className="font-display text-4xl tracking-wide text-bone">{cat.toUpperCase()}</h2>
                <span className="h-px flex-1 self-center bg-coal-700" />
                <span className="font-mono text-[11px] tracking-[0.2em] text-bone-faint">LABOR, FLAT</span>
              </div>
            </Reveal>
            <div className="border-t-2 border-coal-600">
              {items.map((s, i) => (
                <Reveal key={s.id} delay={i * 50}>
                  <Link
                    to={`/booking?service=${s.id}`}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-coal-700 px-2 py-4 transition-colors duration-200 hover:bg-coal-850 sm:grid-cols-12 sm:px-4"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-display text-2xl tracking-wide text-bone transition-colors group-hover:text-blaze-400">
                        {s.name.toUpperCase()}
                      </span>
                      {s.popular && (
                        <span className="ml-3 bg-blaze-500 px-2 py-0.5 align-middle font-mono text-[9px] font-semibold tracking-[0.18em] text-coal-950">
                          POPULAR
                        </span>
                      )}
                    </div>
                    <p className="col-span-2 order-3 text-sm text-bone-faint sm:order-none sm:col-span-4">
                      {s.blurb}
                    </p>
                    <div className="row-span-2 flex items-center justify-end gap-3 sm:col-span-3 sm:row-span-1">
                      <span className="hidden font-mono text-[11px] tracking-[0.16em] text-bone-faint md:inline">
                        {s.duration.toUpperCase()}
                      </span>
                      <span className="font-mono text-2xl font-semibold tabular-nums text-bone transition-colors group-hover:text-blaze-500">
                        {s.price === 0 ? "FREE" : `$${s.price}`}
                      </span>
                      {s.priceNote && (
                        <span className="font-mono text-[10px] tracking-[0.12em] text-bone-faint uppercase">
                          {s.priceNote}
                        </span>
                      )}
                      <ArrowUpRight className="h-4 w-4 text-bone-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blaze-500" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function Combos() {
  return (
    <section className="border-y border-coal-700 bg-coal-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead
          index="02"
          kicker="BUNDLED RATES"
          title="THE COMBO BOARD"
          right={
            <p className="max-w-xs text-sm leading-relaxed text-bone-faint">
              Pairs of repairs we do together constantly — priced as one ticket, one pickup.
            </p>
          }
        />
        <div className="border-t border-coal-700">
          {COMBOS.map((c, i) => (
            <Reveal key={c.id} delay={i * 90}>
              <Link
                to={`/booking?service=${c.id === "commuter-annual" ? "complete-tune" : c.id === "greenway-rescue" ? "flat-fix" : "winter-prep"}`}
                className="group grid items-center gap-4 border-b border-coal-700 py-8 pl-4 transition-all duration-200 hover:bg-coal-850 sm:grid-cols-12 sm:pl-6"
              >
                <div className="sm:col-span-2">
                  <span className="inline-block border border-blaze-500/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-blaze-400">
                    {c.tag}
                  </span>
                </div>
                <div className="sm:col-span-5">
                  <h3 className="font-display text-4xl tracking-wide text-bone transition-colors group-hover:text-blaze-400">
                    {c.name.toUpperCase()}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-bone-dim">{c.contents}</p>
                </div>
                <div className="flex items-center gap-5 sm:col-span-5 sm:justify-end">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-bone-faint line-through">
                    ${c.price + c.save}
                  </span>
                  <span className="font-display text-6xl leading-none text-bone transition-colors group-hover:text-blaze-500">
                    ${c.price}
                  </span>
                  <span className="bg-blaze-500 px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-coal-950">
                    SAVE ${c.save}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Policy() {
  const rules = [
    { n: "A", t: "Quotes before wrenches", d: "Every job starts with a free inspection and a written number. We don't start work you haven't approved." },
    { n: "B", t: "The $25 rule", d: "If a repair will run more than $25 beyond what you booked, we call or text and wait for a yes. No exceptions." },
    { n: "C", t: "Under-quote, never over", d: "If we finish under the quoted number, the lower number is your bill. It happens more often than you'd think." },
    { n: "D", t: "Your old parts go home with you", d: "Replaced chains, cassettes, tubes — bagged and tagged on the handlebar. Proof of work, no asking required." },
  ];
  const free = ["Frame & safety inspections", "Written quotes", "Test rides after repair", "Pressure top-ups, forever", "Advice at the counter", "Coffee while you wait"];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead index="03" kicker="THE FINE PRINT, LARGE" title="HOW PRICING WORKS" />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {rules.map((r, i) => (
            <Reveal key={r.n} delay={i * 80}>
              <div className="group flex gap-6 border-b border-coal-700 py-6">
                <span className="font-display text-5xl leading-none text-coal-600 transition-colors group-hover:text-blaze-500">
                  {r.n}
                </span>
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-bone">{r.t.toUpperCase()}</h3>
                  <p className="mt-1.5 max-w-lg leading-relaxed text-bone-dim">{r.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={350}>
            <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-bone-faint">
              ALL LABOR WARRANTIED 90 DAYS · CARD, CASH & APPLE PAY · PAY AT PICKUP
            </p>
          </Reveal>
        </div>
        <Reveal delay={200} className="lg:col-span-5">
          <div className="border border-coal-600 bg-coal-850 p-8">
            <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">FREE, FOREVER</p>
            <h3 className="mt-3 font-display text-4xl tracking-wide text-bone">
              THINGS WE NEVER CHARGE FOR
            </h3>
            <ul className="mt-6 space-y-3.5">
              {free.map((f) => (
                <li key={f} className="flex items-start gap-3 text-bone-dim">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={SHOP.phoneHref}
              className="mt-8 block border border-coal-600 px-5 py-4 text-center font-mono text-xs tracking-[0.18em] text-bone-dim transition-all duration-200 hover:border-blaze-500 hover:text-blaze-400"
            >
              QUESTIONS? {SHOP.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Pricing() {
  usePageTitle("Pricing");
  return (
    <>
      <Header />
      <RateTables />
      <Combos />
      <Policy />
      <section className="border-t border-coal-700 bg-hatch">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-14 sm:px-6">
          <Reveal>
            <h2 className="font-display text-5xl tracking-wide text-bone sm:text-6xl">
              PRICES LOOK FAIR? <span className="text-blaze-500">GRAB A DAY.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <BtnPrimary to="/booking">
              BOOK A SLOT
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </BtnPrimary>
          </Reveal>
        </div>
      </section>
    </>
  );
}
