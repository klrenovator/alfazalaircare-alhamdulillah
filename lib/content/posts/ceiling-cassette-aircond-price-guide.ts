import type { BlogPost } from "@/lib/content/types";

/**
 * Price guide — the cassette list, band by band.
 *
 * Every cassette row in one place, because a cassette owner who searches for a
 * price is usually comparing against a wall unit's number and does not know why
 * the two differ.
 */
const post: BlogPost = {
  slug: "ceiling-cassette-aircond-price-guide",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Ceiling cassette prices: every row, from 1.0 HP to 6.0 HP",
    ms: "Harga cassette siling: setiap baris, dari 1.0 HP hingga 6.0 HP",
    zh: "天花机价格：从 1.0 匹到 6.0 匹，每一行都在这里",
  },
  excerpt: {
    en: "Service RM 160–340, wash RM 190–370, installation RM 390–650, overhaul RM 780–1,300 — the whole cassette list, and the four things that make a cassette visit cost more than a wall unit's.",
    ms: "Servis RM 160–340, cucian RM 190–370, pemasangan RM 390–650, baik pulih RM 780–1,300 — seluruh senarai cassette, dan empat perkara yang menjadikan lawatan cassette lebih mahal daripada unit dinding.",
    zh: "保养 RM 160–340、清洗 RM 190–370、安装 RM 390–650、大修 RM 780–1,300 —— 整份天花机价目，以及让天花机比壁挂机贵的那四件事。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/ceiling-cassette-aircond-price-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An open four-way ceiling cassette with its panel lowered on a service stand, filters laid out on a cloth below",
      ms: "Cassette siling empat hala terbuka dengan panelnya diturunkan pada penyangga servis, penapis disusun di atas kain di bawahnya",
      zh: "打开的天花机，面板用检修架吊着，滤网摊在下方布上",
    },
  },
  body: {
    en: [
      {
        heading: "Four reasons a cassette has its own list",
        paragraphs: [
          "A cassette is not a wall unit with a different casing. The panel comes off as a separate piece, the filter is a set of four rather than one sheet, the coil is reached from below with the unit in place, and the drain pan sits inside the ceiling where the access is a panel width rather than a step ladder.",
          "That is why the same job costs more: a normal service is RM 160 at 1.0–1.5 HP against RM 120 for a wall unit, and a chemical wash is RM 190 against RM 160. It is time and access, not a premium for the shape.",
          "The fourth reason is the one that costs money later: most cassette pans need a pump to lift condensate above the ceiling line, and a pump is a part that fails in a place nobody looks at until a tile stains.",
        ],
      },
      {
        heading: "The rows, band by band",
        paragraphs: [
          "Cassette prices move with capacity across five bands, because the panel, the coil and the airflow all scale with the machine. The bands are 1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–4.5 and 5.0–6.0 HP.",
          "A normal service covers the filter set, the blower, the coil face, the drain pan and a gas check. A chemical wash adds the coil-safe chemical clean and a full drain treatment, and takes roughly twice as long.",
          "The overhaul row exists for cassettes in a way it does not for wall units on this list: RM 780–1,300 is a unit-out job where the pan underside and the pump intake come clean, and it is the right answer for a cassette that has lost capacity rather than one that is merely dirty.",
        ],
        table: {
          head: ["Band", "Normal service", "Chemical wash", "Chemical overhaul", "Installation"],
          rows: [
            ["1.0–1.5 HP", "RM 160", "RM 190", "RM 780", "RM 390"],
            ["2.0–2.5 HP", "RM 200", "RM 230", "RM 880", "RM 450"],
            ["3.0–3.5 HP", "RM 230", "RM 270", "RM 1,070", "RM 520"],
            ["4.0–4.5 HP", "RM 290", "RM 320", "RM 1,250", "RM 580"],
            ["5.0–6.0 HP", "RM 340", "RM 370", "RM 1,300", "RM 650"],
          ],
        },
      },
      {
        heading: "What the installation row assumes, and what it does not",
        paragraphs: [
          "The installation rows — RM 390 to RM 650 depending on band — assume a ceiling void that already exists at the right height, a position that can be reached from a ladder or a low platform, and a drain that can leave the unit by gravity or by a pump that is bought as an extra.",
          "They do not include lowering a ceiling, cutting and framing a new opening in a plaster ceiling that has none, patching afterwards, or a lift booking and after-hours access in a building that requires them. Those are separate trades and separate arrangements, and we say so before the work rather than after.",
          "A drain pump is quoted separately at RM 400 to install, because not every cassette needs one and the ones that do are decided by the void, not by the machine.",
        ],
      },
      {
        heading: "The four things that move a cassette number",
        paragraphs: [
          "The void. A 25–30 cm void with a service panel near the unit is a straightforward visit; a 12 cm void with the unit boxed in by conduit is a longer one, and sometimes a visit that has to be scheduled with the building.",
          "The panel. A four-way panel with a motorised louvre set has more to remove and refit than a plain two-way, and the swing motors are the parts most often found seized at the same time.",
          "Access to the room. A shop with a false ceiling at 3.2 m and clear floor is easy. A restaurant with a full dining room under the cassette is a visit that starts before service or after closing, and that is a scheduling question rather than a price row.",
          "How many units. A single cassette is a single row. Twenty cassettes is a bulk conversation, where the per-unit figure comes down by band and volume — that is a separate list, not a discount invented on the day.",
        ],
      },
      {
        heading: "Where the cassette money actually goes over five years",
        paragraphs: [
          "Two services and one wash a year on a 2.0–2.5 HP cassette is RM 200 + RM 200 + RM 230 = RM 630, before anything fails. The same pattern on a wall unit of the same band is RM 140 + RM 140 + RM 210 = RM 490. Across five years that is RM 700 of difference, and none of it is the machine's fault.",
          "Add one drain pump replacement in that window — RM 350–550 — and the cassette's five-year upkeep is roughly RM 1,000–1,250 more than the wall unit's. What you get for it is an even four-way throw in a square room and no indoor unit on the wall, which is a real benefit in a shop or an open dining area and rarely worth it in a bedroom.",
          "A chemical overhaul at RM 880–1,070 is not part of that upkeep. It is the once-in-a-long-while job for a unit that has genuinely lost capacity, and it should be a decision made after a wash has been tried, not instead of one.",
        ],
      },
      {
        heading: "What is not on this list",
        paragraphs: [
          "We do not price ducted, concealed or VRF work, and we do not take it: if the ceiling void is being used to run ducts to several rooms, that is a different trade and a different company.",
          "We do not price ceiling works, plaster patching or painting. A cassette visit ends with the panel back on and the unit tested; what happens to the board around it is the building's or the owner's contractor's job.",
          "And we do not quote the machine. These rows are the work — service, wash, overhaul, installation and the pump — so that a building manager comparing two quotations can see whether the difference is labour or hardware.",
        ],
      },
    ],
    ms: [
      {
        heading: "Empat sebab cassette mempunyai senarai sendiri",
        paragraphs: [
          "Cassette bukan unit dinding dengan selongsong berbeza. Panelnya dibuka sebagai kepingan berasingan, penapisnya empat keping dan bukan satu helaian, gegelung dicapai dari bawah dengan unit di tempatnya, dan dulang saliran berada dalam siling di mana aksesnya selebar panel dan bukan setinggi tangga lipat.",
          "Sebab itulah kerja yang sama berharga lebih: servis biasa RM 160 pada 1.0–1.5 HP berbanding RM 120 untuk unit dinding, dan cucian kimia RM 190 berbanding RM 160. Ia masa dan akses, bukan premium untuk bentuknya.",
          "Sebab keempat yang memakan wang kemudian: kebanyakan dulang cassette memerlukan pam untuk mengangkat kondensat melebihi garis siling, dan pam ialah bahagian yang rosak di tempat tiada siapa pandang sehingga papan siling berbintik.",
        ],
      },
      {
        heading: "Baris-barisnya, jalur demi jalur",
        paragraphs: [
          "Harga cassette bergerak dengan kapasiti merentas lima jalur, kerana panel, gegelung dan aliran udara semuanya berskala dengan mesin. Jalurnya ialah 1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–4.5 dan 5.0–6.0 HP.",
          "Servis biasa meliputi set penapis, blower, permukaan gegelung, dulang saliran dan semakan gas. Cucian kimia menambah cucian kimia selamat gegelung dan rawatan saliran penuh, dan mengambil masa kira-kira dua kali ganda.",
          "Baris baik pulih wujud untuk cassette sedangkan untuk unit dinding tidak dalam senarai ini: RM 780–1,300 ialah kerja unit keluar di mana bahagian bawah dulang dan muncung pam dicuci bersih, dan itulah jawapan yang betul untuk cassette yang kehilangan kapasiti dan bukan yang hanya kotor.",
        ],
        table: {
          head: ["Jalur", "Servis biasa", "Cucian kimia", "Baik pulih kimia", "Pemasangan"],
          rows: [
            ["1.0–1.5 HP", "RM 160", "RM 190", "RM 780", "RM 390"],
            ["2.0–2.5 HP", "RM 200", "RM 230", "RM 880", "RM 450"],
            ["3.0–3.5 HP", "RM 230", "RM 270", "RM 1,070", "RM 520"],
            ["4.0–4.5 HP", "RM 290", "RM 320", "RM 1,250", "RM 580"],
            ["5.0–6.0 HP", "RM 340", "RM 370", "RM 1,300", "RM 650"],
          ],
        },
      },
      {
        heading: "Apa yang baris pemasangan andaikan, dan apa yang tidak",
        paragraphs: [
          "Baris pemasangan — RM 390 hingga RM 650 bergantung pada jalur — mengandaikan ruang siling yang sudah ada pada ketinggian betul, kedudukan yang boleh dicapai dari tangga atau pelantar rendah, dan saliran yang boleh keluar secara graviti atau melalui pam yang dibeli sebagai tambahan.",
          "Ia tidak termasuk menurunkan siling, memotong dan membingkai bukaan baharu pada siling plaster yang tiada, menampal selepasnya, atau tempahan lif dan akses selepas waktu kerja di bangunan yang memerlukannya. Itu kerja dan urusan berasingan, dan kami menyatakannya sebelum kerja, bukan selepasnya.",
          "Pam saliran disebut berasingan pada RM 400 untuk dipasang, kerana bukan setiap cassette memerlukannya dan yang memerlukan ditentukan oleh ruang, bukan oleh mesin.",
        ],
      },
      {
        heading: "Empat perkara yang menggerakkan nombor cassette",
        paragraphs: [
          "Ruang siling. Ruang 25–30 cm dengan panel servis berhampiran unit ialah lawatan mudah; ruang 12 cm dengan unit terkepung konduit ialah lawatan lebih panjang, dan kadangkala lawatan yang perlu dijadualkan dengan pihak bangunan.",
          "Panel. Panel empat hala dengan set louvre bermotor ada lebih banyak untuk dibuka dan dipasang semula berbanding dua hala biasa, dan motor swing ialah bahagian yang paling kerap ditemui tersekat pada masa yang sama.",
          "Akses ke ruang. Kedai dengan siling palsu 3.2 m dan lantai lapang mudah. Restoran dengan ruang makan penuh di bawah cassette ialah lawatan yang bermula sebelum servis atau selepas tutup, dan itu soalan penjadualan dan bukan baris harga.",
          "Berapa banyak unit. Satu cassette satu baris. Dua puluh cassette ialah perbualan pukal, di mana angka seunit turun mengikut jalur dan jumlah — itu senarai berasingan, bukan diskaun yang dicipta pada hari itu.",
        ],
      },
      {
        heading: "Ke mana wang cassette sebenarnya pergi dalam lima tahun",
        paragraphs: [
          "Dua servis dan satu cucian setahun pada cassette 2.0–2.5 HP ialah RM 200 + RM 200 + RM 230 = RM 630, sebelum apa-apa rosak. Corak yang sama pada unit dinding jalur sama ialah RM 140 + RM 140 + RM 210 = RM 490. Sepanjang lima tahun itu beza RM 700, dan tiada satu pun daripada mesinnya.",
          "Tambah satu penggantian pam saliran dalam tempoh itu — RM 350–550 — dan penyelenggaraan lima tahun cassette kira-kira RM 1,000–1,250 lebih daripada unit dinding. Apa yang anda dapat ialah hamburan empat hala yang sekata dalam bilik segi empat dan tiada unit di dinding, iaitu manfaat sebenar di kedai atau ruang makan terbuka dan jarang berbaloi di bilik tidur.",
          "Baik pulih kimia pada RM 880–1,070 bukan sebahagian daripada penyelenggaraan itu. Ia kerja sekali sekala untuk unit yang benar-benar kehilangan kapasiti, dan ia patut menjadi keputusan selepas cucian dicuba, bukan sebagai gantinya.",
        ],
      },
      {
        heading: "Apa yang tiada dalam senarai ini",
        paragraphs: [
          "Kami tidak meletakkan harga kerja ducted, tersembunyi atau VRF, dan kami tidak mengambilnya: jika ruang siling digunakan untuk menyalurkan udara ke beberapa bilik, itu perdagangan lain dan syarikat lain.",
          "Kami tidak meletakkan harga kerja siling, tampalan plaster atau mengecat. Lawatan cassette berakhir dengan panel dipasang semula dan unit diuji; apa yang berlaku pada papan di sekelilingnya ialah kerja kontraktor bangunan atau pemilik.",
          "Dan kami tidak menyebut harga mesinnya. Baris ini ialah kerjanya — servis, cucian, baik pulih, pemasangan dan pam — supaya pengurus bangunan yang membandingkan dua sebut harga dapat melihat sama ada perbezaannya buruh atau perkakasan.",
        ],
      },
    ],
    zh: [
      {
        heading: "天花机为什么有自己的一份价目",
        paragraphs: [
          "天花机不是换了外壳的壁挂机。面板是单独一块拆下来的，滤网是四片而不是一张，盘管要从下方伸手去洗、机器还在原位，接水盘在天花板里 —— 够得着的空间是一块面板宽，而不是一把梯子的高度。",
          "所以同样的活更贵：1.0–1.5 匹普通保养 RM 160，壁挂机是 RM 120；化学清洗 RM 190 对 RM 160。贵的是时间和够不够得着，不是形状。",
          "第四个原因，是日后花钱的那个：多数天花机的接水盘要靠泵把冷凝水提到天花板线以上，而泵会坏 —— 坏在没人看的地方，直到板子上出现水渍。",
        ],
      },
      {
        heading: "一行一行看",
        paragraphs: [
          "天花机价格随匹数跨五个档变化，因为面板、盘管和风量都随机器放大。档位是 1.0–1.5、2.0–2.5、3.0–3.5、4.0–4.5、5.0–6.0 匹。",
          "普通保养包含整套滤网、风轮、盘管表面、接水盘和冷媒检查。化学清洗再加上不伤盘管的药剂清洗和完整排水处理，耗时大约两倍。",
          "大修这一行是专门给天花机的，壁挂机在这份价目里没有：RM 780–1,300 是「把机器抬下来」的活，接水盘底面和泵的进水口才洗得干净；它适合真的掉了冷量的天花机，而不是只是脏的。",
        ],
        table: {
          head: ["档位", "普通保养", "化学清洗", "化学大修", "安装"],
          rows: [
            ["1.0–1.5 匹", "RM 160", "RM 190", "RM 780", "RM 390"],
            ["2.0–2.5 匹", "RM 200", "RM 230", "RM 880", "RM 450"],
            ["3.0–3.5 匹", "RM 230", "RM 270", "RM 1,070", "RM 520"],
            ["4.0–4.5 匹", "RM 290", "RM 320", "RM 1,250", "RM 580"],
            ["5.0–6.0 匹", "RM 340", "RM 370", "RM 1,300", "RM 650"],
          ],
        },
      },
      {
        heading: "安装这一行假设了什么，没包含什么",
        paragraphs: [
          "安装行 —— 按档位 RM 390 到 RM 650 —— 假设已经有高度合适的天花板空腔、位置能用梯子或矮平台够到、排水能靠重力或另购的泵排出。",
          "它不包含降低天花板、在没有开口的石膏板上开洞做框、事后修补，也不包含需要预约电梯和只能在非营业时间施工的大楼安排。那些是不同的工种、不同的安排；我们在开工前说，而不是完工后说。",
          "排水泵单独报 RM 400 安装，因为不是每台天花机都需要，而需不需要由空腔决定，不是由机器决定。",
        ],
      },
      {
        heading: "会让天花机数字变化的四件事",
        paragraphs: [
          "空腔。25–30 厘米、附近有检修口的空腔，是一次顺当的上门；12 厘米、四周被线管围住的空间，是一次更长的上门，有时还得跟管理处约时间。",
          "面板。带电动导风板的四面出风面板，比普通的双面面板拆装更多；而摆风马达，正是最常在同一时刻被发现已经卡死的零件。",
          "房间的进出。店铺吊顶 3.2 米、地面空旷，好办。餐厅天花机下面是满座，那次上门只能在开市前或打烊后，那是排期问题，不是价目问题。",
          "多少台。一台就是一个行。二十台是批量的事，单价按档位和数量往下降 —— 那是另一份价目，不是当天现场编出来的折扣。",
        ],
      },
      {
        heading: "五年下来，天花机的钱花在哪",
        paragraphs: [
          "一台 2.0–2.5 匹天花机，一年两次保养加一次清洗：RM 200 + RM 200 + RM 230 = RM 630，还没坏任何东西。同档壁挂机是 RM 140 + RM 140 + RM 210 = RM 490。五年差 RM 700，没有一分是机器的错。",
          "这五年里换一次排水泵 —— RM 350–550 —— 天花机五年的养护成本就比壁挂机多大约 RM 1,000–1,250。换来的是方形房间里均匀的四面出风、墙上没有机器；在店铺或开放餐厅是真好处，在卧室里很少值得。",
          "RM 880–1,070 的化学大修不属于日常养护。它是「很久一次」的活，给真的掉了冷量的机器；应该是先洗过、再决定，而不是用大修代替清洗。",
        ],
      },
      {
        heading: "这份价目里没有的东西",
        paragraphs: [
          "风管式、隐藏式和 VRF 的活，我们不定价，也不接：如果天花板空腔是用来把风分送到几个房间，那是另一个行当、另一家公司。",
          "天花板工程、石膏修补、油漆，我们不定价。天花机那次上门，到「面板装回、机器试过」为止；板子周围的事归大楼或业主的承包商。",
          "机器的钱我们也不报。这些行是工钱 —— 保养、清洗、大修、安装和泵 —— 好让比较两份报价的楼宇管理者看得出：差的是人工，还是硬件。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why is a cassette wash RM 190 when a wall unit is RM 160?",
        answer:
          "Access and time: a four-piece filter set, a panel to remove and refit, and work above head height with the coil reached from below. It is not a surcharge for the shape.",
      },
      {
        question: "Does the installation price include the drain pump?",
        answer:
          "No. Installation is RM 390–650 by band and assumes a void that already exists. A pump, when the void does not allow gravity drainage, is RM 400 to install and RM 350–550 to replace later.",
      },
      {
        question: "When is the RM 780–1,300 overhaul the right buy?",
        answer:
          "When the unit has genuinely lost capacity — the room no longer reaches temperature after a wash — and the pan underside and pump intake need to come clean with the unit out. For a unit that is merely dirty, the wash at RM 190–370 is the right job.",
      },
      {
        question: "Can you work on a cassette above a busy shop or restaurant?",
        answer:
          "Yes, but it is scheduled before opening or after closing. That is a booking question, not a price row: the published rows are the same whenever the visit happens.",
      },
      {
        question: "We have twenty cassettes in one building. Is there a bulk rate?",
        answer:
          "Yes — bulk servicing is priced by band and volume from twenty units, with its own list. It is not a discount applied on the day, so ask for the per-unit bulk figure before comparing quotations.",
      },
    ],
    ms: [
      {
        question: "Mengapa cucian cassette RM 190 sedangkan unit dinding RM 160?",
        answer:
          "Akses dan masa: set penapis empat keping, panel untuk dibuka dan dipasang semula, dan kerja di atas paras kepala dengan gegelung dicapai dari bawah. Ia bukan caj tambahan untuk bentuknya.",
      },
      {
        question: "Adakah harga pemasangan termasuk pam saliran?",
        answer:
          "Tidak. Pemasangan ialah RM 390–650 mengikut jalur dan mengandaikan ruang yang sudah ada. Pam, apabila ruang tidak membenarkan saliran graviti, ialah RM 400 untuk dipasang dan RM 350–550 untuk diganti kemudian.",
      },
      {
        question: "Bilakah baik pulih RM 780–1,300 menjadi pembelian yang betul?",
        answer:
          "Apabila unit benar-benar kehilangan kapasiti — bilik tidak lagi mencapai suhu selepas cucian — dan bahagian bawah dulang serta muncung pam perlu dicuci bersih dengan unit dikeluarkan. Untuk unit yang hanya kotor, cucian RM 190–370 ialah kerja yang betul.",
      },
      {
        question: "Bolehkah anda bekerja pada cassette di atas kedai atau restoran yang sibuk?",
        answer:
          "Boleh, tetapi ia dijadualkan sebelum buka atau selepas tutup. Itu soalan tempahan, bukan baris harga: baris yang diterbitkan sama bila-bila pun lawatan berlaku.",
      },
      {
        question: "Kami ada dua puluh cassette dalam satu bangunan. Ada kadar pukal?",
        answer:
          "Ada — servis pukal diletakkan harganya mengikut jalur dan jumlah dari dua puluh unit, dengan senarai tersendiri. Ia bukan diskaun yang dikenakan pada hari itu, jadi minta angka pukal seunit sebelum membandingkan sebut harga.",
      },
    ],
    zh: [
      {
        question: "天花机清洗 RM 190，壁挂机 RM 160，为什么？",
        answer:
          "够不够得着、要多少时间：四片滤网、一块要拆装的面板、在头顶上方干活、盘管还要从下面伸手去洗。不是为形状加价。",
      },
      {
        question: "安装价包含排水泵吗？",
        answer:
          "不包含。安装按档位 RM 390–650，前提是空腔已经存在。空腔不能做重力排水时，泵是 RM 400 安装，日后换新 RM 350–550。",
      },
      {
        question: "RM 780–1,300 的大修，什么时候才是该买的？",
        answer:
          "当机器真的掉了冷量 —— 洗完还是到不了设定温度 —— 而接水盘底面和泵进水口必须把机器抬下来才洗得干净。只是脏的机器，RM 190–370 的清洗就是对的活。",
      },
      {
        question: "店铺或餐厅很忙的时候，能施工吗？",
        answer:
          "能，但要排在开市前或打烊后。那是预约问题，不是价目问题：公布的行，什么时候上门都是同一个价。",
      },
      {
        question: "一栋楼里有二十台天花机，有批发价吗？",
        answer:
          "有 —— 二十台起按档位和数量有单独的批量价目。那不是当天现场给的折扣，所以比较报价之前，先问每台的批量价。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "installation"],
    problems: ["ceilingStain", "waterLeaking", "weakAirflow"],
    posts: ["cassette-wash-vs-overhaul", "ceiling-cassette-servicing", "drain-pump-vs-gravity-drain"],
  },
};

export default post;
