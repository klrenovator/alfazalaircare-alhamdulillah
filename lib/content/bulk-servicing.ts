import type { Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";

/**
 * Copy for the bulk servicing landing page.
 *
 * The figures here are never typed freehand: the page imports the rates from
 * `lib/pricing/bulk.ts` and these strings only describe them. Anything that
 * reads as a promise (warranty, hours, coverage) matches the rest of the site,
 * and nothing claims experience, certifications or customer numbers the owner
 * has not supplied.
 */

/**
 * One-line pointer to the mixed-fleet calculator, reused by the equipment-system
 * pages (wall, cassette) and the service-specific bulk pages (wash, routine).
 * Kept here rather than duplicated in two copy files so the three translations
 * cannot drift apart.
 */
export const mixedFleetLinkCopy: Record<Locale, { line: string; cta: string }> = {
  en: {
    line:
      "A job can mix wall units and cassettes: the band comes from the combined count, and each type is still priced from its own ladder.",
    cta: "Open the mixed-fleet calculator",
  },
  ms: {
    line:
      "Satu kerja boleh mencampurkan unit dinding dan cassette: lapisan ditentukan oleh jumlah kiraan, dan setiap jenis tetap dinilai dari tangganya sendiri.",
    cta: "Buka kalkulator armada bercampur",
  },
  zh: {
    line:
      "同一个工程可以同时有壁挂机和天花机：档位按合计台数，每种机型仍按自己的阶梯计价。",
    cta: "打开混合机型计算器",
  },
};

export interface BulkPageCopy {
  eyebrow: string;
  title: string;
  description: string;
  heroPrimary: string;
  heroSecondary: string;
  heroNote: string;
  heroFacts: string[];

  ladderEyebrow: string;
  ladderTitle: string;
  ladderBody: string;
  ladderQuantity: string;
  ladderPricing: string;
  ladderNormal: string;
  ladderWash: string;
  ladderRows: {
    standard: string;
    five: string;
    ten: string;
    bulk20: string;
    bulk50: string;
    custom: string;
  };
  ladderStandardValue: string;
  ladderFiveValue: string;
  ladderTenValue: string;
  ladderNote1: string;
  ladderNote2: string;
  ladderCapacityNote: string;

  cardsEyebrow: string;
  cardsTitle: string;
  cardsBody: string;
  cardCtaQuotation: string;
  cardCtaCorporate: string;
  cardCtaProject: string;
  cardCtaTeam: string;
  cardNormalLabel: string;
  cardWashLabel: string;
  cardPerUnit: string;
  cardBulkTag: string;
  cardCustomTag: string;
  cardsFootnote: string;
  cardsBasis: string;

  calculatorEyebrow: string;
  calculatorTitle: string;
  calculatorBody: string;
  calculatorUnits: string;
  calculatorCapacity: string;
  calculatorService: string;
  calculatorNormal: string;
  calculatorWash: string;
  calculatorPerUnit: string;
  calculatorTotal: string;
  calculatorTier: string;
  calculatorCustomTitle: string;
  calculatorCustomBody: string;
  calculatorNote: string;
  calculatorCta: string;

  /**
   * Mixed fleet (wall + cassette in one job). The band is set by the combined
   * count, each type keeps its own ladder, and from 100 units the answer is a
   * written quotation rather than a number.
   */
  mixed: {
    eyebrow: string;
    title: string;
    body: string;
    wall: string;
    cassette: string;
    units: string;
    band: string;
    perUnit: string;
    line: string;
    lineTotal: string;
    total: string;
    quotationTitle: string;
    quotationBody: string;
    note: string;
    cta: string;
    exampleTitle: string;
    exampleBody: string;
  };

  scopeEyebrow: string;
  scopeTitle: string;
  scopeBody: string;
  scopeIncluded: string;
  scopeIncludedItems: string[];
  scopeExcluded: string;
  scopeExcludedItems: string[];
  scopeEligibleTitle: string;
  scopeEligibleBody: string;

  segmentsEyebrow: string;
  segmentsTitle: string;
  segmentsBody: string;
  segments: { title: string; body: string }[];
  segmentsFootnote: string;

  processEyebrow: string;
  processTitle: string;
  processBody: string;
  processSteps: { title: string; body: string }[];

  coverageEyebrow: string;
  coverageTitle: string;
  coverageBody: string;
  coverageKl: string;
  coverageSelangor: string;
  coverageNote: string;

  formEyebrow: string;
  formTitle: string;
  formBody: string;
  formReassurance: string[];

  faqEyebrow: string;
  faqTitle: string;
  faqBody: string;

  relatedTitle: string;
  relatedLinks: { label: string; key: RouteKey }[];
}

const en: BulkPageCopy = {
  eyebrow: "Bulk servicing · 20 units and above",
  title: "Premium bulk aircond servicing for residential and commercial properties",
  description:
    "Planned air-cond maintenance for 20 units and above — condominiums, offices, shops, restaurants, factories and multi-branch businesses across Kuala Lumpur and Selangor. Published rates for 20–49, 50–99 and 100+ units — up to 25% off each band's own rate.",
  heroPrimary: "Get a bulk servicing quotation",
  heroSecondary: "Chat with our team on WhatsApp",
  heroNote:
    "Bulk rates start at 20 units. Below that, the standard rate and the usual 5% and 10% quantity discounts still apply, and the discount deepens at 50 and 100 units.",
  heroFacts: [
    "From 20 units",
    "Published rates at every tier, up to 25% off",
    "25% tier from 100 units",
    "Kuala Lumpur + Selangor",
  ],

  ladderEyebrow: "One ladder, no surprises",
  ladderTitle: "How quantity pricing works across the whole site",
  ladderBody:
    "Our quantity pricing is designed to give better value as the number of units grows. The same ladder runs on every approved wall-mounted capacity band: below 20 units a percentage discount applies to that band's standard rate, from 20 units the bulk rates take over, and the two never combine — a bulk rate is never discounted again on top.",
  ladderQuantity: "Number of units",
  ladderPricing: "Basis",
  ladderNormal: "Normal service",
  ladderWash: "Chemical wash",
  ladderRows: {
    standard: "1–4 units",
    five: "5–9 units",
    ten: "10–19 units",
    bulk20: "20–49 units",
    bulk50: "50–99 units",
    custom: "100+ units",
  },
  ladderStandardValue: "Standard rate",
  ladderFiveValue: "5% off standard",
  ladderTenValue: "10% off standard",
  ladderNote1:
    "The 5% and 10% discounts apply to the standard rate and are not cumulative with each other or with the bulk rates.",
  ladderNote2:
    "From 100 units the tier is 25% off each band's own rate. Site access, unit type, HP mix and schedule still move the final figure, so the job is confirmed in writing after we have seen the scope.",
  ladderCapacityNote:
    "Every approved wall-mounted band takes the same percentage off its own standard rate — 5% at 5–9 units, 10% at 10–19, 15% at 20–49, 20% at 50–99 and 25% from 100 units, rounded to the nearest ringgit. From 100 units the rate is published and the job is confirmed by written quotation.",

  cardsEyebrow: "Bulk rates",
  cardsTitle: "Five bands, two published rates",
  cardsBody:
    "Each published rate is per unit, for a standard wall-mounted unit in that capacity band, and covers one visit. Normal service and chemical wash are separate services with separate rates — never mixed into one figure.",
  cardCtaQuotation: "Request a quotation",
  cardCtaCorporate: "Request corporate quotation",
  cardCtaProject: "Discuss your project",
  cardCtaTeam: "Contact our team",
  cardNormalLabel: "Normal aircond service",
  cardWashLabel: "Chemical wash",
  cardPerUnit: "per unit",
  cardBulkTag: "Published bulk rate",
  cardCustomTag: "25% bulk rate",
  cardsFootnote:
    "Cassette and floor-standing units are priced from their own rows, because the work is longer, and we never apply a wall-mounted rate to a cassette job. Ducted and concealed systems, VRV and VRF are not work we take — there is no published row for them because we do not quote them.",
  cardsBasis:
    "Standard wall-mounted unit, one visit, price per unit, shown for each approved capacity band. Normal service and chemical wash are priced separately.",

  calculatorEyebrow: "Plan the budget",
  calculatorTitle: "Bulk servicing estimate",
  calculatorBody:
    "Pick the unit size, enter how many units and choose the service. The figure is the published per-unit rate for that band and that capacity, with no stacking and no rounding tricks.",
  calculatorUnits: "Number of units",
  calculatorCapacity: "Unit size",
  calculatorService: "Service",
  calculatorNormal: "Normal service",
  calculatorWash: "Chemical wash",
  calculatorPerUnit: "Per unit",
  calculatorTotal: "Indicative total",
  calculatorTier: "Band applied",
  calculatorCustomTitle: "Quotation required",
  calculatorCustomBody:
    "Above 99 units we quote in writing instead of publishing a figure. Send the details and we will come back with a written proposal.",
  calculatorNote:
    "Approved wall-mounted bands only: 1.0–1.5 HP, 2.0–2.5 HP and 3.0–3.5 HP. Cassettes and floor-standing units are quoted from their own rows once we know the exact mix. Ducted, concealed, VRV and VRF systems are outside what we service.",
  calculatorCta: "Request this quotation",

  mixed: {
    eyebrow: "Mixed fleet",
    title: "One building, more than one kind of unit",
    body:
      "Wall units and cassettes are priced on separate ladders and never averaged. Enter both: the counts are added together to find the band, while each type keeps its own rate.",
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
    units: "Units",
    band: "Capacity band",
    perUnit: "Per unit",
    line: "Line",
    lineTotal: "Line total",
    total: "Indicative total",
    quotationTitle: "25% off, confirmed in writing",
    quotationBody:
      "From 100 units the tier is 25% off each band's standard rate. Send the counts and the access details and the written quotation confirms the final figures line by line, type by type.",
    note:
      "The band is set by the combined count, because one mobilisation serves the whole job. Each type is still priced from its own ladder \u2014 a cassette is never quoted at a wall rate.",
    cta: "Request this quotation",
    exampleTitle: "Two worked examples",
    exampleBody:
      "The first is under 100 units, so every line has a published rate. The second crosses that line, and the answer stops being a number.",
  },

  scopeEyebrow: "Scope",
  scopeTitle: "What a bulk visit covers — and what it does not",
  scopeBody:
    "A bulk normal service is the same work as a single-unit service, repeated in sequence with one schedule, one crew and one invoice. Nothing is thinned out because the job is large.",
  scopeIncluded: "Included in a normal service",
  scopeIncludedItems: [
    "Filter removal and wash",
    "Blower wheel and casing clean",
    "Coil face clean and drain flush",
    "Drain pan clean and water test",
    "Gas pressure check (no top-up)",
    "Cooling and drainage test before we leave",
  ],
  scopeExcluded: "Not included — quoted separately",
  scopeExcludedItems: [
    "Chemical wash or overhaul (priced per unit, per service)",
    "Gas top-up, which only follows a leak check",
    "Parts, repairs and electrical works",
    "Lifting equipment, scaffolding or gondola access",
    "Making good after wall hacking or trunking changes",
  ],
  scopeEligibleTitle: "Which units qualify for the published bulk rate",
  scopeEligibleBody:
    "The 20–49 and 50–99 rates apply to every approved wall-mounted capacity band — 1.0–1.5 HP, 2.0–2.5 HP and 3.0–3.5 HP — each taking the same percentage off its own standard rate. Cassette and floor-standing units are priced from their own published rows. Ducted and concealed systems, VRV and VRF are not on the list at all, because they are not work we take. If a building mixes types, we price each type on its own line rather than averaging them.",

  segmentsEyebrow: "Who we work with",
  segmentsTitle: "Built for buildings, not one-off bookings",
  segmentsBody:
    "Bulk servicing exists because a building with 40 units is not 40 separate customers. It is one schedule, one access arrangement and one record of what was done in every room.",
  segments: [
    { title: "Condominium management", body: "Block-by-block scheduling, with access coordinated with the management office." },
    { title: "Apartment management", body: "Common-area and unit servicing planned around lift and parking restrictions." },
    { title: "Property management companies", body: "One supplier, one invoice and per-unit records for every building you manage." },
    { title: "Office buildings", body: "Servicing outside core hours so the work does not stop anyone working." },
    { title: "Corporate offices", body: "Scheduled maintenance with a written record suitable for facilities files." },
    { title: "Retail outlets", body: "Work planned around trading hours, including early-morning slots." },
    { title: "Restaurants and cafes", body: "Grease-heavy coils cleaned on a schedule that matches kitchen use." },
    { title: "Hotels and hospitality", body: "Room clusters serviced in phases so occupancy is never blocked." },
    { title: "Schools and institutions", body: "Holiday and weekend windows, with child-safe working areas." },
    { title: "Clinics and commercial facilities", body: "Quiet, contained work, with the room handed back cleaned and in use before we leave." },
    { title: "Factories and industrial sites", body: "Production-area units scheduled around shift patterns and permits." },
    { title: "Warehouses", body: "High-mounted and hard-to-reach units planned with the right access equipment." },
    { title: "Property developers", body: "Handover and defect-stage servicing for whole blocks." },
    { title: "Facility management companies", body: "Recurring cycles, one point of contact and consistent reporting." },
    { title: "Multi-branch businesses", body: "The same scope and rate applied branch by branch, on one schedule." },
    { title: "Landlords with portfolios", body: "Per-unit records that answer the deposit question at the end of a tenancy." },
  ],
  segmentsFootnote:
    "We do not claim partnerships with any organisation listed here. These are the types of property we are set up to serve.",

  processEyebrow: "How a bulk project runs",
  processTitle: "Five steps from enquiry to signed-off work",
  processBody:
    "Large jobs fail on coordination, not on cleaning. Every bulk project follows the same sequence so the building manager always knows what happens next.",
  processSteps: [
    {
      title: "Enquiry and scope",
      body: "Send the address, the number of units, the unit types and the service you need. A photo of a typical unit or the plant room helps more than a long description.",
    },
    {
      title: "Site check",
      body: "For 100 units and above, or any mixed or high-level installation, we look at access, lift booking rules, power points and working hours before pricing.",
    },
    {
      title: "Written quotation",
      body: "One document: units, type, service, rate, total, exclusions and the dates proposed. Nothing starts until you approve it in writing.",
    },
    {
      title: "Scheduled work",
      body: "We work in phases that match your building — by block, by floor, by outlet or by shift — and confirm each phase before it begins.",
    },
    {
      title: "Handover record",
      body: "Per-unit notes on what was done, what was found and what needs attention next, so the next cycle is planned from facts.",
    },
  ],

  coverageEyebrow: "Coverage",
  coverageTitle: "Kuala Lumpur and Selangor, confirmed at booking",
  coverageBody:
    "Bulk projects are scheduled by location and route. Tell us the postcode at enquiry stage and the date is confirmed against the area, not guessed.",
  coverageKl: "Kuala Lumpur",
  coverageSelangor: "Selangor",
  coverageNote:
    "Coverage is confirmed in writing for each project. A site outside the list is still worth asking about — we will say plainly whether we can hold the date.",

  formEyebrow: "Quotation",
  formTitle: "Request your bulk aircond servicing quotation",
  formBody:
    "The more of this you fill in, the more precise the first reply. Nothing is charged for a quotation and nothing is booked until you approve it.",
  formReassurance: [
    "Written quotation, no obligation",
    "One point of contact for the whole project",
    "Your details are used for this quotation only",
  ],

  faqEyebrow: "Questions",
  faqTitle: "Bulk servicing questions, answered plainly",
  faqBody:
    "The questions property managers, office administrators and business owners actually ask before a large job is approved.",

  relatedTitle: "Related pages",
  relatedLinks: [
    { label: "Full price list", key: "pricing" },
    { label: "Normal aircond servicing", key: "servicing" },
    { label: "Chemical wash", key: "chemicalWash" },
    { label: "Commercial aircond services", key: "commercial" },
    { label: "Maintenance contracts", key: "maintenance" },
    { label: "Service areas", key: "serviceAreas" },
    { label: "Contact us", key: "contact" },
    { label: "Commercial bulk programme", key: "commercialBulk" },
    { label: "Corporate maintenance", key: "corporateMaintenance" },
    { label: "Maintenance contract packages", key: "maintenanceContract" },
  ],
};

const ms: BulkPageCopy = {
  eyebrow: "Servis pukal · 20 unit ke atas",
  title: "Servis aircond pukal premium untuk kediaman dan premis komersial",
  description:
    "Penyelenggaraan aircond terancang untuk 20 unit ke atas — kondominium, pejabat, kedai, restoran, kilang dan perniagaan berbilang cawangan di Kuala Lumpur dan Selangor. Kadar diterbitkan untuk 20–49 dan 50–99 unit, sebut harga bertulis selepas itu.",
  heroPrimary: "Dapatkan sebut harga servis pukal",
  heroSecondary: "Sembang dengan pasukan kami di WhatsApp",
  heroNote:
    "Kadar pukal bermula pada 20 unit. Di bawahnya, kadar standard dan diskaun kuantiti 5% serta 10% yang biasa masih terpakai.",
  heroFacts: ["Dari 20 unit", "Kadar 20–49, 50–99 dan 100+ diterbitkan", "Diskaun sehingga 25%", "Kuala Lumpur + Selangor"],

  ladderEyebrow: "Satu tangga harga, tiada kejutan",
  ladderTitle: "Cara harga kuantiti berfungsi di seluruh laman ini",
  ladderBody:
    "Harga kuantiti kami direka supaya lebih banyak unit memberi nilai lebih baik. Tangga yang sama berjalan pada setiap jalur kapasiti unit dinding yang diluluskan: di bawah 20 unit, diskaun peratus dikenakan pada kadar standard jalur itu, dari 20 unit kadar pukal mengambil alih, dan kedua-duanya tidak pernah bergabung — kadar pukal tidak didiskaun lagi di atasnya.",
  ladderQuantity: "Bilangan unit",
  ladderPricing: "Asas",
  ladderNormal: "Servis biasa",
  ladderWash: "Cuci kimia",
  ladderRows: {
    standard: "1–4 unit",
    five: "5–9 unit",
    ten: "10–19 unit",
    bulk20: "20–49 unit",
    bulk50: "50–99 unit",
    custom: "100+ unit",
  },
  ladderStandardValue: "Kadar standard",
  ladderFiveValue: "5% kurang",
  ladderTenValue: "10% kurang",
  ladderNote1:
    "Diskaun 5% dan 10% dikenakan pada kadar standard dan tidak bertambah sesama sendiri atau dengan kadar pukal.",
  ladderNote2:
    "Dari 100 unit kami tidak menerbitkan angka tetap. Akses tapak, jenis unit, campuran HP dan jadual menentukan harga, jadi ia disebut secara bertulis selepas kami melihat skop.",
  ladderCapacityNote:
    "Setiap jalur unit dinding yang diluluskan mengambil peratusan yang sama daripada kadar standardnya sendiri — 5% pada 5–9 unit, 10% pada 10–19, 15% pada 20–49, 20% pada 50–99 dan 25% dari 100 unit, dibundarkan kepada ringgit terdekat. Dari 100 unit kadar itu diterbitkan dan kerja disahkan melalui sebut harga bertulis.",

  cardsEyebrow: "Kadar pukal",
  cardsTitle: "Lima jalur, dua kadar diterbitkan",
  cardsBody:
    "Setiap kadar yang diterbitkan adalah seunit, untuk unit dinding standard dalam jalur kapasiti itu, dan meliputi satu lawatan. Servis biasa dan cuci kimia ialah perkhidmatan berasingan dengan kadar berasingan — tidak sekali-kali dicampur menjadi satu angka.",
  cardCtaQuotation: "Minta sebut harga",
  cardCtaCorporate: "Minta sebut harga korporat",
  cardCtaProject: "Bincang projek anda",
  cardCtaTeam: "Hubungi pasukan kami",
  cardNormalLabel: "Servis aircond biasa",
  cardWashLabel: "Cuci kimia",
  cardPerUnit: "seunit",
  cardBulkTag: "Kadar pukal diterbitkan",
  cardCustomTag: "Kadar pukal 25%",
  cardsFootnote:
    "Unit cassette dan berdiri lantai dihargakan daripada barisnya sendiri, kerana kerjanya lebih lama, dan kami tidak sekali-kali mengenakan kadar unit dinding pada kerja cassette. Sistem ducted dan tersorok, VRV dan VRF bukan kerja yang kami ambil — tiada baris diterbitkan kerana kami tidak menyebutnya.",
  cardsBasis:
    "Unit dinding standard, satu lawatan, harga seunit, dipaparkan bagi setiap jalur kapasiti yang diluluskan. Servis biasa dan cuci kimia dihargakan berasingan.",

  calculatorEyebrow: "Rancang bajet",
  calculatorTitle: "Anggaran servis pukal",
  calculatorBody:
    "Pilih saiz unit, masukkan bilangan unit dan pilih perkhidmatan. Angka yang keluar ialah kadar seunit yang diterbitkan untuk jalur dan kapasiti itu, tanpa tambahan bertindih dan tanpa pembundaran tersembunyi.",
  calculatorUnits: "Bilangan unit",
  calculatorCapacity: "Saiz unit",
  calculatorService: "Perkhidmatan",
  calculatorNormal: "Servis biasa",
  calculatorWash: "Cuci kimia",
  calculatorPerUnit: "Seunit",
  calculatorTotal: "Jumlah indikatif",
  calculatorTier: "Jalur digunakan",
  calculatorCustomTitle: "Sebut harga diperlukan",
  calculatorCustomBody:
    "Melebihi 99 unit kami menyebut secara bertulis dan bukan menerbitkan angka. Hantar butiran dan kami akan kembali dengan cadangan bertulis.",
  calculatorNote:
    "Jalur unit dinding yang diluluskan sahaja: 1.0–1.5 HP, 2.0–2.5 HP dan 3.0–3.5 HP. Cassette dan berdiri lantai disebut daripada barisnya sendiri selepas kami tahu campuran sebenar. Sistem ducted, tersorok, VRV dan VRF di luar perkhidmatan kami.",
  calculatorCta: "Minta sebut harga ini",

  mixed: {
    eyebrow: "Armada bercampur",
    title: "Satu bangunan, lebih daripada satu jenis unit",
    body:
      "Unit dinding dan cassette dinilai pada tangga berasingan dan tidak pernah dipuratakan. Masukkan kedua-duanya: kiraan dijumlahkan untuk menentukan lapisan, sementara setiap jenis kekal dengan kadarnya sendiri.",
    wall: "Dinding",
    cassette: "Cassette siling",
    units: "Unit",
    band: "Jalur kapasiti",
    perUnit: "Seunit",
    line: "Baris",
    lineTotal: "Jumlah baris",
    total: "Jumlah indikatif",
    quotationTitle: "Diskaun 25%, disahkan secara bertulis",
    quotationBody:
      "Dari 100 unit, lapisan ialah 25% diskaun daripada kadar standard setiap kelas. Hantar kiraan dan butiran akses, dan sebut harga bertulis mengesahkan angka akhir baris demi baris, mengikut jenis.",
    note:
      "Lapisan ditentukan oleh jumlah kiraan kerana satu pengerahan menyelesaikan seluruh kerja. Setiap jenis tetap dinilai dari tangganya sendiri \u2014 cassette tidak pernah disebut pada kadar dinding.",
    cta: "Minta sebut harga ini",
    exampleTitle: "Dua contoh kiraan",
    exampleBody:
      "Yang pertama di bawah 100 unit, jadi setiap baris mempunyai kadar yang diterbitkan. Yang kedua melepasi garis itu, dan jawapannya bukan lagi satu angka.",
  },

  scopeEyebrow: "Skop",
  scopeTitle: "Apa yang diliputi lawatan pukal — dan apa yang tidak",
  scopeBody:
    "Servis biasa pukal ialah kerja yang sama seperti servis satu unit, diulang mengikut urutan dengan satu jadual, satu krew dan satu invois. Tiada apa yang dicairkan hanya kerana kerja itu besar.",
  scopeIncluded: "Termasuk dalam servis biasa",
  scopeIncludedItems: [
    "Buka dan cuci penapis",
    "Cuci roda blower dan selongsong",
    "Cuci permukaan gegelung dan kumbah saliran",
    "Cuci dulang saliran dan ujian air",
    "Semakan tekanan gas (tanpa tambah)",
    "Ujian penyejukan dan saliran sebelum beredar",
  ],
  scopeExcluded: "Tidak termasuk — disebut berasingan",
  scopeExcludedItems: [
    "Cuci kimia atau overhaul (seunit, mengikut perkhidmatan)",
    "Tambah gas, hanya selepas ujian kebocoran",
    "Alat ganti, pembaikan dan kerja elektrik",
    "Peralatan mengangkat, perancah atau akses gondola",
    "Kerja membaik pulih selepas tebuk dinding atau ubah trunking",
  ],
  scopeEligibleTitle: "Unit mana yang layak untuk kadar pukal yang diterbitkan",
  scopeEligibleBody:
    "Kadar 20–49 dan 50–99 terpakai untuk setiap jalur kapasiti unit dinding yang diluluskan — 1.0–1.5 HP, 2.0–2.5 HP dan 3.0–3.5 HP — masing-masing mengambil peratusan yang sama daripada kadar standardnya sendiri. Unit cassette dan berdiri lantai dihargakan daripada baris masing-masing, dan apa-apa di luar itu disebut selepas pemeriksaan. Sistem ducted dan tersorok, VRV dan VRF tidak ada dalam senarai, kerana ia bukan kerja yang kami ambil. Jika sesebuah bangunan mencampurkan jenis, kami menhargakan setiap jenis pada barisnya sendiri dan bukan mengambil purata.",

  segmentsEyebrow: "Siapa yang kami layani",
  segmentsTitle: "Dibina untuk bangunan, bukan tempahan sekali-sekala",
  segmentsBody:
    "Servis pukal wujud kerana bangunan dengan 40 unit bukanlah 40 pelanggan berasingan. Ia satu jadual, satu urusan akses dan satu rekod tentang apa yang dibuat di setiap bilik.",
  segments: [
    { title: "Pengurusan kondominium", body: "Penjadualan blok demi blok, dengan akses diselaraskan bersama pejabat pengurusan." },
    { title: "Pengurusan apartmen", body: "Servis kawasan awam dan unit dirancang mengikut kekangan lif dan parkir." },
    { title: "Syarikat pengurusan hartanah", body: "Satu pembekal, satu invois dan rekod setiap unit untuk setiap bangunan yang anda uruskan." },
    { title: "Bangunan pejabat", body: "Servis di luar waktu puncak supaya kerja tidak menghentikan sesiapa." },
    { title: "Pejabat korporat", body: "Penyelenggaraan berjadual dengan rekod bertulis sesuai untuk fail fasiliti." },
    { title: "Kedai runcit", body: "Kerja dirancang mengikut waktu perniagaan, termasuk slot awal pagi." },
    { title: "Restoran dan kafe", body: "Gegelung berminyak dicuci mengikut jadual yang padan dengan penggunaan dapur." },
    { title: "Hotel dan hospitaliti", body: "Kelompok bilik diservis berperingkat supaya kadar penghunian tidak terganggu." },
    { title: "Sekolah dan institusi", body: "Slot cuti dan hujung minggu, dengan kawasan kerja yang selamat untuk kanak-kanak." },
    { title: "Klinik dan fasiliti komersial", body: "Kerja tenang dan terkawal, bilik diserahkan semula dalam keadaan bersih sebelum kami beredar." },
    { title: "Kilang dan tapak industri", body: "Unit kawasan pengeluaran dijadualkan mengikut syif dan permit." },
    { title: "Gudang", body: "Unit dipasang tinggi dan sukar dicapai dirancang dengan peralatan akses yang betul." },
    { title: "Pemaju hartanah", body: "Servis peringkat serah kunci dan kecacatan untuk seluruh blok." },
    { title: "Syarikat pengurusan fasiliti", body: "Kitaran berulang, satu titik hubungan dan pelaporan yang konsisten." },
    { title: "Perniagaan berbilang cawangan", body: "Skop dan kadar yang sama digunakan cawangan demi cawangan, atas satu jadual." },
    { title: "Tuan tanah berportfolio", body: "Rekod setiap unit yang menjawab persoalan deposit pada akhir tenansi." },
  ],
  segmentsFootnote:
    "Kami tidak mendakwa mempunyai perkongsian dengan mana-mana organisasi yang disenaraikan di sini. Ini ialah jenis hartanah yang kami sedia untuk layani.",

  processEyebrow: "Cara projek pukal berjalan",
  processTitle: "Lima langkah dari pertanyaan ke kerja yang disahkan",
  processBody:
    "Kerja besar gagal pada penyelarasan, bukan pada cucian. Setiap projek pukal mengikut urutan yang sama supaya pengurus bangunan sentiasa tahu apa seterusnya.",
  processSteps: [
    {
      title: "Pertanyaan dan skop",
      body: "Hantar alamat, bilangan unit, jenis unit dan perkhidmatan yang diperlukan. Gambar satu unit biasa atau bilik mesin lebih membantu daripada penerangan panjang.",
    },
    {
      title: "Semakan tapak",
      body: "Untuk 100 unit ke atas, atau sebarang pemasangan bercampur atau tinggi, kami lihat akses, peraturan tempahan lif, titik kuasa dan waktu kerja sebelum menhargakan.",
    },
    {
      title: "Sebut harga bertulis",
      body: "Satu dokumen: unit, jenis, perkhidmatan, kadar, jumlah, pengecualian dan tarikh yang dicadangkan. Tiada kerja bermula sehingga anda meluluskannya secara bertulis.",
    },
    {
      title: "Kerja mengikut jadual",
      body: "Kami bekerja berperingkat mengikut bangunan anda — ikut blok, aras, cawangan atau syif — dan mengesahkan setiap fasa sebelum ia bermula.",
    },
    {
      title: "Rekod serahan",
      body: "Nota setiap unit tentang apa yang dibuat, apa yang ditemui dan apa yang perlu diberi perhatian seterusnya, supaya kitaran berikutnya dirancang berdasarkan fakta.",
    },
  ],

  coverageEyebrow: "Liputan",
  coverageTitle: "Kuala Lumpur dan Selangor, disahkan semasa tempahan",
  coverageBody:
    "Projek pukal dijadualkan mengikut lokasi dan laluan. Beritahu poskod semasa pertanyaan dan tarikh akan disahkan berdasarkan kawasan, bukan diagak.",
  coverageKl: "Kuala Lumpur",
  coverageSelangor: "Selangor",
  coverageNote:
    "Liputan disahkan secara bertulis untuk setiap projek. Tapak di luar senarai masih wajar ditanya — kami akan beritahu terus sama ada tarikh boleh dipegang.",

  formEyebrow: "Sebut harga",
  formTitle: "Minta sebut harga servis aircond pukal anda",
  formBody:
    "Lebih banyak yang anda isi, lebih tepat jawapan pertama. Tiada bayaran untuk sebut harga dan tiada tempahan dibuat sehingga anda meluluskannya.",
  formReassurance: [
    "Sebut harga bertulis, tiada kewajipan",
    "Satu titik hubungan untuk seluruh projek",
    "Maklumat anda digunakan untuk sebut harga ini sahaja",
  ],

  faqEyebrow: "Soalan",
  faqTitle: "Soalan servis pukal, dijawab terus",
  faqBody:
    "Soalan yang benar-benar ditanya oleh pengurus hartanah, pentadbir pejabat dan pemilik perniagaan sebelum kerja besar diluluskan.",

  relatedTitle: "Halaman berkaitan",
  relatedLinks: [
    { label: "Senarai harga penuh", key: "pricing" },
    { label: "Servis aircond biasa", key: "servicing" },
    { label: "Cuci kimia", key: "chemicalWash" },
    { label: "Perkhidmatan aircond komersial", key: "commercial" },
    { label: "Kontrak penyelenggaraan", key: "maintenance" },
    { label: "Kawasan servis", key: "serviceAreas" },
    { label: "Hubungi kami", key: "contact" },
    { label: "Program servis pukal komersial", key: "commercialBulk" },
    { label: "Penyelenggaraan korporat", key: "corporateMaintenance" },
    { label: "Pakej kontrak penyelenggaraan", key: "maintenanceContract" },
  ],
};

const zh: BulkPageCopy = {
  eyebrow: "批量保养 · 20 台起",
  title: "住宅与商业物业的优质批量空调保养",
  description:
    "为 20 台以上的空调提供计划性保养 —— 公寓、办公室、店铺、餐厅、工厂与多分店企业，覆盖吉隆坡与雪兰莪。20–49 台与 50–99 台公布单价，100 台以上提供书面报价。",
  heroPrimary: "索取批量保养报价",
  heroSecondary: "在 WhatsApp 与我们的团队对话",
  heroNote: "批量价格从 20 台起。低于 20 台仍按标准价与原有的 5%、10% 数量折扣计算。",
  heroFacts: ["20 台起", "公布 20–49、50–99 与 100 台以上单价", "最高 25% 折扣", "吉隆坡 + 雪兰莪"],

  ladderEyebrow: "一条价格阶梯，没有意外",
  ladderTitle: "全站统一的数量计价方式",
  ladderBody:
    "数量计价的设计是：台数越多，单价越低。同一条阶梯适用于每一个已核准的壁挂机匹数区间：20 台以下在该区间标准价上给百分比折扣，20 台起改用批量单价，两套机制不叠加 —— 批量价不会再打折。",
  ladderQuantity: "台数",
  ladderPricing: "计价基础",
  ladderNormal: "常规保养",
  ladderWash: "化学清洗",
  ladderRows: {
    standard: "1–4 台",
    five: "5–9 台",
    ten: "10–19 台",
    bulk20: "20–49 台",
    bulk50: "50–99 台",
    custom: "100 台以上",
  },
  ladderStandardValue: "标准价",
  ladderFiveValue: "标准价减 5%",
  ladderTenValue: "标准价减 10%",
  ladderNote1: "5% 与 10% 折扣只适用于标准价，两者之间不叠加，也不与批量价叠加。",
  ladderNote2:
    "100 台起为 25% 折扣，按各匹数段自身价格计算。进出条件、机型、匹数组合与工期仍会影响最终金额，因此看现场后以书面报价确认。",
  ladderCapacityNote:
    "每个已核准的壁挂机区间，都按自身标准价扣相同的百分比 —— 5–9 台 5%、10–19 台 10%、20–49 台 15%、50–99 台 20%、100 台起 25%，结果四舍五入到整令吉。100 台起单价照常公布，最终以书面报价确认。",

  cardsEyebrow: "批量单价",
  cardsTitle: "五个区间，两个公布单价",
  cardsBody:
    "每一档公布的单价均为每台、该匹数区间的标准壁挂机、含一次上门。常规保养与化学清洗是两项不同服务、两个不同单价 —— 不会混成一个数字。",
  cardCtaQuotation: "索取报价",
  cardCtaCorporate: "索取企业报价",
  cardCtaProject: "讨论您的项目",
  cardCtaTeam: "联系我们的团队",
  cardNormalLabel: "常规空调保养",
  cardWashLabel: "化学清洗",
  cardPerUnit: "每台",
  cardBulkTag: "已公布批量价",
  cardCustomTag: "25% 批量价",
  cardsFootnote:
    "天花机与座地机按各自的价目行计算，因为工时更长，我们不会把壁挂机的价格套到天花机上。风管机与隐藏式系统、VRV 与 VRF 不是我们接的工程 —— 没有价目行，因为我们不报这类工作。",
  cardsBasis: "标准壁挂机、单次上门、按台计价，并按每个已核准匹数区间分别列出。常规保养与化学清洗分别计价。",

  calculatorEyebrow: "预算规划",
  calculatorTitle: "批量保养估算",
  calculatorBody:
    "选择匹数区间、输入台数并选择服务。显示的就是该区间、该匹数公布的每台单价，不叠加、不做四舍五入的花样。",
  calculatorUnits: "台数",
  calculatorCapacity: "匹数区间",
  calculatorService: "服务",
  calculatorNormal: "常规保养",
  calculatorWash: "化学清洗",
  calculatorPerUnit: "每台",
  calculatorTotal: "参考总额",
  calculatorTier: "适用区间",
  calculatorCustomTitle: "需要单独报价",
  calculatorCustomBody:
    "100 台起为 25% 折扣，最终金额以书面方案确认。把资料发给我们，我们会回一份书面方案。",
  calculatorNote:
    "仅适用于已核准的壁挂机区间：1.0–1.5 匹、2.0–2.5 匹、3.0–3.5 匹。天花机与座地机在知道实际组合后按各自价目行报价。风管机、隐藏式、VRV 与 VRF 系统不在我们的服务范围内。",
  calculatorCta: "索取这份报价",

  mixed: {
    eyebrow: "混合机型",
    title: "一栋楼，不止一种机型",
    body:
      "壁挂机与天花机各用一条阶梯，从不混合平均。两种都填：台数相加决定档位，每种机型仍按自己的单价计价。",
    wall: "壁挂机",
    cassette: "天花机",
    units: "台",
    band: "匹数段",
    perUnit: "每台",
    line: "项目",
    lineTotal: "小计",
    total: "参考总额",
    quotationTitle: "25% 优惠，以书面报价确认",
    quotationBody:
      "100 台起为 25% 折扣，按各匹数段的原价计算。把台数与进出条件发来，书面报价会按机型逐行确认最终金额。",
    note:
      "档位由合计台数决定，因为一次出动就完成整个工程；但每种机型仍按自己的阶梯计价 \u2014 天花机绝不按壁挂机的价格报。",
    cta: "索取此报价",
    exampleTitle: "两个算例",
    exampleBody:
      "第一个低于 100 台，每一行都有公开单价；第二个越过这条线，答案就不再是一个数字。",
  },

  scopeEyebrow: "服务范围",
  scopeTitle: "批量上门包含什么 —— 不包含什么",
  scopeBody:
    "批量常规保养与单台保养是同样的工序，只是按顺序重复，配一张排期、一组人和一张单。不会因为数量多就缩水。",
  scopeIncluded: "常规保养包含",
  scopeIncludedItems: [
    "拆洗滤网",
    "清洗风轮与外壳",
    "清洗盘管表面并疏通排水",
    "清洗接水盘并做通水测试",
    "检查冷媒压力（不含充注）",
    "离开前测试制冷与排水",
  ],
  scopeExcluded: "不包含 —— 另行报价",
  scopeExcludedItems: [
    "化学清洗或大修（按台、按服务计价）",
    "充注冷媒，必须先在查漏之后",
    "零件、维修与电路工程",
    "吊装设备、脚手架或吊篮进出",
    "打墙或改线槽后的修补工程",
  ],
  scopeEligibleTitle: "哪些机器适用公布的批量价",
  scopeEligibleBody:
    "20–49 与 50–99 台的单价适用于每个已核准的壁挂机匹数区间 —— 1.0–1.5 匹、2.0–2.5 匹、3.0–3.5 匹 —— 各自按自身标准价扣相同的百分比。天花机与座地机按各自公布的行计价；风管机与隐藏式系统、VRV 与 VRF 完全不在名单内，因为那不是我们接的工程。一栋楼混合机型时，我们每种机型单独列价，不取平均。",

  segmentsEyebrow: "服务对象",
  segmentsTitle: "为整栋物业设计，而不是为一次性预约",
  segmentsBody:
    "批量保养存在的理由很简单：一栋有 40 台机的楼，不是 40 个独立客户，而是一张排期、一套进出安排、一份每间房都记录在案的档案。",
  segments: [
    { title: "公寓管理", body: "按楼栋排期，进出与管理处协调。" },
    { title: "共管公寓管理", body: "公共区域与单位保养，配合电梯与停车限制安排。" },
    { title: "物业管理公司", body: "一个供应商、一张发票、每栋楼逐台记录。" },
    { title: "办公大楼", body: "在核心时段之外作业，不打断任何人上班。" },
    { title: "企业办公室", body: "定期保养，书面记录可直接归入设施档案。" },
    { title: "零售店铺", body: "配合营业时间安排，包括清晨时段。" },
    { title: "餐厅与咖啡馆", body: "油污重的盘管，按厨房使用节奏安排清洗周期。" },
    { title: "酒店与住宿业", body: "客房分区分批保养，不影响入住。" },
    { title: "学校与机构", body: "假期与周末窗口，作业区域对孩子安全。" },
    { title: "诊所与商业设施", body: "安静、围挡作业，收工前把房间清理干净交还使用。" },
    { title: "工厂与工业场地", body: "生产区机器按班次与许可证安排。" },
    { title: "仓库", body: "高位与难触及的机器，配相应的登高设备。" },
    { title: "房地产开发商", body: "交楼与缺陷责任期的整栋保养。" },
    { title: "设施管理公司", body: "固定周期、单一对接人、一致的报告格式。" },
    { title: "多分店企业", body: "同一范围、同一单价，按分店排期执行。" },
    { title: "持有多套房产的房东", body: "逐台记录，退租时直接回答押金争议。" },
  ],
  segmentsFootnote: "我们不声称与以上任何机构存在合作关系。这些是我们有能力服务的物业类型。",

  processEyebrow: "批量项目怎么走",
  processTitle: "从询问到验收的五个步骤",
  processBody:
    "大工程出问题多半在协调，不在清洗。每个批量项目都走同一套流程，让物业经理永远知道下一步是什么。",
  processSteps: [
    {
      title: "询问与范围",
      body: "发来地址、台数、机型与需要的服务。一张典型机器或机房的照片，比一大段文字更有用。",
    },
    {
      title: "现场查看",
      body: "100 台以上，或任何混装、高位安装的项目，我们看进出通道、电梯预约规定、电源点与作业时间，然后再报价。",
    },
    {
      title: "书面报价",
      body: "一份文件：台数、机型、服务、单价、总额、不含项目与建议日期。您书面确认之前不会开工。",
    },
    {
      title: "按排期施工",
      body: "按您的物业分批：按楼栋、按楼层、按门店或按班次，每一阶段开始前都再确认一次。",
    },
    {
      title: "交付记录",
      body: "逐台记录做了什么、发现什么、下次要注意什么，下一个周期就按事实来排。",
    },
  ],

  coverageEyebrow: "覆盖范围",
  coverageTitle: "吉隆坡与雪兰莪，预约时书面确认",
  coverageBody:
    "批量项目按地点与路线排期。询问时把邮区告诉我们，日期按区域确认，不靠猜。",
  coverageKl: "吉隆坡",
  coverageSelangor: "雪兰莪",
  coverageNote:
    "每个项目的覆盖都以书面确认。不在名单上的地点也值得问一句 —— 能不能保住这个日期，我们会直接说。",

  formEyebrow: "报价",
  formTitle: "索取您的批量空调保养报价",
  formBody: "填得越具体，第一封回信就越准确。报价不收费，您确认之前不会排期。",
  formReassurance: ["书面报价，无义务", "整个项目一个对接人", "您的资料只用于这份报价"],

  faqEyebrow: "常见问题",
  faqTitle: "批量保养的问题，直接回答",
  faqBody: "物业经理、行政人员与企业主在批准大工程之前，真正会问的那些问题。",

  relatedTitle: "相关页面",
  relatedLinks: [
    { label: "完整价目表", key: "pricing" },
    { label: "常规空调保养", key: "servicing" },
    { label: "化学清洗", key: "chemicalWash" },
    { label: "商业空调服务", key: "commercial" },
    { label: "保养合约", key: "maintenance" },
    { label: "服务地区", key: "serviceAreas" },
    { label: "联系我们", key: "contact" },
    { label: "商业批量服务方案", key: "commercialBulk" },
    { label: "企业保养", key: "corporateMaintenance" },
    { label: "保养合约套餐", key: "maintenanceContract" },
  ],
};

export const bulkPageCopy: Record<Locale, BulkPageCopy> = { en, ms, zh };

/* ── FAQs ─────────────────────────────────────────────────────────────────── */

const enFaqs: Faq[] = [
  {
    question: "What is bulk air-cond servicing?",
    answer:
      "It is the same servicing we do for one unit, planned for a whole building or site: one schedule, one crew, one written quotation and a per-unit record of the work. It exists because a property with 40 units is one arrangement, not 40 appointments.",
  },
  {
    question: "How many units are required for bulk servicing?",
    answer:
      "Twenty or more. Below that, the standard rate applies, with 5% off for 5–9 units and 10% off for 10–19 units.",
  },
  {
    question: "Do you offer bulk servicing for 20 units?",
    answer:
      "Yes. 20 units sits in the 20–49 band, which takes 15% off: RM 102 per unit for a normal service and RM 136 for a chemical wash on a standard wall-mounted 1.0–1.5 HP unit.",
  },
  {
    question: "What is the price for 20 units?",
    answer:
      "At 20–49 units, 20 wall-mounted 1.0–1.5 HP units come to RM 2,040 for a normal service (20 × RM 102) or RM 2,720 for a chemical wash (20 × RM 136). The same tier on 2.0–2.5 HP is RM 119 and RM 179 per unit, and on 3.0–3.5 HP RM 145 and RM 213. Cassette units are priced from their own rows.",
  },
  {
    question: "What is the price for 50 units?",
    answer:
      "At 50–99 units, 50 wall-mounted 1.0–1.5 HP units come to RM 4,800 for a normal service (50 × RM 96) or RM 6,400 for a chemical wash (50 × RM 128). On 2.0–2.5 HP the same 50 units are RM 112 and RM 168 per unit, and on 3.0–3.5 HP RM 136 and RM 200.",
  },
  {
    question: "Do you offer special rates for 100 or more units?",
    answer:
      "We quote them individually rather than publishing a number. Site access, the mix of unit types and HP, phasing and frequency all move the figure, so a written quotation after a site check is more honest than a headline rate.",
  },
  {
    question: "What is the difference between normal servicing and a chemical wash?",
    answer:
      "A normal service cleans what you can reach: filters, blower, coil face, drain pan and drain line, plus a gas pressure check. A chemical wash goes further — the coil is cleaned with a coil-safe chemical at controlled pressure, which is what fixes a unit that smells, drips or cools weakly.",
  },
  {
    question: "Can we combine normal servicing and chemical wash in one project?",
    answer:
      "Yes, and it is common: a full normal service across the building plus a chemical wash on the units that need it. Each service is priced on its own quantity, so the two services never share a discount.",
  },
  {
    question: "Do you service commercial air-cond systems?",
    answer:
      "We service wall-mounted, ceiling cassette and floor-standing units in commercial premises — shops, offices, restaurants and clinics. Ducted and concealed systems, central plant, VRV and VRF are outside what we do, and we will say so on the phone rather than after a site visit.",
  },
  {
    question: "Do you provide air-cond servicing for offices?",
    answer:
      "Yes. Office work is scheduled around core hours — early morning, after closing or at weekends — so staff are not working around a technician.",
  },
  {
    question: "Do you service condominiums and apartments?",
    answer:
      "Yes, including block-by-block scheduling, lift bookings and management-office access rules. Common-area units and individual units can be handled in the same project.",
  },
  {
    question: "Can property management companies request bulk quotations?",
    answer:
      "Yes, and they are the usual route for this work. One quotation can cover several buildings, with per-unit records kept separately for each address.",
  },
  {
    question: "Do you provide recurring maintenance?",
    answer:
      "Yes. Recurring cycles are planned around your calendar, typically on a fixed number of visits per year. Annual maintenance contracts are published separately on the maintenance page.",
  },
  {
    question: "Can servicing be arranged after office hours?",
    answer:
      "Early-morning, evening and weekend slots can be proposed for commercial sites. The exact slot is confirmed in writing before the visit, because building access rules decide what is possible.",
  },
  {
    question: "Do you service cassette air-cond units?",
    answer:
      "Yes. Cassettes are priced from their own rows — for example RM 160 per unit for a normal service on a 1.0–1.5 HP cassette, and RM 190 for a chemical wash — not from the wall-mounted bulk rate.",
  },
  {
    question: "Do 2.0 HP and 3.0 HP wall-mounted units get the same bulk discount?",
    answer:
      "Yes. Every approved wall-mounted band takes the same percentage off its own standard rate: 15% at 20–49 units, 20% at 50–99 and 25% from 100. On 1.0–1.5 HP a normal service is RM 102, RM 96 and RM 90; on 2.0–2.5 HP RM 119, RM 112 and RM 105; on 3.0–3.5 HP RM 145, RM 136 and RM 128. Chemical wash follows the same ladder: RM 136, RM 128 and RM 120 at 1.0–1.5 HP, and its own figure on every other band.",
  },
  {
    question: "Do you service high-HP air-cond systems?",
    answer:
      "Cassette units up to 6.0 HP have published rates. For any capacity without an approved figure, we quote after inspection rather than guessing.",
  },
  {
    question: "Which areas in Kuala Lumpur do you cover?",
    answer:
      "Bangsar, Cheras, Ampang, Setapak, Wangsa Maju, Kepong, Mont Kiara, Sri Petaling, Bukit Jalil, Desa Petaling, Taman Melawati and KL City Centre. Coverage for a specific address is confirmed in writing.",
  },
  {
    question: "Which areas in Selangor do you cover?",
    answer:
      "Petaling Jaya, Subang Jaya, Puchong, Shah Alam, Klang, Cheras Selatan, Kajang, Bangi, Seri Kembangan, Cyberjaya, Putrajaya, Semenyih, Rawang and Kota Damansara. If your site is just outside this list, ask — we will tell you honestly whether the date can be held.",
  },
  {
    question: "How can I request a bulk quotation?",
    answer:
      "Use the form on this page. Give the address, the number of units, the unit types and the service you need, and we reply with a written quotation. WhatsApp is available if you prefer to send photos first.",
  },
  {
    question: "Can you inspect the site before providing a quotation?",
    answer:
      "Yes, and for 100 units and above, or any mixed or high-level installation, we ask to. Access, lift rules, power points and working hours change the plan more than the cleaning does.",
  },
  {
    question: "Can we schedule servicing in multiple phases?",
    answer:
      "Yes. Most large buildings run in phases — by block, by floor, by outlet or by shift — so occupancy, trading or production is never stopped. Each phase is confirmed before it begins.",
  },
  {
    question: "How long does a large servicing project take?",
    answer:
      "It depends on access, unit condition and how many hours a day the building allows. We set the daily allocation at the site check and give dates for each phase in the quotation, rather than promising a total up front.",
  },
  {
    question: "Are chemical wash prices the same for all HP sizes?",
    answer:
      "No. The rate rises with capacity and unit type — a cassette costs more than a wall-mounted unit of the same HP because there is more to open. The published bulk rate is the rate for standard wall-mounted units.",
  },
  {
    question: "Can I request a quotation for 200 or more units?",
    answer:
      "Yes. Projects at 200 units and above are handled as corporate or enterprise work: a site assessment, a phased plan, and a written proposal covering scheduling, reporting and renewal.",
  },
];

const msFaqs: Faq[] = [
  {
    question: "Apakah servis aircond pukal?",
    answer:
      "Ia servis yang sama seperti untuk satu unit, tetapi dirancang untuk seluruh bangunan atau tapak: satu jadual, satu krew, satu sebut harga bertulis dan rekod setiap unit. Ia wujud kerana hartanah dengan 40 unit ialah satu urusan, bukan 40 temujanji.",
  },
  {
    question: "Berapa unit diperlukan untuk servis pukal?",
    answer:
      "Dua puluh atau lebih. Di bawahnya, kadar standard terpakai, dengan diskaun 5% untuk 5–9 unit dan 10% untuk 10–19 unit.",
  },
  {
    question: "Adakah anda menawarkan servis pukal untuk 20 unit?",
    answer:
      "Ya. 20 unit berada dalam jalur 20–49, yang memberi diskaun 15%: RM 102 seunit untuk servis biasa dan RM 136 seunit untuk cuci kimia bagi unit dinding standard 1.0–1.5 HP.",
  },
  {
    question: "Berapakah harga untuk 20 unit?",
    answer:
      "Pada 20–49 unit, 20 unit dinding 1.0–1.5 HP berjumlah RM 2,040 untuk servis biasa (20 × RM 102) atau RM 2,720 untuk cuci kimia (20 × RM 136). Lapisan sama pada 2.0–2.5 HP ialah RM 119 dan RM 179 seunit, dan pada 3.0–3.5 HP RM 145 dan RM 213. Unit cassette dinilai daripada barisnya sendiri.",
  },
  {
    question: "Berapakah harga untuk 50 unit?",
    answer:
      "Pada 50–99 unit, 50 unit dinding 1.0–1.5 HP berjumlah RM 4,800 untuk servis biasa (50 × RM 96) atau RM 6,400 untuk cuci kimia (50 × RM 128). Pada 2.0–2.5 HP, 50 unit yang sama ialah RM 112 dan RM 168 seunit, dan pada 3.0–3.5 HP RM 136 dan RM 200.",
  },
  {
    question: "Adakah anda memberi kadar istimewa untuk 100 unit ke atas?",
    answer:
      "Setiap unit dinilai pada bandnya sendiri tolak 25%. Akses tapak, campuran jenis unit dan HP, fasa kerja serta kekerapan tetap mengubah angka akhir, jadi sebut harga bertulis selepas semakan tapak mengesahkannya.",
  },
  {
    question: "Apakah beza servis biasa dan cuci kimia?",
    answer:
      "Servis biasa mencuci apa yang boleh dicapai: penapis, blower, permukaan gegelung, dulang dan saliran, serta semakan tekanan gas. Cuci kimia lebih jauh — gegelung dicuci dengan bahan kimia selamat gegelung pada tekanan terkawal, dan itulah yang memulihkan unit yang berbau, menitis atau kurang sejuk.",
  },
  {
    question: "Bolehkah servis biasa dan cuci kimia digabungkan dalam satu projek?",
    answer:
      "Boleh, dan itu biasa: servis biasa untuk seluruh bangunan serta cuci kimia pada unit yang memerlukan. Setiap perkhidmatan dihargakan mengikut kuantitinya sendiri, jadi kedua-duanya tidak berkongsi diskaun.",
  },
  {
    question: "Adakah anda menservis sistem aircond komersial?",
    answer:
      "Kami menservis unit dinding, cassette siling dan berdiri lantai di premis komersial — kedai, pejabat, restoran dan klinik. Sistem ducted dan tersorok, loji pusat, VRV dan VRF di luar bidang kami, dan kami akan berkata begitu di telefon dan bukan selepas lawatan tapak.",
  },
  {
    question: "Adakah anda menyediakan servis aircond untuk pejabat?",
    answer:
      "Ya. Kerja pejabat dijadualkan di luar waktu puncak — awal pagi, selepas tutup atau hujung minggu — supaya kakitangan tidak perlu bekerja mengelilingi juruteknik.",
  },
  {
    question: "Adakah anda menservis kondominium dan apartmen?",
    answer:
      "Ya, termasuk penjadualan blok demi blok, tempahan lif dan peraturan akses pejabat pengurusan. Unit kawasan awam dan unit individu boleh dibuat dalam projek yang sama.",
  },
  {
    question: "Bolehkah syarikat pengurusan hartanah meminta sebut harga pukal?",
    answer:
      "Boleh, dan mereka ialah laluan biasa untuk kerja ini. Satu sebut harga boleh meliputi beberapa bangunan, dengan rekod setiap unit disimpan berasingan mengikut alamat.",
  },
  {
    question: "Adakah anda menyediakan penyelenggaraan berulang?",
    answer:
      "Ya. Kitaran berulang dirancang mengikut kalendar anda, biasanya dengan bilangan lawatan tetap setahun. Kontrak penyelenggaraan tahunan diterbitkan berasingan di halaman penyelenggaraan.",
  },
  {
    question: "Bolehkah servis diatur selepas waktu pejabat?",
    answer:
      "Slot awal pagi, petang dan hujung minggu boleh dicadangkan untuk tapak komersial. Slot tepat disahkan secara bertulis sebelum lawatan, kerana peraturan akses bangunan menentukan apa yang mungkin.",
  },
  {
    question: "Adakah anda menservis unit cassette?",
    answer:
      "Ya. Cassette dihargakan daripada barisnya sendiri — contohnya RM 160 seunit untuk servis biasa cassette 1.0–1.5 HP, dan RM 190 untuk cuci kimia — bukan daripada kadar pukal unit dinding.",
  },
  {
    question: "Adakah unit dinding 2.0 HP dan 3.0 HP mendapat diskaun pukal yang sama?",
    answer:
      "Ya. Setiap jalur unit dinding yang diluluskan mengambil peratusan yang sama daripada kadar standardnya sendiri: 15% pada 20–49 unit, 20% pada 50–99 dan 25% dari 100 unit. Pada 1.0–1.5 HP servis biasa ialah RM 102, RM 96 dan RM 90; pada 2.0–2.5 HP RM 119, RM 112 dan RM 105; pada 3.0–3.5 HP RM 145, RM 136 dan RM 128. Cuci kimia mengikut tangga yang sama: RM 136, RM 128 dan RM 120 pada 1.0–1.5 HP.",
  },
  {
    question: "Adakah anda menservis sistem HP tinggi?",
    answer:
      "Unit cassette hingga 6.0 HP mempunyai kadar diterbitkan. Untuk mana-mana kapasiti tanpa angka yang diluluskan, kami menyebut selepas pemeriksaan dan bukan meneka.",
  },
  {
    question: "Kawasan mana di Kuala Lumpur yang anda liputi?",
    answer:
      "Bangsar, Cheras, Ampang, Setapak, Wangsa Maju, Kepong, Mont Kiara, Sri Petaling, Bukit Jalil, Desa Petaling, Taman Melawati dan KL City Centre. Liputan bagi alamat tertentu disahkan secara bertulis.",
  },
  {
    question: "Kawasan mana di Selangor yang anda liputi?",
    answer:
      "Petaling Jaya, Subang Jaya, Puchong, Shah Alam, Klang, Cheras Selatan, Kajang, Bangi, Seri Kembangan, Cyberjaya, Putrajaya, Semenyih, Rawang dan Kota Damansara. Jika tapak anda sedikit di luar senarai ini, tanyalah — kami akan beritahu dengan jujur sama ada tarikh boleh dipegang.",
  },
  {
    question: "Bagaimana saya boleh meminta sebut harga pukal?",
    answer:
      "Gunakan borang di halaman ini. Berikan alamat, bilangan unit, jenis unit dan perkhidmatan yang diperlukan, dan kami balas dengan sebut harga bertulis. WhatsApp tersedia jika anda mahu menghantar gambar dahulu.",
  },
  {
    question: "Bolehkah anda memeriksa tapak sebelum memberi sebut harga?",
    answer:
      "Boleh, dan untuk 100 unit ke atas, atau mana-mana pemasangan bercampur atau tinggi, kami memintanya. Akses, peraturan lif, titik kuasa dan waktu kerja mengubah pelan lebih daripada kerja cucian itu sendiri.",
  },
  {
    question: "Bolehkah servis dijadualkan dalam beberapa fasa?",
    answer:
      "Boleh. Kebanyakan bangunan besar dibuat berperingkat — ikut blok, aras, cawangan atau syif — supaya penghunian, perniagaan atau pengeluaran tidak terhenti. Setiap fasa disahkan sebelum bermula.",
  },
  {
    question: "Berapa lama projek servis besar diambil masa?",
    answer:
      "Bergantung pada akses, keadaan unit dan berapa jam sehari bangunan membenarkan. Kami menetapkan peruntukan harian semasa semakan tapak dan memberi tarikh bagi setiap fasa dalam sebut harga, bukan menjanjikan jumlah di awal.",
  },
  {
    question: "Adakah harga cuci kimia sama untuk semua saiz HP?",
    answer:
      "Tidak. Kadar meningkat mengikut kapasiti dan jenis unit — cassette lebih mahal daripada unit dinding pada HP yang sama kerana lebih banyak yang perlu dibuka. Kadar pukal yang diterbitkan ialah kadar untuk unit dinding standard.",
  },
  {
    question: "Bolehkah saya meminta sebut harga untuk 200 unit ke atas?",
    answer:
      "Boleh. Projek 200 unit ke atas dikendalikan sebagai kerja korporat atau enterprise: penilaian tapak, pelan berperingkat dan cadangan bertulis yang meliputi penjadualan, pelaporan dan pembaharuan.",
  },
];

const zhFaqs: Faq[] = [
  {
    question: "什么是批量空调保养？",
    answer:
      "工序与单台保养完全相同，只是按整栋楼或整个场地来安排：一张排期、一组人、一份书面报价，以及逐台记录。理由很简单：一栋有 40 台机的物业是一次安排，不是 40 次预约。",
  },
  {
    question: "多少台才算批量保养？",
    answer: "20 台起。低于 20 台按标准价，5–9 台有 5% 折扣，10–19 台有 10% 折扣。",
  },
  {
    question: "20 台可以做批量保养吗？",
    answer:
      "可以。20 台落在 20–49 台区间，折扣 15%：标准 1.0–1.5 匹壁挂机常规保养 RM 102／台，化学清洗 RM 136／台。",
  },
  {
    question: "20 台要多少钱？",
    answer:
      "20–49 台时，20 台 1.0–1.5 匹壁挂机常规保养共 RM 2,040（20 × RM 102），化学清洗共 RM 2,720（20 × RM 136）。同一区间 2.0–2.5 匹为 RM 119 与 RM 179／台，3.0–3.5 匹为 RM 145 与 RM 213。天花机按各自的价目行计算。",
  },
  {
    question: "50 台要多少钱？",
    answer:
      "50–99 台时，50 台 1.0–1.5 匹壁挂机常规保养共 RM 4,800（50 × RM 96），化学清洗共 RM 6,400（50 × RM 128）。2.0–2.5 匹的同样 50 台为 RM 112 与 RM 168／台，3.0–3.5 匹为 RM 136 与 RM 200。",
  },
  {
    question: "100 台以上有特别价吗？",
    answer:
      "100 台起每台按各匹数段自身价格减 25% 计算。进出条件、机型与匹数组合、分期方式与频率仍会改变最终金额，因此看过现场后以书面报价确认。",
  },
  {
    question: "常规保养和化学清洗有什么区别？",
    answer:
      "常规保养清理手能触及的部分：滤网、风轮、盘管表面、接水盘与排水管，外加冷媒压力检查。化学清洗更进一步 —— 用不伤盘管的药剂、在控制压力下清洗盘管，这才是解决异味、滴水与风弱的工序。",
  },
  {
    question: "一个项目里可以同时做常规保养和化学清洗吗？",
    answer:
      "可以，而且很常见：整栋做常规保养，需要的那几台加做化学清洗。两项服务各按自己的台数计价，所以不会共用同一个折扣。",
  },
  {
    question: "商业空调系统你们做吗？",
    answer:
      "商业场所的壁挂机、天花机与座地机我们做 —— 店铺、办公室、餐厅与诊所。风管机与隐藏式系统、中央冷源、VRV 与 VRF 不在我们范围内，我们会在电话里就说清楚，而不是看过现场才说。",
  },
  {
    question: "办公室空调保养你们提供吗？",
    answer:
      "提供。办公场所安排在核心时段之外 —— 清晨、打烊后或周末，员工不必绕着技师工作。",
  },
  {
    question: "公寓和共管公寓你们服务吗？",
    answer:
      "服务，包括按楼栋排期、预约电梯，以及配合管理处的进出规定。公共区域与各单位可以放在同一个项目里。",
  },
  {
    question: "物业管理公司可以索取批量报价吗？",
    answer:
      "可以，而且这类工作多半就是走这条路。一份报价可以覆盖多栋楼，每个地址的逐台记录分开保存。",
  },
  {
    question: "你们提供定期维护吗？",
    answer:
      "提供。周期按您的日历来排，通常是一年固定次数。年度保养合约在保养页单独公布。",
  },
  {
    question: "可以安排在下班后吗？",
    answer:
      "商业场地可以提议清晨、傍晚与周末时段。确切时段在出发前书面确认，因为能不能做，取决于大楼的进出规定。",
  },
  {
    question: "天花机你们做吗？",
    answer:
      "做。天花机按自己的价目行计算 —— 例如 1.0–1.5 匹天花机常规保养 RM 160／台、化学清洗 RM 190 —— 不使用壁挂机的批量价。",
  },
  {
    question: "2.0 匹与 3.0 匹的壁挂机也有相同的批量折扣吗？",
    answer:
      "有。每个已核准的壁挂机区间，都按自身标准价扣相同的百分比：20–49 台 15%、50–99 台 20%、100 台起 25%。1.0–1.5 匹常规保养为 RM 102、RM 96、RM 90；2.0–2.5 匹为 RM 119、RM 112、RM 105；3.0–3.5 匹为 RM 145、RM 136、RM 128。化学清洗同理，1.0–1.5 匹为 RM 136、RM 128、RM 120。",
  },
  {
    question: "高匹数系统你们做吗？",
    answer:
      "天花机到 6.0 匹都有公布价。任何没有核准价目的匹数，我们看过现场后报价，不猜。",
  },
  {
    question: "吉隆坡覆盖哪些地区？",
    answer:
      "Bangsar、Cheras、Ampang、Setapak、Wangsa Maju、Kepong、Mont Kiara、Sri Petaling、Bukit Jalil、Desa Petaling、Taman Melawati 与 KL City Centre。具体地址的覆盖以书面确认。",
  },
  {
    question: "雪兰莪覆盖哪些地区？",
    answer:
      "Petaling Jaya、Subang Jaya、Puchong、Shah Alam、Klang、Cheras Selatan、Kajang、Bangi、Seri Kembangan、Cyberjaya、Putrajaya、Semenyih、Rawang 与 Kota Damansara。如果场地正好在名单外，也值得问一句 —— 日期能不能保住，我们会直说。",
  },
  {
    question: "怎么索取批量报价？",
    answer:
      "用本页的表格。写上地址、台数、机型与需要的服务，我们会回一份书面报价。想先发照片的话，用 WhatsApp 也可以。",
  },
  {
    question: "报价之前可以来看现场吗？",
    answer:
      "可以，而且 100 台以上、或任何混装、高位安装的项目，我们会主动要求看现场。进出、电梯规定、电源点与作业时间，对方案的影响比清洗本身更大。",
  },
  {
    question: "可以分几期来做吗？",
    answer:
      "可以。大型物业多按楼栋、楼层、门店或班次分批，入住、营业或生产都不停。每一期开始前都会再确认一次。",
  },
  {
    question: "大型保养项目要做多久？",
    answer:
      "取决于进出条件、机器状况，以及大楼每天允许作业几小时。每天的工作量在现场查看时定下，报价里给出每一期的日期，而不是先承诺一个总工期。",
  },
  {
    question: "化学清洗的价格是不是所有匹数都一样？",
    answer:
      "不一样。单价随匹数与机型上升 —— 同匹数的天花机比壁挂机贵，因为要拆开的部分更多。公布的批量价是标准壁挂机的价格。",
  },
  {
    question: "200 台以上可以报价吗？",
    answer:
      "可以。200 台以上的项目按企业级处理：现场评估、分期方案，以及一份涵盖排期、报告与续约的书面提案。",
  },
];

export const bulkFaqs: Record<Locale, Faq[]> = { en: enFaqs, ms: msFaqs, zh: zhFaqs };

/* ── Quotation form copy ──────────────────────────────────────────────────── */

export interface BulkFormCopy {
  name: string;
  namePlaceholder: string;
  company: string;
  companyPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  whatsapp: string;
  whatsappPlaceholder: string;
  email: string;
  emailPlaceholder: string;
  location: string;
  locationPlaceholder: string;
  propertyType: string;
  propertyTypePlaceholder: string;
  units: string;
  unitsPlaceholder: string;
  service: string;
  servicePlaceholder: string;
  acType: string;
  acTypePlaceholder: string;
  hp: string;
  hpPlaceholder: string;
  date: string;
  dateHint: string;
  frequency: string;
  frequencyOne: string;
  frequencyRecurring: string;
  details: string;
  detailsPlaceholder: string;
  consent: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  successAgain: string;
  whatsappFallback: string;
  emailFallback: string;
  errorBody: string;
  privacy: string;
  optional: string;
  propertyTypes: Record<string, string>;
  serviceTypes: Record<string, string>;
  acTypes: Record<string, string>;
  unitBands: Record<string, string>;
}

const enForm: BulkFormCopy = {
  name: "Full name",
  namePlaceholder: "e.g. Ahmad Faiz",
  company: "Company or organisation",
  companyPlaceholder: "e.g. Sri Damai Management Sdn Bhd",
  phone: "Contact number",
  phonePlaceholder: "e.g. 012-345 6789",
  whatsapp: "WhatsApp number",
  whatsappPlaceholder: "If different from above",
  email: "Email address",
  emailPlaceholder: "you@company.com",
  location: "Project location",
  locationPlaceholder: "Building name, area and postcode",
  propertyType: "Property type",
  propertyTypePlaceholder: "Select a property type",
  units: "Total number of aircond units",
  unitsPlaceholder: "Select a range",
  service: "Preferred service",
  servicePlaceholder: "Select a service",
  acType: "Aircond type",
  acTypePlaceholder: "Select the unit type",
  hp: "Horsepower (if known)",
  hpPlaceholder: "e.g. mostly 1.0 and 1.5 HP",
  date: "Preferred service date",
  dateHint: "Leave blank if you are still deciding",
  frequency: "One-time or recurring",
  frequencyOne: "One-time service",
  frequencyRecurring: "Recurring maintenance",
  details: "Additional project details",
  detailsPlaceholder:
    "How many floors or blocks, lift access, working hours allowed, any units already known to be faulty",
  consent: "I agree to be contacted about this enquiry and have read the privacy notice.",
  submit: "Request my bulk quotation",
  submitting: "Sending…",
  successTitle: "Request received",
  successBody:
    "Your bulk quotation request is with our team. We reply during working hours (Mon–Sun 9am–6pm) with the next questions and a written quotation.",
  successAgain: "Submit another request",
  whatsappFallback: "Continue on WhatsApp",
  emailFallback: "Continue by email",
  errorBody: "Something went wrong. Please try again, or WhatsApp us directly.",
  privacy: "Your details are used only to prepare this quotation and are never sold or shared.",
  optional: "optional",
  propertyTypes: {
    condominium: "Condominium / apartment",
    residential: "Residential building",
    office: "Office",
    commercial: "Commercial building",
    retail: "Retail shop",
    restaurant: "Restaurant",
    hotel: "Hotel",
    factory: "Factory / warehouse",
    school: "School / institution",
    other: "Other",
  },
  serviceTypes: {
    normal: "Normal servicing",
    chemical: "Chemical wash",
    both: "Both services",
    advice: "Need professional recommendation",
  },
  acTypes: {
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
    floor: "Floor standing",
    mixed: "Mixed types",
    unsure: "Not sure",
  },
  unitBands: {
    "20-49": "20–49 units",
    "50-99": "50–99 units",
    "100-199": "100–199 units",
    "200-499": "200–499 units",
    "500+": "500+ units",
  },
};

const msForm: BulkFormCopy = {
  name: "Nama penuh",
  namePlaceholder: "cth. Ahmad Faiz",
  company: "Syarikat atau organisasi",
  companyPlaceholder: "cth. Sri Damai Management Sdn Bhd",
  phone: "Nombor untuk dihubungi",
  phonePlaceholder: "cth. 012-345 6789",
  whatsapp: "Nombor WhatsApp",
  whatsappPlaceholder: "Jika berbeza daripada di atas",
  email: "Alamat e-mel",
  emailPlaceholder: "anda@syarikat.com",
  location: "Lokasi projek",
  locationPlaceholder: "Nama bangunan, kawasan dan poskod",
  propertyType: "Jenis hartanah",
  propertyTypePlaceholder: "Pilih jenis hartanah",
  units: "Jumlah unit aircond",
  unitsPlaceholder: "Pilih julat",
  service: "Perkhidmatan pilihan",
  servicePlaceholder: "Pilih perkhidmatan",
  acType: "Jenis aircond",
  acTypePlaceholder: "Pilih jenis unit",
  hp: "Kuasa kuda (jika diketahui)",
  hpPlaceholder: "cth. kebanyakannya 1.0 dan 1.5 HP",
  date: "Tarikh servis pilihan",
  dateHint: "Biarkan kosong jika belum pasti",
  frequency: "Sekali atau berulang",
  frequencyOne: "Servis sekali",
  frequencyRecurring: "Penyelenggaraan berulang",
  details: "Butiran tambahan projek",
  detailsPlaceholder:
    "Berapa tingkat atau blok, akses lif, waktu kerja yang dibenarkan, unit yang sudah diketahui rosak",
  consent: "Saya bersetuju untuk dihubungi berkenaan pertanyaan ini dan telah membaca notis privasi.",
  submit: "Minta sebut harga pukal saya",
  submitting: "Menghantar…",
  successTitle: "Permintaan diterima",
  successBody:
    "Permintaan sebut harga pukal anda sudah sampai kepada pasukan kami. Kami membalas pada waktu bekerja (Isnin–Ahad 9 pagi–6 petang) dengan soalan seterusnya dan sebut harga bertulis.",
  successAgain: "Hantar permintaan lain",
  whatsappFallback: "Teruskan di WhatsApp",
  emailFallback: "Teruskan melalui e-mel",
  errorBody: "Ada masalah. Sila cuba lagi, atau WhatsApp kami terus.",
  privacy: "Maklumat anda digunakan hanya untuk menyediakan sebut harga ini dan tidak pernah dijual atau dikongsi.",
  optional: "pilihan",
  propertyTypes: {
    condominium: "Kondominium / apartmen",
    residential: "Bangunan kediaman",
    office: "Pejabat",
    commercial: "Bangunan komersial",
    retail: "Kedai runcit",
    restaurant: "Restoran",
    hotel: "Hotel",
    factory: "Kilang / gudang",
    school: "Sekolah / institusi",
    other: "Lain-lain",
  },
  serviceTypes: {
    normal: "Servis biasa",
    chemical: "Cuci kimia",
    both: "Kedua-dua perkhidmatan",
    advice: "Perlukan cadangan profesional",
  },
  acTypes: {
    wall: "Dinding",
    cassette: "Cassette siling",
    floor: "Berdiri lantai",
    mixed: "Jenis bercampur",
    unsure: "Tidak pasti",
  },
  unitBands: {
    "20-49": "20–49 unit",
    "50-99": "50–99 unit",
    "100-199": "100–199 unit",
    "200-499": "200–499 unit",
    "500+": "500+ unit",
  },
};

const zhForm: BulkFormCopy = {
  name: "姓名",
  namePlaceholder: "例如 陈先生",
  company: "公司／机构",
  companyPlaceholder: "例如 Sri Damai Management Sdn Bhd",
  phone: "联络电话",
  phonePlaceholder: "例如 012-345 6789",
  whatsapp: "WhatsApp 号码",
  whatsappPlaceholder: "若与上方不同",
  email: "电子邮件",
  emailPlaceholder: "you@company.com",
  location: "项目地点",
  locationPlaceholder: "大楼名称、地区与邮区",
  propertyType: "物业类型",
  propertyTypePlaceholder: "选择物业类型",
  units: "空调总台数",
  unitsPlaceholder: "选择区间",
  service: "需要的服务",
  servicePlaceholder: "选择服务",
  acType: "空调机型",
  acTypePlaceholder: "选择机型",
  hp: "匹数（如知道）",
  hpPlaceholder: "例如 多为 1.0 与 1.5 匹",
  date: "希望的施工日期",
  dateHint: "还没决定可留空",
  frequency: "一次性或定期",
  frequencyOne: "一次性服务",
  frequencyRecurring: "定期维护",
  details: "项目补充说明",
  detailsPlaceholder: "几层或几栋、电梯进出、允许的作业时间、已知故障的机器",
  consent: "我同意就本次询问与我联络，并已阅读隐私声明。",
  submit: "索取批量报价",
  submitting: "提交中…",
  successTitle: "已收到",
  successBody:
    "您的批量报价请求已交给我们的团队。我们会在工作时间（周一至周日 上午9点–晚上6点）回复，附上需要进一步确认的问题与书面报价。",
  successAgain: "再提交一次",
  whatsappFallback: "在 WhatsApp 继续",
  emailFallback: "改用电子邮件继续",
  errorBody: "出了点问题。请再试一次，或直接用 WhatsApp 联络我们。",
  privacy: "您的资料只用于准备这份报价，绝不出售或外传。",
  optional: "选填",
  propertyTypes: {
    condominium: "公寓／共管公寓",
    residential: "住宅楼",
    office: "办公室",
    commercial: "商业大楼",
    retail: "零售店铺",
    restaurant: "餐厅",
    hotel: "酒店",
    factory: "工厂／仓库",
    school: "学校／机构",
    other: "其他",
  },
  serviceTypes: {
    normal: "常规保养",
    chemical: "化学清洗",
    both: "两项都要",
    advice: "需要专业建议",
  },
  acTypes: {
    wall: "壁挂式",
    cassette: "天花嵌入式",
    floor: "座地式",
    mixed: "混合机型",
    unsure: "不确定",
  },
  unitBands: {
    "20-49": "20–49 台",
    "50-99": "50–99 台",
    "100-199": "100–199 台",
    "200-499": "200–499 台",
    "500+": "500 台以上",
  },
};

export const bulkFormCopy: Record<Locale, BulkFormCopy> = { en: enForm, ms: msForm, zh: zhForm };
