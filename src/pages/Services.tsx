import { useMemo, useState, type ComponentType } from "react";
import { Link } from "react-router-dom";
import { BtnPrimary, Reveal, usePageTitle } from "../components/Bits";
import {
  ArrowRight,
  Bolt,
  Brake,
  Chain,
  Check,
  ClockIcon,
  Phone,
  Snow,
  WheelIcon,
  Wrench,
} from "../components/Icons";
import { CATEGORIES, SERVICES, SHOP, type Category } from "../data";

const IMG_DRIVETRAIN =
  "https://image.qwenlm.ai/generated-images/b3a64789-d6f9-4d13-b1c5-3920488a7eb8/_result.png";

const CAT_ICON: Record<Category, ComponentType<{ className?: string }>> = {
  "Tune-ups": Wrench,
  "Wheels & Tires": WheelIcon,
  Brakes: Brake,
  Drivetrain: Chain,
  "E-Bike": Bolt,
  Seasonal: Snow,
};

function Header() {
  return (
    <section className="relative overflow-hidden border-b border-coal-700 bg-grid">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">SERVICES</p>
            <h1 className="mt-4 font-display leading-[0.88] tracking-wide text-bone">
              <span className="block text-7xl sm:text-8xl lg:text-[7rem]">WHAT WE FIX.</span>
              <span className="block text-4xl text-bone-dim sm:text-5xl lg:text-6xl">
                AND EXACTLY WHAT'S IN IT.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone-dim">
              Every service below is flat-rate labor — the number you see is the number you pay us.
              Parts are quoted separately and approved by you before anything is ordered. If we find
              something extra mid-repair, we call. That's the whole policy.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="mt-8 flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.18em] text-bone-faint">
              <span className="border border-coal-700 px-3 py-2">FLAT-RATE LABOR</span>
              <span className="border border-coal-700 px-3 py-2">PARTS APPROVED FIRST</span>
              <span className="border border-coal-700 px-3 py-2">90-DAY WARRANTY</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200} className="lg:col-span-5">
          <div className="relative border border-coal-600">
            <img
              src={IMG_DRIVETRAIN}
              alt="A worn drivetrain on the Cadence workbench under orange light"
              className="h-72 w-full object-cover grayscale-[0.3] lg:h-full lg:min-h-[24rem]"
              loading="lazy"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-blaze-500/10 mix-blend-overlay" />
            <p className="absolute bottom-4 left-5 font-mono text-[10px] tracking-[0.22em] text-bone/80">
              SALT SEASON SURVIVOR, BENCH 3
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Services() {
  usePageTitle("Services");
  const [filter, setFilter] = useState<Category | "All">("All");

  const visible = useMemo(
    () => (filter === "All" ? SERVICES : SERVICES.filter((s) => s.category === filter)),
    [filter]
  );
  const grouped = useMemo(
    () =>
      CATEGORIES.map((c) => ({ cat: c, items: visible.filter((s) => s.category === c) })).filter(
        (g) => g.items.length > 0
      ),
    [visible]
  );

  return (
    <>
      <Header />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        {/* filter chips */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...CATEGORIES] as const).map((c) => {
              const count = c === "All" ? SERVICES.length : SERVICES.filter((s) => s.category === c).length;
              const active = filter === c;
              return (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  aria-pressed={active}
                  className={`border px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] uppercase transition-all duration-200 ${
                    active
                      ? "border-blaze-500 bg-blaze-500 text-coal-950"
                      : "border-coal-700 text-bone-dim hover:border-bone-faint hover:text-bone"
                  }`}
                >
                  {c} <span className={active ? "text-coal-950/60" : "text-bone-faint"}>{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* grouped list */}
        {grouped.map(({ cat, items }) => {
          const Icon = CAT_ICON[cat];
          return (
            <div key={cat} className="mt-14 first:mt-10">
              <Reveal>
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border border-blaze-500/60 text-blaze-500">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-4xl tracking-wide text-bone sm:text-5xl">
                    {cat.toUpperCase()}
                  </h2>
                  <span className="h-px flex-1 bg-coal-700" />
                  <span className="font-mono text-[11px] tracking-[0.2em] text-bone-faint">
                    {items.length} SERVICE{items.length > 1 ? "S" : ""}
                  </span>
                </div>
              </Reveal>

              <div className="border-t border-coal-700">
                {items.map((s, i) => (
                  <Reveal key={s.id} delay={i * 70}>
                    <article className="group relative grid gap-6 border-b border-coal-700 py-8 pl-4 transition-all duration-200 before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-blaze-500 before:scale-y-0 before:origin-top before:transition-transform before:duration-300 hover:bg-coal-850 hover:before:scale-y-100 lg:grid-cols-12 lg:pl-6">
                      <div className="lg:col-span-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display text-3xl tracking-wide text-bone transition-colors group-hover:text-blaze-400">
                            {s.name.toUpperCase()}
                          </h3>
                          {s.popular && (
                            <span className="bg-blaze-500 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.18em] text-coal-950">
                              POPULAR
                            </span>
                          )}
                        </div>
                        <p className="mt-2 max-w-sm leading-relaxed text-bone-dim">{s.blurb}</p>
                        <p className="mt-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-bone-faint">
                          <ClockIcon className="h-3.5 w-3.5 text-blaze-500" />
                          TYPICALLY {s.duration.toUpperCase()}
                        </p>
                      </div>
                      <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:col-span-5 lg:pt-1">
                        {s.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5 text-sm text-bone-dim">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-blaze-500" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                        <div className="text-right">
                          <p className="font-mono text-3xl font-semibold text-bone transition-colors group-hover:text-blaze-500">
                            {s.price === 0 ? "FREE" : `$${s.price}`}
                          </p>
                          {s.priceNote && (
                            <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-bone-faint uppercase">
                              {s.priceNote} · labor
                            </p>
                          )}
                          {s.price > 0 && !s.priceNote && (
                            <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-bone-faint uppercase">
                              flat labor rate
                            </p>
                          )}
                        </div>
                        <Link
                          to={`/booking?service=${s.id}`}
                          className="border border-coal-600 px-4 py-3 font-mono text-[10px] tracking-[0.16em] text-bone-dim transition-all duration-200 hover:border-blaze-500 hover:bg-blaze-500 hover:text-coal-950"
                        >
                          BOOK →
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* free inspection callout */}
      <section className="border-t border-coal-700 bg-hatch">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-4 py-16 sm:px-6">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">NOT SURE WHAT'S WRONG?</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-wide text-bone sm:text-6xl">
              BRING IT IN. LOOKING IS FREE.
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-bone-dim">
              The 10-minute frame & safety inspection costs nothing and comes with a written quote
              you can actually read. Most people book the repair on the spot — but plenty ride off
              to think about it. Both are fine.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="flex flex-col gap-4">
              <BtnPrimary to="/booking?service=inspection">
                BOOK A FREE INSPECTION
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </BtnPrimary>
              <a
                href={SHOP.phoneHref}
                className="flex items-center justify-center gap-3 font-mono text-sm tracking-[0.14em] text-bone-dim transition-colors hover:text-blaze-400"
              >
                <Phone className="h-4 w-4 text-blaze-500" /> OR CALL {SHOP.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
