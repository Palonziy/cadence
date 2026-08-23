export const SHOP = {
  name: "Cadence Bike Repair Co.",
  short: "CADENCE",
  address: "2916 Lyndale Ave S",
  city: "Minneapolis, MN 55408",
  corner: "Lyndale & 29th — one block off the Midtown Greenway",
  phone: "(612) 555-0148",
  phoneHref: "tel:+16125550148",
  email: "frontdesk@cadencebike.mn",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=2916+Lyndale+Ave+S+Minneapolis+MN+55408",
};

export type Service = {
  id: string;
  name: string;
  category: Category;
  price: number;
  priceNote?: string;
  duration: string;
  blurb: string;
  includes: string[];
  popular?: boolean;
};

export type Category = "Tune-ups" | "Wheels & Tires" | "Brakes" | "Drivetrain" | "E-Bike" | "Seasonal";

export const CATEGORIES: Category[] = ["Tune-ups", "Wheels & Tires", "Brakes", "Drivetrain", "E-Bike", "Seasonal"];

export const SERVICES: Service[] = [
  {
    id: "basic-tune",
    name: "Basic Tune-Up",
    category: "Tune-ups",
    price: 89,
    duration: "2–3 days",
    blurb: "The commuter standard. Safe, quiet, shifting right.",
    includes: ["Full safety inspection", "Brake & shift adjustment", "Torque check on every bolt", "Tire pressure to spec", "Test ride by a mechanic"],
    popular: true,
  },
  {
    id: "complete-tune",
    name: "Complete Tune-Up",
    category: "Tune-ups",
    price: 149,
    duration: "3–4 days",
    blurb: "Everything in Basic, plus the parts that make miles feel easy.",
    includes: ["Everything in Basic", "Both wheels trued", "Drivetrain deep-clean & lube", "Hub, BB & headset bearing check", "New cables & housing (parts extra)", "Full wash & degrease"],
    popular: true,
  },
  {
    id: "overhaul",
    name: "Full Overhaul",
    category: "Tune-ups",
    price: 289,
    duration: "5–6 days",
    blurb: "Stripped to the frame and rebuilt like it just left the box.",
    includes: ["Complete strip-down to bare frame", "All bearings serviced or replaced", "New cables & housing installed", "Wheels re-tensioned & stress-relieved", "Drivetrain ultrasonic clean", "Frame polish + protection tape"],
  },
  {
    id: "flat-fix",
    name: "Flat Fix",
    category: "Wheels & Tires",
    price: 18,
    priceNote: "+ tube",
    duration: "Same day",
    blurb: "In before lunch, rolling before your next meeting.",
    includes: ["New tube installed", "Tire & rim bed inspected for cause", "Pressure set to spec"],
    popular: true,
  },
  {
    id: "wheel-true",
    name: "Wheel True",
    category: "Wheels & Tires",
    price: 28,
    duration: "1–2 days",
    blurb: "Out-of-round wheels kill momentum. We bring them back.",
    includes: ["Lateral & radial truing", "Spoke tension balanced", "Bearing play checked"],
  },
  {
    id: "tubeless",
    name: "Tubeless Setup",
    category: "Wheels & Tires",
    price: 40,
    priceNote: "per wheel",
    duration: "1–2 days",
    blurb: "Fewer flats, lower pressure, smoother Greenway miles.",
    includes: ["Tire seated & sealed", "Fresh sealant injected", "Valve core replaced", "Pressure dialed for your weight"],
  },
  {
    id: "wheel-build",
    name: "Custom Wheel Build",
    category: "Wheels & Tires",
    price: 95,
    priceNote: "+ parts",
    duration: "4–5 days",
    blurb: "Hand-built wheels that outlive three factory sets.",
    includes: ["Built to your hub, rim & spoke", "Lacing pattern to your riding", "Tension-metered & stress-relieved", "Round to within 0.3 mm"],
  },
  {
    id: "brake-service",
    name: "Brake Service",
    category: "Brakes",
    price: 30,
    priceNote: "per end",
    duration: "1–2 days",
    blurb: "Stop like you mean it, in rain or January slush.",
    includes: ["Pads replaced or re-bedded", "Rotor / rim braking surface cleaned", "Lever feel & bite point adjusted"],
    popular: true,
  },
  {
    id: "brake-bleed",
    name: "Hydraulic Brake Bleed",
    category: "Brakes",
    price: 55,
    priceNote: "per brake",
    duration: "1–2 days",
    blurb: "Spongy lever? Air out, fluid in, confidence back.",
    includes: ["Full fluid flush & bleed", "Caliper pistons re-centered", "Lever reach adjusted"],
  },
  {
    id: "chain-replace",
    name: "Chain Replacement",
    category: "Drivetrain",
    price: 22,
    priceNote: "+ chain",
    duration: "Same day",
    blurb: "A fresh chain is the cheapest horsepower you'll buy.",
    includes: ["Chain sized & fitted", "Shifting re-indexed", "Drivetrain wiped down"],
  },
  {
    id: "drivetrain-clean",
    name: "Drivetrain Deep Clean",
    category: "Drivetrain",
    price: 25,
    duration: "Same day",
    blurb: "Salt grit is sandpaper. We get it all out.",
    includes: ["Cassette & chainrings degreased", "Derailleurs cleaned & lubed", "Shifting indexed"],
  },
  {
    id: "bb-service",
    name: "Bottom Bracket Service",
    category: "Drivetrain",
    price: 45,
    duration: "2–3 days",
    blurb: "That creak under load? It lives here.",
    includes: ["BB removed, serviced or replaced", "Crank torqued to spec", "Chainline verified"],
  },
  {
    id: "ebike-diag",
    name: "E-Bike Diagnostic",
    category: "E-Bike",
    price: 60,
    duration: "1–2 days",
    blurb: "OEM-level readout before anyone guesses at your battery.",
    includes: ["OEM software scan — Bosch / Shimano / Brose", "Battery health report in writing", "Error-code trace & quote"],
    popular: true,
  },
  {
    id: "ebike-service",
    name: "E-Bike Complete Service",
    category: "E-Bike",
    price: 179,
    duration: "3–4 days",
    blurb: "Complete tune scope plus everything electric.",
    includes: ["Everything in Complete Tune-Up", "Motor mount & torque check", "Firmware updated", "Battery contacts cleaned & treated"],
  },
  {
    id: "winter-prep",
    name: "Winter Prep Package",
    category: "Seasonal",
    price: 119,
    duration: "3–4 days",
    blurb: "For the ones who ride through November. Respect.",
    includes: ["Complete tune-up scope", "Wet-weather lube throughout", "Fender & rack hardware check", "Studded tire install (tires extra)"],
    popular: true,
  },
  {
    id: "spring-prep",
    name: "Spring Un-Mothball",
    category: "Seasonal",
    price: 99,
    duration: "3–4 days",
    blurb: "Garage winter ends here. Salt-corrosion detail included.",
    includes: ["Complete tune-up scope", "Salt & corrosion detail", "Bearings re-greased where needed"],
  },
  {
    id: "inspection",
    name: "Frame & Safety Inspection",
    category: "Seasonal",
    price: 0,
    duration: "~10 min",
    blurb: "Not sure what's wrong? Bring it in. Looking is free.",
    includes: ["Written condition report", "Plain-English repair quote", "No obligation, no upsell"],
  },
  {
    id: "box-ship",
    name: "Box & Ship Prep",
    category: "Seasonal",
    price: 75,
    duration: "Same day",
    blurb: "Flying with the bike? We pack it airline-safe.",
    includes: ["Pro bike box, foam & ties", "Pedals off, bars turned, seat dropped", "Ready for airline or carrier pickup"],
  },
];

export const COMBOS = [
  {
    id: "commuter-annual",
    name: "The Commuter Annual",
    contents: "Complete Tune-Up + brake pads fitted at both ends",
    price: 179,
    save: 30,
    tag: "MOST BOOKED",
  },
  {
    id: "greenway-rescue",
    name: "Greenway Rescue",
    contents: "Flat fix + wheel true — the two most-common stops on the trail",
    price: 42,
    save: 4,
    tag: "SAME DAY",
  },
  {
    id: "all-weather",
    name: "All-Weather Commuter",
    contents: "Winter Prep Package + fender install labor, front & rear",
    price: 149,
    save: 20,
    tag: "OCT–DEC",
  },
];

export const QUICK_SERVICES = ["flat-fix", "brake-service", "wheel-true", "drivetrain-clean", "basic-tune", "ebike-diag"];

export const HOURS: { day: string; label: string }[] = [
  { day: "Monday", label: "8:00 AM – 6:00 PM" },
  { day: "Tuesday", label: "8:00 AM – 6:00 PM" },
  { day: "Wednesday", label: "8:00 AM – 6:00 PM" },
  { day: "Thursday", label: "8:00 AM – 6:00 PM" },
  { day: "Friday", label: "8:00 AM – 6:00 PM" },
  { day: "Saturday", label: "9:00 AM – 4:00 PM" },
  { day: "Sunday", label: "CLOSED — RIDE DAY" },
];

export const TESTIMONIALS = [
  {
    quote: "Dropped it off Monday at lunch, text Tuesday night, riding Wednesday. My Greenway commute didn't miss a single day.",
    name: "Dana K.",
    detail: "Commutes the Midtown Greenway, daily",
  },
  {
    quote: "They quoted $140 and the bill was $132. First shop in this city that has ever come in under.",
    name: "Marcus T.",
    detail: "Uptown · steel commuter",
  },
  {
    quote: "My cargo bike hauls two kids to daycare. Cadence turns it around in two days, every single time. I plan my week around it.",
    name: "Priya S.",
    detail: "Powderhorn · cargo bike, rain or shine",
  },
];

export const STATS: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 12480, suffix: "+", label: "repairs logged since 2011" },
  { value: 3.1, suffix: " days", label: "average turnaround, last 90 days", decimals: 1 },
  { value: 4.9, suffix: "★", label: "across 640 Google reviews", decimals: 1 },
  { value: 6, suffix: "", label: "mechanics, zero service writers" },
];

export const FAQS = [
  {
    q: "Do I need an appointment, or can I just walk in?",
    a: "Walk-ins are welcome during open hours — but a booked slot skips the intake line and reserves your spot on the stand. In winter and during the spring rush, booked slots are almost always faster.",
  },
  {
    q: "How accurate is the lead time on the homepage?",
    a: "We update it every morning at 8 AM based on the stand queue. About 9 of 10 bikes finish inside the posted window. If something surprises us mid-repair, we call before touching it.",
  },
  {
    q: "Do you charge for estimates?",
    a: "No. Inspections and quotes are free, always. If the repair will run more than $25 beyond what you booked, we call for approval before proceeding.",
  },
  {
    q: "Can I wait while you fix it?",
    a: "For same-day jobs like flat fixes and chain swaps, usually yes — there's coffee and a bench out front. Tune-ups go on the stand queue, so those are drop-off and pickup.",
  },
  {
    q: "What e-bike systems do you work on?",
    a: "Bosch, Shimano STEPS, Brose and Fazua, with OEM diagnostic software. For hub-motor brands we handle the mechanical side and most electrical faults. Battery internals go back to the manufacturer — no exceptions.",
  },
  {
    q: "Do you warranty your work?",
    a: "90 days on all labor, no fine print. If a repair we did comes loose or comes back, so does the bike — free.",
  },
];

export const TICKER = [
  "SAME-WEEK TURNAROUND",
  "FLAT-RATE PRICING",
  "FREE ESTIMATES",
  "E-BIKE CERTIFIED",
  "OPEN 6 DAYS",
  "EST. 2011 — MINNEAPOLIS",
  "BOOKED SLOTS SKIP THE LINE",
  "90-DAY LABOR WARRANTY",
];
