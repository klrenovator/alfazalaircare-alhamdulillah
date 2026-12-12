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
  | "wallHp3_5";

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
};
