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

export type HpSingleKey = "wallHp1_0" | "wallHp1_5";

export const hpSingleMeta: Record<
  HpSingleKey,
  { band: HpBandKey; system: "wall" | "cassette"; route: RouteKey; label: string }
> = {
  wallHp1_0: { band: "wall15", system: "wall", route: "wallHp1_0", label: "1.0 HP" },
  wallHp1_5: { band: "wall15", system: "wall", route: "wallHp1_5", label: "1.5 HP" },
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
};
