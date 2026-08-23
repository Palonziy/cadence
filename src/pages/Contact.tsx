import { useState } from "react";
import { BtnPrimary, Reveal, SectionHead, usePageTitle } from "../components/Bits";
import { ArrowRight, Mail, Phone, Pin } from "../components/Icons";
import { FAQS, HOURS, SHOP } from "../data";
import { hoursTodayIndex } from "../lib/shop";

function Header() {
  return (
    <section className="border-b border-coal-700 bg-grid">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.28em] text-blaze-500">CONTACT</p>
          <h1 className="mt-4 font-display leading-[0.88] tracking-wide text-bone">
            <span className="block text-7xl sm:text-8xl lg:text-[7rem]">FIND THE SHOP.</span>
            <span className="block text-4xl text-bone-dim sm:text-5xl lg:text-6xl">
              OR DON'T — WE'LL COME TO THE PHONE.
            </span>
          </h1>
        </Reveal>
      </div>
    </section>
  );
}

function MapSketch() {
  return (
    <div className="relative overflow-hidden border border-coal-600 bg-coal-900">
      <svg viewBox="0 0 480 420" className="w-full" role="img" aria-label="Stylized map: Cadence at Lyndale Ave S and the Midtown Greenway, one block north of the trail">
        {/* blocks */}
        <g className="fill-coal-800">
          <rect x="0" y="0" width="140" height="110" />
          <rect x="160" y="0" width="150" height="110" />
          <rect x="330" y="0" width="150" height="110" />
          <rect x="0" y="130" width="140" height="140" />
          <rect x="160" y="130" width="150" height="140" />
          <rect x="330" y="130" width="150" height="140" />
          <rect x="0" y="330" width="140" height="90" />
          <rect x="160" y="330" width="150" height="90" />
          <rect x="330" y="330" width="150" height="90" />
        </g>
        {/* streets */}
        <g className="stroke-coal-700" fill="none" strokeWidth="2">
          <line x1="150" y1="0" x2="150" y2="420" strokeWidth="18" />
          <line x1="320" y1="0" x2="320" y2="420" strokeWidth="12" />
          <line x1="0" y1="120" x2="480" y2="120" strokeWidth="16" />
          <line x1="0" y1="285" x2="480" y2="285" strokeWidth="8" />
        </g>
        {/* the greenway */}
        <line x1="0" y1="300" x2="480" y2="300" className="stroke-blaze-500" strokeWidth="10" opacity="0.9" />
        <line x1="0" y1="300" x2="480" y2="300" className="stroke-char" strokeWidth="2" strokeDasharray="14 10" />
        {/* labels */}
        <g fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="3" className="fill-bone-faint">
          <text x="138" y="60" transform="rotate(90 138 60)">LYNDALE AVE S</text>
          <text x="310" y="210" transform="rotate(90 310 210)">BLAISDELL AVE</text>
          <text x="18" y="110">W LAKE ST</text>
          <text x="330" y="292" className="fill-blaze-400">MIDTOWN GREENWAY →</text>
          <text x="18" y="352" fontSize="10">W 29TH ST</text>
        </g>
        {/* marker */}
        <g transform="translate(150 285)">
          <circle r="26" className="fill-blaze-500" opacity="0.15">
            <animate attributeName="r" values="14;30;14" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.25;0;0.25" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <rect x="-7" y="-7" width="14" height="14" className="fill-blaze-500" transform="rotate(45)" />
          <circle r="3" className="fill-char" />
        </g>
        <g fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="2">
          <rect x="166" y="238" width="158" height="26" className="fill-coal-950 stroke-coal-600" />
          <text x="176" y="255" className="fill-bone">CADENCE · №2916</text>
        </g>
      </svg>
      <a
        href={SHOP.mapsHref}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center justify-between border-t border-coal-600 px-5 py-4 font-mono text-[11px] tracking-[0.2em] text-bone-dim transition-colors hover:text-blaze-400"
      >
        OPEN IN GOOGLE MAPS
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </a>
    </div>
  );
}

function InfoColumn() {
  const todayIdx = hoursTodayIndex();
  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-[11px] tracking-[0.28em] text-bone-faint">ADDRESS</p>
        <p className="mt-3 font-display text-4xl tracking-wide text-bone">
          {SHOP.address.toUpperCase()}
          <span className="block text-2xl text-bone-dim">{SHOP.city.toUpperCase()}</span>
        </p>
        <p className="mt-2 text-sm text-bone-faint">{SHOP.corner}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={SHOP.phoneHref}
          className="group border border-coal-600 px-5 py-4 transition-all duration-200 hover:border-blaze-500 hover:-translate-y-0.5"
        >
          <Phone className="h-5 w-5 text-blaze-500" />
          <p className="mt-3 font-mono text-sm text-bone group-hover:text-blaze-400">{SHOP.phone}</p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-bone-faint">A MECHANIC ANSWERS</p>
        </a>
        <a
          href={`mailto:${SHOP.email}`}
          className="group border border-coal-600 px-5 py-4 transition-all duration-200 hover:border-blaze-500 hover:-translate-y-0.5"
        >
          <Mail className="h-5 w-5 text-blaze-500" />
          <p className="mt-3 break-all font-mono text-sm text-bone group-hover:text-blaze-400">{SHOP.email}</p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-bone-faint">QUOTES WITHIN A DAY</p>
        </a>
      </div>

      <div>
        <p className="font-mono text-[11px] tracking-[0.28em] text-bone-faint">SHOP HOURS</p>
        <ul className="mt-3 border-t-2 border-coal-600">
          {HOURS.map((h, i) => (
            <li
              key={h.day}
              className={`flex items-center justify-between gap-4 border-b border-coal-700 py-2.5 font-mono text-[12px] tracking-wide transition-colors ${
                i === todayIdx ? "bg-coal-850 px-3 text-blaze-400" : "text-bone-dim"
              }`}
            >
              <span className="flex items-center gap-3">
                {i === todayIdx && <span className="h-1.5 w-1.5 animate-blink bg-blaze-500" />}
                {h.day.toUpperCase()}
              </span>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-l-2 border-blaze-500 pl-5">
        <p className="font-mono text-[11px] tracking-[0.28em] text-blaze-500">GETTING HERE</p>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed text-bone-dim">
          <li>
            <strong className="font-semibold text-bone">By bike —</strong> one block north of the
            Midtown Greenway at Lyndale. Racks out front, covered corral for cargo bikes.
          </li>
          <li>
            <strong className="font-semibold text-bone">By bus —</strong> Route 21 stops at Lyndale
            & 29th, thirty seconds from the door.
          </li>
          <li>
            <strong className="font-semibold text-bone">By car —</strong> free 2-hour street parking
            on 29th; the lot behind the building opens up after 5 PM.
          </li>
        </ul>
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHead
        index="02"
        kicker="ASKED AT THE COUNTER"
        title="QUICK ANSWERS"
        right={
          <p className="max-w-xs text-sm leading-relaxed text-bone-faint">
            Anything else — call. Front-desk questions get answered between bikes, usually within a
            ring or two.
          </p>
        }
      />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 50}>
                <div className="border-b border-coal-700">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className={`font-mono text-xs ${isOpen ? "text-blaze-500" : "text-bone-faint"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-2xl tracking-wide transition-colors sm:text-3xl ${
                          isOpen ? "text-blaze-400" : "text-bone group-hover:text-blaze-400"
                        }`}
                      >
                        {f.q.toUpperCase()}
                      </span>
                    </span>
                    <span
                      className={`relative h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      <span className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-blaze-500" />
                      <span className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-blaze-500" />
                    </span>
                  </button>
                  <div
                    className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="max-w-2xl pb-6 pl-[3.4rem] leading-relaxed text-bone-dim">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={200} className="lg:col-span-4">
          <div className="sticky top-32 border border-coal-600 bg-coal-850 p-8">
            <Pin className="h-6 w-6 text-blaze-500" />
            <h3 className="mt-4 font-display text-4xl tracking-wide text-bone">
              STILL STUCK? ROLL IN.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">
              The counter is staffed the whole time we're open. Bring the bike, the noise, and your
              best impression of it — mechanics speak creak fluently.
            </p>
            <BtnPrimary to="/booking" className="mt-6 w-full justify-center">
              BOOK A SLOT
            </BtnPrimary>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Contact() {
  usePageTitle("Contact");
  return (
    <>
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <InfoColumn />
          </Reveal>
          <Reveal delay={150}>
            <MapSketch />
            <p className="mt-4 font-mono text-[11px] leading-relaxed tracking-[0.16em] text-bone-faint">
              LOOK FOR THE ORANGE AWNING AND THE LINE OF BIKES ON THE STAND. IF THE DOOR'S PROPPED,
              WE'RE OPEN.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="border-t border-coal-700">
        <Faq />
      </section>
    </>
  );
}
