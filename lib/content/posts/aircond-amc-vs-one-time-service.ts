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
  readingMinutes: 4,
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
          "Take one wall unit in a bedroom. On our list, four services a year at RM 120 each is RM 480; two services plus one chemical wash is RM 400. A contract that charges more than the visits you actually need is not a saving, it is a subscription.",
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
      {
        heading: "What a contract should contain, line by line",
        paragraphs: [
          "Two contracts at the same annual price can be worth very different amounts, because the difference is in what happens between visits. Read this against whatever you are being asked to sign.",
        ],
        table: {
          head: ["Line", "A one-off visit", "A contract worth signing"],
          rows: [
            ["Scheduling", "You remember, you book", "Booked for you, before the peak month"],
            ["Drain flush", "Included if asked", "Every visit, written in"],
            ["Coil wash", "Extra", "One chemical wash a year, named in the scope"],
            ["Priority", "Join the queue", "A stated response time, not a vague promise"],
            ["Record", "A receipt", "Per-unit report with photographs"],
            ["Price", "Per unit, per visit", "Fixed for the term, with what triggers extra work"],
          ],
        },
      },
      {
        heading: "Five questions before you sign",
        paragraphs: [
          "A contract is a small document with long consequences. These five answers decide whether it will actually be honoured in month eight, when nobody remembers the sales conversation.",
        ],
        bullets: [
          "How many visits, on what months, and who books them?",
          "Is a chemical wash included, and does it name the blower wheel?",
          "What is excluded — gas, parts, after-hours access, ledge work?",
          "What is the response time if a unit fails between visits, and is it written?",
          "Can the term be ended early, and on what notice?",
        ],
      },
      {
        heading: "What a visit should look like, if you are watching",
        paragraphs: [
          "A contract is only worth the visit behind it, and a visit is easy to judge once you know the sequence. This is the order a service should follow on a wall unit, and none of it needs the technician to narrate it to you.",
        ],
        bullets: [
          "Power off at the breaker, then a check that the remote still shows the fault you reported.",
          "Filters out, rinsed, and left to dry while the rest of the work happens.",
          "Casing off, then the drain flushed from the outlet end before the coil is touched.",
          "Coil and blower washed, water contained, floor and wall covered before any spray.",
          "Everything back, a temperature reading at the vent, and the drain watched for two minutes.",
          "A suction pressure reading written on the invoice, so next year starts from a number and not a memory of how it felt last summer.",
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
          "Ambil satu unit dinding di bilik tidur. Pada senarai kami, empat servis setahun pada RM 120 setiap satu ialah RM 480; dua servis serta satu cucian kimia ialah RM 400. Kontrak yang mengenakan lebih daripada lawatan yang anda benar-benar perlukan bukan penjimatan, ia langganan.",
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
      {
        heading: "Apa yang kontrak patut ada, baris demi baris",
        paragraphs: [
          "Dua kontrak pada harga tahunan yang sama boleh bernilai sangat berbeza, kerana perbezaannya terletak pada apa yang berlaku antara lawatan. Baca ini terhadap apa sahaja yang diminta anda tandatangani.",
        ],
        table: {
          head: ["Baris", "Lawatan sekali", "Kontrak yang berbaloi ditandatangani"],
          rows: [
            ["Penjadualan", "Anda ingat, anda tempah", "Ditempah untuk anda, sebelum bulan puncak"],
            ["Kumbahan saliran", "Termasuk jika diminta", "Setiap lawatan, tertulis"],
            ["Cucian gegelung", "Tambahan", "Satu cucian kimia setahun, dinyatakan dalam skop"],
            ["Keutamaan", "Beratur", "Masa tindak balas yang dinyatakan, bukan janji kabur"],
            ["Rekod", "Resit", "Laporan seunit dengan gambar"],
            ["Harga", "Seunit, setiap lawatan", "Tetap untuk tempoh, dengan apa yang mencetuskan kerja tambahan"],
          ],
        },
      },
      {
        heading: "Lima soalan sebelum menandatangani",
        paragraphs: [
          "Kontrak ialah dokumen kecil dengan akibat panjang. Lima jawapan ini menentukan sama ada ia benar-benar dihormati pada bulan kelapan, ketika tiada siapa ingat perbualan jualan itu.",
        ],
        bullets: [
          "Berapa lawatan, pada bulan apa, dan siapa yang menempahnya?",
          "Adakah cucian kimia termasuk, dan adakah ia menyebut roda blower?",
          "Apa yang dikecualikan — gas, alat ganti, akses luar waktu, kerja di birai?",
          "Apakah masa tindak balas jika unit rosak antara lawatan, dan adakah ia bertulis?",
          "Bolehkah tempoh ditamatkan lebih awal, dan dengan notis berapa lama?",
        ],
      },
      {
        heading: "Bagaimana satu lawatan sepatutnya kelihatan, jika anda memerhati",
        paragraphs: [
          "Kontrak hanya bernilai lawatan di belakangnya, dan lawatan mudah dinilai setelah anda tahu urutannya. Ini urutan yang patut diikuti servis pada unit dinding, dan tiada satu pun memerlukan juruteknik menceritakannya kepada anda.",
        ],
        bullets: [
          "Kuasa dimatikan pada pemutus, kemudian semakan bahawa remote masih menunjukkan kerosakan yang anda laporkan.",
          "Penapis ditanggalkan, dibilas, dan dibiarkan kering sementara kerja lain berjalan.",
          "Selongsong dibuka, kemudian saliran dikumbah dari hujung alur keluar sebelum gegelung disentuh.",
          "Gegelung dan blower dicuci, air dikawal, lantai dan dinding ditutup sebelum sebarang semburan.",
          "Semua dipasang semula, bacaan suhu di lubang angin, dan saliran diperhati dua minit.",
          "Bacaan tekanan sedutan ditulis pada invois, supaya tahun depan bermula dari angka dan bukan ingatan tentang bagaimana rasanya musim panas lalu.",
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
          "以睡房一台壁挂机为例。按我们的价目，一年四次保养、每次 RM 120，是 RM 480；两次保养加一次化学清洗，是 RM 400。一个收得比您实际需要的次数还贵的合约，不是省钱，是订阅。",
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
      {
        heading: "一份合约该有什么，逐行看",
        paragraphs: [
          "两份年费相同的合约，价值可以差很远，差别就在两次上门之间发生了什么。拿这张表去对照您手上要签的那份。",
        ],
        table: {
          head: ["项目", "单次上门", "值得签的合约"],
          rows: [
            ["排期", "您记得、您预约", "替你排好，赶在旺季之前"],
            ["疏通排水", "要求才做", "每次上门都做，写在合约里"],
            ["盘管清洗", "另外收费", "每年一次化学清洗，写进范围"],
            ["优先权", "排队", "写明响应时间，而不是模糊的承诺"],
            ["记录", "一张收据", "按台报告，附照片"],
            ["价格", "按台、按次", "期限内固定，并写明什么情况会加钱"],
          ],
        },
      },
      {
        heading: "签之前问五个问题",
        paragraphs: [
          "合约是一份很短、后果很长的文件。这五个答案，决定它在第八个月——没人记得当初谈过什么的时候——还会不会被兑现。",
        ],
        bullets: [
          "几次上门、在哪几个月、由谁预约？",
          "含不含化学清洗？有没有写明含风轮？",
          "什么不包含 —— 冷媒、零件、非营业时段进场、机位作业？",
          "两次上门之间机器坏了，响应时间是多久？有没有写下来？",
          "可以提前终止吗？要提前多久通知？",
        ],
      },
      {
        heading: "如果您在旁边看，一次上门该是什么样子",
        paragraphs: [
          "合约的价值只在它背后那一趟上门；知道顺序，就很容易判断这一趟做得对不对。挂壁机保养应该按这个顺序走，而且完全不需要师傅讲给您听。",
        ],
        bullets: [
          "先在电闸断电，再确认遥控上还显示着您报的那个故障。",
          "拆滤网、冲洗，放在一边晾干，其余工作照做。",
          "拆机壳，然后在碰到盘管之前，先从出口端反向疏通排水。",
          "洗盘管和风轮，控住水，喷任何药剂之前先铺好地面和墙面。",
          "全部装回，读出风口温度，并盯着排水看两分钟。",
          "把吸气压力读数写在单上，明年就从数字开始，而不是从记忆开始。",
        ],
      },
    ],
  },
  related: {
    services: ["maintenance", "commercial", "chemicalWash"],
    problems: ["notCooling", "compressor"],
  },
  faqs: {
    en: [
      {
        question: "Is a contract actually cheaper than paying per visit?",
        answer: "On paper, usually not — the visits are priced the same or close to it. What a contract buys is the visit happening at all: the drain gets flushed before it stains a ceiling, and the wash lands before December rather than in March. If a contract promises a large discount, read what was removed from the scope to pay for it.",
      },
      {
        question: "Does a contract cover parts and gas?",
        answer: "Ours does not, and that is deliberate: parts and gas are quoted per fault, with the price agreed before anything is ordered. A contract that includes ‘all parts’ is a contract whose annual fee already contains the average cost of them.",
      },
      {
        question: "Can I cancel a contract mid-term?",
        answer: "Ask before signing, and get the answer in writing. A provider that will not state an exit condition in the document is telling you what month eight will feel like.",
      },
      {
        question: "Does a contract include gas and spare parts?",
        answer:
          "Usually not, and the contract should say so plainly. Gas, compressors, boards and motors are normally outside the fee or capped per year. Ask what the cap is, and what happens the month you exceed it.",
      },
      {
        question: "What if we use the units far less than we expected?",
        answer:
          "Then the contract paid for visits you did not need. That is why the annual check-in matters: a building with two lightly used units usually does better on pay-as-you-go plus one wash a year.",
      },
    ],
    ms: [
      {
        question: "Adakah kontrak benar-benar lebih murah daripada bayar setiap lawatan?",
        answer: "Di atas kertas, biasanya tidak — lawatannya dihargakan sama atau hampir sama. Yang dibeli oleh kontrak ialah lawatan itu berlaku: saliran dikumbah sebelum mengotorkan siling, dan cucian berlaku sebelum Disember dan bukan pada Mac. Jika kontrak menjanjikan diskaun besar, baca apa yang dibuang daripada skop untuk membayarnya.",
      },
      {
        question: "Adakah kontrak meliputi alat ganti dan gas?",
        answer: "Milik kami tidak, dan itu disengajakan: alat ganti dan gas disebut harga mengikut kerosakan, dengan harga dipersetujui sebelum apa-apa ditempah. Kontrak yang memasukkan ‘semua alat ganti’ ialah kontrak yang fi tahunannya sudah mengandungi kos puratanya.",
      },
      {
        question: "Bolehkah saya membatalkan kontrak pertengahan tempoh?",
        answer: "Tanya sebelum menandatangani, dan dapatkan jawapannya secara bertulis. Penyedia yang enggan menyatakan syarat keluar dalam dokumen sedang memberitahu anda bagaimana bulan kelapan akan terasa.",
      },
      {
        question: "Adakah kontrak meliputi gas dan alat ganti?",
        answer:
          "Biasanya tidak, dan kontrak patut menyatakannya dengan jelas. Gas, kompresor, papan dan motor lazimnya di luar yuran atau dihadkan setahun. Tanya hadnya, dan apa berlaku pada bulan anda melebihinya.",
      },
      {
        question: "Bagaimana jika kami menggunakan unit jauh lebih kurang daripada jangkaan?",
        answer:
          "Maka kontrak itu membayar lawatan yang tidak diperlukan. Sebab itulah semakan tahunan penting: bangunan dengan dua unit yang jarang digunakan biasanya lebih baik secara bayar-semasa ditambah satu cucian setahun.",
      },
    ],
    zh: [
      {
        question: "签合约真的比每次付费便宜吗？",
        answer: "纸面上通常不会 —— 单次价格一样或差不多。合约买到的是「这一趟会发生」：排水在天花被弄脏之前就通了，清洗赶在十二月而不是三月。如果合约承诺大幅折扣，就去看它为了这个折扣，从服务范围里删掉了什么。",
      },
      {
        question: "合约包含零件和冷媒吗？",
        answer: "我们的不含，而且是刻意的：零件和冷媒按故障另行报价，订货前先谈定。把「所有零件」写进合约的，年费里其实已经摊进了这些零件的平均成本。",
      },
      {
        question: "可以中途取消合约吗？",
        answer: "签之前问，并且要书面答复。不愿把退出条件写进文件的供应商，等于在告诉您第八个月会是什么感觉。",
      },
      {
        question: "合约含冷媒和零件吗？",
        answer:
          "通常不含，合约里应该写清楚。冷媒、压缩机、主板和电机一般不在年费内，或按年封顶。问清楚封顶是多少，超出的那个月怎么算。",
      },
      {
        question: "如果实际用得比预期少很多呢？",
        answer:
          "那就是为不需要的上门付了钱。这也是年度复核的意义：只有两台轻微使用的机器，按次付费加一年一次清洗通常更划算。",
      },
    ],
  },
  };

export default post;
