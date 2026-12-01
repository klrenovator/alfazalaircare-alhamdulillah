import type { BlogPost } from "@/lib/content/types";

/**
 * Contracts sell well and are often the wrong product for a single-unit home.
 * This lays out the maths plainly instead of upselling.
 */
const post: BlogPost = {
  slug: "aircond-amc-vs-one-time-service",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Maintenance contract or pay-as-you-go? The maths for a Malaysian home",
    ms: "Kontrak penyelenggaraan atau bayar ikut servis? Kiraannya untuk rumah Malaysia",
    zh: "保养合约还是一次次付费？马来西亚住家的算法",
  },
  excerpt: {
    en: "A contract is worth it when the alternative is a machine you forget about. It is not worth it when you have one unit and you clean the filters yourself.",
    ms: "Kontrak berbaloi apabila pilihannya ialah mesin yang anda lupakan. Ia tidak berbaloi jika anda ada satu unit dan mencuci penapis sendiri.",
    zh: "当替代方案是「一台被您忘掉的机器」时，合约值得。只有一台、滤网自己洗，那就不值得。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-amc-vs-one-time-service.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A maintenance checklist clipboard hanging beside a row of air-cond units in an apartment corridor",
      ms: "Papan klip senarai semak penyelenggaraan tergantung di sebelah barisan unit aircond di koridor apartmen",
      zh: "公寓走廊里，一串冷气机旁挂着保养检查表的夹板",
    },
  },
  body: {
    en: [
      {
        heading: "What a contract actually is",
        paragraphs: [
          "A maintenance contract — sometimes called an AMC — is a scheduled number of visits per year at a fixed price, usually with a discount on parts and priority when something breaks. That is the whole product. Everything else is packaging.",
          "Whether it saves money depends on one thing: would you have done those visits anyway? If the honest answer is \"I forget until it stops cooling\", a contract is buying you the discipline, not the discount.",
        ],
      },
      {
        heading: "The arithmetic, without the sales pitch",
        paragraphs: [
          "Take one wall unit in a bedroom. On our list, four services a year at RM99 each is RM396; two services plus one chemical wash is RM358. A contract that charges more than the visits you actually need is not a saving, it is a subscription.",
          "The contract wins when it bundles the chemical wash, because that is the expensive visit and the one people skip. It also wins when you have several units, because scheduling four units separately is the kind of admin that gets postponed for two years.",
        ],
      },
      {
        heading: "When a contract is clearly right",
        paragraphs: [
          "Rental properties, where the tenant will not book anything and you find out at handover. Offices and shops, where downtime has a cost measured in customers rather than comfort. Homes with four or more units, where one annual visit is easier than four separate calls.",
          "And anyone who has already lost a compressor to a blocked coil. That failure is expensive enough that the discipline pays for itself the first time it is avoided.",
        ],
      },
      {
        heading: "When it is not",
        paragraphs: [
          "One unit, a notebook, and a reminder on your phone. If you clean the filters every month and book a chemical wash once a year, you are already doing what the contract would enforce — for less, and without being locked in.",
          "Be wary of \"unlimited servicing\". Unlimited visits are rarely needed and often mean a definition of \"service\" that is thinner than the one-off you would have bought. Ask what is actually performed on each visit, in the same detail you would ask for a single booking.",
        ],
      },
      {
        heading: "What to check before signing",
        paragraphs: [
          "The number of visits, the service level of each visit, whether the chemical wash is included or extra, the response time for a breakdown, the price of parts outside the contract, the cancellation terms, and whether the contract transfers if you move.",
          "Also: who does the work. A contract sold by a call centre and fulfilled by whichever crew is free that week is not the same product as one where the same technician knows your building.",
        ],
      },
      {
        heading: "Our own position",
        paragraphs: [
          "We sell both, and we tell single-unit households to start without a contract. Book a chemical wash once a year, clean the filters in between, and if you find yourself forgetting, that is the moment a contract starts to be worth its price.",
          "For offices and landlords we do the opposite: schedule it, because the failure you prevent is the one that costs a client or a tenant.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa sebenarnya kontrak itu",
        paragraphs: [
          "Kontrak penyelenggaraan — kadangkala dipanggil AMC — ialah bilangan lawatan berjadual setahun pada harga tetap, biasanya dengan diskaun alat ganti dan keutamaan apabila sesuatu rosak. Itulah keseluruhan produknya. Selebihnya pembungkusan.",
          "Sama ada ia menjimatkan wang bergantung pada satu perkara: adakah anda akan membuat lawatan itu juga tanpanya? Jika jawapan jujurnya \"saya lupa sehingga ia tidak sejuk\", kontrak itu membeli disiplin, bukan diskaun.",
        ],
      },
      {
        heading: "Kiraannya, tanpa jualan",
        paragraphs: [
          "Ambil satu unit dinding di bilik tidur. Pada senarai kami, empat servis setahun pada RM99 setiap satu ialah RM396; dua servis serta satu cucian kimia ialah RM358. Kontrak yang mengenakan lebih daripada lawatan yang anda benar-benar perlukan bukan penjimatan, ia langganan.",
          "Kontrak menang apabila ia menggabungkan cucian kimia, kerana itulah lawatan mahal yang orang selalu langkau. Ia juga menang apabila anda ada beberapa unit, kerana menjadualkan empat unit berasingan ialah kerja pentadbiran yang ditangguh dua tahun.",
        ],
      },
      {
        heading: "Bila kontrak jelas wajar",
        paragraphs: [
          "Hartanah sewa, di mana penyewa tidak akan menempah apa-apa dan anda hanya tahu semasa serah kunci. Pejabat dan kedai, di mana masa henti berharga dalam bentuk pelanggan, bukan keselesaan. Rumah dengan empat unit atau lebih, di mana satu lawatan tahunan lebih mudah daripada empat panggilan berasingan.",
          "Dan sesiapa yang pernah kehilangan kompressor kerana gegelung tersumbat. Kegagalan itu cukup mahal sehingga disiplin itu membayar dirinya sendiri kali pertama ia dielakkan.",
        ],
      },
      {
        heading: "Bila ia tidak wajar",
        paragraphs: [
          "Satu unit, satu buku nota, dan satu peringatan pada telefon. Jika anda mencuci penapis setiap bulan dan menempah cucian kimia setahun sekali, anda sudah melakukan apa yang kontrak akan paksakan — dengan kos lebih rendah, dan tanpa terikat.",
          "Berhati-hati dengan \"servis tanpa had\". Lawatan tanpa had jarang diperlukan dan selalunya bermakna definisi \"servis\" yang lebih nipis daripada servis sekali bayar yang anda akan beli. Tanya apa yang sebenarnya dilakukan pada setiap lawatan, dengan terperinci sama seperti anda bertanya untuk tempahan tunggal.",
        ],
      },
      {
        heading: "Apa yang perlu disemak sebelum menandatangani",
        paragraphs: [
          "Bilangan lawatan, tahap servis setiap lawatan, sama ada cucian kimia termasuk atau tambahan, masa tindak balas untuk kerosakan, harga alat ganti di luar kontrak, terma pembatalan, dan sama ada kontrak berpindah jika anda berpindah.",
          "Juga: siapa yang membuat kerja. Kontrak yang dijual pusat panggilan dan dilaksanakan oleh kru mana yang lapang minggu itu bukan produk yang sama dengan kontrak di mana juruteknik yang sama mengenali bangunan anda.",
        ],
      },
      {
        heading: "Pendirian kami sendiri",
        paragraphs: [
          "Kami menjual kedua-duanya, dan kami memberitahu isi rumah satu unit supaya bermula tanpa kontrak. Tempah cucian kimia setahun sekali, cuci penapis di antaranya, dan jika anda mendapati diri selalu lupa, itulah saat kontrak mula berbaloi dengan harganya.",
          "Untuk pejabat dan tuan rumah, kami sebaliknya: jadualkan, kerana kegagalan yang anda elakkan ialah yang merugikan pelanggan atau penyewa.",
        ],
      },
    ],
    zh: [
      {
        heading: "合约到底是什么",
        paragraphs: [
          "保养合约（有人叫 AMC）就是：一年固定几次上门、固定价格，通常附零件折扣和报修优先。产品就这些，其余都是包装。",
          "省不省钱，只取决于一件事：没有合约，您会不会照样做这几次保养？如果诚实的答案是「我一直忘，直到它不冷」，那合约买的是纪律，不是折扣。",
        ],
      },
      {
        heading: "算一算，不带推销",
        paragraphs: [
          "以睡房一台壁挂机为例。按我们的价目，一年四次保养、每次 RM99，是 RM396；两次保养加一次化学清洗，是 RM358。一个收得比您实际需要的次数还贵的合约，不是省钱，是订阅。",
          "合约会在「包含化学清洗」时划算 —— 那是贵的那次，也是大家最爱跳过的那次。多台机器时也划算，因为分四次预约，这种琐事一拖就是两年。",
        ],
      },
      {
        heading: "什么时候合约明显该签",
        paragraphs: [
          "出租房：租客不会主动约，您要等交屋才知道。办公室和店铺：停业的成本以客人为单位算，不以舒适为单位。四台以上的住家：一年一次总比四次电话轻松。",
          "还有：已经因为盘管堵死赔掉一台压缩机的人。那种损失够大，第一次避开时，纪律就已经把钱赚回来了。",
        ],
      },
      {
        heading: "什么时候不该签",
        paragraphs: [
          "只有一台、一本笔记、手机一个提醒。每月洗滤网、一年做一次化学清洗，您做的正是合约会逼您做的事 —— 更便宜，而且不被绑住。",
          "「无限次保养」要小心。您几乎用不到那么多次，而且它常代表每次的「保养」比您单次买的还薄。问清楚每次上门具体做什么，问得跟单次预约一样细。",
        ],
      },
      {
        heading: "签之前要查的",
        paragraphs: [
          "几次上门、每次的服务等级、化学清洗含不含、故障响应时间、合约外零件价格、解约条款、搬家后能不能转。",
          "还有：谁来做。电话中心卖、当周谁有空谁去的合约，跟「同一个技师认识您这栋楼」的合约，不是同一种产品。",
        ],
      },
      {
        heading: "我们自己的立场",
        paragraphs: [
          "两种我们都卖，而且我们会劝只有一台机器的住家先别签。一年约一次化学清洗，中间自己洗滤网；等您发现自己老是忘，那才是合约开始值那个价的时刻。",
          "对办公室和房东，我们反过来：排进日程。因为您避免掉的那次故障，正是会让客人或租客跑掉的那次。",
        ],
      },
    ],
  },
  related: {
    services: ["maintenance", "commercial", "chemicalWash"],
    problems: ["notCooling", "compressor"],
  },
};

export default post;
