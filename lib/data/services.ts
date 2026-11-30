import type { ServiceSlug } from "@/lib/service-slugs";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  /** Used as the H1 and on cards. */
  headline: string;
  /** One-liner for cards and meta descriptions. */
  summary: string;
  /** Long-form paragraphs for the service detail page. */
  description: string[];
  /** Icon name from lucide-react, resolved in `components/icon-map.tsx`. */
  icon:
    | "sparkles"
    | "droplets"
    | "wrench"
    | "snowflake"
    | "gauge"
    | "shield-check";
  image: { src: string; alt: string; width: number; height: number };
  features: string[];
  includes: string[];
  bestFor: string;
  recommendedInterval: string;
  popular?: boolean;
  faqs: ServiceFaq[];
}

/**
 * Service catalogue. Prices are intentionally described as "from" ranges that
 * the owner can confirm on site — update `priceNote` values once finalised.
 */
export const services: Service[] = [
  {
    slug: "chemical-wash",
    name: "Chemical Wash",
    shortName: "Chemical wash",
    headline: "Deep chemical wash for air-cond units that stopped cooling",
    summary:
      "A full dismantle-and-wash that strips years of dirt, mould and biofilm from the coil, blower and tray — restoring airflow and cold air.",
    description: [
      "Chemical wash is the deep-clean option. We dismantle the indoor unit, protect your wall and floor, then wash the evaporator coil, blower wheel, drain tray and filters with an approved coil cleaner that is safe for aluminium fins.",
      "Most units in the Klang Valley pick up mould and oily dust within 18–24 months. A chemical wash removes the build-up normal cleaning cannot reach, which restores cooling performance, lowers electricity use and stops the musty smell that comes from a dirty coil.",
      "Every wash ends with a drain flush, a gas-pressure check and a wet-vacuum test of the blower so we can prove airflow is back where it should be before we leave.",
    ],
    icon: "droplets",
    image: {
      src: "/images/chemical-wash.jpg",
      alt: "Technician performing a chemical wash on a wall-mounted split air-conditioning unit",
      width: 1312,
      height: 816,
    },
    features: [
      "Full dismantle of the indoor unit",
      "Coil-safe chemical cleaner",
      "Drainage flush and mould treatment",
    ],
    includes: [
      "Wall and floor protection with drop cloths",
      "Evaporator coil, blower wheel and filter wash",
      "Drain pan and drain pipe flush",
      "Gas pressure check and temperature test",
      "Outdoor condenser rinse (where accessible)",
      "Clean-up and post-service report",
    ],
    bestFor:
      "Units that are 1–2 years old, running warm, dripping water or smelling musty.",
    recommendedInterval: "Every 12–18 months",
    popular: true,
    faqs: [
      {
        question: "How long does a chemical wash take?",
        answer:
          "About 60–90 minutes per indoor unit, plus set-up. Wall-mounted units are quickest; cassette or ceiling units need a little longer because of the extra panels and drainage runs.",
      },
      {
        question: "Will chemical washing damage my unit?",
        answer:
          "Not when it is done properly. We use an aluminium-safe coil cleaner, rinse thoroughly and never leave chemical residue on the coil. We also cover your wall and floor before a single screw is removed.",
      },
      {
        question: "Do I need a chemical wash or just a normal service?",
        answer:
          "If your unit is still cooling well and looks clean, a normal service is enough. If airflow is weak, water drips or the air smells musty, the coil almost certainly needs a chemical wash. Send us a photo on WhatsApp and we will advise honestly.",
      },
    ],
  },
  {
    slug: "normal-service",
    name: "Normal Service",
    shortName: "Normal service",
    headline: "Routine air-cond service that keeps your unit efficient",
    summary:
      "Filters cleaned, coil and blower rinsed, drainage cleared and refrigerant pressure checked — the maintenance rhythm that prevents breakdowns.",
    description: [
      "Normal service is the routine check-up for your indoor and outdoor units. We remove and wash the filters, rinse the accessible parts of the coil and blower, clear the drain line and confirm the unit is maintaining target temperature.",
      "Done every six months, a normal service keeps airflow strong, prevents water leaks and catches small problems — worn capacitors, weak gas pressure, a failing fan motor — before they become breakdowns during a heatwave.",
      "It is an affordable way to protect a unit that is already clean enough that a full chemical wash would be unnecessary.",
    ],
    icon: "sparkles",
    image: {
      src: "/images/hero-technician.jpg",
      alt: "Al Fazal technician servicing a wall-mounted air-conditioner in a Malaysian living room",
      width: 1312,
      height: 816,
    },
    features: ["Filters washed", "Drain line cleared", "Pressure and performance check"],
    includes: [
      "Filter removal, washing and reinstalling",
      "Coil and blower rinse",
      "Drain pipe clearing and leak check",
      "Refrigerant pressure check",
      "Thermostat and remote calibration",
      "Advice on the next service interval",
    ],
    bestFor: "Units under two years old and any unit serviced within the last year.",
    recommendedInterval: "Every 6 months",
    faqs: [
      {
        question: "What is the difference between a normal service and a chemical wash?",
        answer:
          "A normal service cleans what you can reach without dismantling the unit. A chemical wash dismantles the indoor unit and deep-cleans the coil. Normal service maintains a clean unit; chemical wash rescues a neglected one.",
      },
      {
        question: "How often should I service my air-cond in Malaysia?",
        answer:
          "Every six months is the standard recommendation for Klang Valley homes because of the humidity and dust levels. Commercial units in busy shopfronts may need quarterly attention.",
      },
    ],
  },
  {
    slug: "installation",
    name: "Air-Cond Installation",
    shortName: "Installation",
    headline: "New air-cond installation and relocation, done to spec",
    summary:
      "Correct unit sizing, clean pipe runs, proper vacuuming and tidy brackets — installation done right the first time, for split and multi-split systems.",
    description: [
      "More than half the air-cond problems we repair started with a rushed installation. Short pipe runs, missing vacuuming and vertical drainage mistakes all show up six months later as leaks, noise or lost cooling power.",
      "We install split, multi-split and cassette units for homes, offices and shops. That includes an on-site survey to size the unit for the room, proper bracket and piping runs, nitrogen pressure testing, vacuuming and a commissioning test with you watching the temperature drop.",
      "Relocation is also available if you are moving home or office inside the Klang Valley — we dismantle, transport and reinstall your existing unit.",
    ],
    icon: "wrench",
    image: {
      src: "/images/team-van.jpg",
      alt: "Al Fazal Air Care technicians beside their service van at a Klang Valley property",
      width: 1312,
      height: 816,
    },
    features: [
      "Free sizing and placement survey",
      "Copper piping and bracket works",
      "Vacuum, pressure test and commissioning",
    ],
    includes: [
      "On-site survey and capacity recommendation",
      "Indoor and outdoor bracket installation",
      "Copper pipe run, insulation and drain piping",
      "Nitrogen pressure test and vacuuming",
      "Electrical connection to an existing isolator",
      "Commissioning test and handover briefing",
    ],
    bestFor: "Newly renovated homes, shop lot fit-outs and unit upgrades or replacements.",
    recommendedInterval: "As needed — one-off project",
    faqs: [
      {
        question: "Which air-cond horsepower do I need for my room?",
        answer:
          "As a rule of thumb, a bedroom around 120–150 sq ft suits 1.0 HP, 150–250 sq ft suits 1.5 HP and living areas above 300 sq ft usually need 2.0 HP or more. Ceiling height, glass area and sun exposure all matter, so we confirm the sizing during the free survey.",
      },
      {
        question: "Can you install a unit I bought myself?",
        answer:
          "Yes. We install customer-supplied units and give you a written workmanship warranty on the installation itself.",
      },
      {
        question: "How long does a standard split-unit installation take?",
        answer:
          "A straightforward single-unit installation takes around three to four hours once the survey and materials are settled.",
      },
    ],
  },
  {
    slug: "repair",
    name: "Repair & Troubleshooting",
    shortName: "Repair",
    headline: "Air-cond repair with honest diagnosis, not guesswork",
    summary:
      "Not cooling, leaking water, noisy or tripping the breaker? We diagnose the actual fault with test equipment before quoting any repair.",
    description: [
      "We diagnose first and quote second. Our technicians carry gauges, clamp meters and leak detectors, so we can confirm whether the problem is gas pressure, a capacitor, a PCB, a sensor, a blocked drain or simply a dirty coil — before you are told what to pay.",
      "If a part needs replacing, we tell you the part, the price and the expected lifespan. If a repair is not worth the money, we will say so and lay out your options calmly.",
      "Most common faults — water leaks, weak cooling, strange smells, error codes and outdoor fan failures — are resolved in a single visit.",
    ],
    icon: "gauge",
    image: {
      src: "/images/team-van.jpg",
      alt: "Air-cond repair specialists from Al Fazal Air Care on site",
      width: 1312,
      height: 816,
    },
    features: [
      "Electrical and gas pressure diagnostics",
      "Common spare parts carried in the van",
      "Clear quote before any repair begins",
    ],
    includes: [
      "Guided fault-finding and performance test",
      "Capacitor, sensor, fan motor and PCB replacement",
      "Drain unblocking and leak sealing",
      "Noise and vibration troubleshooting",
      "Written quotation for parts and labour",
      "Follow-up call after the repair",
    ],
    bestFor: "Units that stopped cooling, leak water, make noise or trip the breaker.",
    recommendedInterval: "Call us as soon as symptoms appear",
    faqs: [
      {
        question: "Is there a diagnostic charge?",
        answer:
          "We quote the diagnostic visit transparently before we arrive, and it is waived when you proceed with the repair. You will never be surprised by a bill you did not agree to.",
      },
      {
        question: "Do you carry spare parts?",
        answer:
          "We carry the most common parts for major brands — capacitors, fan motors, sensors, drain hoses — in the van. Rarer parts such as PCBs are sourced for you, usually within one to three working days.",
      },
      {
        question: "My unit is old — repair or replace?",
        answer:
          "If the repair costs more than roughly a third of a comparable new unit, or the unit is over ten years old, replacement is usually more economical and far more efficient. We will give you both numbers so the decision is yours.",
      },
    ],
  },
  {
    slug: "gas-top-up",
    name: "Gas Top-Up & Piping",
    shortName: "Gas & piping",
    headline: "Refrigerant top-up, leak repair and new pipe runs",
    summary:
      "If your unit runs but never gets properly cold, gas is the usual suspect. We find the leak first, repair it, then recharge to the manufacturer's specification.",
    description: [
      "Refrigerant does not get used up — it escapes through a leak. That is why we pressure-test and leak-detect before topping up, and why we tell customers honestly when a simple top-up will only buy a few weeks.",
      "We handle R32, R410A and older R22 systems, repair flare connections and pipe joints, and can replace damaged pipe insulation or run entirely new copper piping for relocations and renovations.",
      "Every gas job finishes with a running-pressure and subcooling check, printed on your service note, so you can see the system holding steady.",
    ],
    icon: "snowflake",
    image: {
      src: "/images/chemical-wash.jpg",
      alt: "Air-cond gas top-up and piping services in the Klang Valley",
      width: 1312,
      height: 816,
    },
    features: ["Leak detection first", "R32 / R410A recharge", "New copper pipe runs"],
    includes: [
      "Pressure test and electronic leak detection",
      "Leak repair or flare re-fitting",
      "Refrigerant recharge to spec",
      "Pipe insulation replacement",
      "New copper pipe runs for moves and renovations",
      "Running pressure and performance report",
    ],
    bestFor: "Units that blow air but never reach a cold temperature.",
    recommendedInterval: "Only when pressure drops or a leak is found",
    faqs: [
      {
        question: "How do I know if my air-cond needs gas?",
        answer:
          "Typical signs are weak cooling, the outdoor unit running constantly, or frost forming on the copper pipes. A gauge check tells us in minutes whether the pressure is actually low.",
      },
      {
        question: "Why does gas keep running out?",
        answer:
          "There is a leak somewhere in the circuit — usually a flare joint, a vibration crack or a corroded coil. Our job is to find it, repair it and prove the pressure holds afterwards.",
      },
      {
        question: "Which gas does my unit use?",
        answer:
          "Check the nameplate on the outdoor unit for R32, R410A or R22. If you are unsure, send a photo to our WhatsApp and we will confirm before the visit.",
      },
    ],
  },
  {
    slug: "maintenance-plan",
    name: "Maintenance Plan",
    shortName: "Maintenance",
    headline: "Scheduled maintenance for shops, offices and landlords",
    summary:
      "Quarterly servicing, priority response and fixed technician rates for businesses and property owners with multiple units.",
    description: [
      "If you manage a shop lot, office floor or a portfolio of rental units, reactive repairs are expensive and disruptive. A maintenance plan keeps every unit on a schedule and gives your tenants a number to call that answers quickly.",
      "We start with an audit of every unit — brand, capacity, age and condition — then build a service calendar around your opening hours. Each visit is documented with photos and a condition report.",
      "Plans include priority response, fixed labour rates and a discount on chemical washes.",
    ],
    icon: "shield-check",
    image: {
      src: "/images/team-van.jpg",
      alt: "Al Fazal Air Care maintenance team ready for scheduled commercial servicing",
      width: 1312,
      height: 816,
    },
    features: [
      "Asset register and service calendar",
      "Priority breakdown response",
      "Discounted chemical washes",
    ],
    includes: [
      "On-site unit audit and asset register",
      "Scheduled normal services (quarterly or as agreed)",
      "Photo-documented condition reports",
      "Priority booking for breakdowns",
      "Fixed labour rates for repairs",
      "One invoice per cycle, split by unit if needed",
    ],
    bestFor: "Shops, offices, clinics, cafés and landlords with two or more units.",
    recommendedInterval: "Quarterly, or tailored to your operating hours",
    faqs: [
      {
        question: "What is the minimum number of units for a plan?",
        answer:
          "Two units is enough. Plans are quoted per unit and per cycle, so a small shop and a fifty-unit office building both get a sensible arrangement.",
      },
      {
        question: "Can servicing happen outside business hours?",
        answer:
          "Yes. We schedule commercial visits before opening, after closing or on weekends so your customers and staff are not disturbed.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceWhatsAppMessage(service: Service): string {
  return `Hi Al Fazal Air Care, I'd like to book a ${service.shortName.toLowerCase()}. My area is:`;
}
