import type { RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * Programme pages: commercial bulk, corporate maintenance, and the contract
 * page that publishes the seven approved annual packages.
 *
 * The contract page is deliberately about the packages and the arithmetic —
 * `/services/maintenance` stays the service overview, so the two do not fight
 * over the same search intent.
 */
export type ProgrammeKey = "commercialBulk" | "corporate" | "contract";

export interface ProgrammeCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  pillarsTitle: string;
  pillarsIntro: string;
  pillars: { title: string; body: string }[];
  /** Contract page only. */
  packagesTitle?: string;
  packagesNote?: string;
  excludedTitle?: string;
  excluded?: string[];
  termsTitle?: string;
  terms?: { title: string; body: string }[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  quoteTitle: string;
  quoteBody: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  bookCta: string;
  quoteCta: string;
  warranty: string;
}

export const programmes: Record<ProgrammeKey, { route: RouteKey }> = {
  commercialBulk: { route: "commercialBulk" },
  corporate: { route: "corporateMaintenance" },
  contract: { route: "maintenanceContract" },
};

export const programmeKeys: ProgrammeKey[] = ["commercialBulk", "corporate", "contract"];

export const programmeCopy: Record<ProgrammeKey, Record<Locale, ProgrammeCopy>> = {
  commercialBulk: {
    en: {
      title: "Commercial Bulk Aircond Servicing",
      description:
        "Programme servicing for offices, retail and clinics: an asset register, a schedule your staff can work around, per-unit reporting and one invoice — priced from the approved bulk rates.",
      eyebrow: "Bulk · commercial programme",
      h1: "Commercial bulk servicing, run as a programme",
      lead: "A forty-unit building is not a big service job; it is a small operations problem. The price matters, but what decides whether the year goes well is whether anyone knows which unit is due, which one failed and what it cost.",
      intro: [
        "This page is for buildings that buy servicing by the year rather than by the visit: offices, retail floors, clinics, shophouses with several tenants, and the managers holding them together. The rates are the published bulk rates; what we add is the structure around them.",
        "None of it requires a contract. A programme can run visit by visit; the annual packages exist because most buildings prefer one fixed figure to forty separate invoices.",
      ],
      pillarsTitle: "What a programme adds to the rate",
      pillarsIntro:
        "The cleaning is the same work as a single service. These six things are what make forty units manageable — and they are what a building actually notices in month eight.",
      pillars: [
        {
          title: "An asset register",
          body: "Every unit labelled by floor and position, with its type and band recorded once. After that, the report, the invoice and the schedule all refer to U-3F-07 rather than the one above the copier.",
        },
        {
          title: "A schedule that survives the building",
          body: "Bays, floors and after-hours slots planned with whoever controls access — reception, security, the tenant. The rota is written before the first night, not discovered on it.",
        },
        {
          title: "Per-unit reporting",
          body: "Readings, findings and recommendations recorded for each unit. A clean unit and a failing one produce different pages, which is the point.",
        },
        {
          title: "One invoice, priced per band",
          body: "Every line states the band, the tier and the rate applied, so the figure reconciles at budget time instead of being argued about.",
        },
        {
          title: "After-hours without a shell game",
          body: "Nights and weekends are charged the same as weekdays on the published rows. What changes is the plan, not the rate.",
        },
        {
          title: "An escalation path",
          body: "If a unit is failing rather than dirty, it is reported with a price before anything is done. You decide, not the technician with a torch.",
        },
      ],
      stepsTitle: "How a commercial programme starts",
      steps: [
        {
          title: "Walk the building once",
          body: "Unit count by type and band, floors, access, lift, and how the building actually uses its cooling.",
        },
        {
          title: "Agree the shape of the year",
          body: "Two, four or twelve passes; which floors on which nights; what the report must contain for your landlord or auditor.",
        },
        {
          title: "Run it and keep the record",
          body: "Each visit produces the same sheet, so the third quarter can be compared with the first without a translation.",
        },
      ],
      quoteTitle: "Tell us what the building is",
      quoteBody:
        "Unit count by type and band, the number of floors, and the window you can give us. You get a written plan and a per-unit price for each band.",
      faqTitle: "Commercial bulk questions",
      faqs: [
        {
          question: "Do we have to sign a contract?",
          answer:
            "No. The published bulk rates apply visit by visit. Contracts exist for buildings that want a fixed annual figure and a named schedule; both routes are on the maintenance pages.",
        },
        {
          question: "How is a commercial job priced?",
          answer:
            "Per unit, per visit, by horsepower band — the same ladder as the wall and cassette bulk pages. A mixed fleet is priced line by line rather than averaged into one figure.",
        },
        {
          question: "Can you work around tenants?",
          answer:
            "Yes, and for retail and clinics it is the normal arrangement: nights, early mornings or Sundays, floor by floor, with the floor back in service before opening.",
        },
        {
          question: "What happens to a unit that is failing?",
          answer:
            "It is reported with a price. We do not repair unasked, and we do not wash a machine that needs an overhaul just to keep the schedule looking tidy.",
        },
        {
          question: "Do you cover multi-site portfolios?",
          answer:
            "Yes. The same register and report format are used across sites, so the paperwork reads the same in each building and can be compared at review.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "All bulk servicing", key: "bulkServicing" },
        { label: "Wall-mounted bulk rates", key: "bulkWall" },
        { label: "Cassette bulk rates", key: "bulkCassette" },
        { label: "Corporate maintenance", key: "corporateMaintenance" },
        { label: "Maintenance contracts", key: "maintenanceContract" },
      ],
      bookCta: "Plan a commercial programme",
      quoteCta: "Request a programme quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Pukal Komersial Aircond",
      description:
        "Servis berprogram untuk pejabat, runcit dan klinik: daftar aset, jadual yang boleh diikuti staf anda, laporan seunit dan satu invois — pada kadar pukal yang diterbitkan.",
      eyebrow: "Pukal · program komersial",
      h1: "Servis pukal komersial, dijalankan sebagai program",
      lead: "Bangunan empat puluh unit bukan kerja servis yang besar; ia masalah operasi yang kecil. Harga penting, tetapi yang menentukan perjalanan setahun ialah sama ada seseorang tahu unit mana yang tiba masanya, mana yang gagal, dan berapa kosnya.",
      intro: [
        "Halaman ini untuk bangunan yang membeli servis mengikut tahun, bukan mengikut lawatan: pejabat, tingkat runcit, klinik, rumah kedai berbilang penyewa, dan pengurus yang menguruskan semuanya. Kadarnya ialah kadar pukal yang diterbitkan; yang kami tambah ialah strukturnya.",
        "Tiada satu pun memerlukan kontrak. Program boleh berjalan lawatan demi lawatan; pakej tahunan ada kerana kebanyakan bangunan lebih suka satu angka tetap daripada empat puluh invois.",
      ],
      pillarsTitle: "Apa yang program tambah pada kadar",
      pillarsIntro:
        "Cuciannya sama seperti servis tunggal. Enam perkara ini yang menjadikan empat puluh unit terurus — dan inilah yang benar-benar dirasai bangunan pada bulan kelapan.",
      pillars: [
        {
          title: "Daftar aset",
          body: "Setiap unit dilabel mengikut tingkat dan kedudukan, dengan jenis dan kelasnya direkodkan sekali. Selepas itu laporan, invois dan jadual merujuk U-3F-07, bukan unit di atas mesin fotokopi.",
        },
        {
          title: "Jadual yang bertahan dengan bangunan",
          body: "Seksyen, tingkat dan slot luar waktu dirancang bersama pihak yang mengawal akses — penyambut tetamu, keselamatan, penyewa. Jadual ditulis sebelum malam pertama.",
        },
        {
          title: "Laporan seunit",
          body: "Bacaan, penemuan dan cadangan direkodkan bagi setiap unit. Unit bersih dan unit bermasalah menghasilkan halaman berbeza, dan itulah tujuannya.",
        },
        {
          title: "Satu invois, harga mengikut kelas",
          body: "Setiap baris menyatakan kelas, peringkat dan kadar yang digunakan, supaya angka boleh diselaraskan semasa pembentangan bajet.",
        },
        {
          title: "Luar waktu tanpa helah harga",
          body: "Malam dan hujung minggu dicaj sama seperti hari bekerja pada baris yang diterbitkan. Yang berubah ialah pelan, bukan kadar.",
        },
        {
          title: "Laluan eskalasi",
          body: "Jika unit gagal dan bukan sekadar kotor, ia dilaporkan dengan harga sebelum apa-apa dilakukan. Anda yang putuskan.",
        },
      ],
      stepsTitle: "Cara program komersial bermula",
      steps: [
        {
          title: "Tinjau bangunan sekali",
          body: "Bilangan unit mengikut jenis dan kelas, tingkat, akses, lif, dan cara bangunan menggunakan penyejukannya.",
        },
        {
          title: "Setuju bentuk tahun itu",
          body: "Dua, empat atau dua belas pusingan; tingkat mana pada malam apa; apa yang laporan perlu ada untuk tuan tanah atau juruaudit.",
        },
        {
          title: "Jalankan dan simpan rekod",
          body: "Setiap lawatan menghasilkan helaian yang sama, jadi suku ketiga boleh dibandingkan dengan suku pertama.",
        },
      ],
      quoteTitle: "Beritahu kami bentuk bangunan anda",
      quoteBody:
        "Bilangan unit mengikut jenis dan kelas, bilangan tingkat, dan tetingkap masa yang boleh diberi. Anda terima pelan bertulis dan harga seunit bagi setiap kelas.",
      faqTitle: "Soalan pukal komersial",
      faqs: [
        {
          question: "Perlukah kami menandatangani kontrak?",
          answer:
            "Tidak. Kadar pukal yang diterbitkan terpakai lawatan demi lawatan. Kontrak untuk bangunan yang mahu angka tahunan tetap dan jadual bernama; kedua-duanya ada di halaman penyelenggaraan.",
        },
        {
          question: "Bagaimana kerja komersial dinilai?",
          answer:
            "Seunit, setiap lawatan, mengikut kelas HP — tangga yang sama seperti halaman pukal dinding dan cassette. Armada bercampur dinilai baris demi baris, bukan dipuratakan.",
        },
        {
          question: "Boleh bekerja mengelilingi penyewa?",
          answer:
            "Boleh, dan bagi runcit serta klinik itulah susunan biasa: malam, awal pagi atau Ahad, tingkat demi tingkat, dengan tingkat sedia semula sebelum dibuka.",
        },
        {
          question: "Apa berlaku pada unit yang gagal?",
          answer:
            "Ia dilaporkan dengan harga. Kami tidak membaiki tanpa kebenaran, dan tidak mencuci mesin yang perlu overhaul hanya untuk melindungi jadual.",
        },
        {
          question: "Adakah anda meliputi portfolio berbilang lokasi?",
          answer:
            "Ya. Daftar dan format laporan yang sama digunakan di setiap lokasi, jadi dokumen boleh dibandingkan semasa semakan.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Semua servis pukal", key: "bulkServicing" },
        { label: "Kadar pukal unit dinding", key: "bulkWall" },
        { label: "Kadar pukal cassette", key: "bulkCassette" },
        { label: "Penyelenggaraan korporat", key: "corporateMaintenance" },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
      ],
      bookCta: "Rancang program komersial",
      quoteCta: "Minta sebut harga program",
      warranty: "Harga disahkan secara bertulis sebelum kerja; kerja dijamin sebulan.",
    },
    zh: {
      title: "商业场所批量空调保养",
      description:
        "面向办公室、零售与诊所的方案化保养：设备台账、可配合营业的排期、逐台报告与单张发票——全部按已公开的批量价计价。",
      eyebrow: "批量 · 商业方案",
      h1: "把商业批量保养当作一个方案来跑",
      lead: "四十台机器的大楼，不是一个「大保养」，而是一个小型的运营问题。价格当然重要，但决定这一年的，是有没有人清楚：哪台到期、哪台坏了、花了多少钱。",
      intro: [
        "本页写给按年采购、而不是按次采购的场所：办公室、零售楼层、诊所、多租户店屋，以及替它们操心的人。价格就是已公开的批量价；我们额外提供的是围绕价格的结构。",
        "这一切都不需要签合约。方案可以按次执行；年度套餐之所以存在，是因为多数楼宇宁愿看到一个固定数字，而不是四十张发票。",
      ],
      pillarsTitle: "方案在单价之外补上了什么",
      pillarsIntro:
        "清洁工序和单台保养完全一样。下面六件事，才是让四十台机器「管得动」的原因——也是大楼在第八个月真正感受得到的东西。",
      pillars: [
        {
          title: "设备台账",
          body: "每台按楼层与位置编号，机型与匹数段一次性登记。之后报告、发票与排期都写 U-3F-07，而不是「复印机上面那台」。",
        },
        {
          title: "排期要能配合大楼",
          body: "分区、楼层与非营业时段，与掌握进出的人一起安排——前台、保安、租户。班表在第一晚之前写好，而不是当晚才发现问题。",
        },
        {
          title: "逐台报告",
          body: "每台记录读数、发现与建议。干净的机器和有问题的机器给出不同的页面，这本来就是重点。",
        },
        {
          title: "一张发票，按匹数段计价",
          body: "每一行写明匹数段、档位与所用单价，预算会上数字对得上，而不是靠争。",
        },
        {
          title: "夜间施工不玩加价游戏",
          body: "公开价格行上，夜间与周末和白天同价。改变的是计划，不是单价。",
        },
        {
          title: "上报路径",
          body: "机器是「坏了」而不只是「脏了」时，先带价格上报，再决定做什么。决定权在您，不在拿着手电筒的技师。",
        },
      ],
      stepsTitle: "商业方案怎么开始",
      steps: [
        {
          title: "先走一遍大楼",
          body: "按机型与匹数段的台数、楼层、进出条件、电梯，以及大楼实际使用制冷的方式。",
        },
        {
          title: "定下这一年的形状",
          body: "两轮、四轮或十二轮；哪几层在哪几个晚上；报告要让房东或审计看得到什么。",
        },
        {
          title: "执行并保留记录",
          body: "每次上门产出的都是同一张表，第三季度可以直接和第一季度对比。",
        },
      ],
      quoteTitle: "告诉我们大楼是什么样子",
      quoteBody:
        "按机型与匹数段的台数、楼层数，以及能给的时段。您会收到书面方案与各匹数段的每台价格。",
      faqTitle: "商业批量常见问题",
      faqs: [
        {
          question: "一定要签合约吗？",
          answer:
            "不用。已公开的批量价按次适用。合约是给想要固定年度数字与写明排期的楼宇准备的，两种方式都在保养页面说明。",
        },
        {
          question: "商业项目怎么计价？",
          answer:
            "每台、每次上门、按匹数段——和壁挂机、卡式机批量页同一套阶梯。混合机队逐行计价，绝不平均成一个数字。",
        },
        {
          question: "能配合租户营业吗？",
          answer: "能，零售与诊所通常就是这样安排：夜间、清晨或周日，逐层推进，开门前恢复。",
        },
        {
          question: "机器坏了怎么处理？",
          answer:
            "带价格上报。未经同意不维修；该做化学大修的机器，也不会为了排期好看而随便洗一遍。",
        },
        {
          question: "多点位物业也接吗？",
          answer:
            "接。各点位使用同一份台账与报告格式，文件在每个建筑里读起来一样，复盘时可以直接比较。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "全部批量服务", key: "bulkServicing" },
        { label: "壁挂机批量价", key: "bulkWall" },
        { label: "卡式机批量价", key: "bulkCassette" },
        { label: "企业保养", key: "corporateMaintenance" },
        { label: "保养合约", key: "maintenanceContract" },
      ],
      bookCta: "规划商业方案",
      quoteCta: "索取方案报价",
      warranty: "价格动工前书面确认，工艺保修一个月。",
    },
  },

  corporate: {
    en: {
      title: "Corporate Aircond Maintenance",
      description:
        "Multi-site air-conditioning maintenance for companies, property managers and facility teams: one register, one reporting format, one named contact, and commitments we can actually keep.",
      eyebrow: "Commercial · corporate",
      h1: "Corporate maintenance across sites, not across a spreadsheet",
      lead: "A corporate account is not a bigger version of a house call. It is a set of buildings, several people who need to know what happened, and a finance department that wants the invoice to match the purchase order.",
      intro: [
        "We run corporate maintenance on three things: a register covering every unit on every site, a report format that is identical in each building, and one person who answers when something goes wrong on a Friday evening.",
        "What we will not do is promise service levels we cannot staff. The commitments below are the ones we can keep in a bad week — which is the only kind of commitment worth putting in writing.",
      ],
      pillarsTitle: "How a corporate account is run",
      pillarsIntro:
        "Multi-site work fails on the joins: a unit missing from the register, two sites reporting in different formats, an invoice without a PO. These six things exist to close those joins.",
      pillars: [
        {
          title: "One register, every site",
          body: "Units named by site, floor and position. Additions and removals are recorded when they happen, so the report and the invoice never disagree with the building.",
        },
        {
          title: "A named contact",
          body: "One number and one email for the account, not a general line. The person who answers can see your register and your history.",
        },
        {
          title: "Commitments we can staff",
          body: "A defined visit window, a written record after each visit, and a repair quoted before it is carried out. No round-the-clock promise the roster cannot survive.",
        },
        {
          title: "PO and e-invoice handling",
          body: "Quotations and invoices carry your PO reference, are issued per site or consolidated monthly, and include the e-invoice details your finance team needs.",
        },
        {
          title: "Reporting finance can use",
          body: "Per-unit findings, costs separated by service and band, and a year-end summary per site. The same shape every quarter, so comparisons mean something.",
        },
        {
          title: "Escalation that goes somewhere",
          body: "A failed unit is reported with photographs, a price and a recommendation — repair, overhaul or replace. The decision stays with you.",
        },
      ],
      stepsTitle: "How a corporate account starts",
      steps: [
        {
          title: "Survey each site",
          body: "Register built site by site: units, bands, access, and the constraints each building imposes.",
        },
        {
          title: "Agree the paperwork first",
          body: "Report format, PO reference, billing cycle and the named contact — agreed before the first visit, not after the first invoice.",
        },
        {
          title: "Run, report, review",
          body: "Every site on the same cadence, with a quarterly review that compares buildings rather than anecdotes.",
        },
      ],
      quoteTitle: "Send the sites and the numbers",
      quoteBody:
        "How many sites, how many units at each, and who signs off the invoices. You get a written proposal covering schedule, reporting and billing.",
      faqTitle: "Corporate maintenance questions",
      faqs: [
        {
          question: "Do you work with property and facility managers?",
          answer:
            "Yes. The register and reporting format are built for people who answer to a landlord or a board, including year-end summaries per site.",
        },
        {
          question: "Can we use our own PO and invoice process?",
          answer:
            "Yes — PO references on quotations and invoices, per-site or consolidated billing, and e-invoice details supplied before the first invoice is raised.",
        },
        {
          question: "What service levels can you commit to?",
          answer:
            "A defined visit window, a written record after every visit, and a repair priced before it is carried out. We do not promise round-the-clock attendance we cannot staff.",
        },
        {
          question: "What happens when a unit fails between visits?",
          answer:
            "It is attended as a breakdown, quoted separately, and recorded in the same register so the pattern is visible at the next review.",
        },
        {
          question: "Can the schedule change during the year?",
          answer:
            "Yes. Buildings get extensions, tenants change and floors close; the schedule is re-planned rather than quietly skipped.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial bulk servicing", key: "commercialBulk" },
        { label: "Maintenance contracts", key: "maintenanceContract" },
        { label: "Maintenance overview", key: "maintenance" },
        { label: "All bulk servicing", key: "bulkServicing" },
        { label: "Contact", key: "contact" },
      ],
      bookCta: "Request a corporate proposal",
      quoteCta: "Talk to us about sites",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Korporat",
      description:
        "Penyelenggaraan aircond berbilang lokasi untuk syarikat, pengurus hartanah dan pasukan fasiliti: satu daftar, satu format laporan, satu kenalan bernama, dan komitmen yang benar-benar boleh ditunaikan.",
      eyebrow: "Komersial · korporat",
      h1: "Penyelenggaraan korporat merentas lokasi, bukan merentas hamparan",
      lead: "Akaun korporat bukan versi lebih besar daripada lawatan rumah. Ia satu set bangunan, beberapa orang yang perlu tahu apa yang berlaku, dan jabatan kewangan yang mahu invois sepadan dengan pesanan belian.",
      intro: [
        "Kami menjalankan penyelenggaraan korporat atas tiga perkara: daftar yang meliputi setiap unit di setiap lokasi, format laporan yang sama di setiap bangunan, dan seorang yang menjawab apabila berlaku masalah pada Jumaat petang.",
        "Yang kami tidak lakukan ialah menjanjikan tahap perkhidmatan yang tidak dapat kami kendalikan. Komitmen di bawah ialah yang mampu kami tunaikan pada minggu yang buruk — dan itulah satu-satunya komitmen yang wajar ditulis.",
      ],
      pillarsTitle: "Cara akaun korporat dijalankan",
      pillarsIntro:
        "Kerja berbilang lokasi gagal pada sambungannya: unit tertinggal daripada daftar, dua lokasi melapor dalam format berbeza, invois tanpa PO. Enam perkara ini menutup sambungan itu.",
      pillars: [
        {
          title: "Satu daftar, setiap lokasi",
          body: "Unit dinamakan mengikut lokasi, tingkat dan kedudukan. Penambahan dan pembuangan direkodkan apabila berlaku, jadi laporan dan invois tidak bercanggah dengan bangunan.",
        },
        {
          title: "Kenalan bernama",
          body: "Satu nombor dan satu e-mel untuk akaun, bukan talian umum. Orang yang menjawab boleh melihat daftar dan sejarah anda.",
        },
        {
          title: "Komitmen yang mampu ditunaikan",
          body: "Tetingkap lawatan yang ditetapkan, rekod bertulis selepas setiap lawatan, dan pembaikan disebut harga sebelum dilakukan. Tiada janji 24 jam yang tidak mampu ditampung jadual.",
        },
        {
          title: "Pengendalian PO dan e-invois",
          body: "Sebut harga dan invois membawa rujukan PO anda, dikeluarkan mengikut lokasi atau disatukan bulanan, dengan butiran e-invois yang diperlukan pasukan kewangan.",
        },
        {
          title: "Laporan yang boleh diguna kewangan",
          body: "Penemuan seunit, kos diasingkan mengikut perkhidmatan dan kelas, serta ringkasan akhir tahun bagi setiap lokasi. Bentuk yang sama setiap suku, supaya perbandingan bermakna.",
        },
        {
          title: "Eskalasi yang ada hujungnya",
          body: "Unit yang gagal dilaporkan dengan gambar, harga dan cadangan — baiki, overhaul atau ganti. Keputusan kekal di tangan anda.",
        },
      ],
      stepsTitle: "Cara akaun korporat bermula",
      steps: [
        {
          title: "Tinjau setiap lokasi",
          body: "Daftar dibina lokasi demi lokasi: unit, kelas, akses, dan kekangan yang dikenakan setiap bangunan.",
        },
        {
          title: "Setuju dokumen dahulu",
          body: "Format laporan, rujukan PO, kitaran bil dan kenalan bernama — dipersetujui sebelum lawatan pertama, bukan selepas invois pertama.",
        },
        {
          title: "Jalan, lapor, semak",
          body: "Setiap lokasi mengikut irama yang sama, dengan semakan suku tahunan yang membandingkan bangunan, bukan cerita.",
        },
      ],
      quoteTitle: "Hantar lokasi dan bilangannya",
      quoteBody:
        "Berapa lokasi, berapa unit setiap satu, dan siapa yang meluluskan invois. Anda terima cadangan bertulis merangkumi jadual, pelaporan dan bil.",
      faqTitle: "Soalan penyelenggaraan korporat",
      faqs: [
        {
          question: "Adakah anda bekerja dengan pengurus hartanah dan fasiliti?",
          answer:
            "Ya. Daftar dan format laporan dibina untuk mereka yang bertanggungjawab kepada tuan tanah atau lembaga, termasuk ringkasan akhir tahun bagi setiap lokasi.",
        },
        {
          question: "Boleh kami guna proses PO dan invois sendiri?",
          answer:
            "Boleh — rujukan PO pada sebut harga dan invois, bil mengikut lokasi atau disatukan, dan butiran e-invois diberikan sebelum invois pertama dikeluarkan.",
        },
        {
          question: "Tahap perkhidmatan apa yang boleh dijanjikan?",
          answer:
            "Tetingkap lawatan yang ditetapkan, rekod bertulis selepas setiap lawatan, dan pembaikan dinilai sebelum dilakukan. Kami tidak menjanjikan kehadiran sepanjang masa yang tidak mampu ditampung.",
        },
        {
          question: "Apa berlaku jika unit rosak antara lawatan?",
          answer:
            "Ia dikendalikan sebagai kerosakan, disebut harga berasingan, dan direkodkan dalam daftar yang sama supaya corak kelihatan pada semakan berikutnya.",
        },
        {
          question: "Boleh jadual berubah sepanjang tahun?",
          answer:
            "Boleh. Bangunan diperluas, penyewa bertukar dan tingkat ditutup; jadual dirancang semula, bukan dilangkau senyap.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Servis pukal komersial", key: "commercialBulk" },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
        { label: "Gambaran penyelenggaraan", key: "maintenance" },
        { label: "Semua servis pukal", key: "bulkServicing" },
        { label: "Hubungi", key: "contact" },
      ],
      bookCta: "Minta cadangan korporat",
      quoteCta: "Bincang tentang lokasi",
      warranty: "Harga disahkan secara bertulis sebelum kerja; kerja dijamin sebulan.",
    },
    zh: {
      title: "企业空调保养",
      description:
        "面向企业、物业管理与设施团队的多点位空调保养：一份设备台账、一种报告格式、一位指定联系人，以及我们真的做得到的承诺。",
      eyebrow: "商业 · 企业",
      h1: "跨点位管理，而不是跨表格管理",
      lead: "企业客户不是「放大的上门维修」。它意味着一批建筑、几个需要知道发生了什么的人，以及一个要求发票和采购单对得上的财务部。",
      intro: [
        "我们靠三件事做企业保养：覆盖每个点位每台设备的台账、在每个建筑里完全一致的报告格式，以及一位在周五傍晚出问题时能接电话的人。",
        "我们不会做的，是承诺排不出人手的服务水平。下面这些承诺，是在最糟的一周也守得住的那种——也只有这种承诺值得写下来。",
      ],
      pillarsTitle: "企业客户是怎么跑的",
      pillarsIntro:
        "多点位的工作往往败在接缝上：台账漏了一台、两个点位报告格式不同、发票没有采购单号。下面六件事，就是把这些接缝补上。",
      pillars: [
        {
          title: "一份台账，覆盖所有点位",
          body: "每台按点位、楼层与位置命名。增减在发生时即登记，报告与发票不会跟建筑实际情况对不上。",
        },
        {
          title: "指定联系人",
          body: "一个号码、一个邮箱，不是一个总机。接电话的人能看到您的台账和历史。",
        },
        {
          title: "排得出人手的承诺",
          body: "明确的上门时段、每次上门的书面记录、维修先报价后动手。不做排班撑不住的 24 小时承诺。",
        },
        {
          title: "采购单与电子发票",
          body: "报价与发票带上您的采购单号，可按点位开立或按月合并，并附上财务需要的电子发票资料。",
        },
        {
          title: "财务看得懂的报告",
          body: "逐台发现、按服务与匹数段分列的成本，以及每个点位的年终汇总。每季同一形状，比较才有意义。",
        },
        {
          title: "有去处的上报",
          body: "故障机器带照片、价格与建议上报——修、做化学大修，还是换机。决定权在您手上。",
        },
      ],
      stepsTitle: "企业客户怎么开始",
      steps: [
        {
          title: "逐个点位勘查",
          body: "一个点位一个点位建台账：设备、匹数段、进出条件，以及每栋建筑自身的限制。",
        },
        {
          title: "先把文件谈好",
          body: "报告格式、采购单号、开票周期与指定联系人——第一次上门之前谈定，而不是等第一张发票之后。",
        },
        {
          title: "执行、报告、复盘",
          body: "所有点位同一节奏，每季复盘比较建筑与建筑，而不是比较各自的说法。",
        },
      ],
      quoteTitle: "把点位和台数发给我们",
      quoteBody:
        "几个点位、每个点位多少台、谁签核发票。您会收到一份涵盖排期、报告与开票的书面方案。",
      faqTitle: "企业保养常见问题",
      faqs: [
        {
          question: "你们和物业管理、设施管理合作吗？",
          answer:
            "合作。台账与报告格式就是为要对房东或董事会交代的人设计的，包括每个点位的年终汇总。",
        },
        {
          question: "可以用我们自己的采购与开票流程吗？",
          answer:
            "可以——报价与发票标注采购单号，按点位或合并开票，电子发票资料在第一张发票开出前提供。",
        },
        {
          question: "你们能承诺什么服务水平？",
          answer:
            "明确的上门时段、每次上门的书面记录、维修先定价后施工。我们不会承诺排不出人手的全天候到场。",
        },
        {
          question: "两次上门之间机器坏了怎么办？",
          answer: "按故障处理、单独报价，并记进同一份台账，下次复盘时问题规律就看得见。",
        },
        {
          question: "年内排期可以调整吗？",
          answer: "可以。建筑会扩建、租户会更换、楼层会关闭；排期是重新规划，不是偷偷跳过。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业批量保养", key: "commercialBulk" },
        { label: "保养合约", key: "maintenanceContract" },
        { label: "保养概览", key: "maintenance" },
        { label: "全部批量服务", key: "bulkServicing" },
        { label: "联系我们", key: "contact" },
      ],
      bookCta: "索取企业方案",
      quoteCta: "聊聊您的点位",
      warranty: "价格动工前书面确认，工艺保修一个月。",
    },
  },

  contract: {
    en: {
      title: "Aircond Maintenance Contract",
      description:
        "The seven annual maintenance packages, what each covers, what it works out to per unit per year, and the honest comparison with paying per visit.",
      eyebrow: "Contract · annual packages",
      h1: "The seven maintenance contracts, and the arithmetic behind them",
      lead: "A contract is a fixed annual price for a fixed number of units. Whether it is worth it depends on how many units you have and how often they actually need a visit — so this page shows the packages and the per-unit arithmetic rather than a slogan.",
      intro: [
        "These are the seven approved packages: four for homes, three for offices and commercial premises. Every figure is the published annual price, not a starting point.",
        "What a package fixes is the unit count and the annual price. What it does not fix is the visit frequency, because that is set at the survey — a bedroom unit and a shoplot cassette on the same contract do not need the same rhythm.",
      ],
      packagesTitle: "The packages, and what they work out to",
      packagesNote:
        "Annual price, units covered, and the simple division. It is arithmetic, not a discount claim: a package with fewer visits a year can cost less per unit than a larger one with more.",
      pillarsTitle: "What every contract includes",
      pillarsIntro:
        "The same list on every package, in writing, before anything is signed. The service itself is described on the maintenance page; this is what the agreement adds.",
      pillars: [
        {
          title: "Scheduled visits",
          body: "At the frequency agreed at the survey, with a reminder before each visit so access is ready.",
        },
        {
          title: "A written checklist, every visit",
          body: "The same list each time — filters, coils, blower, drain, pressures, current, capacitor, outdoor coil, and the pump on cassettes — with findings recorded per unit.",
        },
        {
          title: "Priority scheduling",
          body: "A breakdown on a covered unit is scheduled ahead of a new call-out, and recorded against the same history.",
        },
        {
          title: "Discounted repair labour",
          body: "Labour on covered units is discounted; parts and major repairs are quoted, not absorbed.",
        },
        {
          title: "One annual record",
          body: "Per-unit history consolidated for the year — useful at the end of a tenancy, an audit, or a warranty claim.",
        },
      ],
      excludedTitle: "Not included in any package",
      excluded: [
        "Parts and major repairs — discounted, but quoted and approved before work.",
        "Chemical washes beyond the visits specified in the plan.",
        "Units added after the contract starts, unless the plan is amended.",
      ],
      termsTitle: "Terms worth reading before you sign",
      terms: [
        {
          title: "Term and cancellation",
          body: "Packages run for twelve months. Cancellation and unused visits are handled exactly as the agreement states — ask for that page before signing, not after.",
        },
        {
          title: "Adding a unit",
          body: "A unit added mid-term is either covered by amending the package or priced at the published per-unit rate. It is not quietly absorbed and then applied to the renewal.",
        },
        {
          title: "When a contract is the wrong buy",
          body: "One lightly used unit, or a machine that needs a chemical overhaul rather than routine care. A contract on a failing unit is twelve months of finding the same fault.",
        },
      ],
      stepsTitle: "How to take one out",
      steps: [
        {
          title: "Count and survey",
          body: "Units, types and bands confirmed on site — a package is priced by unit count, so the count has to be real.",
        },
        {
          title: "Choose the package and the rhythm",
          body: "The package fixes the price and the units; the survey fixes the frequency. Both are written into the agreement.",
        },
        {
          title: "First visit and the record",
          body: "The first visit becomes the baseline, and every later visit is compared with it rather than with an expectation.",
        },
      ],
      quoteTitle: "Send the unit count and the type",
      quoteBody:
        "How many units, whether they are wall or cassette, and how the space is used. You get a package recommendation, the annual price and the visit frequency in writing.",
      faqTitle: "Maintenance contract questions",
      faqs: [
        {
          question: "How much is an aircond maintenance contract?",
          answer:
            "The approved packages run from RM 399 a year for two units (Home Basic) to RM 3,999 a year for twenty units (Commercial Premium). Office packages are RM 1,299 for five units and RM 2,199 for ten.",
        },
        {
          question: "Is a contract cheaper than paying per visit?",
          answer:
            "For three or more units, usually — and the arithmetic is on this page. For one lightly used unit, paying per visit is often better value, and we will say so instead of selling a package.",
        },
        {
          question: "How many visits a year do I get?",
          answer:
            "The frequency is set at the survey by how the space is used: three to four months for a bedroom unit, every eight to ten weeks for a shoplot cassette. The agreement states the number in writing.",
        },
        {
          question: "Can I cancel?",
          answer:
            "Packages run twelve months; cancellation terms and unused visits are set out in the agreement. We will send it before you commit to anything.",
        },
        {
          question: "Do prices change during the term?",
          answer:
            "The annual price is fixed for the term. Renewal is quoted before it starts, never applied silently.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Maintenance overview", key: "maintenance" },
        { label: "Corporate maintenance", key: "corporateMaintenance" },
        { label: "Commercial bulk servicing", key: "commercialBulk" },
        { label: "Price list", key: "pricing" },
        { label: "All bulk servicing", key: "bulkServicing" },
      ],
      bookCta: "Take out a contract",
      quoteCta: "Request the agreement",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Kontrak Penyelenggaraan Aircond",
      description:
        "Tujuh pakej penyelenggaraan tahunan, apa yang dilindungi setiap satu, berapa kosnya seunit setahun, dan perbandingan jujur dengan membayar setiap lawatan.",
      eyebrow: "Kontrak · pakej tahunan",
      h1: "Tujuh kontrak penyelenggaraan, dan kiraan di sebaliknya",
      lead: "Kontrak ialah harga tahunan tetap untuk bilangan unit yang tetap. Sama ada ia berbaloi bergantung pada berapa unit anda ada dan berapa kerap ia benar-benar perlu dilawati — jadi halaman ini menunjukkan pakej dan kiraannya, bukan slogan.",
      intro: [
        "Ini tujuh pakej yang diluluskan: empat untuk rumah, tiga untuk pejabat dan premis komersial. Setiap angka ialah harga tahunan yang diterbitkan, bukan titik permulaan.",
        "Yang ditetapkan pakej ialah bilangan unit dan harga tahunan. Yang tidak ditetapkan ialah kekerapan lawatan, kerana itu ditentukan semasa tinjauan — unit bilik tidur dan cassette kedai dalam kontrak yang sama tidak memerlukan irama yang sama.",
      ],
      packagesTitle: "Pakej, dan hasilnya seunit",
      packagesNote:
        "Harga tahunan, unit dilindungi, dan pembahagian mudah. Ini kiraan, bukan dakwaan diskaun: pakej dengan lawatan lebih sedikit setahun boleh lebih murah seunit daripada pakej lebih besar.",
      pillarsTitle: "Apa yang ada dalam setiap kontrak",
      pillarsIntro:
        "Senarai yang sama pada setiap pakej, secara bertulis, sebelum apa-apa ditandatangani. Perkhidmatannya sendiri dijelaskan di halaman penyelenggaraan; ini yang ditambah oleh perjanjian.",
      pillars: [
        {
          title: "Lawatan berjadual",
          body: "Mengikut kekerapan yang dipersetujui semasa tinjauan, dengan peringatan sebelum setiap lawatan supaya akses sedia.",
        },
        {
          title: "Senarai semak bertulis, setiap lawatan",
          body: "Senarai yang sama setiap kali — penapis, gegelung, blower, saliran, tekanan, arus, kapasitor, gegelung luar, dan pam pada cassette — dengan penemuan direkodkan seunit.",
        },
        {
          title: "Penjadualan keutamaan",
          body: "Kerosakan pada unit yang dilindungi dijadualkan mendahului panggilan baharu, dan direkodkan dalam sejarah yang sama.",
        },
        {
          title: "Diskaun buruh pembaikan",
          body: "Buruh pada unit dilindungi mendapat diskaun; alat ganti dan pembaikan utama disebut harga, bukan ditanggung.",
        },
        {
          title: "Satu rekod tahunan",
          body: "Sejarah seunit disatukan untuk setahun — berguna di akhir penyewaan, semasa audit, atau untuk tuntutan waranti.",
        },
      ],
      excludedTitle: "Tidak termasuk dalam mana-mana pakej",
      excluded: [
        "Alat ganti dan pembaikan utama — diskaun, tetapi disebut harga dan diluluskan sebelum kerja.",
        "Cuci kimia melebihi lawatan yang dinyatakan dalam pelan.",
        "Unit ditambah selepas kontrak bermula, melainkan pelan dipinda.",
      ],
      termsTitle: "Syarat yang wajar dibaca sebelum tandatangan",
      terms: [
        {
          title: "Tempoh dan pembatalan",
          body: "Pakej berjalan dua belas bulan. Pembatalan dan lawatan yang belum digunakan dikendalikan tepat seperti dinyatakan dalam perjanjian — minta halaman itu sebelum tandatangan.",
        },
        {
          title: "Menambah unit",
          body: "Unit yang ditambah pertengahan tempoh sama ada dilindungi dengan meminda pakej atau dinilai pada kadar seunit yang diterbitkan. Ia tidak diserap senyap lalu dikenakan pada pembaharuan.",
        },
        {
          title: "Bila kontrak bukan pilihan yang betul",
          body: "Satu unit yang jarang digunakan, atau mesin yang perlu overhaul kimia dan bukan penjagaan rutin. Kontrak pada unit bermasalah ialah dua belas bulan menemui kerosakan yang sama.",
        },
      ],
      stepsTitle: "Cara mengambil kontrak",
      steps: [
        {
          title: "Kira dan tinjau",
          body: "Unit, jenis dan kelas disahkan di tapak — pakej dinilai mengikut bilangan unit, jadi kiraan mesti betul.",
        },
        {
          title: "Pilih pakej dan irama",
          body: "Pakej menetapkan harga dan unit; tinjauan menetapkan kekerapan. Kedua-duanya ditulis dalam perjanjian.",
        },
        {
          title: "Lawatan pertama dan rekod",
          body: "Lawatan pertama menjadi garis asas, dan setiap lawatan berikutnya dibandingkan dengannya.",
        },
      ],
      quoteTitle: "Hantar bilangan unit dan jenisnya",
      quoteBody:
        "Berapa unit, dinding atau cassette, dan bagaimana ruang digunakan. Anda terima cadangan pakej, harga tahunan dan kekerapan lawatan secara bertulis.",
      faqTitle: "Soalan kontrak penyelenggaraan",
      faqs: [
        {
          question: "Berapa kos kontrak penyelenggaraan aircond?",
          answer:
            "Pakej yang diluluskan bermula RM 399 setahun untuk dua unit (Home Basic) hingga RM 3,999 setahun untuk dua puluh unit (Commercial Premium). Pakej pejabat ialah RM 1,299 untuk lima unit dan RM 2,199 untuk sepuluh.",
        },
        {
          question: "Adakah kontrak lebih murah daripada bayar setiap lawatan?",
          answer:
            "Untuk tiga unit ke atas, biasanya ya — dan kiraannya ada di halaman ini. Untuk satu unit yang jarang digunakan, bayar setiap lawatan selalunya lebih berbaloi, dan kami akan kata begitu.",
        },
        {
          question: "Berapa lawatan setahun saya dapat?",
          answer:
            "Kekerapan ditetapkan semasa tinjauan mengikut penggunaan ruang: tiga hingga empat bulan untuk unit bilik tidur, lapan hingga sepuluh minggu untuk cassette kedai. Perjanjian menyatakan bilangannya secara bertulis.",
        },
        {
          question: "Boleh batalkan?",
          answer:
            "Pakej berjalan dua belas bulan; syarat pembatalan dan lawatan yang belum digunakan dinyatakan dalam perjanjian. Kami hantar sebelum anda komited.",
        },
        {
          question: "Adakah harga berubah sepanjang tempoh?",
          answer:
            "Harga tahunan ditetapkan untuk tempoh itu. Pembaharuan disebut harga sebelum bermula, tidak dikenakan secara senyap.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran penyelenggaraan", key: "maintenance" },
        { label: "Penyelenggaraan korporat", key: "corporateMaintenance" },
        { label: "Servis pukal komersial", key: "commercialBulk" },
        { label: "Senarai harga", key: "pricing" },
        { label: "Semua servis pukal", key: "bulkServicing" },
      ],
      bookCta: "Ambil kontrak",
      quoteCta: "Minta perjanjian",
      warranty: "Harga disahkan secara bertulis sebelum kerja; kerja dijamin sebulan.",
    },
    zh: {
      title: "空调保养合约",
      description:
        "七款已核准的年度保养套餐：每款覆盖几台、每台每年折算多少，以及和「按次付费」的诚实比较，价格全部公开。",
      eyebrow: "合约 · 年度套餐",
      h1: "七款保养合约，以及背后的算术",
      lead: "合约就是「固定台数、固定年费」。值不值得，取决于你有多少台、这些机器实际多久需要一次上门——所以这一页摊开套餐和每台折算，而不是喊口号。",
      intro: [
        "以下是七款已核准套餐：四款面向住宅，三款面向办公室与商业场所。每个数字都是已公开的年费，不是起价。",
        "套餐固定的是台数与年费；没有固定的，是上门频率——那是勘查时定的。同一份合约里，卧室机和店面卡式机本来就不需要同样的节奏。",
      ],
      packagesTitle: "套餐，以及折算下来每台多少",
      packagesNote:
        "年费、覆盖台数，以及简单的除法。这是算术，不是折扣宣传：每年上门次数较少的套餐，每台成本可能比更大的套餐更低。",
      pillarsTitle: "每份合约都包含",
      pillarsIntro:
        "无论是哪一款，签任何东西之前都先看这同一份清单。保养本身在保养页面说明，这里讲的是合约额外给了什么。",
      pillars: [
        {
          title: "按计划上门",
          body: "频率在勘查时商定，每次上门前提醒，确保有人能开门。",
        },
        {
          title: "每次都有一份书面清单",
          body: "每次都是同一份——滤网、盘管、风轮、排水、压力、电流、电容、室外盘管，卡式机还有水泵——逐台记录发现。",
        },
        {
          title: "优先排期",
          body: "受保机器的故障，排在新单之前，并记进同一份历史。",
        },
        {
          title: "维修人工优惠",
          body: "受保机器的人工享折扣；零件与大修照价报价，不默默吸收。",
        },
        {
          title: "一份年度记录",
          body: "逐台历史按年度汇总——退租、审计或保用索赔时都用得上。",
        },
      ],
      excludedTitle: "任何套餐都不包含",
      excluded: [
        "零件与大修——享折扣，但先报价、经同意才施工。",
        "超出合约规定次数的化学清洗。",
        "合约生效后新增的机器，除非修订合约。",
      ],
      termsTitle: "签字前值得读的条款",
      terms: [
        {
          title: "期限与取消",
          body: "套餐为期十二个月。取消办法与未使用的上门次数，完全按合约条文处理——请在签字前索取那一页，而不是之后。",
        },
        {
          title: "中途加机器",
          body: "中途新增的机器，要么修订套餐纳入，要么按已公开的每台价格计价。不会悄悄吸收，再算进续约价里。",
        },
        {
          title: "什么时候合约不划算",
          body: "只有一台低频使用的机器，或者一台该做化学大修而不是常规保养的机器。对一台有问题的机器签合约，等于花十二个月反复发现同一个故障。",
        },
      ],
      stepsTitle: "怎么签一份",
      steps: [
        {
          title: "点数与勘查",
          body: "现场确认台数、机型与匹数段——套餐按台数计价，所以台数必须是真的。",
        },
        {
          title: "选套餐与节奏",
          body: "套餐定价格与台数，勘查定频率。两者都写进合约。",
        },
        {
          title: "第一次上门与记录",
          body: "第一次上门成为基线，之后每次都与之对比。",
        },
      ],
      quoteTitle: "发来台数与机型",
      quoteBody: "多少台、壁挂还是卡式、空间怎么使用。您会收到套餐建议、年费与上门频率的书面说明。",
      faqTitle: "保养合约常见问题",
      faqs: [
        {
          question: "空调保养合约多少钱？",
          answer:
            "已核准套餐从两台一年 RM 399（Home Basic）到二十台一年 RM 3,999（Commercial Premium）。办公室套餐为五台 RM 1,299、十台 RM 2,199。",
        },
        {
          question: "合约比按次付费便宜吗？",
          answer:
            "三台以上通常是——算式就在本页。只有一台低频使用的机器，按次付往往更划算，我们会直接说，而不是硬卖套餐。",
        },
        {
          question: "一年有几次上门？",
          answer:
            "频率在勘查时按空间使用方式决定：卧室机三到四个月一次，店面卡式机八到十周一次。合约会把次数写清楚。",
        },
        {
          question: "可以取消吗？",
          answer:
            "套餐为期十二个月；取消条款与未使用次数都写在合约里。我们会先发给您看，再请您决定。",
        },
        {
          question: "合约期内会涨价吗？",
          answer: "年费在合约期内固定。续约会在生效前报价，绝不悄悄套用。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "保养概览", key: "maintenance" },
        { label: "企业保养", key: "corporateMaintenance" },
        { label: "商业批量保养", key: "commercialBulk" },
        { label: "价目表", key: "pricing" },
        { label: "全部批量服务", key: "bulkServicing" },
      ],
      bookCta: "签订保养合约",
      quoteCta: "索取合约文本",
      warranty: "价格动工前书面确认，工艺保修一个月。",
    },
  },
};
