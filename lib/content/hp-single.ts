/**
 * One page per horsepower.
 *
 * The approved price sheet is written in bands — 1.0–1.5 HP, 2.0–2.5 HP and so
 * on — and a band is one row, one price. Customers, however, search for the
 * machine they actually own: "1.0 HP", "1.5 HP". These pages answer that
 * search without inventing a price: every figure is the band's own approved
 * row, and the copy about the machine comes from the site's own capacity model
 * (9,000 BTU/hr per HP, 600 BTU/hr per m² of bedroom floor).
 *
 * Nothing here overrides a price. The override set is copy only: title,
 * description, heading, lead, intro and the questions that belong to that one
 * size. Everything else — the price table, the bulk ladder, the timing blocks —
 * is inherited from the band page, so the two pages can never disagree.
 */
import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { HpBandKey, HpPageCopy } from "@/lib/content/hp-pages";

export type HpSingleKey =
  | "wallHp1_0"
  | "wallHp1_5"
  | "wallHp2_0"
  | "wallHp2_5"
  | "wallHp3_0"
  | "wallHp3_5"
  | "cassetteHp1_0"
  | "cassetteHp1_5"
  | "cassetteHp2_0"
  | "cassetteHp2_5"
  | "cassetteHp3_0"
  | "cassetteHp3_5"
  | "cassetteHp4_0"
  | "cassetteHp5_0"
  | "cassetteHp6_0";

export const hpSingleMeta: Record<
  HpSingleKey,
  { band: HpBandKey; system: "wall" | "cassette"; route: RouteKey; label: string }
> = {
  wallHp1_0: { band: "wall15", system: "wall", route: "wallHp1_0", label: "1.0 HP" },
  wallHp1_5: { band: "wall15", system: "wall", route: "wallHp1_5", label: "1.5 HP" },
  wallHp2_0: { band: "wall25", system: "wall", route: "wallHp2_0", label: "2.0 HP" },
  wallHp2_5: { band: "wall25", system: "wall", route: "wallHp2_5", label: "2.5 HP" },
  wallHp3_0: { band: "wall35", system: "wall", route: "wallHp3_0", label: "3.0 HP" },
  wallHp3_5: { band: "wall35", system: "wall", route: "wallHp3_5", label: "3.5 HP" },
  cassetteHp1_0: { band: "cassette15", system: "cassette", route: "cassetteHp1_0", label: "1.0 HP" },
  cassetteHp1_5: { band: "cassette15", system: "cassette", route: "cassetteHp1_5", label: "1.5 HP" },
  cassetteHp2_0: { band: "cassette25", system: "cassette", route: "cassetteHp2_0", label: "2.0 HP" },
  cassetteHp2_5: { band: "cassette25", system: "cassette", route: "cassetteHp2_5", label: "2.5 HP" },
  cassetteHp3_0: { band: "cassette35", system: "cassette", route: "cassetteHp3_0", label: "3.0 HP" },
  cassetteHp3_5: { band: "cassette35", system: "cassette", route: "cassetteHp3_5", label: "3.5 HP" },
  cassetteHp4_0: { band: "cassette45", system: "cassette", route: "cassetteHp4_0", label: "4.0 HP" },
  cassetteHp5_0: { band: "cassette56", system: "cassette", route: "cassetteHp5_0", label: "5.0 HP" },
  cassetteHp6_0: { band: "cassette56", system: "cassette", route: "cassetteHp6_0", label: "6.0 HP" },
};

export const hpSingleOverrides: Record<
  HpSingleKey,
  Record<Locale, Partial<HpPageCopy>>
> = {
  wallHp1_0: {
    en: {
      title: "1.0 HP Wall Aircond Service Price, RM 120",
      description:
        "A 1.0 HP wall unit is 9,000 BTU/hr and covers roughly 15 m² of bedroom. Servicing is RM 120 and a chemical wash RM 160 — the same approved row as the 1.5 HP unit it shares a band with.",
      eyebrow: "Capacity · wall-mounted 1.0 HP",
      h1: "1.0 HP wall-mounted aircond servicing",
      lead: "Nine thousand BTU/hr, one small bedroom, one unit that runs every night. Servicing is RM 120 and a chemical wash RM 160, because the approved sheet prices 1.0 HP together with 1.5 HP — the visit is the same length either way.",
      intro: [
        "A 1.0 HP split is the smallest capacity sold in Malaysia as a standard unit: 9,000 BTU/hr, which the site's own load model (600 BTU/hr per square metre for a bedroom) puts at about 15 m² — a typical condominium bedroom, a small study, a single-room rental. There is usually one in a flat and three or four in a terrace house.",
        "At that size the machine has almost no reserve. A clogged filter, a coil that has gone furry with dust, or a drain that has begun to biofilm will eat the cooling the room needs, and the unit will run continuously without reaching the set point. A 1.0 HP unit also shows a sizing mistake more plainly than a bigger one: if the room needs 12,000 BTU/hr and the machine can deliver 9,000, no amount of servicing will make it cold, and the honest answer is a bigger unit, not a third visit.",
      ],
      priceNote:
        "The approved sheet prices 1.0 HP and 1.5 HP on one row, so both are RM 120 for a normal service and RM 160 for a chemical wash. Installation is the same row too: RM 360 wall-mounted, 1.0–1.5 HP.",
      faqs: [
        {
          question: "Is a 1.0 HP unit cheaper to service than a 1.5 HP unit?",
          answer:
            "No. The approved sheet has one row for 1.0–1.5 HP, so both are RM 120 for a normal service and RM 160 for a chemical wash. The visit is the same: filters, blower, coil, drain, gas-pressure reading, and the same time on site.",
        },
        {
          question: "How big a room will a 1.0 HP aircond cool?",
          answer:
            "About 15 m² of bedroom on this site's load model (600 BTU/hr per m² against 9,000 BTU/hr). A living room, a west-facing wall or a room with a glass frontage carries more load, and the honest next size is 1.5 HP.",
        },
        {
          question: "Why does my 1.0 HP unit run all night without getting cold?",
          answer:
            "Three causes cover most of it: a filter or coil that is holding dust, a unit that is low on gas after a slow leak, or a room whose real load is above 9,000 BTU/hr. The first two are a service; the third is a sizing problem that servicing cannot fix.",
        },
        {
          question: "Does bulk pricing apply to a block of 1.0 HP units?",
          answer:
            "Yes. Quantity is counted in units, not in horsepower: five to nine units take 5% off, ten to nineteen 10%, twenty to forty-nine 15%, fifty to ninety-nine 20% and a hundred or more 25%. Each unit is still charged its own band rate.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Dinding 1.0 HP, RM 120",
      description:
        "Unit dinding 1.0 HP ialah 9,000 BTU/j dan meliputi kira-kira 15 m² bilik tidur. Servis RM 120 dan cuci kimia RM 160 — baris yang sama dengan unit 1.5 HP dalam kelas yang sama.",
      eyebrow: "Kapasiti · dinding 1.0 HP",
      h1: "Servis aircond dinding 1.0 HP",
      lead: "Sembilan ribu BTU/j, satu bilik tidur kecil, satu unit yang berjalan setiap malam. Servis RM 120 dan cuci kimia RM 160, kerana helaian yang diluluskan meletakkan 1.0 HP bersama 1.5 HP — lawatannya sama panjang.",
      intro: [
        "Split 1.0 HP ialah kapasiti terkecil yang dijual sebagai unit standard di Malaysia: 9,000 BTU/j, yang pada model beban laman ini (600 BTU/j setiap meter persegi untuk bilik tidur) bersamaan kira-kira 15 m² — bilik tidur kondominium biasa, bilik belajar kecil, atau bilik sewa tunggal.",
        "Pada saiz itu mesin hampir tiada lebihan. Penapis yang tersumbat, gegelung yang berbulu habuk, atau saliran yang mula berbiofilm akan memakan penyejukan yang bilik perlukan, dan unit akan berjalan tanpa henti tanpa mencapai suhu yang diminta. Unit 1.0 HP juga menunjukkan kesilapan saiz lebih jelas: jika bilik memerlukan 12,000 BTU/j sedangkan mesin hanya memberi 9,000, servis tidak akan menjadikannya sejuk — jawapan jujurnya ialah unit lebih besar.",
      ],
      priceNote:
        "Helaian meluluskan 1.0 HP dan 1.5 HP pada satu baris, jadi kedua-duanya RM 120 untuk servis biasa dan RM 160 untuk cuci kimia. Pemasangan juga baris yang sama: RM 360 unit dinding 1.0–1.5 HP.",
      faqs: [
        {
          question: "Adakah servis 1.0 HP lebih murah daripada 1.5 HP?",
          answer:
            "Tidak. Helaian yang diluluskan mempunyai satu baris untuk 1.0–1.5 HP, jadi kedua-duanya RM 120 untuk servis biasa dan RM 160 untuk cuci kimia. Lawatannya sama: penapis, blower, gegelung, saliran, bacaan tekanan gas, dan masa yang sama di tapak.",
        },
        {
          question: "Berapa besar bilik yang boleh disejukkan oleh 1.0 HP?",
          answer:
            "Kira-kira 15 m² bilik tidur pada model beban laman ini (600 BTU/j setiap m² berbanding 9,000 BTU/j). Ruang tamu, dinding menghadap barat atau bilik dengan muka kaca membawa beban lebih tinggi, dan saiz seterusnya yang jujur ialah 1.5 HP.",
        },
        {
          question: "Mengapa unit 1.0 HP berjalan sepanjang malam tanpa sejuk?",
          answer:
            "Tiga punca meliputi kebanyakannya: penapis atau gegelung yang menyimpan habuk, unit kekurangan gas selepas kebocoran perlahan, atau bilik yang bebannya melebihi 9,000 BTU/j. Dua yang pertama ialah kerja servis; yang ketiga ialah masalah saiz.",
        },
        {
          question: "Adakah harga pukal terpakai untuk blok unit 1.0 HP?",
          answer:
            "Ya. Kuantiti dikira dalam unit, bukan kuasa kuda: lima hingga sembilan unit diskaun 5%, sepuluh hingga sembilan belas 10%, dua puluh hingga empat puluh sembilan 15%, lima puluh hingga sembilan puluh sembilan 20% dan seratus ke atas 25%. Setiap unit tetap dicaj pada kadar kelasnya sendiri.",
        },
      ],
    },
    zh: {
      title: "1.0 匹壁挂机保养价格，RM 120",
      description:
        "1.0 匹壁挂机为 9,000 BTU/小时，约可覆盖 15 平方米卧室。常规保养 RM 120，化学清洗 RM 160 —— 与同档的 1.5 匹同一条核准价格行。",
      eyebrow: "匹数 · 壁挂机 1.0 匹",
      h1: "1.0 匹壁挂机保养",
      lead: "九千 BTU/小时，一间小卧室，一台每晚都开的机器。常规保养 RM 120，化学清洗 RM 160，因为核准表把 1.0 匹与 1.5 匹放在同一行 —— 一次上门的时间是一样的。",
      intro: [
        "1.0 匹分体机是马来西亚作为标准机型销售的最小匹数：9,000 BTU/小时。按本站的负荷模型（卧室每平方米 600 BTU/小时），大约对应 15 平方米 —— 一个公寓卧室、一间小书房或单间出租房。",
        "在这个匹数上，机器几乎没有余量。滤网堵塞、蒸发器积满灰尘，或排水开始结生物膜，都会吃掉房间需要的冷量，机器会一直运转却到不了设定温度。1.0 匹也最容易暴露选型错误：房间需要 12,000 BTU/小时而机器只有 9,000，再怎么保养也不会冷，老实答案是换更大的机器。",
      ],
      priceNote:
        "核准表把 1.0 匹与 1.5 匹列在同一行，所以两者都是常规保养 RM 120、化学清洗 RM 160。安装也是同一行：壁挂机 1.0–1.5 匹 RM 360。",
      faqs: [
        {
          question: "1.0 匹的保养比 1.5 匹便宜吗？",
          answer:
            "不会。核准表只有一行 1.0–1.5 匹，所以两者都是常规保养 RM 120、化学清洗 RM 160。上门内容也一样：滤网、风轮、蒸发器、排水、气压读数，现场时间相同。",
        },
        {
          question: "1.0 匹能冷多大的房间？",
          answer:
            "按本站负荷模型，约 15 平方米卧室（每平方米 600 BTU/小时 对 9,000 BTU/小时）。客厅、西晒墙或有大面积玻璃的房间负荷更高，老实的下一档是 1.5 匹。",
        },
        {
          question: "为什么 1.0 匹开整晚还是不冷？",
          answer:
            "三种原因覆盖大多数情况：滤网或蒸发器积灰、缓慢泄漏后缺气，或房间实际负荷超过 9,000 BTU/小时。前两项是一次保养能解决的，第三项是选型问题。",
        },
        {
          question: "一整栋 1.0 匹的机器能按批量价吗？",
          answer:
            "可以。数量按台数计算，不按匹数：5–9 台减 5%、10–19 台减 10%、20–49 台减 15%、50–99 台减 20%、100 台起减 25%。每台仍按自身匹数段的价格计算。",
        },
      ],
    },
  },

  wallHp1_5: {
    en: {
      title: "1.5 HP Wall Aircond Service Price, RM 120",
      description:
        "A 1.5 HP wall unit is 12,000 BTU/hr and covers roughly 20 m² — a bigger bedroom or a small living room. Servicing is RM 120 and a chemical wash RM 160, the same approved row as 1.0 HP.",
      eyebrow: "Capacity · wall-mounted 1.5 HP",
      h1: "1.5 HP wall-mounted aircond servicing",
      lead: "Twelve thousand BTU/hr, one room of about 20 m², and the most common upgrade from a 1.0 HP unit that never quite kept up. Servicing is RM 120, a chemical wash RM 160.",
      intro: [
        "A 1.5 HP split delivers 12,000 BTU/hr. On this site's bedroom load model that is about 20 m², which in practice means a master bedroom, a bedroom with a west-facing wall, or a small living room where the door to the corridor stays open. It is the size most condominiums fit to the main room and the size most people move up to.",
        "The extra 3,000 BTU/hr changes what servicing does for you. A 1.5 HP unit running at full load on a dirty coil loses the same percentage of capacity as a 1.0 HP one, but it has more of it to lose — so the symptom is usually a longer run time and a higher bill before the room ever feels warm. That is the point at which a service is cheap and a compressor is not.",
      ],
      priceNote:
        "1.5 HP is approved on the same row as 1.0 HP: RM 120 for a normal service and RM 160 for a chemical wash. Installation is RM 360 for a standard wall-mounted 1.0–1.5 HP unit.",
      faqs: [
        {
          question: "Does a 1.5 HP unit cost more to service than a 1.0 HP one?",
          answer:
            "No. The approved sheet prices the whole 1.0–1.5 HP band on one row: RM 120 for a normal service, RM 160 for a chemical wash. There is no surcharge inside a band, whichever size of machine is on the wall.",
        },
        {
          question: "How big a room will a 1.5 HP aircond cool?",
          answer:
            "Around 20 m² of bedroom at 600 BTU/hr per m² against 12,000 BTU/hr. A living room or a room with large glass is a heavier load; if the unit runs without pause at midday, the honest next size is 2.0 HP.",
        },
        {
          question: "Should I replace a 1.0 HP unit with a 1.5 HP one?",
          answer:
            "Only if the room's real load is above 9,000 BTU/hr. If the 1.0 HP unit is clean, correctly gassed and still cannot hold the temperature, the load is the problem and 1.5 HP is the fix. If it holds the room after a service, the size was never the issue.",
        },
        {
          question: "How often should a 1.5 HP unit be serviced?",
          answer:
            "Every four to six months for a home unit that runs nightly, and every three months for a shop or office unit that runs through the day. A chemical wash is usually due once a year, or sooner if the blower is already carrying a film of dust.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Dinding 1.5 HP, RM 120",
      description:
        "Unit dinding 1.5 HP ialah 12,000 BTU/j dan meliputi kira-kira 20 m² — bilik tidur lebih besar atau ruang tamu kecil. Servis RM 120 dan cuci kimia RM 160, baris yang sama dengan 1.0 HP.",
      eyebrow: "Kapasiti · dinding 1.5 HP",
      h1: "Servis aircond dinding 1.5 HP",
      lead: "Dua belas ribu BTU/j, satu bilik kira-kira 20 m², dan naik taraf paling biasa daripada unit 1.0 HP yang tidak cukup sejuk. Servis RM 120, cuci kimia RM 160.",
      intro: [
        "Split 1.5 HP memberi 12,000 BTU/j. Pada model beban bilik tidur laman ini, itu kira-kira 20 m² — dalam praktiknya bilik tidur utama, bilik yang menghadap barat, atau ruang tamu kecil yang pintunya selalu terbuka ke koridor.",
        "Tambahan 3,000 BTU/j mengubah apa yang servis berikan. Unit 1.5 HP yang berjalan pada beban penuh dengan gegelung kotor kehilangan peratusan kapasiti yang sama seperti 1.0 HP, tetapi kapasiti yang hilang lebih besar — jadi gejalanya biasanya masa jalan lebih panjang dan bil lebih tinggi sebelum bilik terasa panas.",
      ],
      priceNote:
        "1.5 HP diluluskan pada baris yang sama dengan 1.0 HP: RM 120 untuk servis biasa dan RM 160 untuk cuci kimia. Pemasangan RM 360 untuk unit dinding standard 1.0–1.5 HP.",
      faqs: [
        {
          question: "Adakah servis 1.5 HP lebih mahal daripada 1.0 HP?",
          answer:
            "Tidak. Helaian meluluskan seluruh kelas 1.0–1.5 HP pada satu baris: RM 120 untuk servis biasa, RM 160 untuk cuci kimia. Tiada caj tambahan dalam satu kelas.",
        },
        {
          question: "Berapa besar bilik yang boleh disejukkan oleh 1.5 HP?",
          answer:
            "Sekitar 20 m² bilik tidur pada 600 BTU/j setiap m² berbanding 12,000 BTU/j. Ruang tamu atau bilik dengan kaca besar membawa beban lebih berat; jika unit berjalan tanpa henti pada tengah hari, saiz seterusnya ialah 2.0 HP.",
        },
        {
          question: "Patutkah saya ganti 1.0 HP dengan 1.5 HP?",
          answer:
            "Hanya jika beban sebenar bilik melebihi 9,000 BTU/j. Jika unit 1.0 HP bersih, gas cukup dan masih tidak mengekalkan suhu, bebannya masalahnya dan 1.5 HP penyelesaiannya.",
        },
        {
          question: "Berapa kerap unit 1.5 HP perlu diservis?",
          answer:
            "Setiap empat hingga enam bulan untuk unit rumah yang berjalan setiap malam, dan setiap tiga bulan untuk unit kedai atau pejabat yang berjalan sepanjang hari. Cuci kimia biasanya sekali setahun.",
        },
      ],
    },
    zh: {
      title: "1.5 匹壁挂机保养价格，RM 120",
      description:
        "1.5 匹壁挂机为 12,000 BTU/小时，约可覆盖 20 平方米 —— 较大的卧室或小客厅。常规保养 RM 120，化学清洗 RM 160，与 1.0 匹同一条核准价格行。",
      eyebrow: "匹数 · 壁挂机 1.5 匹",
      h1: "1.5 匹壁挂机保养",
      lead: "一万二千 BTU/小时，一间约 20 平方米的房间，也是 1.0 匹不够冷时最常见的升级。常规保养 RM 120，化学清洗 RM 160。",
      intro: [
        "1.5 匹分体机输出 12,000 BTU/小时。按本站卧室负荷模型，约 20 平方米 —— 实际就是一个主卧、一个西晒卧室，或一间门常开向走廊的小客厅。",
        "多出的 3,000 BTU/小时改变了保养的意义。1.5 匹在满负荷下运转、蒸发器脏了，损失的容量比例和 1.0 匹一样，但基数更大 —— 所以症状通常是运转时间变长、电费变高，房间却还没变热。",
      ],
      priceNote:
        "1.5 匹与 1.0 匹在同一核准行：常规保养 RM 120，化学清洗 RM 160。标准壁挂机 1.0–1.5 匹安装 RM 360。",
      faqs: [
        {
          question: "1.5 匹的保养比 1.0 匹贵吗？",
          answer:
            "不会。核准表把 1.0–1.5 匹整档列在一行：常规保养 RM 120，化学清洗 RM 160。同一档内没有加价。",
        },
        {
          question: "1.5 匹能冷多大的房间？",
          answer:
            "按每平方米 600 BTU/小时 对 12,000 BTU/小时，约 20 平方米卧室。客厅或大面积玻璃的房间负荷更重；若正午不停机，老实的下一档是 2.0 匹。",
        },
        {
          question: "该把 1.0 匹换成 1.5 匹吗？",
          answer:
            "只有房间实际负荷超过 9,000 BTU/小时才值得。若 1.0 匹干净、气量正常却仍压不住温度，问题是负荷，1.5 匹才是解法。",
        },
        {
          question: "1.5 匹多久保养一次？",
          answer:
            "家里每晚都开的机器每四到六个月一次，店铺或办公室白天长开的每三个月一次。化学清洗通常一年一次。",
        },
      ],
    },
  },

  wallHp2_0: {
    en: {
      title: "2.0 HP Wall Aircond Service Price, RM 140",
      description:
        "A 2.0 HP wall unit is 18,000 BTU/hr and covers roughly 30 m² — a living room rather than a bedroom. Servicing is RM 140, a chemical wash RM 210, and an overhaul RM 780.",
      eyebrow: "Capacity · wall-mounted 2.0 HP",
      h1: "2.0 HP wall-mounted aircond servicing",
      lead: "Eighteen thousand BTU/hr, a room of about 30 m², and the first size where a wall unit has to move air across a whole living area rather than one bedroom. Servicing is RM 140, a chemical wash RM 210.",
      intro: [
        "A 2.0 HP split is 18,000 BTU/hr. At the site's bedroom load of 600 BTU/hr per square metre that is 30 m², but this size is rarely fitted to a bedroom: it goes into living rooms and open-plan areas, where a 650 BTU/hr per square metre living-room load and a door that opens to a corridor or kitchen eat into the margin quickly.",
        "That matters for servicing. A living-room unit runs longer each day, pulls in cooking and corridor dust, and its coil clogs first on the return side. A 2.0 HP unit that has lost a third of its airflow will still cool the middle of the room while the far corner stays warm, which is why the complaint is often 'it is not cold any more' rather than 'it is broken'.",
      ],
      priceNote:
        "2.0 HP is approved on the 2.0–2.5 HP row: RM 140 for a normal service and RM 210 for a chemical wash. A chemical overhaul is RM 780 and a standard wall-mounted installation is RM 420.",
      faqs: [
        {
          question: "Is a 2.0 HP unit serviced at the same price as 2.5 HP?",
          answer:
            "Yes. The approved sheet has one row for 2.0–2.5 HP: RM 140 for a normal service and RM 210 for a chemical wash. The visit covers the same work on either machine.",
        },
        {
          question: "How big a room will a 2.0 HP aircond cool?",
          answer:
            "About 30 m² on the bedroom model, less in a living room where the load density is higher. An open-plan space with a kitchen at one end is usually 2.5 HP, not 2.0.",
        },
        {
          question: "Why does my 2.0 HP unit cool one side of the room only?",
          answer:
            "Usually airflow: a clogged filter, a blower carrying dust, or a coil blocked on the return side. It reduces throw before it reduces temperature, so the near half of the room still feels cool.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Dinding 2.0 HP, RM 140",
      description:
        "Unit dinding 2.0 HP ialah 18,000 BTU/j dan meliputi kira-kira 30 m² — ruang tamu, bukan bilik tidur. Servis RM 140, cuci kimia RM 210, overhaul RM 780.",
      eyebrow: "Kapasiti · dinding 2.0 HP",
      h1: "Servis aircond dinding 2.0 HP",
      lead: "Lapan belas ribu BTU/j, bilik kira-kira 30 m², dan saiz pertama yang unit dindingnya perlu menggerakkan udara seluruh ruang tamu. Servis RM 140, cuci kimia RM 210.",
      intro: [
        "Split 2.0 HP ialah 18,000 BTU/j. Pada beban bilik tidur 600 BTU/j setiap meter persegi, itu 30 m², tetapi saiz ini jarang dipasang di bilik tidur: ia masuk ke ruang tamu dan ruang terbuka, di mana beban 650 BTU/j setiap meter persegi dan pintu yang terbuka ke koridor atau dapur cepat memakan margin.",
        "Itu penting untuk servis. Unit ruang tamu berjalan lebih lama setiap hari, menarik habuk dapur dan koridor, dan gegelungnya tersumbat dahulu di bahagian pulangan. Unit 2.0 HP yang kehilangan sepertiga aliran udara masih menyejukkan tengah bilik sementara sudut jauh kekal hangat.",
        "18,000 BTU/j untuk kira-kira 30 m² meletakkan unit ini di ruang tamu, bukan bilik tidur. Pada saiz ini beban bilik lebih penting daripada keluasan: kaca barat tanpa teduhan, siling tanpa penebat atau pintu yang selalu terbuka boleh menjadikan unit yang betul-betul bersaiz sebagai tidak cukup, dan menyelesaikannya dengan unit lebih besar selalunya lebih murah daripada tiga lawatan servis tambahan.",
      ],
      priceNote:
        "2.0 HP diluluskan pada baris 2.0–2.5 HP: RM 140 untuk servis biasa dan RM 210 untuk cuci kimia. Overhaul kimia RM 780 dan pemasangan dinding standard RM 420.",
      faqs: [
        {
          question: "Adakah servis 2.0 HP sama harga dengan 2.5 HP?",
          answer:
            "Ya. Helaian mempunyai satu baris untuk 2.0–2.5 HP: RM 140 untuk servis biasa dan RM 210 untuk cuci kimia.",
        },
        {
          question: "Berapa besar bilik yang boleh disejukkan oleh 2.0 HP?",
          answer:
            "Kira-kira 30 m² pada model bilik tidur, lebih kecil di ruang tamu yang bebannya lebih tinggi. Ruang terbuka dengan dapur di satu hujung biasanya 2.5 HP.",
        },
        {
          question: "Mengapa unit 2.0 HP hanya menyejukkan sebelah bilik?",
          answer:
            "Biasanya aliran udara: penapis tersumbat, blower berhabuk, atau gegelung tersekat di bahagian pulangan. Ia mengurangkan jangkauan sebelum ia mengurangkan suhu.",
        },
      ],
    },
    zh: {
      title: "2.0 匹壁挂机保养价格，RM 140",
      description:
        "2.0 匹壁挂机为 18,000 BTU/小时，约可覆盖 30 平方米 —— 多为客厅而不是卧室。常规保养 RM 140，化学清洗 RM 210，化学大修 RM 780。",
      eyebrow: "匹数 · 壁挂机 2.0 匹",
      h1: "2.0 匹壁挂机保养",
      lead: "一万八千 BTU/小时，一间约 30 平方米的房间 —— 也是壁挂机第一次要吹动整个客厅的匹数。常规保养 RM 140，化学清洗 RM 210。",
      intro: [
        "2.0 匹分体机为 18,000 BTU/小时。按每平方米 600 BTU/小时的卧室负荷，对应 30 平方米；但这个匹数很少装在卧室，而是客厅与开放空间 —— 那里的负荷密度更高，门一开向走廊或厨房，余量很快被吃掉。",
        "这对保养有影响。客厅机每天运转更久，吸进厨房与走廊的灰，蒸发器先在后侧堵塞。2.0 匹失去三分之一风量时，房间中间还冷，远端角落却是热的 —— 所以客人的说法往往是「不如以前冷」而不是「坏了」。",
      ],
      priceNote:
        "2.0 匹与 2.5 匹同一条核准行：常规保养 RM 140，化学清洗 RM 210。化学大修 RM 780，标准壁挂安装 RM 420。",
      faqs: [
        {
          question: "2.0 匹的保养价和 2.5 匹一样吗？",
          answer: "一样。核准表把 2.0–2.5 匹列在一行：常规保养 RM 140，化学清洗 RM 210。",
        },
        {
          question: "2.0 匹能冷多大房间？",
          answer:
            "按卧室模型约 30 平方米，客厅会更小。一端带厨房的开放式空间通常要 2.5 匹而不是 2.0 匹。",
        },
        {
          question: "为什么 2.0 匹只冷半边房？",
          answer:
            "多数是风量问题：滤网堵塞、风轮积灰，或蒸发器回风侧被堵。风量先下降，温度才跟着下降。",
        },
      ],
    },
  },

  wallHp2_5: {
    en: {
      title: "2.5 HP Wall Aircond Service Price, RM 140",
      description:
        "A 2.5 HP wall unit is sold as 24,000 BTU/hr — a 2.67 HP machine by raw arithmetic, badged 2.5 here. Servicing is RM 140 and a chemical wash RM 210, the same row as 2.0 HP.",
      eyebrow: "Capacity · wall-mounted 2.5 HP",
      h1: "2.5 HP wall-mounted aircond servicing",
      lead: "Twenty-four thousand BTU/hr in a room up to about 40 m², and the size where buyers get the arithmetic wrong: 24,000 ÷ 9,000 is 2.67, but Malaysian sheets sell it as 2.5 HP. Servicing is RM 140.",
      intro: [
        "The 2.5 HP badge is a market convention, not a division. A 24,000 BTU/hr unit divides to 2.67 HP at 9,000 BTU/hr per HP, and rounding that up would call it a 3.0 HP machine and overstate the equipment a room needs — which is why the site's own capacity model keeps 24,000 BTU/hr on the 2.5 HP line.",
        "In practice this is the size for a large living room, an open-plan ground floor, or a shop front of about 40 m². It runs at high load for long stretches, so the parts that wear are the ones servicing protects: a coil that stays wet, a drain that carries more condensate than a bedroom unit ever will, and a blower that moves enough air to collect a visible film of dust in a season.",
      ],
      priceNote:
        "2.5 HP and 2.0 HP share one approved row: RM 140 for a normal service and RM 210 for a chemical wash. A chemical overhaul is RM 780; a standard wall-mounted installation is RM 420.",
      faqs: [
        {
          question: "Is a 2.5 HP unit really 2.67 HP?",
          answer:
            "By division yes — 24,000 BTU/hr against 9,000 BTU/hr per HP. Malaysian price sheets still call it 2.5 HP, and this site follows the sheet rather than rounding up to 3.0 HP, which would overstate the equipment.",
        },
        {
          question: "What room is a 2.5 HP wall unit for?",
          answer:
            "About 40 m² on the bedroom model: a large living room, an open-plan ground floor, or a shop front. If the space has a kitchen at one end or a glass frontage, the honest answer may be two units rather than one bigger one.",
        },
        {
          question: "Does a 2.5 HP unit need servicing more often?",
          answer:
            "It collects more dust because it moves more air, and it runs longer each day. Every four to six months for a home unit, every three for a shop, and a chemical wash about once a year.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Dinding 2.5 HP, RM 140",
      description:
        "Unit dinding 2.5 HP dijual sebagai 24,000 BTU/j — 2.67 HP jika dibahagi terus, tetapi digelar 2.5 HP di sini. Servis RM 140 dan cuci kimia RM 210.",
      eyebrow: "Kapasiti · dinding 2.5 HP",
      h1: "Servis aircond dinding 2.5 HP",
      lead: "Dua puluh empat ribu BTU/j untuk bilik sehingga kira-kira 40 m², dan saiz di mana ramai tersilap kira: 24,000 ÷ 9,000 ialah 2.67, tetapi helaian Malaysia menjualnya sebagai 2.5 HP. Servis RM 140.",
      intro: [
        "Gelaran 2.5 HP ialah konvensyen pasaran, bukan pembahagian. Unit 24,000 BTU/j membahagi kepada 2.67 HP pada 9,000 BTU/j setiap HP, dan membundarkannya ke atas akan memanggilnya 3.0 HP — melebihkan peralatan yang bilik perlukan.",
        "Dalam praktiknya ini saiz untuk ruang tamu besar, ruang bawah terbuka, atau hadapan kedai kira-kira 40 m². Ia berjalan pada beban tinggi untuk tempoh panjang, jadi bahagian yang haus ialah yang dilindungi servis: gegelung yang kekal basah, saliran yang membawa lebih banyak kondensat, dan blower yang mengumpul lapisan habuk.",
        "2.5 HP dijual sebagai 24,000 BTU/j, iaitu 2.67 HP mengikut kiraan mentah dan 2.5 pada label pasaran. Yang penting untuk pemilik: helaian meletakkannya bersama 2.0 HP, jadi lawatan dan cuci kimianya sama harga, tetapi kapasitinya lebih tinggi — pilih 2.5 HP bila ruang tamu melebihi 30 m² atau bila dinding barat tanpa teduhan menambah beban yang 2.0 HP tidak dapat tahan pada petang.",
      ],
      priceNote:
        "2.5 HP dan 2.0 HP berkongsi satu baris: RM 140 untuk servis biasa dan RM 210 untuk cuci kimia. Overhaul kimia RM 780; pemasangan dinding standard RM 420.",
      faqs: [
        {
          question: "Adakah 2.5 HP sebenarnya 2.67 HP?",
          answer:
            "Jika dibahagi, ya — 24,000 BTU/j berbanding 9,000 BTU/j setiap HP. Helaian harga Malaysia tetap memanggilnya 2.5 HP, dan laman ini mengikut helaian.",
        },
        {
          question: "Untuk bilik apa unit dinding 2.5 HP?",
          answer:
            "Kira-kira 40 m² pada model bilik tidur: ruang tamu besar, ruang bawah terbuka, atau hadapan kedai.",
        },
        {
          question: "Adakah 2.5 HP perlu diservis lebih kerap?",
          answer:
            "Ia mengumpul lebih banyak habuk kerana menggerakkan lebih banyak udara dan berjalan lebih lama. Setiap empat hingga enam bulan untuk rumah, tiga bulan untuk kedai.",
        },
      ],
    },
    zh: {
      title: "2.5 匹壁挂机保养价格，RM 140",
      description:
        "2.5 匹壁挂机按 24,000 BTU/小时出售 —— 直接换算为 2.67 匹，但在本地标签为 2.5 匹。常规保养 RM 140，化学清洗 RM 210。",
      eyebrow: "匹数 · 壁挂机 2.5 匹",
      h1: "2.5 匹壁挂机保养",
      lead: "两万四千 BTU/小时，可覆盖约 40 平方米 —— 也是买家最容易算错的匹数：24,000 ÷ 9,000 是 2.67，本地价目表却写作 2.5 匹。常规保养 RM 140。",
      intro: [
        "2.5 匹是市场惯例，不是除法结果。24,000 BTU/小时按每匹 9,000 BTU/小时算为 2.67 匹；若向上取整会变成 3.0 匹，等于高估房间需要的设备 —— 所以本站的选型模型把它留在 2.5 匹。",
        "实际应用上，这是大客厅、开放式底楼或约 40 平方米店面的匹数。它长时间在高负荷下运转，所以真正磨损的是保养在保护的部分：长期潮湿的蒸发器、冷凝水量更大的排水，以及积灰的风轮。",
      ],
      priceNote:
        "2.5 匹与 2.0 匹同一条核准行：常规保养 RM 140，化学清洗 RM 210。化学大修 RM 780；标准壁挂安装 RM 420。",
      faqs: [
        {
          question: "2.5 匹实际上是不是 2.67 匹？",
          answer:
            "按除法是 —— 24,000 对每匹 9,000 BTU/小时。本地价目表仍称 2.5 匹，本站按价目表，不向上取整成 3.0 匹。",
        },
        {
          question: "2.5 匹壁挂机适合什么房间？",
          answer: "按卧室模型约 40 平方米：大客厅、开放式底楼或店面。",
        },
        {
          question: "2.5 匹需要更频繁保养吗？",
          answer:
            "它吹动更多空气、运转更久，所以积灰更快。住家每四到六个月一次，店铺每三个月一次。",
        },
      ],
    },
  },

  wallHp3_0: {
    en: {
      title: "3.0 HP Wall Aircond Service Price, RM 170",
      description:
        "A 3.0 HP wall unit is 27,000 BTU/hr and covers roughly 45 m². Servicing is RM 170, a chemical wash RM 250, a chemical overhaul RM 890 and dismantling RM 180.",
      eyebrow: "Capacity · wall-mounted 3.0 HP",
      h1: "3.0 HP wall-mounted aircond servicing",
      lead: "Twenty-seven thousand BTU/hr, a room of about 45 m², and the point where a wall-mounted unit is being asked to do a cassette's job. Servicing is RM 170, a chemical wash RM 250.",
      intro: [
        "A 3.0 HP split is 27,000 BTU/hr — about 45 m² on the bedroom load model. At this size the indoor unit is physically bigger, the coil face is larger, and there is more condensate to carry away, which is why the visit is longer than a bedroom unit's and why the approved rate steps up to RM 170.",
        "This is also the size where the choice between a wall unit and a ceiling cassette starts to matter. A wall unit at 3.0 HP throws air along one wall; a room of 45 m² with people spread across it often ends up with the cassette instead. Both are priced from their own rows, and neither is ever quoted at the other's rate.",
      ],
      priceNote:
        "3.0 HP sits on the 3.0–3.5 HP row: RM 170 for a normal service and RM 250 for a chemical wash. A chemical overhaul is RM 890, dismantling RM 180 and a standard wall-mounted installation RM 460.",
      faqs: [
        {
          question: "Is 3.0 HP the same price as 3.5 HP to service?",
          answer:
            "Yes. Both are on the 3.0–3.5 HP row: RM 170 for a normal service and RM 250 for a chemical wash. Overhaul is RM 890 on either.",
        },
        {
          question: "How big a room will a 3.0 HP aircond cool?",
          answer:
            "Around 45 m² on the bedroom model. A hall or a room with a glass frontage carries more load, and a cassette is usually the better shape of unit at this size.",
        },
        {
          question: "How long does a 3.0 HP service take?",
          answer:
            "Longer than a 1.0–1.5 HP visit: the coil face is bigger, there is more condensate line to prove, and the outdoor unit is heavier. The published rate covers the longer visit rather than an extra charge on the day.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Dinding 3.0 HP, RM 170",
      description:
        "Unit dinding 3.0 HP ialah 27,000 BTU/j dan meliputi kira-kira 45 m². Servis RM 170, cuci kimia RM 250, overhaul kimia RM 890, tanggal unit RM 180.",
      eyebrow: "Kapasiti · dinding 3.0 HP",
      h1: "Servis aircond dinding 3.0 HP",
      lead: "Dua puluh tujuh ribu BTU/j, bilik kira-kira 45 m², dan titik di mana unit dinding diminta melakukan kerja cassette. Servis RM 170, cuci kimia RM 250.",
      intro: [
        "Split 3.0 HP ialah 27,000 BTU/j — kira-kira 45 m² pada model bilik tidur. Pada saiz ini unit dalaman lebih besar, muka gegelung lebih luas, dan lebih banyak kondensat perlu dialirkan, sebab itu lawatannya lebih panjang dan kadarnya RM 170.",
        "Ini juga saiz di mana pilihan antara unit dinding dan cassette mula penting. Unit dinding 3.0 HP meniup udara sepanjang satu dinding; bilik 45 m² dengan orang bertaburan selalunya berakhir dengan cassette.",
        "Pada 24,000 BTU/j lebih untuk ruang terbuka, unit dinding 3.0 HP menggerakkan hampir dua kali udara unit 2.0 HP. Itu bermakna dinding di belakangnya mesti pejal dan pendakapnya bukan yang ringan — unit dalam seberat ini pada pendakap ringan ialah punca paling biasa kami dipanggil balik. Ia juga lebih senang berjalan pada litar khusus, bukan cawangan yang dikongsi dengan dapur, dan kedudukan kondensernya perlu ruang hadapan sekurang-kurangnya setengah meter.",
      ],
      priceNote:
        "3.0 HP berada pada baris 3.0–3.5 HP: RM 170 untuk servis biasa dan RM 250 untuk cuci kimia. Overhaul kimia RM 890, tanggal unit RM 180, pemasangan dinding standard RM 460.",
      faqs: [
        {
          question: "Adakah servis 3.0 HP sama harga dengan 3.5 HP?",
          answer:
            "Ya. Kedua-duanya pada baris 3.0–3.5 HP: RM 170 untuk servis biasa dan RM 250 untuk cuci kimia.",
        },
        {
          question: "Berapa besar bilik yang boleh disejukkan oleh 3.0 HP?",
          answer:
            "Sekitar 45 m² pada model bilik tidur. Dewan atau bilik bermuka kaca membawa beban lebih tinggi, dan cassette biasanya bentuk yang lebih baik.",
        },
        {
          question: "Berapa lama servis 3.0 HP?",
          answer:
            "Lebih lama daripada lawatan 1.0–1.5 HP: muka gegelung lebih luas, saliran lebih panjang diperiksa, dan unit luaran lebih berat.",
        },
      ],
    },
    zh: {
      title: "3.0 匹壁挂机保养价格，RM 170",
      description:
        "3.0 匹壁挂机为 27,000 BTU/小时，约可覆盖 45 平方米。常规保养 RM 170，化学清洗 RM 250，化学大修 RM 890，拆机 RM 180。",
      eyebrow: "匹数 · 壁挂机 3.0 匹",
      h1: "3.0 匹壁挂机保养",
      lead: "两万七千 BTU/小时，约 45 平方米 —— 也是壁挂机开始被要求做卡式机工作的匹数。常规保养 RM 170，化学清洗 RM 250。",
      intro: [
        "3.0 匹分体机为 27,000 BTU/小时，按卧室模型约 45 平方米。这个匹数的室内机更大、蒸发器面积更大、冷凝水更多，所以上门时间更长，核准价也升到 RM 170。",
        "也是在这一档，壁挂机与天花卡式机的选择开始重要。3.0 匹壁挂机沿一面墙送风；45 平方米、人分散坐的房间，通常最后选卡式机。",
        "3.0 匹壁挂机比 2.0 匹多出将近一倍的风量，所以它背后的墙必须是实墙，支架也不能用轻型的那种 —— 这个重量的室内机挂在轻支架上，是我们最常被叫回去的原因。电路也更适合走专线，而不是跟厨房共用一个分路；室外机前方至少要留半米，否则吹出去的热风会被自己吸回来。",
      ],
      priceNote:
        "3.0 匹属于 3.0–3.5 匹这一行：常规保养 RM 170，化学清洗 RM 250。化学大修 RM 890，拆机 RM 180，标准壁挂安装 RM 460。",
      faqs: [
        {
          question: "3.0 匹和 3.5 匹保养价一样吗？",
          answer: "一样。两者同属 3.0–3.5 匹这一行：常规保养 RM 170，化学清洗 RM 250。",
        },
        {
          question: "3.0 匹能冷多大房间？",
          answer: "按卧室模型约 45 平方米。礼堂或有玻璃幕墙的房间负荷更高，此时卡式机通常是更合适的机型。",
        },
        {
          question: "3.0 匹保养要多久？",
          answer: "比 1.0–1.5 匹久：蒸发器面积更大、冷凝水管更长要检查、室外机更重。公布的单价已包含这段更长的工时。",
        },
      ],
    },
  },

  wallHp3_5: {
    en: {
      title: "3.5 HP Wall Aircond Service Price, RM 170",
      description:
        "A 3.5 HP wall unit is 36,000 BTU/hr and covers roughly 60 m² — the largest wall-mounted split sold here. Servicing is RM 170 and a chemical wash RM 250.",
      eyebrow: "Capacity · wall-mounted 3.5 HP",
      h1: "3.5 HP wall-mounted aircond servicing",
      lead: "Thirty-six thousand BTU/hr, about 60 m², and the top of the wall-mounted range. Servicing is RM 170, a chemical wash RM 250, an overhaul RM 890.",
      intro: [
        "A 3.5 HP split is 36,000 BTU/hr — roughly 60 m² on this site's bedroom load model, and the largest wall-mounted machine on the approved sheet. Above this, the sheet moves to ceiling cassettes, which is a different installation, a different labour job and a different price row.",
        "At 3.5 HP the unit is heavy, the coil face is wide, and the outdoor unit is the part that decides how long the visit takes. Everything that applies to a 3.0 HP unit applies here: the same approved row (RM 170 service, RM 250 wash), the same longer visit, and the same rule that a cassette is never quoted at a wall rate or the other way round.",
        "At 36,000 BTU/hr and about 60 m² this is the largest wall-mounted split on the approved sheet, and it is almost never bought for a bedroom. It belongs on a solid wall with the heavy-duty bracket, a dedicated circuit rather than a shared spur, and an outdoor position with real clearance — a condenser this size discharged into a closed service yard breathes its own heat back and loses a large part of its capacity by mid-afternoon. If the room is open to a corridor or a staircase, the better answer is often two smaller units rather than one of these.",
      ],
      priceNote:
        "3.5 HP shares the 3.0–3.5 HP row: RM 170 for a normal service and RM 250 for a chemical wash. A chemical overhaul is RM 890, dismantling RM 180 and a standard wall-mounted installation RM 460.",
      faqs: [
        {
          question: "What is the largest wall-mounted unit you price?",
          answer:
            "3.5 HP, on the 3.0–3.5 HP row. Beyond that the approved sheet lists ceiling cassettes, which carry their own rates and their own installation rows.",
        },
        {
          question: "How big a room will a 3.5 HP aircond cool?",
          answer:
            "About 60 m² on the bedroom model. For a hall or a space with people spread across it, a cassette is usually the better answer even where a 3.5 HP wall unit would fit.",
        },
        {
          question: "Is dismantling a 3.5 HP unit included in the service price?",
          answer:
            "No. Dismantling is a separate approved line — RM 180 for a wall-mounted unit in this range — and it is quoted beside the service, never folded into it.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Dinding 3.5 HP, RM 170",
      description:
        "Unit dinding 3.5 HP ialah 36,000 BTU/j dan meliputi kira-kira 60 m² — split dinding terbesar di sini. Servis RM 170 dan cuci kimia RM 250.",
      eyebrow: "Kapasiti · dinding 3.5 HP",
      h1: "Servis aircond dinding 3.5 HP",
      lead: "Tiga puluh enam ribu BTU/j, kira-kira 60 m², dan penghujung julat unit dinding. Servis RM 170, cuci kimia RM 250, overhaul RM 890.",
      intro: [
        "Split 3.5 HP ialah 36,000 BTU/j — kira-kira 60 m² pada model bilik tidur laman ini, dan mesin dinding terbesar pada helaian yang diluluskan. Melebihi ini, helaian beralih kepada cassette siling.",
        "Pada 3.5 HP unitnya berat, muka gegelung luas, dan unit luaran ialah bahagian yang menentukan tempoh lawatan. Semua yang terpakai pada 3.0 HP terpakai di sini: baris yang sama (RM 170 servis, RM 250 cucian), lawatan yang sama panjang.",
        "Pada 36,000 BTU/j dan kira-kira 60 m², ini split dinding terbesar pada helaian yang diluluskan, dan hampir tidak pernah dibeli untuk bilik tidur. Ia wajar pada dinding pejal dengan pendakap tugas berat, litar khusus dan bukan cawangan kongsi, serta kedudukan luar dengan ruang sebenar — kondenser sebesar ini yang dilepaskan ke dalam laman servis tertutup menghirup semula habanya sendiri dan kehilangan sebahagian besar kapasitinya menjelang petang. Jika ruang terbuka ke koridor atau tangga, jawapan yang lebih baik selalunya dua unit lebih kecil, bukan satu unit sebesar ini.",
      ],
      priceNote:
        "3.5 HP berkongsi baris 3.0–3.5 HP: RM 170 untuk servis biasa dan RM 250 untuk cuci kimia. Overhaul kimia RM 890, tanggal unit RM 180, pemasangan dinding standard RM 460.",
      faqs: [
        {
          question: "Apakah unit dinding terbesar yang anda harga?",
          answer:
            "3.5 HP, pada baris 3.0–3.5 HP. Melebihi itu helaian menyenaraikan cassette siling dengan kadarnya sendiri.",
        },
        {
          question: "Berapa besar bilik yang boleh disejukkan oleh 3.5 HP?",
          answer:
            "Kira-kira 60 m² pada model bilik tidur. Untuk dewan, cassette biasanya jawapan yang lebih baik.",
        },
        {
          question: "Adakah tanggal unit termasuk dalam harga servis?",
          answer:
            "Tidak. Tanggal unit ialah baris berasingan — RM 180 untuk unit dinding dalam julat ini — dan disebut bersama, bukan dicampur.",
        },
      ],
    },
    zh: {
      title: "3.5 匹壁挂机保养价格，RM 170",
      description:
        "3.5 匹壁挂机为 36,000 BTU/小时，约可覆盖 60 平方米 —— 本站最大的壁挂分体机。常规保养 RM 170，化学清洗 RM 250。",
      eyebrow: "匹数 · 壁挂机 3.5 匹",
      h1: "3.5 匹壁挂机保养",
      lead: "三万六千 BTU/小时，约 60 平方米 —— 壁挂机档位的顶端。常规保养 RM 170，化学清洗 RM 250，化学大修 RM 890。",
      intro: [
        "3.5 匹分体机为 36,000 BTU/小时，按本站卧室模型约 60 平方米，也是核准表上最大的壁挂机。再往上，核准表就进入天花卡式机 —— 不同的安装、不同的工时、不同的价格行。",
        "3.5 匹的机器很重、蒸发器面很宽，决定上门时长的是室外机。3.0 匹适用的规则在这里同样适用：同一行价格（保养 RM 170、清洗 RM 250），同样更长的上门时间。",
      ],
      priceNote:
        "3.5 匹与 3.0 匹共享 3.0–3.5 匹这一行：常规保养 RM 170，化学清洗 RM 250。化学大修 RM 890，拆机 RM 180，标准壁挂安装 RM 460。",
      faqs: [
        {
          question: "你们定价的最大壁挂机是多少？",
          answer: "3.5 匹，属于 3.0–3.5 匹这一行。再往上核准表是天花卡式机，有各自的单价与安装行。",
        },
        {
          question: "3.5 匹能冷多大房间？",
          answer: "按卧室模型约 60 平方米。礼堂或人员分散的空间，卡式机通常是更好的选择。",
        },
        {
          question: "拆机包含在保养价里吗？",
          answer: "不含。拆机是独立核准项 —— 这个范围的壁挂机 RM 180 —— 单独列在保养旁边，绝不并入。",
        },
      ],
    },
  },

  cassetteHp1_0: {
    en: {
      title: "1.0 HP Cassette Aircond Service Price, RM 160",
      description:
        "A 1.0 HP ceiling cassette is 9,000 BTU/hr — the smallest cassette sold here, usually over a meeting room or an office cabin. Servicing is RM 160, a chemical wash RM 190.",
      eyebrow: "Capacity · ceiling cassette 1.0 HP",
      h1: "1.0 HP ceiling cassette aircond servicing",
      lead: "Nine thousand BTU/hr in a ceiling unit: the smallest cassette on the approved sheet, and the one that proves a cassette is not automatically a big-room machine. Servicing is RM 160, a chemical wash RM 190.",
      intro: [
        "A 1.0 HP cassette is 9,000 BTU/hr, the same capacity as a 1.0 HP wall unit but in a four-way ceiling body. It goes where a wall unit cannot: a meeting room with glass on two sides, an office cabin with no free wall, a clinic room where the ceiling grid is the only available surface.",
        "The trade is access. Everything on a cassette happens through the panel and above the ceiling — filters, coil, drain pan and the condensate pump that lifts water to the nearest stack. That pump is the part a wall unit does not have, and it is why a cassette service is priced at RM 160 rather than the wall rate.",
      ],
      priceNote:
        "1.0 HP sits on the cassette 1.0–1.5 HP row: RM 160 for a normal service and RM 190 for a chemical wash. A chemical overhaul is RM 780 and a standard cassette installation is RM 390.",
      faqs: [
        {
          question: "Is a 1.0 HP cassette the same price as a 1.0 HP wall unit?",
          answer:
            "No. The cassette is RM 160 for a normal service against RM 120 for a wall unit. The work is longer: panel off, filters and coil cleaned in place, drain pan and condensate pump proved.",
        },
        {
          question: "Do small cassettes really exist?",
          answer:
            "Yes — 9,000 BTU/hr and 12,000 BTU/hr cassettes are sold for meeting rooms and cabins. They are priced on the cassette ladder, not the wall ladder, whichever size they are.",
        },
        {
          question: "What usually fails first on a 1.0 HP cassette?",
          answer:
            "The condensate pump and the drain. It has no gravity fall to rely on, so a pump that stops lifting shows up as water in the ceiling tile rather than a drip you can see from the floor.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 1.0 HP, RM 160",
      description:
        "Cassette siling 1.0 HP ialah 9,000 BTU/j — cassette terkecil di sini, biasanya di bilik mesyuarat atau kabin pejabat. Servis RM 160, cuci kimia RM 190.",
      eyebrow: "Kapasiti · cassette siling 1.0 HP",
      h1: "Servis aircond cassette siling 1.0 HP",
      lead: "Sembilan ribu BTU/j dalam unit siling: cassette terkecil pada helaian yang diluluskan. Servis RM 160, cuci kimia RM 190.",
      intro: [
        "Cassette 1.0 HP ialah 9,000 BTU/j, kapasiti yang sama dengan unit dinding 1.0 HP tetapi dalam badan siling empat arah. Ia dipasang di tempat unit dinding tidak boleh: bilik mesyuarat berkaca dua sisi, kabin pejabat tanpa dinding kosong, bilik klinik.",
        "Kosnya ialah akses. Semua kerja berlaku melalui panel dan di atas siling — penapis, gegelung, dulang saliran dan pam kondensat yang menaikkan air ke paip terdekat. Pam itulah bahagian yang unit dinding tiada, dan sebabnya servis cassette RM 160.",
        "9,000 BTU/j ialah kaset terkecil yang dijual di sini, biasanya di atas bilik mesyuarat kecil atau kabin pejabat. Kecil bukan bermakna ringan: panel masih perlu dibuka, gegelung masih perlu dicuci di tempat, dan pam masih perlu diuji dengan air. Yang berbeza ialah masa — kira-kira satu jam — dan hakikat bahawa ruang siling yang cetek sering menyukarkan akses lebih daripada kerja itu sendiri.",
      ],
      priceNote:
        "1.0 HP berada pada baris cassette 1.0–1.5 HP: RM 160 untuk servis biasa dan RM 190 untuk cuci kimia. Overhaul kimia RM 780 dan pemasangan cassette standard RM 390.",
      faqs: [
        {
          question: "Adakah cassette 1.0 HP sama harga dengan unit dinding 1.0 HP?",
          answer:
            "Tidak. Cassette RM 160 untuk servis biasa berbanding RM 120 unit dinding. Kerjanya lebih panjang: panel dibuka, gegelung dibersihkan di tempat, dulang dan pam kondensat diperiksa.",
        },
        {
          question: "Adakah cassette kecil benar-benar wujud?",
          answer:
            "Ya — cassette 9,000 BTU/j dan 12,000 BTU/j dijual untuk bilik mesyuarat dan kabin. Harganya ikut tangga cassette, bukan tangga dinding.",
        },
        {
          question: "Apa yang biasanya rosak dahulu pada cassette 1.0 HP?",
          answer:
            "Pam kondensat dan saliran. Tiada kecerunan graviti, jadi pam yang berhenti menaikkan air muncul sebagai air pada siling, bukan titisan yang kelihatan.",
        },
      ],
    },
    zh: {
      title: "1.0 匹卡式机保养价格，RM 160",
      description:
        "1.0 匹天花卡式机为 9,000 BTU/小时 —— 本站最小的卡式机，多用于会议室或办公隔间。常规保养 RM 160，化学清洗 RM 190。",
      eyebrow: "匹数 · 天花卡式机 1.0 匹",
      h1: "1.0 匹天花卡式机保养",
      lead: "吊顶里的九千 BTU/小时：核准表上最小的卡式机。常规保养 RM 160，化学清洗 RM 190。",
      intro: [
        "1.0 匹卡式机为 9,000 BTU/小时，和 1.0 匹壁挂机容量相同，但装在四面出风的吊顶机体内。它去壁挂机去不了的地方：两面是玻璃的会议室、没有空墙的办公隔间、只有吊顶可用的诊室。",
        "代价是检修口。卡式机的一切都在面板后、吊顶里完成 —— 滤网、蒸发器、接水盘，以及把水提到最近立管的冷凝水泵。那台泵是壁挂机没有的，也是卡式机保养定在 RM 160 而不是壁挂价的原因。",
      ],
      priceNote:
        "1.0 匹属于卡式机 1.0–1.5 匹这一行：常规保养 RM 160，化学清洗 RM 190。化学大修 RM 780，标准卡式机安装 RM 390。",
      faqs: [
        {
          question: "1.0 匹卡式机和 1.0 匹壁挂机同价吗？",
          answer:
            "不同。卡式机常规保养 RM 160，壁挂机 RM 120。卡式机工时更长：拆面板、就地清洗蒸发器、检查接水盘与冷凝水泵。",
        },
        {
          question: "真的有这么小的卡式机吗？",
          answer:
            "有 —— 9,000 与 12,000 BTU/小时的卡式机用于会议室和隔间。它们按卡式机阶梯计价，不按壁挂机阶梯。",
        },
        {
          question: "1.0 匹卡式机最先坏的是什么？",
          answer:
            "冷凝水泵与排水。它没有重力落差可用，泵不再提水时，表现是天花板滴水而不是看得见的水滴。",
        },
      ],
    },
  },

  cassetteHp1_5: {
    en: {
      title: "1.5 HP Cassette Aircond Service Price, RM 160",
      description:
        "A 1.5 HP ceiling cassette is 12,000 BTU/hr, which suits a meeting room of about 20 m². Servicing is RM 160 and a chemical wash RM 190, the same row as 1.0 HP.",
      eyebrow: "Capacity · ceiling cassette 1.5 HP",
      h1: "1.5 HP ceiling cassette aircond servicing",
      lead: "Twelve thousand BTU/hr, one meeting room of about 20 m², and the most common small cassette. Servicing is RM 160, a chemical wash RM 190.",
      intro: [
        "A 1.5 HP cassette delivers 12,000 BTU/hr — about 20 m² on the bedroom load model, and rather less in a meeting room with a projector, ten people and a glass wall. It is the size fitted where the ceiling is the only free surface and the room has to look tidy.",
        "Cassettes are serviced through the panel, and the panel is also where the dirt lands: filters sit directly behind the return grille, so a room that is used every day shows a grey film on the filters within weeks. Cleaning them between visits is the cheapest maintenance in the building.",
        "1.5 HP is the smallest cassette that still makes sense in a ceiling: 12,000 BTU/hr over about 20 m², usually a meeting room or an office cabin. The reason to choose it over a 1.0 HP unit is rarely the room — it is the ceiling. A deeper void and a longer drain run need a pump with margin, and on a cassette this size the pump, not the coil, is what fails first, which is why a stain on the ceiling board gets our attention before a complaint about cooling does.",
      ],
      priceNote:
        "1.5 HP shares the cassette 1.0–1.5 HP row: RM 160 for a normal service and RM 190 for a chemical wash. A chemical overhaul is RM 780 and a standard cassette installation is RM 390.",
      faqs: [
        {
          question: "How much is a 1.5 HP cassette service?",
          answer:
            "RM 160 for a normal service and RM 190 for a chemical wash, per unit, per visit. A chemical overhaul is RM 780 and standard installation is RM 390.",
        },
        {
          question: "How big a room will a 1.5 HP cassette cool?",
          answer:
            "About 20 m² as a bedroom load. A meeting room with people, a projector and a glass wall is heavier; if it struggles at midday the honest next size is 2.0 HP.",
        },
        {
          question: "How often does a meeting-room cassette need washing?",
          answer:
            "A service every four to six months and a chemical wash about once a year. In a room used all day, filters should be rinsed monthly — that is a five-minute job for whoever opens the room.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 1.5 HP, RM 160",
      description:
        "Cassette siling 1.5 HP ialah 12,000 BTU/j, sesuai untuk bilik mesyuarat kira-kira 20 m². Servis RM 160 dan cuci kimia RM 190, baris sama dengan 1.0 HP.",
      eyebrow: "Kapasiti · cassette siling 1.5 HP",
      h1: "Servis aircond cassette siling 1.5 HP",
      lead: "Dua belas ribu BTU/j, satu bilik mesyuarat kira-kira 20 m², dan cassette kecil paling biasa. Servis RM 160, cuci kimia RM 190.",
      intro: [
        "Cassette 1.5 HP memberi 12,000 BTU/j — kira-kira 20 m² pada model bilik tidur, dan lebih kecil di bilik mesyuarat dengan projektor, sepuluh orang dan dinding kaca.",
        "Cassette diservis melalui panel, dan panel juga tempat habuk mendarat: penapis terletak terus di belakang gril pulangan, jadi bilik yang digunakan setiap hari menunjukkan lapisan kelabu dalam beberapa minggu.",
        "1.5 HP ialah kaset terkecil yang masih masuk akal di siling: 12,000 BTU/j untuk kira-kira 20 m², biasanya bilik mesyuarat atau kabin pejabat. Sebab memilihnya berbanding unit 1.0 HP jarang tentang bilik — ia tentang siling. Ruang yang lebih dalam dan laluan saliran lebih panjang memerlukan pam dengan lebihan, dan pada kaset sebesar ini pam, bukan gegelung, yang gagal dahulu; itulah sebabnya kesan air pada papan siling kami beri perhatian sebelum aduan panas sampai.",
      ],
      priceNote:
        "1.5 HP berkongsi baris cassette 1.0–1.5 HP: RM 160 untuk servis biasa dan RM 190 untuk cuci kimia. Overhaul kimia RM 780 dan pemasangan cassette standard RM 390.",
      faqs: [
        {
          question: "Berapa kos servis cassette 1.5 HP?",
          answer:
            "RM 160 untuk servis biasa dan RM 190 untuk cuci kimia, seunit, setiap lawatan. Overhaul kimia RM 780 dan pemasangan standard RM 390.",
        },
        {
          question: "Berapa besar bilik yang boleh disejukkan oleh cassette 1.5 HP?",
          answer:
            "Kira-kira 20 m² sebagai beban bilik tidur. Bilik mesyuarat dengan orang, projektor dan dinding kaca lebih berat; jika tersekat pada tengah hari, saiz seterusnya ialah 2.0 HP.",
        },
        {
          question: "Berapa kerap cassette bilik mesyuarat perlu dicuci?",
          answer:
            "Servis setiap empat hingga enam bulan dan cuci kimia kira-kira sekali setahun. Penapis patut dibilas setiap bulan.",
        },
      ],
    },
    zh: {
      title: "1.5 匹卡式机保养价格，RM 160",
      description:
        "1.5 匹天花卡式机为 12,000 BTU/小时，适合约 20 平方米的会议室。常规保养 RM 160，化学清洗 RM 190，与 1.0 匹同一行。",
      eyebrow: "匹数 · 天花卡式机 1.5 匹",
      h1: "1.5 匹天花卡式机保养",
      lead: "一万二千 BTU/小时，一间约 20 平方米的会议室，也是最常见的小型卡式机。常规保养 RM 160，化学清洗 RM 190。",
      intro: [
        "1.5 匹卡式机输出 12,000 BTU/小时，按卧室负荷模型约 20 平方米；若会议室里有投影机、十个人和一面玻璃墙，实际会更小。",
        "卡式机通过面板保养，而面板也正是灰尘落脚的地方：滤网就在回风口后面，天天使用的房间几周内就会蒙上一层灰膜。",
      ],
      priceNote:
        "1.5 匹与 1.0 匹同属卡式机 1.0–1.5 匹这一行：常规保养 RM 160，化学清洗 RM 190。化学大修 RM 780，标准安装 RM 390。",
      faqs: [
        {
          question: "1.5 匹卡式机保养多少钱？",
          answer: "常规保养 RM 160，化学清洗 RM 190，每台每次。化学大修 RM 780，标准安装 RM 390。",
        },
        {
          question: "1.5 匹卡式机能冷多大房间？",
          answer: "按卧室负荷约 20 平方米。会议室人多、有投影机和玻璃墙时负荷更高，正午压不住就应上 2.0 匹。",
        },
        {
          question: "会议室卡式机多久洗一次？",
          answer: "每四到六个月保养一次、约一年一次化学清洗。滤网建议每月冲洗。",
        },
      ],
    },
  },

  cassetteHp2_0: {
    en: {
      title: "2.0 HP Cassette Aircond Service Price, RM 200",
      description:
        "A 2.0 HP ceiling cassette is 18,000 BTU/hr — a small retail floor, a clinic or a meeting room of about 30 m². Servicing is RM 200, a chemical wash RM 230.",
      eyebrow: "Capacity · ceiling cassette 2.0 HP",
      h1: "2.0 HP ceiling cassette aircond servicing",
      lead: "Eighteen thousand BTU/hr, a room of about 30 m², and the size where a cassette starts replacing two wall units. Servicing is RM 200, a chemical wash RM 230.",
      intro: [
        "A 2.0 HP cassette is 18,000 BTU/hr. In a meeting room or a clinic that is about 30 m²; in a retail floor with a glass frontage it is less, because the glass and the door traffic add load the floor area does not show.",
        "Two things make this size different to service. The coil is large enough that a chemical wash is a real job rather than a rinse, and the condensate pump is working harder because the lift is longer. Both are why the approved rate steps to RM 200 and why a wash is quoted separately at RM 230.",
        "2.0 HP sits between the two sizes people actually argue about. Against 1.5 HP it buys about 6,000 BTU/hr and a coil large enough that a chemical wash is a proper job; against 2.5 HP it saves nothing on the visit, because the approved sheet prices both on the 2.0–2.5 HP row. Choose it when the room is genuinely about 30 m² and the ceiling can be opened for access; choose wall units when the ceiling is low, the room is divided, or the frontage is glass from floor to ceiling.",
      ],
      priceNote:
        "2.0 HP is on the cassette 2.0–2.5 HP row: RM 200 for a normal service and RM 230 for a chemical wash. A chemical overhaul is RM 880 and a standard cassette installation is RM 450.",
      faqs: [
        {
          question: "Is a 2.0 HP cassette serviced at the same price as 2.5 HP?",
          answer:
            "Yes. Both are on the 2.0–2.5 HP row: RM 200 for a normal service and RM 230 for a chemical wash. Overhaul is RM 880 either way.",
        },
        {
          question: "One 2.0 HP cassette or two wall units for a shop?",
          answer:
            "If the ceiling is accessible and the room has to look tidy, one cassette. If the shop has a solid wall and a lower ceiling, two wall units usually cost less to install and are easier to service.",
        },
        {
          question: "How long does a 2.0 HP cassette service take?",
          answer:
            "Longer than a wall unit of the same capacity: the panel comes down, the filters and coil are cleaned in place, the drain pan is flushed and the condensate pump is tested.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 2.0 HP, RM 200",
      description:
        "Cassette siling 2.0 HP ialah 18,000 BTU/j — ruang runcit kecil, klinik atau bilik mesyuarat kira-kira 30 m². Servis RM 200, cuci kimia RM 230.",
      eyebrow: "Kapasiti · cassette siling 2.0 HP",
      h1: "Servis aircond cassette siling 2.0 HP",
      lead: "Lapan belas ribu BTU/j, bilik kira-kira 30 m², dan saiz di mana cassette mula menggantikan dua unit dinding. Servis RM 200, cuci kimia RM 230.",
      intro: [
        "Cassette 2.0 HP ialah 18,000 BTU/j. Di bilik mesyuarat atau klinik itu kira-kira 30 m²; di ruang runcit bermuka kaca lebih kecil, kerana kaca dan lalu lintas pintu menambah beban.",
        "Dua perkara membezakan servis saiz ini: gegelung cukup besar sehingga cuci kimia ialah kerja sebenar, dan pam kondensat bekerja lebih kuat kerana angkatan lebih panjang.",
        "2.0 HP terletak antara dua saiz yang orang sebenarnya pertikaikan. Berbanding 1.5 HP ia memberi kira-kira 6,000 BTU/j lebih dan gegelung cukup besar untuk cuci kimia menjadi kerja sebenar; berbanding 2.5 HP ia tidak menjimatkan apa-apa pada lawatan, kerana helaian meluluskan kedua-duanya pada baris 2.0–2.5 HP. Pilih ia bila bilik benar-benar kira-kira 30 m² dan siling boleh dibuka untuk akses; pilih unit dinding bila siling rendah, bilik bersekat, atau muka depannya kaca dari lantai ke siling.",
      ],
      priceNote:
        "2.0 HP berada pada baris cassette 2.0–2.5 HP: RM 200 untuk servis biasa dan RM 230 untuk cuci kimia. Overhaul kimia RM 880 dan pemasangan cassette standard RM 450.",
      faqs: [
        {
          question: "Adakah servis cassette 2.0 HP sama harga dengan 2.5 HP?",
          answer:
            "Ya. Kedua-duanya pada baris 2.0–2.5 HP: RM 200 untuk servis biasa dan RM 230 untuk cuci kimia.",
        },
        {
          question: "Satu cassette 2.0 HP atau dua unit dinding untuk kedai?",
          answer:
            "Jika siling boleh diakses dan ruang perlu kelihatan kemas, satu cassette. Jika ada dinding pejal dan siling rendah, dua unit dinding biasanya lebih murah dipasang.",
        },
        {
          question: "Berapa lama servis cassette 2.0 HP?",
          answer:
            "Lebih lama daripada unit dinding kapasiti sama: panel dibuka, gegelung dibersihkan di tempat, dulang dibilas dan pam kondensat diuji.",
        },
      ],
    },
    zh: {
      title: "2.0 匹卡式机保养价格，RM 200",
      description:
        "2.0 匹天花卡式机为 18,000 BTU/小时 —— 小型零售空间、诊所或约 30 平方米的会议室。常规保养 RM 200，化学清洗 RM 230。",
      eyebrow: "匹数 · 天花卡式机 2.0 匹",
      h1: "2.0 匹天花卡式机保养",
      lead: "一万八千 BTU/小时，约 30 平方米 —— 也是卡式机开始取代两台壁挂机的匹数。常规保养 RM 200，化学清洗 RM 230。",
      intro: [
        "2.0 匹卡式机为 18,000 BTU/小时。会议室或诊所约 30 平方米；有玻璃幕墙的零售空间会更小，因为玻璃和人流带来额外负荷。",
        "这个匹数有两个区别：蒸发器大到化学清洗是实打实的工序，而冷凝水泵因扬程更长而更吃力。",
      ],
      priceNote:
        "2.0 匹属于卡式机 2.0–2.5 匹这一行：常规保养 RM 200，化学清洗 RM 230。化学大修 RM 880，标准安装 RM 450。",
      faqs: [
        {
          question: "2.0 匹卡式机与 2.5 匹同价吗？",
          answer: "同价。两者同属 2.0–2.5 匹这一行：常规保养 RM 200，化学清洗 RM 230，化学大修 RM 880。",
        },
        {
          question: "店面用一台 2.0 匹卡式机还是两台壁挂机？",
          answer:
            "吊顶可进、外观要整洁，选卡式机；有实墙且层高较低，两台壁挂机通常安装更省、维护更易。",
        },
        {
          question: "2.0 匹卡式机保养要多久？",
          answer: "比同容量壁挂机久：拆面板、就地清洗蒸发器、冲洗接水盘并测试冷凝水泵。",
        },
      ],
    },
  },

  cassetteHp2_5: {
    en: {
      title: "2.5 HP Cassette Aircond Service Price, RM 200",
      description:
        "A 2.5 HP ceiling cassette is sold as 24,000 BTU/hr and suits a hall or retail floor of about 40 m². Servicing is RM 200 and a chemical wash RM 230.",
      eyebrow: "Capacity · ceiling cassette 2.5 HP",
      h1: "2.5 HP ceiling cassette aircond servicing",
      lead: "Twenty-four thousand BTU/hr, about 40 m², and the cassette size most Malaysian offices end up with. Servicing is RM 200, a chemical wash RM 230.",
      intro: [
        "A 2.5 HP cassette is 24,000 BTU/hr — the same market convention as the wall unit of the same badge, where the division says 2.67 HP and the sheet says 2.5. It is the standard choice for an office floor, a restaurant's dining area or a retail unit of about 40 m².",
        "At this size the unit runs long hours and moves a lot of air, so the filters load quickly and the coil holds a film even when the filters are changed. That is what the chemical wash is for, and why a wash at this size is quoted as its own line rather than folded into the service.",
        "2.5 HP is where a cassette stops being a small-room machine. At 24,000 BTU/hr over about 40 m² it runs office hours rather than evenings, and that duty changes the maintenance rhythm: the same six weeks of dirt a bedroom collects in four months, and a drain pan that starts to smell before the coil looks dirty at all. It is also the size where the approved sheet stops charging more for the extra capacity — 2.0 HP and 2.5 HP sit on one row, so the honest question is not the price but whether the room really carries 40 m² of load.",
      ],
      priceNote:
        "2.5 HP shares the cassette 2.0–2.5 HP row: RM 200 for a normal service and RM 230 for a chemical wash. A chemical overhaul is RM 880 and a standard cassette installation is RM 450.",
      faqs: [
        {
          question: "How much is a 2.5 HP cassette service?",
          answer:
            "RM 200 for a normal service and RM 230 for a chemical wash, per unit. Overhaul is RM 880 and standard installation is RM 450.",
        },
        {
          question: "How big a space will a 2.5 HP cassette cool?",
          answer:
            "About 40 m² on the bedroom model. A restaurant dining area or a shop front with doors opening all day carries more load, so the real figure is smaller.",
        },
        {
          question: "Does bulk pricing apply to a floor of cassettes?",
          answer:
            "Yes. From twenty units the cassette ladder applies — 15% at 20–49, 20% at 50–99 and 25% from 100 — on each band's own rate, with a written quotation confirming the job.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 2.5 HP, RM 200",
      description:
        "Cassette siling 2.5 HP dijual sebagai 24,000 BTU/j dan sesuai untuk dewan atau ruang runcit kira-kira 40 m². Servis RM 200 dan cuci kimia RM 230.",
      eyebrow: "Kapasiti · cassette siling 2.5 HP",
      h1: "Servis aircond cassette siling 2.5 HP",
      lead: "Dua puluh empat ribu BTU/j, kira-kira 40 m², dan saiz cassette yang paling banyak digunakan pejabat Malaysia. Servis RM 200, cuci kimia RM 230.",
      intro: [
        "Cassette 2.5 HP ialah 24,000 BTU/j — konvensyen pasaran yang sama seperti unit dinding, di mana pembahagian memberi 2.67 tetapi helaian menulis 2.5. Ia pilihan standard untuk satu tingkat pejabat, ruang makan restoran atau unit runcit kira-kira 40 m².",
        "Pada saiz ini unit berjalan berjam-jam dan menggerakkan banyak udara, jadi penapis cepat kotor dan gegelung menyimpan lapisan walaupun penapis ditukar.",
        "2.5 HP ialah titik kaset berhenti menjadi mesin bilik kecil. Pada 24,000 BTU/j untuk kira-kira 40 m² ia berjalan mengikut waktu pejabat, bukan waktu malam, dan beban itu mengubah irama penyelenggaraan: kotoran enam minggu di sini sama dengan empat bulan di bilik tidur, dan dulang saliran mula berbau sebelum gegelung kelihatan kotor. Ia juga saiz di mana helaian berhenti mengenakan bayaran lebih untuk kapasiti tambahan — 2.0 HP dan 2.5 HP pada satu baris, jadi soalannya bukan harga tetapi sama ada ruang itu benar-benar membawa beban 40 m².",
      ],
      priceNote:
        "2.5 HP berkongsi baris cassette 2.0–2.5 HP: RM 200 untuk servis biasa dan RM 230 untuk cuci kimia. Overhaul kimia RM 880 dan pemasangan cassette standard RM 450.",
      faqs: [
        {
          question: "Berapa kos servis cassette 2.5 HP?",
          answer:
            "RM 200 untuk servis biasa dan RM 230 untuk cuci kimia, seunit. Overhaul RM 880 dan pemasangan standard RM 450.",
        },
        {
          question: "Berapa besar ruang yang boleh disejukkan oleh cassette 2.5 HP?",
          answer:
            "Kira-kira 40 m² pada model bilik tidur. Ruang makan restoran atau hadapan kedai yang pintunya selalu terbuka membawa beban lebih tinggi.",
        },
        {
          question: "Adakah harga pukal terpakai untuk satu tingkat cassette?",
          answer:
            "Ya. Dari dua puluh unit tangga cassette terpakai — 15% pada 20–49, 20% pada 50–99 dan 25% dari 100 — pada kadar setiap kelas, dengan sebut harga bertulis.",
        },
      ],
    },
    zh: {
      title: "2.5 匹卡式机保养价格，RM 200",
      description:
        "2.5 匹天花卡式机按 24,000 BTU/小时出售，适合约 40 平方米的礼堂或零售空间。常规保养 RM 200，化学清洗 RM 230。",
      eyebrow: "匹数 · 天花卡式机 2.5 匹",
      h1: "2.5 匹天花卡式机保养",
      lead: "两万四千 BTU/小时，约 40 平方米 —— 也是马来西亚办公室最常见的卡式机匹数。常规保养 RM 200，化学清洗 RM 230。",
      intro: [
        "2.5 匹卡式机为 24,000 BTU/小时 —— 与同标签壁挂机一样是市场惯例：除下来是 2.67，价目表写 2.5。它是一整层办公室、餐厅用餐区或约 40 平方米店铺的标准选择。",
        "这个匹数长时间运转、风量大，滤网很快积灰；即使换滤网，蒸发器仍会留一层膜 —— 这正是化学清洗存在的原因。",
        "2.5 匹是天花机不再只服务小房间的分界：24,000 BTU/小时放在约 40 平方米的办公室或餐厅，它按营业时间跑，而不是只在晚上跑。这种工况会改变保养节奏 —— 卧室机四个月积的灰，这里六周就积到，而且先有味道的往往是接水盘，不是看起来脏的盘管。这也是价目表不再为多出的冷量加价的一档：2.0 匹与 2.5 匹同一行，所以真正要问的不是价钱，而是这个空间是否真的带得动 40 平方米。",
      ],
      priceNote:
        "2.5 匹与 2.0 匹同属卡式机 2.0–2.5 匹这一行：常规保养 RM 200，化学清洗 RM 230。化学大修 RM 880，标准安装 RM 450。",
      faqs: [
        {
          question: "2.5 匹卡式机保养多少钱？",
          answer: "常规保养 RM 200，化学清洗 RM 230，每台。化学大修 RM 880，标准安装 RM 450。",
        },
        {
          question: "2.5 匹卡式机能冷多大空间？",
          answer: "按卧室模型约 40 平方米。餐厅用餐区或门常开的店面负荷更重。",
        },
        {
          question: "一整层卡式机能按批量价吗？",
          answer:
            "可以。20 台起适用卡式机阶梯：20–49 台 15%、50–99 台 20%、100 台起 25%，按各匹数段自身价格计算，并附书面报价。",
        },
      ],
    },
  },

  cassetteHp3_0: {
    en: {
      title: "3.0 HP Cassette Aircond Service Price, RM 230",
      description:
        "A 3.0 HP ceiling cassette is 27,000 BTU/hr — a meeting room, small showroom or clinic floor of about 45 m². Servicing is RM 230, a chemical wash RM 270.",
      eyebrow: "Capacity · ceiling cassette 3.0 HP",
      h1: "3.0 HP ceiling cassette aircond servicing",
      lead: "Twenty-seven thousand BTU/hr, about 45 m², and the size where a cassette wash becomes a two-person job. Servicing is RM 230, a chemical wash RM 270, a chemical overhaul RM 1,070.",
      intro: [
        "A 3.0 HP cassette is 27,000 BTU/hr. That is roughly 45 m² of ordinary room, and less in a meeting room with a projector, or a showroom where the glass does half the damage. It is the size most small offices pick when one cassette has to cover a room that two wall units would have handled unevenly.",
        "The work changes at this size. The coil face is wide enough that a wash is scheduled rather than squeezed in, the drain pan carries more condensate, and the indoor unit is heavy enough that nobody takes it down alone. The approved rate covers that longer visit; the wash is quoted as its own line because it is its own job.",
      ],
      priceNote:
        "3.0 HP sits on the cassette 3.0–3.5 HP row: RM 230 for a normal service and RM 270 for a chemical wash. A chemical overhaul is RM 1,070 and a standard cassette installation is RM 520.",
      faqs: [
        {
          question: "Is a 3.0 HP cassette serviced at the same price as 3.5 HP?",
          answer:
            "Yes. Both are on the 3.0–3.5 HP row: RM 230 for a normal service and RM 270 for a chemical wash. Overhaul is RM 1,070 either way.",
        },
        {
          question: "How big a space will a 3.0 HP cassette cool?",
          answer:
            "About 45 m² on the bedroom load model. A meeting room with ten people and a projector, or a showroom with a glass frontage, carries more load — the honest figure there is smaller.",
        },
        {
          question: "How much ceiling void does a 3.0 HP cassette need?",
          answer:
            "Enough for the body plus the drain fall and, where there is no gravity route, a condensate pump. If the void is tight, that is a reason to choose a different unit type rather than to force the cassette in.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 3.0 HP, RM 230",
      description:
        "Cassette siling 3.0 HP ialah 27,000 BTU/j — bilik mesyuarat, bilik pameran kecil atau klinik kira-kira 45 m². Servis RM 230, cuci kimia RM 270.",
      eyebrow: "Kapasiti · cassette siling 3.0 HP",
      h1: "Servis aircond cassette siling 3.0 HP",
      lead: "Dua puluh tujuh ribu BTU/j, kira-kira 45 m², dan saiz di mana cucian cassette menjadi kerja dua orang. Servis RM 230, cuci kimia RM 270, overhaul kimia RM 1,070.",
      intro: [
        "Cassette 3.0 HP ialah 27,000 BTU/j — kira-kira 45 m² ruang biasa, dan lebih kecil di bilik mesyuarat dengan projektor atau bilik pameran berkaca. Ini saiz yang dipilih pejabat kecil apabila satu cassette perlu meliputi ruang yang dua unit dinding tidak dapat ratakan.",
        "Kerjanya berubah pada saiz ini. Muka gegelung cukup luas sehingga cucian perlu dijadualkan, dulang membawa lebih banyak kondensat, dan unit dalaman cukup berat sehingga tiada seorang pun menurunkannya sendiri.",
        "27,000 BTU/j untuk kira-kira 45 m² meletakkan kaset ini dalam kategori bilik mesyuarat besar, bilik pameran kecil atau lantai klinik. Di situ ia berjalan mengikut waktu operasi, jadi dua perkara berubah: penapis dicuci setiap dua minggu dan bukan sebulan sekali, dan dulang saliran dibilas pada setiap lawatan kerana lapisan lendir di situlah yang mula berbau sebelum gegelung kelihatan kotor. Ia juga saiz pertama yang kerap berkongsi satu ruang dengan dua atau tiga unit lain.",
      ],
      priceNote:
        "3.0 HP berada pada baris cassette 3.0–3.5 HP: RM 230 untuk servis biasa dan RM 270 untuk cuci kimia. Overhaul kimia RM 1,070 dan pemasangan cassette standard RM 520.",
      faqs: [
        {
          question: "Adakah servis cassette 3.0 HP sama harga dengan 3.5 HP?",
          answer:
            "Ya. Kedua-duanya pada baris 3.0–3.5 HP: RM 230 untuk servis biasa dan RM 270 untuk cuci kimia.",
        },
        {
          question: "Berapa besar ruang yang boleh disejukkan oleh cassette 3.0 HP?",
          answer:
            "Kira-kira 45 m² pada model bilik tidur. Bilik mesyuarat dengan sepuluh orang dan projektor membawa beban lebih tinggi.",
        },
        {
          question: "Berapa ruang siling yang diperlukan cassette 3.0 HP?",
          answer:
            "Cukup untuk badan unit, kecerunan saliran dan, jika tiada laluan graviti, pam kondensat. Jika ruang terlalu sempit, itu sebab memilih jenis unit lain.",
        },
      ],
    },
    zh: {
      title: "3.0 匹卡式机保养价格，RM 230",
      description:
        "3.0 匹天花卡式机为 27,000 BTU/小时 —— 会议室、小型展厅或诊所，约 45 平方米。常规保养 RM 230，化学清洗 RM 270。",
      eyebrow: "匹数 · 天花卡式机 3.0 匹",
      h1: "3.0 匹天花卡式机保养",
      lead: "两万七千 BTU/小时，约 45 平方米 —— 也是卡式机清洗变成两人作业的匹数。常规保养 RM 230，化学清洗 RM 270，化学大修 RM 1,070。",
      intro: [
        "3.0 匹卡式机为 27,000 BTU/小时，约 45 平方米普通房间；有投影机的会议室或有玻璃幕墙的展厅会更小。小型办公室常选这一匹数，因为两台壁挂机很难把空间吹匀。",
        "这个匹数的工作方式变了：蒸发器面积大到清洗需要排期，接水盘冷凝水更多，室内机重到没人能一个人卸下来。",
      ],
      priceNote:
        "3.0 匹属于卡式机 3.0–3.5 匹这一行：常规保养 RM 230，化学清洗 RM 270。化学大修 RM 1,070，标准卡式机安装 RM 520。",
      faqs: [
        {
          question: "3.0 匹与 3.5 匹卡式机保养同价吗？",
          answer: "同价。两者同属 3.0–3.5 匹这一行：常规保养 RM 230，化学清洗 RM 270，化学大修 RM 1,070。",
        },
        {
          question: "3.0 匹卡式机能冷多大空间？",
          answer: "按卧室负荷模型约 45 平方米。会议室十人加投影机时负荷更高，实际可覆盖面积更小。",
        },
        {
          question: "3.0 匹卡式机需要多少吊顶空间？",
          answer:
            "要放得下机体、排水坡度，若无重力路线还需冷凝水泵。吊顶太薄就该换机型，而不是硬装卡式机。",
        },
      ],
    },
  },

  cassetteHp3_5: {
    en: {
      title: "3.5 HP Cassette Aircond Service Price, RM 230",
      description:
        "A 3.5 HP ceiling cassette is 36,000 BTU/hr and suits a hall or large showroom of about 60 m². Servicing is RM 230 and a chemical wash RM 270.",
      eyebrow: "Capacity · ceiling cassette 3.5 HP",
      h1: "3.5 HP ceiling cassette aircond servicing",
      lead: "Thirty-six thousand BTU/hr, about 60 m², and the top of the 3.0–3.5 HP cassette row. Servicing is RM 230, a chemical wash RM 270, an overhaul RM 1,070.",
      intro: [
        "A 3.5 HP cassette is 36,000 BTU/hr — roughly 60 m² of ordinary room, and the largest machine on the 3.0–3.5 HP row. Above it the cassette range continues into 4.0–4.5 and 5.0–6.0 HP, two bands with their own installation prices and their own labour.",
        "At 3.5 HP the question is usually one unit or two. One cassette over a 60 m² hall will cool the middle and leave the corners slower; two smaller units cost more to install and less to run when the hall is half full. Either way the per-unit price is the same row, so the choice is about air and money, not about a discount.",
        "A 36,000 BTU/hr cassette is the point where the machine stops being furniture and becomes plant: in a 60 m² hall it runs from opening to closing, so its coil sees more air in a week than a bedroom unit sees in a season. Two things follow. The filter wants washing fortnightly rather than monthly, and the condensate pump is lifting from a ceiling void deep enough that a failing pump shows up as a ceiling stain before it ever shows up as a drip. When we quote a hall this size we ask for the ceiling access panel first, because a cassette whose pump cannot be reached is a cassette that gets serviced less often than it should.",
      ],
      priceNote:
        "3.5 HP shares the cassette 3.0–3.5 HP row: RM 230 for a normal service and RM 270 for a chemical wash. A chemical overhaul is RM 1,070 and a standard cassette installation is RM 520.",
      faqs: [
        {
          question: "How much is a 3.5 HP cassette service?",
          answer:
            "RM 230 for a normal service and RM 270 for a chemical wash, per unit. A chemical overhaul is RM 1,070 and standard installation is RM 520.",
        },
        {
          question: "How big a hall will a 3.5 HP cassette cool?",
          answer:
            "About 60 m² on the bedroom load model. A hall with a high ceiling, a glass frontage or a crowd in it carries more load, and two units often serve it better than one.",
        },
        {
          question: "What is above a 3.5 HP cassette?",
          answer:
            "The 5.0–6.0 HP cassette range, which has its own service rates (RM 340 service, RM 370 wash), its own installation rows and its own dismantling rate.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 3.5 HP, RM 230",
      description:
        "Cassette siling 3.5 HP ialah 36,000 BTU/j dan sesuai untuk dewan atau bilik pameran besar kira-kira 60 m². Servis RM 230 dan cuci kimia RM 270.",
      eyebrow: "Kapasiti · cassette siling 3.5 HP",
      h1: "Servis aircond cassette siling 3.5 HP",
      lead: "Tiga puluh enam ribu BTU/j, kira-kira 60 m², dan penghujung baris cassette 3.0–3.5 HP. Servis RM 230, cuci kimia RM 270, overhaul RM 1,070.",
      intro: [
        "Cassette 3.5 HP ialah 36,000 BTU/j — kira-kira 60 m² ruang biasa, dan mesin terbesar pada baris 3.0–3.5 HP. Melebihi itu julat cassette beralih ke 4.0–4.5 dan 5.0–6.0 HP, baris berbeza dengan harga pemasangan berbeza.",
        "Pada 3.5 HP soalannya biasanya satu unit atau dua. Satu cassette di dewan 60 m² menyejukkan tengah dan membiarkan sudut lebih perlahan; dua unit lebih mahal dipasang tetapi lebih murah digunakan apabila dewan separuh penuh.",
        "36,000 BTU/j ialah titik di mana kaset berhenti menjadi perabot dan menjadi loji: di dewan 60 m² ia berjalan dari buka hingga tutup, jadi gegelungnya menelan udara seminggu lebih banyak daripada unit bilik tidur sepanjang musim. Dua perkara menyusul. Penapis perlu dicuci setiap dua minggu, bukan sebulan, dan pam saliran mengangkat air dari ruang siling yang cukup dalam sehingga pam yang mula rosak menunjukkan kesan pada siling sebelum titisan air kelihatan. Bila kami menilai dewan sebesar ini, panel akses siling ditanya dahulu.",
      ],
      priceNote:
        "3.5 HP berkongsi baris cassette 3.0–3.5 HP: RM 230 untuk servis biasa dan RM 270 untuk cuci kimia. Overhaul kimia RM 1,070 dan pemasangan cassette standard RM 520.",
      faqs: [
        {
          question: "Berapa kos servis cassette 3.5 HP?",
          answer:
            "RM 230 untuk servis biasa dan RM 270 untuk cuci kimia, seunit. Overhaul kimia RM 1,070 dan pemasangan standard RM 520.",
        },
        {
          question: "Berapa besar dewan yang boleh disejukkan oleh cassette 3.5 HP?",
          answer:
            "Kira-kira 60 m² pada model bilik tidur. Dewan bersiling tinggi atau bermuka kaca membawa beban lebih tinggi, dan dua unit selalunya lebih baik.",
        },
        {
          question: "Apa di atas cassette 3.5 HP?",
          answer:
            "Julat cassette 5.0–6.0 HP, dengan kadar servis sendiri (RM 340 servis, RM 370 cucian) dan baris pemasangan sendiri.",
        },
      ],
    },
    zh: {
      title: "3.5 匹卡式机保养价格，RM 230",
      description:
        "3.5 匹天花卡式机为 36,000 BTU/小时，适合约 60 平方米的礼堂或大型展厅。常规保养 RM 230，化学清洗 RM 270。",
      eyebrow: "匹数 · 天花卡式机 3.5 匹",
      h1: "3.5 匹天花卡式机保养",
      lead: "三万六千 BTU/小时，约 60 平方米 —— 卡式机 3.0–3.5 匹这一行的顶端。常规保养 RM 230，化学清洗 RM 270，化学大修 RM 1,070。",
      intro: [
        "3.5 匹卡式机为 36,000 BTU/小时，约 60 平方米普通房间，是 3.0–3.5 匹这一行最大的机器。再往上就进入 4.0–4.5、5.0–6.0 匹，属于另一行价格、另一种安装工时。",
        "3.5 匹通常要决定一台还是两台。一台装在 60 平方米礼堂会冷中间、慢角落；两台安装更贵、半场使用时更省电。",
        "36,000 BTU/小时、约 60 平方米，这台天花机已经从「家具」变成「设备」：在大厅里它从开门跑到打烊，一周吸入的空气比卧室机一个季度还多。于是两件事跟着变 —— 滤网要两周洗一次而不是一个月，排水泵要从更深的吊顶里提水，泵开始坏的时候，先出现的是天花板水渍，不是滴水。接这种大厅的活，我们先问检修口在哪里，因为泵够不着的机器，保养一定跟不上。",
      ],
      priceNote:
        "3.5 匹与 3.0 匹同属卡式机 3.0–3.5 匹这一行：常规保养 RM 230，化学清洗 RM 270。化学大修 RM 1,070，标准安装 RM 520。",
      faqs: [
        {
          question: "3.5 匹卡式机保养多少钱？",
          answer: "常规保养 RM 230，化学清洗 RM 270，每台。化学大修 RM 1,070，标准安装 RM 520。",
        },
        {
          question: "3.5 匹卡式机能冷多大礼堂？",
          answer: "按卧室负荷模型约 60 平方米。层高较高、玻璃面积大或人多时负荷更重，两台往往比一台更合适。",
        },
        {
          question: "3.5 匹以上是什么？",
          answer: "卡式机 5.0–6.0 匹区间，有独立的保养价（保养 RM 340、清洗 RM 370）与安装行。",
        },
      ],
    },
  },

  cassetteHp4_0: {
    en: {
      title: "4.0 HP Cassette Aircond Service Price, RM 290",
      description:
        "A 4.0 HP ceiling cassette is 42,000 BTU/hr — a restaurant floor, a showroom or a hall of about 70 m². Servicing is RM 290, a chemical wash RM 320.",
      eyebrow: "Capacity · ceiling cassette 4.0 HP",
      h1: "4.0 HP ceiling cassette aircond servicing",
      lead: "Forty-two thousand BTU/hr, about 70 m², and the first size in the big-cassette band. Servicing is RM 290, a chemical wash RM 320, an overhaul RM 1,250.",
      intro: [
        "A 4.0 HP cassette is 42,000 BTU/hr — roughly 70 m² of ordinary room, and less in a restaurant where the kitchen door opens all service or a showroom with a full glass front. It is the size where a cassette stops being an office fitting and starts being building services.",
        "The band it belongs to runs 4.0–4.5 HP, one of the two large cassette bands, and every figure on it is published: servicing RM 290, wash RM 320, overhaul RM 1,250, installation RM 580, dismantling RM 280, relocation RM 910. The band above it, 5.0–6.0 HP, carries the same servicing figure but a heavier installation row at RM 650, because that machine is a different lift and a different pair of hands.",
      ],
      priceNote:
        "4.0 HP is priced in the 4.0–4.5 HP band: RM 290 for a normal service and RM 320 for a chemical wash. A chemical overhaul is RM 1,250, standard installation is RM 580, dismantling is RM 280 and relocation is RM 910.",
      faqs: [
        {
          question: "Is a 4.0 HP cassette priced with the 6.0 HP one?",
          answer:
            "No. 4.0–4.5 HP is cheaper on every row: RM 290 a service against RM 340, RM 320 a wash against RM 370, RM 580 to install against RM 650, and RM 280 to dismantle against RM 350. The 5.0–6.0 HP band sits RM 50 higher on the visit prices because the machine is heavier to handle.",
        },
        {
          question: "How big a space will a 4.0 HP cassette cool?",
          answer:
            "About 70 m² on the bedroom load model. A restaurant floor, a mall unit or a showroom carries more load per square metre, so the usable area is smaller than the arithmetic suggests.",
        },
        {
          question: "Why is a 4.0 HP cassette more to service than a 3.5 HP one?",
          answer:
            "RM 290 against RM 230. The coil face is bigger, the wash is longer, the condensate volume is higher and the unit is heavier to handle above a ceiling — that is what the extra ringgit is buying.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 4.0 HP, RM 290",
      description:
        "Cassette siling 4.0 HP ialah 42,000 BTU/j — ruang restoran, bilik pameran atau dewan kira-kira 70 m². Servis RM 290, cuci kimia RM 320.",
      eyebrow: "Kapasiti · cassette siling 4.0 HP",
      h1: "Servis aircond cassette siling 4.0 HP",
      lead: "Empat puluh dua ribu BTU/j, kira-kira 70 m², dan saiz pertama dalam kelas cassette besar. Servis RM 290, cuci kimia RM 320, overhaul RM 1,250.",
      intro: [
        "Cassette 4.0 HP ialah 42,000 BTU/j — kira-kira 70 m² ruang biasa, dan lebih kecil di restoran yang pintu dapurnya terbuka atau bilik pameran berkaca penuh.",
        "Kelasnya 4.0–4.5 HP, salah satu daripada dua kelas cassette besar, dan setiap angka pada barisnya diterbitkan: servis RM 290, cucian RM 320, overhaul RM 1,250, pemasangan RM 580, tanggal unit RM 280, pindah unit RM 910. Kelas di atasnya, 5.0–6.0 HP, membawa kadar servis yang sama tetapi baris pemasangan lebih berat pada RM 650, kerana mesin itu angkatan dan tenaga yang berbeza.",
      ],
      priceNote:
        "4.0 HP dinilai dalam kelas 4.0–4.5 HP: RM 290 untuk servis biasa dan RM 320 untuk cuci kimia. Overhaul kimia RM 1,250, pemasangan standard RM 580, tanggal unit RM 280 dan pindah unit RM 910.",
      faqs: [
        {
          question: "Adakah cassette 4.0 HP dinilai sama dengan 6.0 HP?",
          answer:
            "Tidak. 4.0–4.5 HP lebih murah pada setiap baris: RM 290 servis berbanding RM 340, RM 320 cucian berbanding RM 370, RM 580 pemasangan berbanding RM 650, dan RM 280 tanggal unit berbanding RM 350. Kelas 5.0–6.0 HP berada RM 50 lebih tinggi pada harga lawatan kerana mesin lebih berat dikendalikan.",
        },
        {
          question: "Berapa besar ruang yang boleh disejukkan oleh cassette 4.0 HP?",
          answer:
            "Kira-kira 70 m² pada model bilik tidur. Restoran, unit pusat beli-belah atau bilik pameran membawa beban lebih tinggi setiap meter persegi.",
        },
        {
          question: "Mengapa servis 4.0 HP lebih mahal daripada 3.5 HP?",
          answer:
            "RM 290 berbanding RM 230. Muka gegelung lebih besar, cucian lebih panjang, kondensat lebih banyak dan unit lebih berat di atas siling.",
        },
      ],
    },
    zh: {
      title: "4.0 匹卡式机保养价格，RM 290",
      description:
        "4.0 匹天花卡式机为 42,000 BTU/小时 —— 餐厅、展厅或约 70 平方米的礼堂。常规保养 RM 290，化学清洗 RM 320。",
      eyebrow: "匹数 · 天花卡式机 4.0 匹",
      h1: "4.0 匹天花卡式机保养",
      lead: "四万二千 BTU/小时，约 70 平方米 —— 大匹数卡式机的第一档。常规保养 RM 290，化学清洗 RM 320，化学大修 RM 1,250。",
      intro: [
        "4.0 匹卡式机为 42,000 BTU/小时，约 70 平方米普通房间；餐厅厨房门常开或整面玻璃的展厅会更小。",
        "它所属的区间是 4.0–4.5 匹，两个大匹数档之一，每一行数字都已公布：保养 RM 290、清洗 RM 320、大修 RM 1,250、安装 RM 580、拆机 RM 280、移机 RM 910。上一档 5.0–6.0 匹保养同价，安装却是更重的 RM 650，因为那台机器需要不同的吊装与人力。",
      ],
      priceNote:
        "4.0 匹属于 4.0–4.5 匹区间：常规保养 RM 290，化学清洗 RM 320。化学大修 RM 1,250，标准安装 RM 580，拆机 RM 280，移机 RM 910。",
      faqs: [
        {
          question: "4.0 匹和 6.0 匹卡式机同价吗？",
          answer:
            "不同价。4.0–4.5 匹每一项都更便宜：保养 RM 290 对 RM 340，清洗 RM 320 对 RM 370，安装 RM 580 对 RM 650，拆机 RM 280 对 RM 350。5.0–6.0 匹的上门价高 RM 50，因为机器更重。",
        },
        {
          question: "4.0 匹卡式机能冷多大空间？",
          answer: "按卧室负荷模型约 70 平方米。餐厅、商场单元或展厅每平方米负荷更高，实际可用面积更小。",
        },
        {
          question: "为什么 4.0 匹保养比 3.5 匹贵？",
          answer: "RM 290 对 RM 230。蒸发器更大、清洗更久、冷凝水更多，吊顶上操作也更重。",
        },
      ],
    },
  },

  cassetteHp5_0: {
    en: {
      title: "5.0 HP Cassette Aircond Service Price, RM 340",
      description:
        "A 5.0 HP ceiling cassette is 48,000 BTU/hr and suits a hall, a mall unit or a factory floor of about 80 m². Servicing is RM 340 and a chemical wash RM 370.",
      eyebrow: "Capacity · ceiling cassette 5.0 HP",
      h1: "5.0 HP ceiling cassette aircond servicing",
      lead: "Forty-eight thousand BTU/hr, about 80 m², and the point where installation moves to the second, heavier row. Servicing is RM 340, a chemical wash RM 370.",
      intro: [
        "A 5.0 HP cassette is 48,000 BTU/hr — around 80 m² of ordinary room, and this is the size where a single cassette is usually covering a hall or a mall unit rather than a room with four walls. It is also where the installation row changes: RM 650 rather than RM 580, because from 5.0 HP the machine is handled as a two-person lift.",
        "Servicing stays on the same band rate. That is deliberate: the visit is the same work whether the cassette is 4.0 HP or 6.0 HP, so the sheet prices the service by band and the installation by weight of machine.",
      ],
      priceNote:
        "5.0 HP is serviced on the 5.0–6.0 HP band rate — RM 340 service, RM 370 wash — while installation uses the heavier row at RM 650, and dismantling is RM 350.",
      faqs: [
        {
          question: "Why does a 5.0 HP cassette cost more to install than a 4.0 HP one?",
          answer:
            "Because the sheet splits the lifting work at 4.5 HP: RM 580 to install the lighter machines and RM 650 from 5.0 HP. Servicing has its own rate on this band — RM 340 across 5.0–6.0 HP, RM 50 above the 4.0–4.5 HP band — and does not move with the installation split.",
        },
        {
          question: "How big a space will a 5.0 HP cassette cool?",
          answer:
            "About 80 m² on the bedroom load model. A factory floor or a mall unit with open frontage is a heavier load and needs the calculation rather than the rule of thumb.",
        },
        {
          question: "Is dismantling a 5.0 HP cassette included?",
          answer:
            "No. Dismantling and relocation are their own approved lines — RM 350 from 5.0 HP, against RM 280 up to 4.5 HP — and they are quoted beside the service.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 5.0 HP, RM 340",
      description:
        "Cassette siling 5.0 HP ialah 48,000 BTU/j dan sesuai untuk dewan, unit pusat beli-belah atau lantai kilang kira-kira 80 m². Servis RM 340 dan cuci kimia RM 370.",
      eyebrow: "Kapasiti · cassette siling 5.0 HP",
      h1: "Servis aircond cassette siling 5.0 HP",
      lead: "Empat puluh lapan ribu BTU/j, kira-kira 80 m², dan titik di mana pemasangan beralih ke baris kedua yang lebih berat. Servis RM 340, cuci kimia RM 370.",
      intro: [
        "Cassette 5.0 HP ialah 48,000 BTU/j — sekitar 80 m² ruang biasa, dan pada saiz ini satu cassette biasanya meliputi dewan atau unit pusat beli-belah. Di sinilah baris pemasangan berubah: RM 650 dan bukan RM 580.",
        "Servis kekal pada kadar kelas yang sama, kerana lawatannya kerja yang sama sama ada 4.0 HP atau 6.0 HP.",
        "48,000 BTU/j untuk kira-kira 80 m² ialah saiz dewan, unit pusat beli-belah atau lantai kilang kecil. Pada saiz ini satu unit jarang berdiri sendiri: ia sebahagian daripada beberapa unit yang berkongsi satu ruang, dan kerja servisnya dirancang bergilir supaya ruang tidak kehilangan semua pendinginan serentak. Pam saliran pada ketinggian siling begini perlu diuji di bawah beban, bukan sekadar didengar, kerana tray yang dalam mengambil masa lebih lama untuk menunjukkan tanda.",
      ],
      priceNote:
        "5.0 HP diservis pada kadar kelas 5.0–6.0 HP — RM 340 servis, RM 370 cucian — manakala pemasangan menggunakan baris lebih berat RM 650, dan tanggal unit RM 350.",
      faqs: [
        {
          question: "Mengapa pemasangan 5.0 HP lebih mahal daripada 4.0 HP?",
          answer:
            "Helaian memisahkan pemasangan pada 4.5 HP: RM 580 untuk mesin lebih ringan dan RM 650 dari 5.0 HP. Servis tidak terjejas.",
        },
        {
          question: "Berapa besar ruang yang boleh disejukkan oleh cassette 5.0 HP?",
          answer:
            "Kira-kira 80 m² pada model bilik tidur. Lantai kilang atau unit pusat beli-belah membawa beban lebih tinggi.",
        },
        {
          question: "Adakah tanggal unit 5.0 HP termasuk?",
          answer:
            "Tidak. Tanggal dan pindah unit ialah baris berasingan — RM 350 dari 5.0 HP, berbanding RM 280 hingga 4.5 HP.",
        },
      ],
    },
    zh: {
      title: "5.0 匹卡式机保养价格，RM 340",
      description:
        "5.0 匹天花卡式机为 48,000 BTU/小时，适合约 80 平方米的礼堂、商场单元或厂房。常规保养 RM 340，化学清洗 RM 370。",
      eyebrow: "匹数 · 天花卡式机 5.0 匹",
      h1: "5.0 匹天花卡式机保养",
      lead: "四万八千 BTU/小时，约 80 平方米 —— 也是安装转入更重一行的匹数。常规保养 RM 340，化学清洗 RM 370。",
      intro: [
        "5.0 匹卡式机为 48,000 BTU/小时，约 80 平方米普通空间；这个匹数通常是一台机器覆盖礼堂或商场单元。安装行也在这里变化：RM 650 而不是 RM 580。",
        "保养仍按同一档价格，因为 4.0 匹到 6.0 匹的上门工作是相同的。",
        "48,000 BTU/小时、约 80 平方米，这是大厅、商场单位或小厂房的地板。到这一档，机器很少单独存在：它往往和另外两三台共享同一个空间，所以保养要排班，不能一次全停。吊顶这么高，接水盘也更深，排水泵要在有水的负载下试，光听声音听不出来。",
      ],
      priceNote:
        "5.0 匹按 5.0–6.0 匹区间计价 —— 保养 RM 340、清洗 RM 370；安装则用更重的一行 RM 650，拆机 RM 350。",
      faqs: [
        {
          question: "为什么 5.0 匹安装比 4.0 匹贵？",
          answer: "价目表在 4.5 匹分界：较轻机器 RM 580，5.0 匹起 RM 650。保养不受影响。",
        },
        {
          question: "5.0 匹卡式机能冷多大空间？",
          answer: "按卧室负荷模型约 80 平方米。厂房或开放式商场单元负荷更高。",
        },
        {
          question: "拆机包含在 5.0 匹的报价里吗？",
          answer: "不含。拆机与移机是独立核准项 —— 5.0 匹起 RM 350，4.5 匹以内 RM 280。",
        },
      ],
    },
  },

  cassetteHp6_0: {
    en: {
      title: "6.0 HP Cassette Aircond Service Price, RM 340",
      description:
        "A 6.0 HP ceiling cassette is the top of the range at around 54,000 BTU/hr — showrooms, halls and large retail floors. Servicing is RM 340, a chemical wash RM 370.",
      eyebrow: "Capacity · ceiling cassette 6.0 HP",
      h1: "6.0 HP ceiling cassette aircond servicing",
      lead: "The top of the cassette range: roughly 54,000 BTU/hr on the 9,000-per-HP shorthand, a machine that takes two people to take down. Servicing is RM 340, a chemical wash RM 370.",
      intro: [
        "A 6.0 HP cassette is the largest unit on the approved sheet — around 54,000 BTU/hr on the 9,000 BTU/hr per HP shorthand. It is a showroom, hall or large retail floor machine, and it is the one size where 'we will service it at the weekend' has to mean a plan rather than an afternoon.",
        "The band sets what the visit costs: RM 340 for a service and RM 370 for a wash across 5.0–6.0 HP, RM 50 above the 4.0–4.5 HP band. The handling is priced on its own rows. Installation is the RM 650 row, dismantling is RM 350, and an overhaul at RM 1,300 is a booked day with two technicians and the coil out of the ceiling.",
      ],
      priceNote:
        "6.0 HP is serviced at the band rate: RM 340 service and RM 370 wash. Installation is RM 650 on the 5.0–6.0 HP row, dismantling is RM 350 and a chemical overhaul is RM 1,300.",
      faqs: [
        {
          question: "What is the largest cassette you service?",
          answer:
            "6.0 HP, on the 5.0–6.0 HP row at RM 340 service and RM 370 wash. Standard installation is RM 650 and dismantling RM 350 on the same row.",
        },
        {
          question: "How big a space will a 6.0 HP cassette cool?",
          answer:
            "Around 90 m² at 600 BTU/hr per m², less for a showroom with a glass frontage or a hall with a crowd in it. Past this size the answer is more units, not a bigger one.",
        },
        {
          question: "How long does a 6.0 HP chemical overhaul take?",
          answer:
            "A booked day with two technicians: the machine comes out of the ceiling, the coil is treated off the ladder rather than overhead, and the drain and pump are rebuilt before it goes back.",
        },
      ],
    },
    ms: {
      title: "Harga Servis Aircond Cassette 6.0 HP, RM 340",
      description:
        "Cassette siling 6.0 HP ialah julat teratas pada kira-kira 54,000 BTU/j — bilik pameran, dewan dan ruang runcit besar. Servis RM 340, cuci kimia RM 370.",
      eyebrow: "Kapasiti · cassette siling 6.0 HP",
      h1: "Servis aircond cassette siling 6.0 HP",
      lead: "Penghujung julat cassette: kira-kira 54,000 BTU/j pada kiraan 9,000 setiap HP, mesin yang perlu dua orang untuk diturunkan. Servis RM 340, cuci kimia RM 370.",
      intro: [
        "Cassette 6.0 HP ialah unit terbesar pada helaian yang diluluskan — sekitar 54,000 BTU/j. Ia mesin bilik pameran, dewan atau ruang runcit besar.",
        "Kelas menentukan kos lawatan: RM 340 untuk servis dan RM 370 untuk cucian bagi 5.0–6.0 HP, RM 50 di atas kelas 4.0–4.5 HP. Pengendalian pula pada barisnya sendiri: pemasangan RM 650, tanggal unit RM 350, dan overhaul RM 1,300 ialah hari yang ditempah dengan dua juruteknik.",
        "Sekitar 54,000 BTU/j, kaset 6.0 HP ialah puncak julat dan hampir selalu salah satu daripada sepasang di dewan atau bilik pameran besar. Bila satu mula lemah, yang satu lagi sudah dekat. Kami mencuci set itu, bukan hanya unit yang diadukan, dan merekod aliran udara setiap satu supaya pengurus dapat melihat penurunan sebelum pelanggan mengadu panas.",
      ],
      priceNote:
        "6.0 HP diservis pada kadar kelas: RM 340 servis dan RM 370 cucian. Pemasangan RM 650 pada baris 5.0–6.0 HP, tanggal unit RM 350 dan overhaul kimia RM 1,300.",
      faqs: [
        {
          question: "Apakah cassette terbesar yang anda servis?",
          answer:
            "6.0 HP, pada baris 5.0–6.0 HP dengan RM 340 servis dan RM 370 cucian. Pemasangan standard RM 650 dan tanggal unit RM 350.",
        },
        {
          question: "Berapa besar ruang yang boleh disejukkan oleh cassette 6.0 HP?",
          answer:
            "Sekitar 90 m² pada 600 BTU/j setiap m², lebih kecil untuk bilik pameran berkaca atau dewan yang penuh.",
        },
        {
          question: "Berapa lama overhaul kimia 6.0 HP?",
          answer:
            "Satu hari yang ditempah dengan dua juruteknik: mesin diturunkan, gegelung dirawat di luar siling, dan saliran serta pam dibaiki sebelum dipasang semula.",
        },
      ],
    },
    zh: {
      title: "6.0 匹卡式机保养价格，RM 340",
      description:
        "6.0 匹天花卡式机是本档最大机型，约 54,000 BTU/小时 —— 展厅、礼堂与大型零售空间。常规保养 RM 340，化学清洗 RM 370。",
      eyebrow: "匹数 · 天花卡式机 6.0 匹",
      h1: "6.0 匹天花卡式机保养",
      lead: "卡式机档位的顶端：按每匹 9,000 BTU/小时折算约 54,000 BTU/小时，需要两个人才能卸下的机器。常规保养 RM 340，化学清洗 RM 370。",
      intro: [
        "6.0 匹卡式机是核准表上最大的机型，约 54,000 BTU/小时，用于展厅、礼堂或大型零售空间。",
        "这一档的上门价：5.0–6.0 匹都是 RM 340 保养、RM 370 清洗，比 4.0–4.5 匹高 RM 50。操作方式另计：安装 RM 650、拆机 RM 350，而 RM 1,300 的化学大修是一整天、两位师傅。",
      ],
      priceNote:
        "6.0 匹按区间计价：保养 RM 340，清洗 RM 370。安装属 5.0–6.0 匹这一行 RM 650，拆机 RM 350，化学大修 RM 1,300。",
      faqs: [
        {
          question: "你们保养的最大卡式机是多少？",
          answer: "6.0 匹，属 5.0–6.0 匹这一行：保养 RM 340、清洗 RM 370；标准安装 RM 650、拆机 RM 350。",
        },
        {
          question: "6.0 匹卡式机能冷多大空间？",
          answer: "按每平方米 600 BTU/小时约 90 平方米；玻璃幕墙展厅或人多礼堂会更小。再大就要多台，而不是更大一台。",
        },
        {
          question: "6.0 匹化学大修要多久？",
          answer: "一整天、两位师傅：机器卸下吊顶，蒸发器在地面处理，排水与水泵修复后再装回。",
        },
      ],
    },
  },
};
