import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";

/**
 * Bulk pages for one equipment system.
 *
 * A wall-mounted fleet and a cassette fleet are not the same job at volume:
 * cassettes live in a ceiling, come in five capacity bands up to 6.0 HP, and
 * need panel handling, pump testing and lift bookings. The copy is written
 * separately per system and per language, and every figure is read from
 * `lib/pricing/bulk.ts` (wall) or `lib/pricing/bulk-cassette.ts` (cassette).
 */

export type BulkSystemKey = "wall" | "cassette";

export interface BulkSystemCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  ladderTitle: string;
  ladderNote: string;
  ladderCaption: string;
  bulkTitle: string;
  bulkBody: string;
  quoteEyebrow: string;
  quoteTitle: string;
  quoteBody: string;
  exampleTitle: string;
  exampleIntro: string;
  exampleNote: string;
  cardsTitle: string;
  cardsIntro: string;
  scopeTitle: string;
  scopeIntro: string;
  scope: { title: string; body: string }[];
  excludedTitle: string;
  excluded: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  guidanceTitle: string;
  guidance: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  bookCta: string;
  quoteCta: string;
  backToParent: string;
  /** "units" in the page's language, for tier headers. */
  unitWord: string;
  quotationLabel: string;
  perUnitLabel: string;
  capacityLabel: string;
  ladderLabels: {
    standard: string;
    five: string;
    ten: string;
    bulk20: string;
    bulk50: string;
    custom100: string;
    corporate200: string;
    enterprise500: string;
  };
}

export const bulkSystems: Record<BulkSystemKey, { route: RouteKey }> = {
  wall: { route: "bulkWall" },
  cassette: { route: "bulkCassette" },
};

export const bulkSystemMeta: Record<BulkSystemKey, { route: RouteKey }> = bulkSystems;

export const bulkSystemKeys: BulkSystemKey[] = ["wall", "cassette"];

export const bulkSystemCopy: Record<BulkSystemKey, Record<Locale, BulkSystemCopy>> = {
  wall: {
    en: {
      title: "Wall-Mounted Bulk Servicing, RM 90+",
      description:
        "Bulk wall-mounted servicing: published per-unit rates at 20–49 and 50–99 units, 5% off at 5–9 and 10% at 10–19, each horsepower band priced on its own row. Written quotes from 100 units.",
      eyebrow: "Bulk · wall-mounted",
      h1: "Bulk wall-mounted aircond servicing, priced by the band",
      lead:
        "A wall-mounted fleet is the simplest thing to price at volume and the easiest to get wrong: three horsepower bands, two services, and a discount ladder that must be applied to each band's own rate rather than to one headline figure.",
      intro: [
        "This page publishes the ladder the office actually uses. Below five units nothing changes. From five to nine units each band's own rate drops by five per cent, from ten to nineteen by ten per cent, then the percentage deepens: 15% at twenty to forty-nine units, 20% at fifty to ninety-nine and 25% from a hundred. The tiers are never stacked. Every column is the band's own rate less that tier's percentage, published here and in the rate card.",
        "The part that matters on a real job is the mixed fleet. A shoplot with four 1.0–1.5 HP units and two 2.0–2.5 HP units is not \"six units at the small rate\" — each unit is charged on its own row, the totals are added, and the quote shows both lines. That is why the tables below run band by band instead of quoting one average.",
      ],
      ladderTitle: "The whole ladder, band by band",
      ladderNote:
        "Per unit, one visit, Ringgit Malaysia. Every row is the band's own rate less the tier's percentage — 5%, 10%, 15%, 20%, and 25% from 100 units, where the final figure is confirmed in writing after a site check.",
      ladderCaption: "Wall-mounted",
      bulkTitle: "What changes at twenty units",
      bulkBody:
        "At twenty units the discount deepens to 15%: RM 102 per unit for a 1.0–1.5 HP normal service and RM 136 for the chemical wash, and every larger band takes the same 15% off its own rate. At fifty units it is 20%, and from one hundred it is 25% with a written quotation confirming the job — because travel, parking, access and how many technicians it needs start to matter more than the unit count.",
      quoteEyebrow: "Written quotation",
      quoteTitle: "Send the unit count and the HP mix",
      quoteBody:
        "Tell us how many wall-mounted units there are and which horsepower bands they fall in. You get a per-unit rate for each band, a visit plan and a written total — usually the same working day.",
      exampleTitle: "A thirty-unit mixed wall fleet",
      exampleIntro:
        "Two bands, thirty units, one visit: each band priced on its own bulk row, then added.",
      exampleNote:
        "The same arithmetic is used on the quotation. A unit is never charged at a band it does not belong to, and a mixed fleet is never averaged into one rate.",
      cardsTitle: "The three quotation tiers",
      cardsIntro:
        "From 100 units the job leaves the ladder. Each tier below is a different kind of conversation, not a bigger discount.",
      scopeTitle: "What a bulk wall-mounted visit includes",
      scopeIntro:
        "Volume does not change the scope — one unit gets the same visit whether it is the first of ten or the last of ninety.",
      scope: [
        {
          title: "Filters, blower and airflow",
          body:
            "Filters washed, blower wheel and housing cleaned, airflow checked at the outlet. The most common reason a wall unit stops cooling is still a blocked filter and a matted blower.",
        },
        {
          title: "Both coils rinsed",
          body:
            "Indoor evaporator from the front, outdoor condenser from the inside out, with the fins checked for bending and for the grey film that means the next visit should be a chemical wash.",
        },
        {
          title: "Drain proven, not assumed",
          body:
            "Pan cleared, drain blown through, then tested with water. On a high-rise we tell you when the blockage is in the common line rather than in your unit.",
        },
        {
          title: "Readings recorded per unit",
          body:
            "Running current, capacitor condition, gas pressure and the temperature split go on a sheet with the unit's own label, so the next visit can be compared with this one.",
        },
        {
          title: "One visit, one invoice",
          body:
            "Units are worked through in a single scheduled visit wherever the site allows it, and the invoice shows the quantity band each unit was charged at.",
        },
      ],
      excludedTitle: "Not included in the bulk rate",
      excluded: [
        "Chemical wash or overhaul — each is charged at its own category, never bundled into a service rate.",
        "Parts, refrigerant and repair labour — quoted separately after diagnosis.",
        "Extra travel beyond the Klang Valley coverage, parking, or lift and access charges imposed by the building.",
        "Dismantling, relocation or installation work.",
      ],
      stepsTitle: "How a bulk wall job is booked",
      steps: [
        {
          title: "Count and bands",
          body:
            "Send the unit count per horsepower band and the address. We confirm which tier applies before anyone travels.",
        },
        {
          title: "Site check where it is needed",
          body:
            "From 100 units, or where access is unusual, we look at the site first — that is what the written quotation is based on.",
        },
        {
          title: "One scheduled visit",
          body:
            "Technicians are allocated to finish in the window agreed, with the units worked through in order so nothing is missed.",
        },
        {
          title: "Per-unit record and invoice",
          body:
            "Every unit gets its own readings line and the invoice states the band and tier applied.",
        },
      ],
      guidanceTitle: "Choosing between a bulk service and a contract",
      guidance: [
        "A bulk visit fixes the condition of the fleet today: it is the right purchase when the units are due, when a tenancy is starting or ending, or when a new owner has taken over a building and does not know what state the equipment is in.",
        "A maintenance contract is the opposite purchase: a fixed number of visits a year, on a schedule, with the record kept for you. If the fleet is above about twenty units and stays in your hands, the contract usually works out cheaper than booking bulk visits reactively — but only if the units are worth maintaining.",
      ],
      faqTitle: "Bulk wall-mounted questions",
      faqs: [
        {
          question: "How much is a bulk wall-mounted service?",
          answer:
            "At 20–49 units the tier is 15% off: RM 102 per unit for a 1.0–1.5 HP normal service and RM 136 for the chemical wash; 2.0–2.5 HP is RM 119 and RM 179, 3.0–3.5 HP is RM 145 and RM 213. At 50–99 units it is 20% and from 100 units 25%. Each band is priced from its own standard rate.",
        },
        {
          question: "Do the percentage discounts stack with the bulk rate?",
          answer:
            "No. The ladder is 5% at 5–9 units, 10% at 10–19, 15% at 20–49, 20% at 50–99 and 25% from 100. Only the band you land in applies — the tiers are never added together.",
        },
        {
          question: "Can I mix horsepower bands in one job?",
          answer:
            "Yes, and most jobs are mixed. Each unit is charged at its own band's rate and the quantities are added, so a 2.0–2.5 HP unit is never charged the 1.0–1.5 HP rate just because it is in the same building.",
        },
        {
          question: "Why is there a written quotation from 100 units?",
          answer:
            "Because at that size the cost is driven by access, parking, lift booking, how many technicians the job needs and how many days it takes — none of which a published per-unit figure can carry honestly.",
        },
        {
          question: "Is the chemical wash cheaper in bulk too?",
          answer:
            "Yes, on its own rate: at 20–49 units a chemical wash is RM 136 for 1.0–1.5 HP, RM 179 for 2.0–2.5 HP and RM 213 for 3.0–3.5 HP. Service and wash counts are never combined to reach a tier.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "All bulk servicing", key: "bulkServicing" },
        { label: "Ceiling cassette bulk rates", key: "bulkCassette" },
        { label: "Wall-mounted hub", key: "wallMountServicing" },
        { label: "Wall-mounted basic servicing", key: "wallBasic" },
        { label: "Bulk chemical wash", key: "bulkChemicalWash" },
        { label: "Bulk routine servicing", key: "bulkRoutineServicing" },
        { label: "Wall-mounted chemical wash", key: "wallWash" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book a bulk wall-mounted visit",
      quoteCta: "Request a bulk quotation",
      backToParent: "All bulk servicing",
      unitWord: "units",
      quotationLabel: "Quotation",
      perUnitLabel: "Per unit",
      capacityLabel: "Capacity",
      ladderLabels: {
        standard: "1–4",
        five: "5–9",
        ten: "10–19",
        bulk20: "20–49",
        bulk50: "50–99",
        custom100: "100–199",
        corporate200: "200–499",
        enterprise500: "500+",
      },
    },
    ms: {
      title: "Servis Pukal Unit Dinding, RM 90+",
      description:
        "Servis pukal unit dinding: kadar seunit diterbitkan untuk 20–49 dan 50–99 unit, diskaun 5% untuk 5–9 dan 10% untuk 10–19, setiap kelas kuasa pada barisnya sendiri. Sebut harga bertulis dari 100 unit.",
      eyebrow: "Pukal · unit dinding",
      h1: "Servis pukal aircond unit dinding, mengikut kelas kapasiti",
      lead:
        "Armada unit dinding paling mudah dinilai secara pukal dan paling mudah tersilap: tiga kelas kuasa, dua jenis servis, dan tangga diskaun yang mesti dikenakan pada kadar setiap kelas — bukan pada satu angka utama.",
      intro: [
        "Halaman ini menerbitkan tangga yang digunakan pejabat kami. Bawah lima unit tiada perubahan. Lima hingga sembilan unit, kadar setiap kelas turun lima peratus; sepuluh hingga sembilan belas turun sepuluh peratus; dan dari dua puluh unit kadar pukal tetap menggantikan diskaun — tidak pernah ditambah di atasnya. Lajur 20–49 dan 50–99 ialah angka yang diluluskan, diterbitkan di sini dan dalam senarai kadar.",
        "Bahagian yang penting dalam kerja sebenar ialah armada campuran. Kedai dengan empat unit 1.0–1.5 HP dan dua unit 2.0–2.5 HP bukan \"enam unit pada kadar kecil\" — setiap unit dicaj pada barisnya sendiri, jumlah ditambah, dan sebut harga menunjukkan kedua-dua baris.",
      ],
      ladderTitle: "Seluruh tangga, kelas demi kelas",
      ladderNote:
        "Seunit, satu lawatan, Ringgit Malaysia. Baris 1–4 hingga 50–99 daripada tangga yang diluluskan; 100 unit ke atas disebut harga secara bertulis.",
      ladderCaption: "Unit dinding",
      bulkTitle: "Apa yang berubah pada dua puluh unit",
      bulkBody:
        "Pada dua puluh unit diskaun naik ke 15%: RM 102 seunit untuk servis biasa 1.0–1.5 HP dan RM 136 untuk cuci kimia, dan setiap kelas lebih besar mengambil 15% yang sama daripada kadarnya sendiri. Pada lima puluh unit ia 20%, dan dari seratus unit 25% dengan sebut harga bertulis mengesahkan kerja — kerana perjalanan, parkir, akses dan bilangan juruteknik mula lebih penting daripada bilangan unit.",
      quoteEyebrow: "Sebut harga bertulis",
      quoteTitle: "Hantar bilangan unit dan campuran HP",
      quoteBody:
        "Beritahu berapa unit dinding dan kelas HP setiap satu. Anda terima kadar seunit bagi setiap kelas, pelan lawatan dan jumlah bertulis — biasanya pada hari bekerja yang sama.",
      exampleTitle: "Armada dinding campuran tiga puluh unit",
      exampleIntro:
        "Dua kelas, tiga puluh unit, satu lawatan: setiap kelas dinilai pada baris pukalnya sendiri, kemudian dijumlahkan.",
      exampleNote:
        "Aritmetik yang sama digunakan dalam sebut harga. Unit tidak pernah dicaj pada kelas yang bukan miliknya, dan armada campuran tidak pernah dipuratakan menjadi satu kadar.",
      cardsTitle: "Tiga peringkat sebut harga",
      cardsIntro:
        "Dari 100 unit kerja keluar daripada tangga. Setiap peringkat di bawah ialah perbualan berbeza, bukan diskaun lebih besar.",
      scopeTitle: "Apa yang termasuk dalam lawatan pukal unit dinding",
      scopeIntro:
        "Jumlah unit tidak mengubah skop — satu unit mendapat lawatan yang sama sama ada yang pertama daripada sepuluh atau yang terakhir daripada sembilan puluh.",
      scope: [
        { title: "Penapis, blower dan aliran udara", body: "Penapis dicuci, roda blower dan perumahnya dibersihkan, aliran udara diperiksa di outlet. Punca paling biasa unit dinding tidak sejuk masih penapis tersumbat dan blower padat." },
        { title: "Kedua-dua gegelung dibilas", body: "Penyejat dalaman dari hadapan, kondenser luaran dari dalam ke luar, sirip diperiksa untuk bengkok dan lapisan kelabu yang bermakna lawatan seterusnya perlu cuci kimia." },
        { title: "Saliran dibuktikan, bukan diandaikan", body: "Dulang dibersihkan, saliran dihembus, kemudian diuji dengan air. Di bangunan tinggi kami beritahu jika tersumbat di paip kongsi, bukan di unit anda." },
        { title: "Bacaan direkod seunit", body: "Arus berjalan, keadaan kapasitor, tekanan gas dan perbezaan suhu ditulis pada helaian dengan label unit itu sendiri, supaya lawatan seterusnya boleh dibandingkan." },
        { title: "Satu lawatan, satu invois", body: "Unit dikerjakan dalam satu lawatan berjadual jika tapak mengizinkan, dan invois menunjukkan kelas kuantiti yang dicaj untuk setiap unit." },
      ],
      excludedTitle: "Tidak termasuk dalam kadar pukal",
      excluded: [
        "Cuci kimia atau overhaul — setiap satu dicaj pada kategorinya sendiri, tidak pernah digabung ke dalam kadar servis.",
        "Alat ganti, gas dan kerja pembaikan — disebut harga berasingan selepas diagnosis.",
        "Perjalanan tambahan di luar liputan Lembah Klang, parkir, atau caj lif dan akses bangunan.",
        "Kerja tanggal, pindah atau pemasangan.",
      ],
      stepsTitle: "Cara kerja pukal unit dinding ditempah",
      steps: [
        { title: "Kiraan dan kelas", body: "Hantar bilangan unit mengikut kelas kuasa dan alamat. Kami sahkan peringkat yang terpakai sebelum sesiapa bergerak." },
        { title: "Pemeriksaan tapak jika perlu", body: "Dari 100 unit, atau jika akses luar biasa, kami lihat tapak dahulu — itulah asas sebut harga bertulis." },
        { title: "Satu lawatan berjadual", body: "Juruteknik diperuntukkan untuk siap dalam tetingkap yang dipersetujui, unit dikerjakan mengikut urutan supaya tiada yang tertinggal." },
        { title: "Rekod seunit dan invois", body: "Setiap unit ada baris bacaannya sendiri dan invois menyatakan kelas serta peringkat yang dikenakan." },
      ],
      guidanceTitle: "Memilih antara servis pukal dan kontrak",
      guidance: [
        "Lawatan pukal membaiki keadaan armada hari ini: pembelian yang betul apabila unit sudah sampai masanya, apabila penyewaan bermula atau berakhir, atau apabila pemilik baharu mengambil alih bangunan dan tidak tahu keadaan peralatan.",
        "Kontrak penyelenggaraan ialah pembelian sebaliknya: bilangan lawatan setahun yang tetap, mengikut jadual, dengan rekod disimpan untuk anda. Jika armada melebihi kira-kira dua puluh unit dan kekal di tangan anda, kontrak biasanya lebih murah daripada menempah secara reaktif.",
      ],
      faqTitle: "Soalan pukal unit dinding",
      faqs: [
        { question: "Berapa kos servis pukal unit dinding?", answer: "Pada 20–49 unit lapisan ialah 15% diskaun: RM 102 seunit untuk servis biasa 1.0–1.5 HP dan RM 136 untuk cuci kimia; 2.0–2.5 HP RM 119 dan RM 179, 3.0–3.5 HP RM 145 dan RM 213. Pada 50–99 unit 20%, dari 100 unit 25%. Setiap kelas dinilai daripada kadar standardnya sendiri." },
        { question: "Adakah diskaun peratus bergabung dengan kadar pukal?", answer: "Tidak. Tangganya 5% pada 5–9 unit, 10% pada 10–19, 15% pada 20–49, 20% pada 50–99 dan 25% dari 100 unit. Hanya lapisan yang anda masuki terpakai — lapisan tidak pernah ditambah." },
        { question: "Boleh campur kelas kuasa dalam satu kerja?", answer: "Boleh, dan kebanyakan kerja memang campuran. Setiap unit dicaj pada kadar kelasnya sendiri dan kuantiti dijumlahkan." },
        { question: "Mengapa 100 unit hanya sebut harga?", answer: "Kerana pada saiz itu kos ditentukan oleh akses, parkir, tempahan lif, bilangan juruteknik dan bilangan hari — tiada angka seunit yang boleh menanggungnya dengan jujur." },
        { question: "Adakah cuci kimia juga lebih murah secara pukal?", answer: "Ya, pada kadarnya sendiri: pada 20–49 unit cuci kimia ialah RM 136 untuk 1.0–1.5 HP, RM 179 untuk 2.0–2.5 HP dan RM 213 untuk 3.0–3.5 HP. Kiraan servis dan cucian tidak pernah digabung." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Semua servis pukal", key: "bulkServicing" },
        { label: "Kadar pukal cassette siling", key: "bulkCassette" },
        { label: "Hab unit dinding", key: "wallMountServicing" },
        { label: "Servis asas unit dinding", key: "wallBasic" },
        { label: "Cuci kimia pukal", key: "bulkChemicalWash" },
        { label: "Servis rutin pukal", key: "bulkRoutineServicing" },
        { label: "Cuci kimia unit dinding", key: "wallWash" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah lawatan pukal unit dinding",
      quoteCta: "Minta sebut harga pukal",
      backToParent: "Semua servis pukal",
      unitWord: "unit",
      quotationLabel: "Sebut harga",
      perUnitLabel: "Seunit",
      capacityLabel: "Kapasiti",
      ladderLabels: {
        standard: "1–4",
        five: "5–9",
        ten: "10–19",
        bulk20: "20–49",
        bulk50: "50–99",
        custom100: "100–199",
        corporate200: "200–499",
        enterprise500: "500+",
      },
    },
    zh: {
      title: "壁挂机批量保养 RM 90 起每台",
      description:
        "壁挂机批量保养：5–9 台减 5%、10–19 台减 10%、20–49 台减 15%、50–99 台减 20%、100 台起减 25%，各匹数段按自己的标准价计算。",
      eyebrow: "批量 · 壁挂机",
      h1: "壁挂机批量空调保养，按匹数段计价",
      lead:
        "壁挂机机队最容易批量报价，也最容易算错：三个匹数段、两项服务，折扣必须落在每个匹数段自己的价格上，而不是一个平均数字。",
      intro: [
        "本页公布的就是办公室实际在用的阶梯。5 台以下不变；5–9 台每段自身价格减 5%，10–19 台减 10%；之后百分比逐档加深：20–49 台 15%、50–99 台 20%、100 台起 25%，各档绝不叠加。每一栏都是该匹数段自身价格减去该档百分比，本页与价目表同步公布。",
        "真实工程里最关键的是混合机队。一间店铺有 4 台 1.0–1.5 HP 加 2 台 2.0–2.5 HP，不是「6 台按小匹数价」——每台按自己的价格行计费、再加总，报价单上两条线都要写出来。",
      ],
      ladderTitle: "完整阶梯，逐匹数段列出",
      ladderNote: "每台、每次上门，以马币计。每一栏为该匹数段自身价格减去该档百分比，100 台起为 25%，并以书面报价确认。",
      ladderCaption: "壁挂机",
      bulkTitle: "到 20 台时改变什么",
      bulkBody:
        "20 台起折扣加深到 15%：1.0–1.5 HP 常规保养每台 RM 102、化学清洗 RM 136，较大匹数段同样按自身价格减 15%。50 台为 20%，100 台起 25%，并以书面报价确认——因为车程、停车、进出条件与所需技师人数，比台数更能左右成本。",
      quoteEyebrow: "书面报价",
      quoteTitle: "发来台数与匹数组合",
      quoteBody:
        "告诉我们壁挂机的台数，以及分别属于哪个匹数段。我们会按段给出单价、上门安排与书面总额，通常同一工作日内回复。",
      exampleTitle: "30 台混合壁挂机队",
      exampleIntro: "两个匹数段、30 台、一次上门：每段按自己的批量行计价，然后相加。",
      exampleNote: "报价单用的是同一套算术：机器绝不会按不属于它的匹数段计费，混合机队也绝不平均成一个价。",
      cardsTitle: "三个报价层级",
      cardsIntro: "100 台起离开阶梯。下面每个层级是对另一种沟通，不是更大的折扣。",
      scopeTitle: "批量上门包含什么",
      scopeIntro: "数量不改变范围——第一台和第九十台做的是同一套工序。",
      scope: [
        { title: "滤网、风轮与风量", body: "清洗滤网，清理风轮与风壳，测量出风口风量。壁挂机不冷最常见的原因仍是滤网堵塞与风轮积尘。" },
        { title: "两面盘管冲洗", body: "室内蒸发器由前往后、室外冷凝器由内向外冲洗，并检查翅片弯曲与灰膜——后者意味着下次该做化学清洗。" },
        { title: "排水实测，不靠猜", body: "清理水盘、吹通排水管，再用水试流。高层住宅若堵塞在公共立管，我们会直接说明，而不是算在您机器头上。" },
        { title: "逐台记录读数", body: "运行电流、电容状态、冷媒压力与温差，按机器编号写在记录表上，方便下次对比。" },
        { title: "一次上门，一张发票", body: "现场允许时一次上门做完，发票上注明每台适用的数量档位。" },
      ],
      excludedTitle: "批量价不包含",
      excluded: [
        "化学清洗或大修——各按自己的类别计费，绝不并入常规保养价。",
        "零件、冷媒与维修人工——诊断后另行报价。",
        "巴生谷以外的额外车程、停车费，以及大楼收取的电梯与进出费用。",
        "拆机、移机或安装工程。",
      ],
      stepsTitle: "批量壁挂工程怎么预约",
      steps: [
        { title: "报数量与匹数", body: "提供各匹数段的台数与地址，出发前先确认适用档位。" },
        { title: "需要时先看现场", body: "100 台起或进出条件特殊时先勘查现场——公式给出方向，书面报价以现场为依据。" },
        { title: "一次排期完成", body: "按约定窗口分配技师，按顺序作业，不漏台。" },
        { title: "逐台记录与发票", body: "每台独立读数行，发票注明匹数段与档位。" },
      ],
      guidanceTitle: "批量保养还是保养合约",
      guidance: [
        "批量上门解决机队当下的状态：到期该做、租约开始或结束、新业主接手不知道设备状况时，这是正确的购买。",
        "保养合约是另一种购买：一年固定次数、按计划上门、记录替你保留。机队超过约 20 台又长期自用，合约通常比被动叫单便宜——前提是这些机器值得保养。",
      ],
      faqTitle: "壁挂批量常见问题",
      faqs: [
        { question: "壁挂批量保养多少钱？", answer: "20–49 台为 15% 折扣：1.0–1.5 HP 常规保养每台 RM 102、化学清洗 RM 136；2.0–2.5 HP 为 RM 119 与 RM 179，3.0–3.5 HP 为 RM 145 与 RM 213。50–99 台 20%，100 台起 25%，各段按自身标准价计算。" },
        { question: "百分比折扣会和批量价叠加吗？", answer: "不会。5–9 台减 5%，10–19 台减 10%；20 台起固定批量价完全取代折扣，两者绝不相加。" },
        { question: "同一工程可以混合匹数吗？", answer: "可以，而且多数工程都是混合的。每台按自己匹数段的价计费，数量相加，绝不因为同栋楼就按小匹数计。" },
        { question: "100 台起为什么还要书面报价？", answer: "单价是 band 自身价格减 25%，但到那个规模，成本还取决于进出条件、停车、电梯预约、技师人数与工期，所以最终金额由书面报价确认。" },
        { question: "化学清洗批量也便宜吗？", answer: "是，按自身价格：20–49 台时 1.0–1.5 HP 为 RM 136、2.0–2.5 HP 为 RM 179、3.0–3.5 HP 为 RM 213。保养与清洗的台数绝不合并凑档。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "全部批量服务", key: "bulkServicing" },
        { label: "卡式机批量价格", key: "bulkCassette" },
        { label: "壁挂机专区", key: "wallMountServicing" },
        { label: "壁挂机常规保养", key: "wallBasic" },
        { label: "批量化学清洗", key: "bulkChemicalWash" },
        { label: "批量常规保养", key: "bulkRoutineServicing" },
        { label: "壁挂机化学清洗", key: "wallWash" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约壁挂机批量上门",
      quoteCta: "索取批量报价",
      backToParent: "全部批量服务",
      unitWord: "台",
      quotationLabel: "另行报价",
      perUnitLabel: "每台",
      capacityLabel: "匹数",
      ladderLabels: {
        standard: "1–4",
        five: "5–9",
        ten: "10–19",
        bulk20: "20–49",
        bulk50: "50–99",
        custom100: "100–199",
        corporate200: "200–499",
        enterprise500: "500+",
      },
    },
  },

  cassette: {
    en: {
      title: "Cassette Bulk Servicing, RM 140+",
      description:
        "Bulk ceiling cassette servicing: published per-unit rates for 20–49 and 50–99 units across all five cassette bands up to 6.0 HP, with access, panel and pump work included. Written quotes from 100 units.",
      eyebrow: "Bulk · ceiling cassette",
      h1: "Bulk ceiling cassette servicing, all five bands",
      lead:
        "Cassette fleets are quoted separately from wall units and always will be: the rates are their own, the bands run to 6.0 HP, and the labour is a ceiling job with tiles, hangers and a condensate pump rather than a bracket on a wall.",
      intro: [
        "The published cassette rates run at 15% off at 20–49 units and 20% at 50–99, so a 1.0–1.5 HP normal service is RM 136 per unit at twenty to forty-nine and RM 128 at fifty or more. A 5.0–6.0 HP cassette is RM 247 in the twenty-unit tier — it is a bigger machine, it takes longer, and it is never charged at the small band's rate just because it sits in the same ceiling.",
        "What makes a cassette job different at volume is access. Forty cassettes across two office floors is a lift booking, a bay-by-bay plan, protection for the floor below and a working window that does not cost the tenant a day of business. That is planned before the price is confirmed, not discovered on the day.",
      ],
      ladderTitle: "The cassette ladder, all five bands",
      ladderNote:
        "Per unit, one visit, Ringgit Malaysia. Each column is the band's own rate less the tier's percentage — 15% at 20–49, 20% at 50–99 and 25% from 100 units, where a written quotation after a site check confirms the job.",
      ladderCaption: "Ceiling cassette",
      bulkTitle: "Why the cassette rate is not the wall rate",
      bulkBody:
        "A cassette has a drop panel that has to come off and go back square, a blower inside the casing, a drain pan with a condensate pump and a float switch that must be tested, and a ceiling void that limits how the work can be done. The published rates reflect that labour, which is why a cassette service starts higher than the wall service of the same capacity and why the two ladders are never averaged.",
      quoteEyebrow: "Written quotation",
      quoteTitle: "Send the cassette count, the HP mix and the ceiling",
      quoteBody:
        "Access is what changes a cassette job, not the unit count alone: ceiling height, lift availability, after-hours working and how the floors are phased. Give us those and we price the programme in writing.",
      exampleTitle: "A forty-cassette office floor",
      exampleIntro:
        "One floor, forty cassettes, after hours: the twenty-to-forty-nine tier applies to each band on its own row.",
      exampleNote:
        "Panel refitting, pump testing and drain proving are in the scope of every line. Ceiling works beyond the panel opening are not, and are quoted separately before anyone cuts a tile.",
      cardsTitle: "Above ninety-nine cassettes",
      cardsIntro:
        "From 100 units the cassette job becomes a programme: access plan, lift bookings, floor-by-floor scheduling and a written price.",
      scopeTitle: "What a bulk cassette visit includes",
      scopeIntro:
        "Same scope per unit as a single cassette service — the volume changes the plan, not the work.",
      scope: [
        {
          title: "Panel off, filters and blower",
          body:
            "Drop panel removed and set down safely, filters washed, blower wheel and housing cleaned inside the casing, panel washed and refitted square.",
        },
        {
          title: "Coil rinsed, airflow compared",
          body:
            "Evaporator rinsed through the panel opening and airflow compared with the reading taken at the start, so a unit that is still restricted is reported rather than signed off.",
        },
        {
          title: "Drain pan, pump and float switch",
          body:
            "Pan cleared, condensate pump tested by lifting water and watching it discharge, float switch checked. A cassette service without a pump test is not a service.",
        },
        {
          title: "Ceiling and hanger check",
          body:
            "Tiles lifted and reinstated, hanger rods checked for movement, and any stained tile recorded so you know which unit caused it.",
        },
        {
          title: "Per-unit record",
          body:
            "Every cassette is labelled by floor and position on the report, with its readings and any recommendation for wash or overhaul.",
        },
      ],
      excludedTitle: "Not included in the cassette bulk rate",
      excluded: [
        "Chemical wash or overhaul — each is a separate category with its own rate.",
        "Pump replacement, parts and refrigerant — quoted after testing or diagnosis.",
        "Ceiling works, new tiles, grid repair or structural support.",
        "Scaffolding, gondola or lift charges imposed by the building.",
      ],
      stepsTitle: "How a cassette bulk job is planned",
      steps: [
        {
          title: "Count, bands and access",
          body:
            "Unit count per band, number of floors, lift availability and the working window are confirmed first — they decide whether the tier price is even achievable.",
        },
        {
          title: "Site walk where needed",
          body:
            "From 100 units, or where the ceiling is unusually high or crowded, we walk the floor before quoting.",
        },
        {
          title: "Bay-by-bay schedule",
          body:
            "Units are worked in groups so the floor keeps its cooling, with after-hours slots for occupied offices.",
        },
        {
          title: "Report and invoice",
          body:
            "A per-unit report by floor and position, and an invoice stating the band and tier applied to each line.",
        },
      ],
      guidanceTitle: "Bulk service, or a maintenance programme",
      guidance: [
        "Book bulk when the fleet is due and you know it: a new tenancy, the end of a lease, a handover, or a year that slipped. The published rate is the honest price for one pass over the ceiling.",
        "For an occupied office above twenty cassettes, a scheduled programme is usually the better buy: the same units are serviced on a rhythm that matches their use, and the paperwork accumulates into something a landlord or an auditor will accept.",
      ],
      faqTitle: "Cassette bulk questions",
      faqs: [
        {
          question: "How much is bulk cassette servicing?",
          answer:
            "At 20–49 units: RM 136 for 1.0–1.5 HP, RM 170 for 2.0–2.5 HP, RM 196 for 3.0–3.5 HP, RM 247 for 4.0–4.5 HP and RM 289 for 5.0–6.0 HP. At 50–99 units: RM 128, RM 160, RM 184, RM 232 and RM 272. Chemical wash is priced from its own standard rate on the same ladder.",
        },
        {
          question: "Are cassette bulk rates the same as wall bulk rates?",
          answer:
            "No, and they are never averaged. A cassette is a ceiling job with a panel, a pump and a void; the wall ladder does not apply to it and the cassette ladder does not apply to wall units.",
        },
        {
          question: "Do you work after hours?",
          answer:
            "Yes. For occupied offices and clinics most cassette work is done after closing or at weekends, bay by bay, so the floor is back to normal before the next working morning.",
        },
        {
          question: "What if some cassettes are 5.0 HP and others 1.5 HP?",
          answer:
            "Each unit is charged on its own band's row. A mixed ceiling is normal in offices that were extended over time, and the report lists every unit by floor and position with its band.",
        },
        {
          question: "Is the condensate pump tested at every visit?",
          answer:
            "Yes. It is lifted, watched and checked against the float switch on every cassette, because a failed pump is what stains a ceiling tile — the repair is always cheaper than the ceiling.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "All bulk servicing", key: "bulkServicing" },
        { label: "Wall-mounted bulk rates", key: "bulkWall" },
        { label: "Ceiling cassette hub", key: "cassetteServicing" },
        { label: "Cassette basic servicing", key: "cassetteBasic" },
        { label: "Bulk chemical wash", key: "bulkChemicalWash" },
        { label: "Bulk routine servicing", key: "bulkRoutineServicing" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book a bulk cassette visit",
      quoteCta: "Request a bulk quotation",
      backToParent: "All bulk servicing",
      unitWord: "units",
      quotationLabel: "Quotation",
      perUnitLabel: "Per unit",
      capacityLabel: "Capacity",
      ladderLabels: {
        standard: "1–4",
        five: "5–9",
        ten: "10–19",
        bulk20: "20–49",
        bulk50: "50–99",
        custom100: "100–199",
        corporate200: "200–499",
        enterprise500: "500+",
      },
    },
    ms: {
      title: "Servis Pukal Cassette Siling, RM 140+",
      description:
        "Servis pukal cassette siling: kadar seunit diterbitkan untuk 20–49 dan 50–99 unit bagi kelima-lima kelas hingga 6.0 HP, termasuk kerja akses, panel dan pam. Sebut harga bertulis dari 100 unit.",
      eyebrow: "Pukal · cassette siling",
      h1: "Servis pukal cassette siling, kelima-lima kelas",
      lead:
        "Armada cassette dinilai berasingan daripada unit dinding dan akan kekal begitu: kadarnya sendiri, kelasnya hingga 6.0 HP, dan kerjanya kerja siling dengan panel, rod gantung dan pam kondensat — bukan braket di dinding.",
      intro: [
        "Kadar pukal cassette ialah 15% diskaun pada 20–49 unit dan 20% pada 50–99, jadi servis biasa 1.0–1.5 HP ialah RM 136 seunit pada dua puluh hingga empat puluh sembilan dan RM 128 pada lima puluh ke atas. Cassette 5.0–6.0 HP ialah RM 247 dalam peringkat dua puluh unit — mesin lebih besar, kerja lebih lama, dan tidak pernah dicaj pada kadar kelas kecil semata-mata kerana berada dalam siling yang sama.",
        "Yang membezakan kerja cassette secara pukal ialah akses. Empat puluh cassette di dua tingkat pejabat bermakna tempahan lif, pelan mengikut seksyen, perlindungan lantai di bawah dan tetingkap kerja yang tidak merugikan penyewa sehari perniagaan.",
      ],
      ladderTitle: "Tangga cassette, kelima-lima kelas",
      ladderNote:
        "Seunit, satu lawatan, Ringgit Malaysia. Setiap kolum ialah kadar kelas itu sendiri tolak peratusan lapisan — 15% pada 20–49, 20% pada 50–99 dan 25% dari 100 unit; 100 unit ke atas disebut harga secara bertulis selepas pemeriksaan tapak.",
      ladderCaption: "Cassette siling",
      bulkTitle: "Mengapa kadar cassette bukan kadar dinding",
      bulkBody:
        "Cassette ada panel turun yang perlu dibuka dan dipasang semula lurus, blower dalam selongsong, dulang dengan pam kondensat dan suis apungan yang mesti diuji, serta ruang siling yang mengehadkan cara kerja. Kadar yang diterbitkan mencerminkan kerja itu, sebab itu servis cassette bermula lebih tinggi daripada servis dinding kapasiti sama.",
      quoteEyebrow: "Sebut harga bertulis",
      quoteTitle: "Hantar bilangan cassette, campuran HP dan siling",
      quoteBody:
        "Akses yang mengubah kerja cassette, bukan bilangan unit semata-mata: ketinggian siling, ketersediaan lif, kerja luar waktu dan cara tingkat difasakan. Beri maklumat itu dan kami nilai program secara bertulis.",
      exampleTitle: "Satu tingkat pejabat, empat puluh cassette",
      exampleIntro:
        "Satu tingkat, empat puluh cassette, selepas waktu kerja: peringkat dua puluh hingga empat puluh sembilan dikenakan pada setiap kelas di barisnya sendiri.",
      exampleNote:
        "Pemasangan semula panel, ujian pam dan pembuktian saliran termasuk dalam setiap baris. Kerja siling melebihi bukaan panel tidak termasuk dan disebut harga berasingan.",
      cardsTitle: "Melebihi sembilan puluh sembilan cassette",
      cardsIntro:
        "Dari 100 unit kerja cassette menjadi program: pelan akses, tempahan lif, jadual tingkat demi tingkat dan harga bertulis.",
      scopeTitle: "Apa yang termasuk dalam lawatan pukal cassette",
      scopeIntro:
        "Skop setiap unit sama seperti servis cassette tunggal — jumlah unit mengubah pelan, bukan kerja.",
      scope: [
        { title: "Panel dibuka, penapis dan blower", body: "Panel turun ditanggalkan dan diletakkan dengan selamat, penapis dicuci, roda blower dan perumah dibersihkan dalam selongsong, panel dicuci dan dipasang semula lurus." },
        { title: "Gegelung dibilas, aliran udara dibandingkan", body: "Penyejat dibilas melalui bukaan panel dan aliran udara dibandingkan dengan bacaan awal, supaya unit yang masih terhad dilaporkan, bukan disahkan selesai." },
        { title: "Dulang, pam dan suis apungan", body: "Dulang dibersihkan, pam kondensat diuji dengan menaikkan air dan memerhati lepasan, suis apungan diperiksa. Servis cassette tanpa ujian pam bukan servis." },
        { title: "Pemeriksaan siling dan rod", body: "Panel siling diangkat dan dipasang semula, rod gantung diperiksa, dan panel berkesan dicatat supaya anda tahu unit mana puncanya." },
        { title: "Rekod seunit", body: "Setiap cassette dilabel mengikut tingkat dan kedudukan dalam laporan, dengan bacaan dan cadangan cucian atau overhaul." },
      ],
      excludedTitle: "Tidak termasuk dalam kadar pukal cassette",
      excluded: [
        "Cuci kimia atau overhaul — kategori berasingan dengan kadarnya sendiri.",
        "Penggantian pam, alat ganti dan gas — disebut harga selepas ujian atau diagnosis.",
        "Kerja siling, panel baharu, pembaikan grid atau sokongan struktur.",
        "Perancah, gondola atau caj lif yang dikenakan bangunan.",
      ],
      stepsTitle: "Cara kerja pukal cassette dirancang",
      steps: [
        { title: "Kiraan, kelas dan akses", body: "Bilangan unit mengikut kelas, bilangan tingkat, ketersediaan lif dan tetingkap kerja disahkan dahulu." },
        { title: "Tinjauan tapak jika perlu", body: "Dari 100 unit, atau jika siling luar biasa tinggi atau padat, kami tinjau dahulu sebelum sebut harga." },
        { title: "Jadual mengikut seksyen", body: "Unit dikerjakan berkumpulan supaya lantai kekal sejuk, dengan slot selepas waktu kerja untuk pejabat yang beroperasi." },
        { title: "Laporan dan invois", body: "Laporan seunit mengikut tingkat dan kedudukan, serta invois yang menyatakan kelas dan peringkat bagi setiap baris." },
      ],
      guidanceTitle: "Servis pukal atau program penyelenggaraan",
      guidance: [
        "Tempah pukal apabila armada sudah sampai masanya dan anda tahu keadaannya: penyewaan baharu, tamat pajakan, serahan, atau setahun yang terlepas.",
        "Untuk pejabat yang beroperasi dengan lebih dua puluh cassette, program berjadual biasanya lebih berbaloi: unit yang sama diservis mengikut irama penggunaan, dan dokumen terkumpul menjadi sesuatu yang boleh diterima tuan tanah atau juruaudit.",
      ],
      faqTitle: "Soalan pukal cassette",
      faqs: [
        { question: "Berapa kos servis pukal cassette?", answer: "Pada 20–49 unit: RM 136 untuk 1.0–1.5 HP, RM 170 untuk 2.0–2.5 HP, RM 196 untuk 3.0–3.5 HP, RM 247 untuk 4.0–4.5 HP dan RM 289 untuk 5.0–6.0 HP. Pada 50–99 unit: RM 128, RM 160, RM 184, RM 232 dan RM 272. Cuci kimia dikira daripada kadar standardnya pada tangga yang sama." },
        { question: "Adakah kadar cassette sama dengan unit dinding?", answer: "Tidak, dan tidak pernah dipuratakan. Cassette ialah kerja siling dengan panel, pam dan ruang; tangga dinding tidak terpakai, dan sebaliknya." },
        { question: "Boleh kerja selepas waktu pejabat?", answer: "Boleh. Untuk pejabat dan klinik, kebanyakan kerja cassette dibuat selepas tutup atau hujung minggu, mengikut seksyen." },
        { question: "Jika ada cassette 5.0 HP dan 1.5 HP?", answer: "Setiap unit dicaj pada baris kelasnya sendiri. Siling bercampur biasa berlaku di pejabat yang diperluas, dan laporan menyenaraikan setiap unit mengikut tingkat dan kedudukan." },
        { question: "Adakah pam kondensat diuji setiap lawatan?", answer: "Ya. Ia dinaikkan, diperhati dan diperiksa bersama suis apungan pada setiap cassette, kerana pam rosak itulah yang mengotorkan panel siling." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Semua servis pukal", key: "bulkServicing" },
        { label: "Kadar pukal unit dinding", key: "bulkWall" },
        { label: "Hab cassette siling", key: "cassetteServicing" },
        { label: "Servis asas cassette", key: "cassetteBasic" },
        { label: "Cuci kimia pukal", key: "bulkChemicalWash" },
        { label: "Servis rutin pukal", key: "bulkRoutineServicing" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah lawatan pukal cassette",
      quoteCta: "Minta sebut harga pukal",
      backToParent: "Semua servis pukal",
      unitWord: "unit",
      quotationLabel: "Sebut harga",
      perUnitLabel: "Seunit",
      capacityLabel: "Kapasiti",
      ladderLabels: {
        standard: "1–4",
        five: "5–9",
        ten: "10–19",
        bulk20: "20–49",
        bulk50: "50–99",
        custom100: "100–199",
        corporate200: "200–499",
        enterprise500: "500+",
      },
    },
    zh: {
      title: "天花卡式机批量保养 RM 140 起每台",
      description:
        "天花卡式机批量保养：按五个匹数段（最高 6.0 HP）公布每台价格，20–49 台减 15%、50–99 台减 20%、100 台起减 25%，含进出、面板与水泵作业。",
      eyebrow: "批量 · 天花卡式机",
      h1: "天花卡式机批量保养，五个匹数段齐备",
      lead:
        "卡式机机队与壁挂机分开计价，以后也是如此：自己的价格、匹数段最高到 6.0 HP，而且是天花板工程——面板、吊杆与冷凝水泵，不是墙上一块支架。",
      intro: [
        "卡式机批量价为 20–49 台减 15%、50–99 台减 20%，即 1.0–1.5 HP 常规保养每台 RM 136（20–49 台）与 RM 128（50 台以上）。5.0–6.0 HP 卡式机在 20 台档为 RM 247——机器更大、耗时更长，绝不因为同一个天花就按小匹数计费。",
        "卡式机批量作业真正的难点是进出条件。两层办公室共 40 台，意味着电梯预约、分区施工计划、下层地面保护，以及一个不让租户损失一天营业的施工窗口。",
      ],
      ladderTitle: "卡式机阶梯，五个匹数段",
      ladderNote: "每台、每次上门，以马币计。每一栏为该匹数段自身价格减去该档百分比——20–49 台 15%、50–99 台 20%、100 台起 25%，并在现场查看后以书面报价确认。",
      ladderCaption: "天花卡式机",
      bulkTitle: "为什么卡式机价不等于壁挂机价",
      bulkBody:
        "卡式机有必须拆下并方正装回的下垂面板、机壳内的风轮、带冷凝水泵与浮球开关的水盘，以及限制施工方式的天花空间。公布的价格反映这些工序，所以同匹数的卡式机保养起点高于壁挂机，两套阶梯绝不平均。",
      quoteEyebrow: "书面报价",
      quoteTitle: "发来台数、匹数组合与天花条件",
      quoteBody:
        "改变卡式机成本的是进出条件，而不只是台数：天花高度、电梯安排、非营业时间施工，以及分层怎么排。把这些告诉我们，我们会书面报出一个方案价。",
      exampleTitle: "40 台卡式机的一层办公室",
      exampleIntro: "一层 40 台、打烊后施工：每个匹数段各自套用 20–49 台档的 15% 折扣。",
      exampleNote: "面板复装、水泵测试与排水实测都含在每一行里；面板开口以外的天花板工程不含，动工前另行报价。",
      cardsTitle: "超过 99 台卡式机",
      cardsIntro: "100 台起，卡式机工程变成一个方案：进出计划、电梯预约、逐层排期与书面价格。",
      scopeTitle: "卡式机批量上门包含什么",
      scopeIntro: "每台的范围与单台保养相同——台数改变计划，不改变工序。",
      scope: [
        { title: "拆面板、洗滤网与风轮", body: "安全拆下垂面板，清洗滤网，清理机壳内风轮与风壳，面板洗净后方正装回。" },
        { title: "冲洗盘管、对比风量", body: "从面板开口冲洗蒸发器，并与开工风量读数对比；仍然受限制的机器如实回报，不当作完工。" },
        { title: "水盘、水泵与浮球", body: "清理水盘，抬水测试冷凝水泵排水，检查浮球开关。没有水泵测试的卡式机保养不算保养。" },
        { title: "天花板与吊杆检查", body: "取下并装回天花板，检查吊杆有无松动，记录被水渍的板，方便判断是哪台机器造成。" },
        { title: "逐台记录", body: "报告按楼层与位置编号每台卡式机，附读数以及清洗或大修建议。" },
      ],
      excludedTitle: "卡式机批量价不包含",
      excluded: [
        "化学清洗或大修——各自独立类别、独立价格。",
        "更换水泵、零件与冷媒——测试或诊断后另行报价。",
        "天花板工程、新板、龙骨维修或结构支撑。",
        "大楼收取的脚手架、吊篮或电梯费用。",
      ],
      stepsTitle: "卡式机批量工程怎么安排",
      steps: [
        { title: "台数、匹数与进出", body: "先确认各段台数、楼层数、电梯可用性与施工窗口——这些决定档位价是否做得到。" },
        { title: "需要时先勘查", body: "100 台起，或天花异常高、管线拥挤时，先看现场再报价。" },
        { title: "分区排期", body: "分组作业，让楼层保持制冷；使用中的办公室安排非营业时间。" },
        { title: "报告与发票", body: "按楼层与位置的逐台报告，发票注明每行适用的匹数段与档位。" },
      ],
      guidanceTitle: "批量保养，还是保养方案",
      guidance: [
        "机器到期、状态清楚时选批量：新租约、租约结束、交接，或错过了一整年。公布价格就是过一遍天花板的诚实价。",
        "使用中的办公室超过 20 台，按计划上门通常更划算：同一批机器按使用强度定期保养，书面记录累积成业主或审计能接受的凭证。",
      ],
      faqTitle: "卡式机批量常见问题",
      faqs: [
        { question: "卡式机批量保养多少钱？", answer: "20–49 台：1.0–1.5 HP RM 136、2.0–2.5 HP RM 170、3.0–3.5 HP RM 196、4.0–4.5 HP RM 247、5.0–6.0 HP RM 289。50–99 台：RM 128、RM 160、RM 184、RM 232、RM 272。化学清洗按同一条阶梯由自身标准价计算。" },
        { question: "卡式机批量价与壁挂机一样吗？", answer: "不一样，也绝不平均。卡式机是有面板、水泵与天花空间的工程，壁挂阶梯不适用，反之亦然。" },
        { question: "可以非营业时间做吗？", answer: "可以。办公室与诊所的卡式机工程多安排在打烊后或周末，分区完成。" },
        { question: "有 5.0 HP 也有 1.5 HP 怎么办？", answer: "每台按自己匹数段的价格行计费。逐步扩建的办公室常有混合天花，报告会按楼层与位置列出每台的匹数段。" },
        { question: "每次都会测试冷凝水泵吗？", answer: "会。每次抬水观察并与浮球开关一起检查，因为坏掉的水泵正是弄脏天花板的元凶。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "全部批量服务", key: "bulkServicing" },
        { label: "壁挂机批量价格", key: "bulkWall" },
        { label: "卡式机专区", key: "cassetteServicing" },
        { label: "卡式机常规保养", key: "cassetteBasic" },
        { label: "批量化学清洗", key: "bulkChemicalWash" },
        { label: "批量常规保养", key: "bulkRoutineServicing" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约卡式机批量上门",
      quoteCta: "索取批量报价",
      backToParent: "全部批量服务",
      unitWord: "台",
      quotationLabel: "另行报价",
      perUnitLabel: "每台",
      capacityLabel: "匹数",
      ladderLabels: {
        standard: "1–4",
        five: "5–9",
        ten: "10–19",
        bulk20: "20–49",
        bulk50: "50–99",
        custom100: "100–199",
        corporate200: "200–499",
        enterprise500: "500+",
      },
    },
  },
};
