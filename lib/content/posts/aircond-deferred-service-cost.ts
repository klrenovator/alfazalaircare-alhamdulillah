import type { BlogPost } from "@/lib/content/types";

/**
 * Price guide — the cost of putting it off.
 *
 * The arithmetic of deferral, using the wash and overhaul rows rather than a
 * scare story: what a skipped wash becomes, what that costs on the day it is
 * found, and the one case where waiting is the correct decision.
 */
const post: BlogPost = {
  slug: "aircond-deferred-service-cost",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "What putting off the service costs: RM 160 now, or RM 640 later",
    ms: "Apa kos melengah-lengahkan servis: RM 160 sekarang, atau RM 640 kemudian",
    zh: "拖一次保养的代价：现在 RM 160，之后 RM 640",
  },
  excerpt: {
    en: "A chemical wash is RM 160–250 on a wall unit; a chemical overhaul is RM 640–890. The gap between them is not the price of the job — it is the price of the years you skipped.",
    ms: "Cucian kimia RM 160–250 pada unit dinding; baik pulih kimia RM 640–890. Jurang antaranya bukan harga kerja — ia harga tahun-tahun yang anda langkau.",
    zh: "壁挂机化学清洗 RM 160–250，化学大修 RM 640–890。两者之间的差不是这个活的价钱 —— 是您跳过的那几年的价钱。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-deferred-service-cost.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall-mounted air-conditioner with its cover off, showing a heavily matted grey coil behind a dirty filter",
      ms: "Unit penghawa dingin dinding dengan penutup dibuka, menunjukkan gegelung kelabu berlapis tebal di belakang penapis kotor",
      zh: "拆开外壳的壁挂空调，脏滤网后面是一层厚厚的灰色结毡盘管",
    },
  },
  body: {
    en: [
      {
        heading: "Two bills, twelve months apart",
        paragraphs: [
          "The same wall unit, two customers, one year apart. The first books a chemical wash: RM 160 at 1.0–1.5 HP, an hour and a half, coil cleaned in place, drain flushed, and it runs quietly for another year.",
          "The second has not had it cleaned in four years and calls because the air is weak and the room smells of damp cloth. That unit needs the overhaul row — the coil comes out of the casing to be cleaned: RM 640 at the same capacity. Four times the price, and the difference is not the technician's mood.",
          "This is the only place on the price list where the gap between two rows is really a decision the customer already made, years earlier. So it is worth writing down what actually gets skipped.",
        ],
      },
      {
        heading: "What a skipped wash becomes",
        paragraphs: [
          "Four things happen when a coil is never washed, and they happen at different speeds. Dust and skin cells bond to the fins and, with condensation, become a biofilm — a mat. Water does not lift it; a coil-safe chemical and a soft fin comb do, which is the entire reason the wash row exists.",
          "The drain tray fills with the same biofilm and the outlet narrows. It does not block in a week; it blocks over a year, and it blocks at the worst moment — the first hot week after a wet season, when the unit runs all night.",
          "The blower wheel collects the same material on its blades, which unbalances it. That is the rattle at low fan speed, and it is why a unit that is cleaned properly gets quieter as well as colder.",
          "And the filter, if it is not rinsed monthly, does the cheapest damage of all: restricted airflow, a coil that ices, and a compressor that runs longer for less. None of it is visible from the sofa.",
        ],
      },
      {
        heading: "The four consequences, priced",
        paragraphs: [
          "A matted coil is the overhaul row — RM 640, RM 780 or RM 890 on a wall unit by band, RM 780 to RM 1,300 on a cassette. There is no cheaper row that fixes a mat; a wash that skips the coil clean leaves the cause in place.",
          "A blocked drain is a service plus the water damage. Clearing it inside a normal service is RM 120–170; if the water has already gone through a ceiling, the repair of the ceiling is not on our list at all, and that is the honest answer to \"how much will this cost\".",
          "A swollen capacitor — visible in seconds once the cover is off — is RM 180–230 to replace. Left alone it makes the compressor start against a harder load until the compressor itself is the failure, and that row is RM 450–800.",
          "Mould in the blower and tray is a chemical wash at RM 160–250, and sometimes a new drain pump at RM 350–550 if the old one has been sitting in it. The smell is the symptom; the wash is the row.",
        ],
        table: {
          head: ["What gets skipped", "What it becomes", "What it costs on the day"],
          rows: [
            ["Annual chemical wash", "A matted coil that water will not lift", "Overhaul RM 640–890 wall, RM 780–1,300 cassette"],
            ["Drain flush", "A blocked outlet, then a ceiling stain", "Service RM 120–170 + the plaster, which is not our row"],
            ["Blower clean", "Mould on the wheel, smell, imbalance", "Wash RM 160–250, pump RM 350–550 if it has sat in water"],
            ["Capacitor check", "Hard starting, then a compressor failure", "Capacitor RM 180–230, or compressor RM 450–800"],
            ["Filter rinse", "Iced coil, long run times, a higher bill", "Wash RM 160–250 and the electricity already spent"],
            ["Leak test after a top-up", "The same leak, refilled twice", "Detection RM 120 + gas at RM 3 per PSI"],
          ],
        },
      },
      {
        heading: "The five-year arithmetic",
        paragraphs: [
          "Take a 1.0–1.5 HP wall unit in a bedroom, washed once a year. Three years of that is three washes: RM 480. At the end of it the coil is clean, the drain is clear and the unit still cools at its rated capacity.",
          "Take the same unit washed once in five years. It arrives at the overhaul row — RM 640 — plus the wash it should have had anyway at RM 160: RM 800, for a unit that spent two years cooling badly and one wet season dripping.",
          "The difference is RM 320 across five years, which is not dramatic. What makes it matter is that the second path can end somewhere the first cannot: a coil that has corroded through the fin pack, where the honest answer is a new indoor unit rather than another clean. That is a different order of money, and it is not on the price list because it is not a service.",
        ],
      },
      {
        heading: "The cheap service that resets nothing",
        paragraphs: [
          "A \"service\" advertised at RM 60–90 usually means the filter is rinsed and the casing wiped. That is worth something — but it is not the row, and it does not buy a year. The unit that needs a coil clean still needs one afterwards.",
          "The test is simple and you can watch it happen: does the technician take the front cover off? A wash cannot be done with the cover on. If the cover stays on for a twenty-minute visit, the visit was a filter rinse at service prices.",
          "There is a legitimate cheap visit, and it is honest when it is described: a filter rinse between proper washes, done monthly by the occupant, costs nothing at all. The row exists for the work that needs tools.",
        ],
      },
      {
        heading: "When deferring is the correct answer",
        paragraphs: [
          "Not every unit should be washed this month. If the machine is being replaced within the year, an overhaul is money spent on a unit that is leaving. If the room is a spare bedroom used twice a year, the schedule that fits a bedroom in daily use does not apply, and a wash every second year is defensible.",
          "If the tenancy ends in two months and the deposit is settled by an inspection, the row that matters is the one that produces a receipt and a clean drain — do that, not the overhaul. If a renovation is about to fill the room with dust, clean after it, not before.",
          "The rule that survives all of it: never spend the overhaul row on a unit you are about to remove, and never spend a wash on a coil that has already matted. Those are the two ways to waste this money, and both are avoidable with one look through the grille.",
        ],
      },
      {
        heading: "How to tell which row you are in",
        paragraphs: [
          "Open the front cover, take the filter out, and look at the coil with a torch. Silver fins with clear gaps: a wash is the right row. A grey or black matted surface with dust bridging the fins: the overhaul row, whatever the unit's age.",
          "Then look at the tray. Standing water, slime on the outlet or a tide mark around it means the drain needs clearing inside the service — and if the water has been standing long enough to smell, book the wash rather than the rinse.",
          "Send a photograph of both and the capacity from the nameplate, and the row is fixed before anyone arrives. That is the whole purpose of publishing the list: the decision is made from evidence, not from a phrase like \"it's not cold\".",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua bil, dua belas bulan jaraknya",
        paragraphs: [
          "Unit dinding yang sama, dua pelanggan, setahun jaraknya. Yang pertama menempah cucian kimia: RM 160 pada 1.0–1.5 HP, satu jam setengah, gegelung dicuci di tempat, saliran dibilas, dan ia berjalan senyap untuk setahun lagi.",
          "Yang kedua tidak mencucinya selama empat tahun dan menelefon kerana anginnya lemah dan bilik berbau kain lembap. Unit itu perlukan baris baik pulih — gegelung keluar dari selongsong untuk dicuci: RM 640 pada kapasiti yang sama. Empat kali harga, dan perbezaannya bukan mood juruteknik.",
          "Inilah satu-satunya tempat dalam senarai harga di mana jurang antara dua baris sebenarnya keputusan yang pelanggan sudah buat, bertahun-tahun lebih awal. Jadi wajar ditulis apa yang sebenarnya dilangkau.",
        ],
      },
      {
        heading: "Apa yang berlaku pada cucian yang dilangkau",
        paragraphs: [
          "Empat perkara berlaku apabila gegelung tidak pernah dicuci, dan ia berlaku pada kelajuan berbeza. Habuk dan sel kulit melekat pada sirip dan, bersama kondensasi, menjadi biofilem — lapisan. Air tidak mengangkatnya; pencuci selamat gegelung dan sikat sirip lembut melakukannya, dan itulah seluruh sebab baris cucian wujud.",
          "Dulang saliran dipenuhi biofilem yang sama dan alur keluarnya menyempit. Ia tidak tersumbat dalam seminggu; ia tersumbat sepanjang tahun, dan ia tersumbat pada saat terburuk — minggu panas pertama selepas musim hujan, apabila unit berjalan sepanjang malam.",
          "Roda blower mengumpul bahan yang sama pada bilahnya, dan ia menjadi tidak seimbang. Itulah bunyi gemeretuk pada kelajuan kipas rendah, dan sebabnya unit yang dicuci betul menjadi lebih senyap dan juga lebih sejuk.",
          "Dan penapis, jika tidak dibilas setiap bulan, melakukan kerosakan termurah daripada semua: aliran udara terhad, gegelung berais, dan kompressor berjalan lebih lama untuk hasil lebih sedikit. Tiada satu pun kelihatan dari sofa.",
        ],
      },
      {
        heading: "Empat akibat, dengan harganya",
        paragraphs: [
          "Gegelung berlapis ialah baris baik pulih — RM 640, RM 780 atau RM 890 pada unit dinding mengikut jalur, RM 780 hingga RM 1,300 pada cassette. Tiada baris lebih murah yang memulihkan lapisan; cucian yang melangkau cucian gegelung meninggalkan puncanya di tempatnya.",
          "Saliran tersumbat ialah servis ditambah kerosakan air. Membersihkannya dalam servis biasa RM 120–170; jika air sudah menembusi siling, pembaikan siling itu langsung tiada dalam senarai kami, dan itulah jawapan jujur kepada \"berapa kosnya\".",
          "Kapasitor kembung — kelihatan dalam beberapa detik apabila penutup dibuka — RM 180–230 untuk diganti. Dibiarkan, ia membuat kompressor bermula melawan beban lebih berat sehingga kompressor itu sendiri yang gagal, dan baris itu RM 450–800.",
          "Kulat dalam blower dan dulang ialah cucian kimia RM 160–250, dan kadangkala pam saliran baharu RM 350–550 jika yang lama telah lama duduk di dalamnya. Bau itu gejalanya; cucian itu barisnya.",
        ],
        table: {
          head: ["Apa yang dilangkau", "Apa ia menjadi", "Apa kosnya pada hari itu"],
          rows: [
            ["Cucian kimia tahunan", "Gegelung berlapis yang air tidak dapat angkat", "Baik pulih RM 640–890 dinding, RM 780–1,300 cassette"],
            ["Bilas saliran", "Alur tersumbat, kemudian kesan siling", "Servis RM 120–170 + kerja plaster, yang bukan baris kami"],
            ["Cucian blower", "Kulat pada roda, bau, tidak seimbang", "Cucian RM 160–250, pam RM 350–550 jika terendam air"],
            ["Pemeriksaan kapasitor", "Sukar dihidupkan, kemudian kompressor rosak", "Kapasitor RM 180–230, atau kompressor RM 450–800"],
            ["Bilas penapis", "Gegelung berais, masa jalan panjang, bil lebih tinggi", "Cucian RM 160–250 dan elektrik yang sudah terbuang"],
            ["Ujian bocor selepas tambah gas", "Bocor yang sama, diisi dua kali", "Pengesanan RM 120 + gas RM 3 per PSI"],
          ],
        },
      },
      {
        heading: "Kira-kira lima tahun",
        paragraphs: [
          "Ambil unit dinding 1.0–1.5 HP di bilik tidur, dicuci sekali setahun. Tiga tahun berbuat begitu ialah tiga cucian: RM 480. Pada penghujungnya gegelung bersih, saliran lancar dan unit masih menyejukkan pada kapasiti kadarnya.",
          "Ambil unit yang sama, dicuci sekali dalam lima tahun. Ia tiba pada baris baik pulih — RM 640 — ditambah cucian yang sepatutnya dibuat juga pada RM 160: RM 800, untuk unit yang dua tahun menyejukkan dengan teruk dan satu musim hujan menitis.",
          "Bezanya RM 320 sepanjang lima tahun, yang tidak dramatik. Yang membuatnya penting ialah laluan kedua boleh berakhir di tempat yang pertama tidak: gegelung yang telah berkarat menembusi siripnya, di mana jawapan jujur ialah unit dalaman baharu dan bukan cucian lagi. Itu wang dalam gred berbeza, dan ia tiada dalam senarai harga kerana ia bukan servis.",
        ],
      },
      {
        heading: "Servis murah yang tidak mereset apa-apa",
        paragraphs: [
          "\"Servis\" yang diiklankan pada RM 60–90 biasanya bermakna penapis dibilas dan selongsong dilap. Itu ada nilainya — tetapi ia bukan barisnya, dan ia tidak membeli setahun. Unit yang perlukan cucian gegelung masih memerlukannya selepas itu.",
          "Ujiannya mudah dan anda boleh melihatnya berlaku: adakah juruteknik membuka penutup depan? Cucian tidak boleh dilakukan dengan penutup tertutup. Jika penutup kekal selama lawatan dua puluh minit, lawatan itu ialah bilasan penapis pada harga servis.",
          "Ada lawatan murah yang sah, dan ia jujur apabila diterangkan: bilasan penapis antara cucian sebenar, dibuat setiap bulan oleh penghuni, tidak berharga apa-apa. Baris itu wujud untuk kerja yang memerlukan alat.",
        ],
      },
      {
        heading: "Bila melengah-lengahkan ialah jawapan yang betul",
        paragraphs: [
          "Bukan setiap unit patut dicuci bulan ini. Jika mesin akan diganti dalam tahun ini, baik pulih ialah wang yang dibelanjakan pada unit yang akan pergi. Jika bilik itu bilik tetamu yang digunakan dua kali setahun, jadual untuk bilik tidur penggunaan harian tidak terpakai, dan cucian setiap dua tahun boleh dipertahankan.",
          "Jika penyewaan tamat dalam dua bulan dan deposit diselesaikan melalui pemeriksaan, baris yang penting ialah yang menghasilkan resit dan saliran bersih — buat itu, bukan baik pulih. Jika pengubahsuaian akan memenuhi bilik dengan habuk, cuci selepasnya, bukan sebelum.",
          "Peraturan yang kekal dalam semua keadaan: jangan belanjakan baris baik pulih pada unit yang akan dibuang, dan jangan belanjakan cucian pada gegelung yang sudah berlapis. Itulah dua cara membazirkan wang ini, dan kedua-duanya boleh dielakkan dengan satu pandangan melalui jeriji.",
        ],
      },
      {
        heading: "Cara tahu baris mana anda berada",
        paragraphs: [
          "Buka penutup depan, keluarkan penapis, dan lihat gegelung dengan lampu suluh. Sirip perak dengan celah jelas: cucian ialah baris yang betul. Permukaan kelabu atau hitam berlapis dengan habuk merentasi sirip: baris baik pulih, walau berapa pun usia unit.",
          "Kemudian lihat dulang. Air bertakung, lendir pada alur keluar atau kesan air di sekelilingnya bermakna saliran perlu dibersihkan dalam servis — dan jika air sudah lama bertakung sehingga berbau, tempah cucian dan bukan bilasan.",
          "Hantar gambar kedua-duanya dan kapasiti dari plat nama, dan barisnya ditetapkan sebelum sesiapa tiba. Itulah seluruh tujuan menerbitkan senarai: keputusan dibuat daripada bukti, bukan daripada ayat seperti \"tidak sejuk\".",
        ],
      },
    ],
    zh: [
      {
        heading: "两张单，隔十二个月",
        paragraphs: [
          "同一台壁挂机，两个客户，隔一年。第一个约了化学清洗：1.0–1.5 匹 RM 160，一个半小时，盘管原位洗净、排水冲过，再安静跑一年。",
          "第二个四年没洗，打电话来说风弱、房间有潮布味。这台要的是大修那一行 —— 盘管拆出机壳清洗：同档位 RM 640。四倍的价钱，差别不在师傅的心情。",
          "这是整份价目里，唯一一处两行之间的差，其实是客户好几年前就已经做过的决定。所以值得把「跳过了什么」写清楚。",
        ],
      },
      {
        heading: "一次没洗，会变成什么",
        paragraphs: [
          "盘管从不洗，会发生四件事，速度各不同。灰尘和皮屑粘在翅片上，遇冷凝水结成生物膜 —— 一层毡。水冲不掉；药洗加软翅梳才拿得下来，这正是清洗那一行为什么存在。",
          "水盘积着同样的生物膜，排水口一点点变窄。它不会一周就堵，是一年堵上，而且堵在最糟的时候 —— 雨季过后第一个热周，机器整夜开着。",
          "风轮叶片积着同样的东西，动平衡就跑了。低速档那声「咔哒」就是它，也是为什么认真洗过的机器，会更安静，也更冷。",
          "滤网如果每月不冲，造成的是最便宜的那种损失：风量不足、盘管结冰、压缩机转更久却更不冷。这些从沙发上都看不见。",
        ],
      },
      {
        heading: "四个后果，标好价",
        paragraphs: [
          "盘管结毡就是大修那一行 —— 壁挂机按档位 RM 640 / 780 / 890，天花机 RM 780 到 RM 1,300。没有更便宜的一行能救一层毡；跳过盘管清洗的「清洗」，把病因留在原处。",
          "排水堵塞是保养费加水损。在普通保养里通开是 RM 120–170；水已经渗进天花的话，天花修补根本不在我们的价目上 —— 这就是「要多少钱」最诚实的回答。",
          "电容鼓包 —— 打开外壳几秒就能看见 —— 更换 RM 180–230。放着不管，压缩机每次启动都顶着更重的负载，最后坏的是压缩机，那一行是 RM 450–800。",
          "风轮和水盘长霉是化学清洗 RM 160–250；旧泵泡在水里太久的，有时要换泵 RM 350–550。味道是症状，清洗是那一行。",
        ],
        table: {
          head: ["跳过什么", "变成什么", "那一天要付什么"],
          rows: [
            ["每年化学清洗", "水冲不掉的结毡盘管", "壁挂大修 RM 640–890，天花机 RM 780–1,300"],
            ["冲排水", "排水口堵，然后天花水渍", "保养 RM 120–170，加上不在我们价目上的批灰"],
            ["洗风轮", "风轮发霉、有味道、动平衡跑掉", "清洗 RM 160–250，泡过水再加泵 RM 350–550"],
            ["查电容", "启动吃力，然后压缩机烧", "电容 RM 180–230，或压缩机 RM 450–800"],
            ["冲滤网", "盘管结冰、运行时间长、电费更高", "清洗 RM 160–250，加上已经花掉的电费"],
            ["加气后测漏", "同一个漏，充两次", "测漏 RM 120 + 冷媒每 PSI RM 3"],
          ],
        },
      },
      {
        heading: "五年的账",
        paragraphs: [
          "一台 1.0–1.5 匹壁挂机，卧室每天开，每年洗一次。三年就是三次：RM 480。到头来盘管干净、排水通畅，机器还按额定能力在冷。",
          "同一台机器，五年只洗一次。它会走到大修那一行 —— RM 640 —— 再加上本来就该做的那次清洗 RM 160：RM 800，换来的是两年吹不冷、一季滴水。",
          "五年差 RM 320，不算惊人。让它要紧的是：第二条路可能走到第一条路到不了的地方 —— 翅片已经锈穿，那时诚实的答案是换内机，不是再洗一次。那是另一个量级的钱，而且不在价目上，因为它不是一项服务。",
        ],
      },
      {
        heading: "什么都不重置的「便宜保养」",
        paragraphs: [
          "广告上 RM 60–90 的「保养」，通常就是冲个滤网、擦个外壳。它有价值 —— 但那不是那一行，也买不到一年。需要洗盘管的机器，做完之后还是需要洗。",
          "判断方法很简单，而且您能亲眼看到：师傅有没有把前面板拆下来？面板不拆，洗不了盘管。如果二十分钟的活面板一直没开，那就是按保养价卖的一次滤网冲洗。",
          "也有正当的便宜上门，说清楚了就诚实：两次正式清洗之间的滤网冲洗，住户每月自己做，一分钱不花。价目上那一行，是给需要工具的活留的。",
        ],
      },
      {
        heading: "什么时候拖才是对的",
        paragraphs: [
          "不是每台机器这个月都该洗。一年内就要换掉的机器，做一次大修是把钱花在一台要走的机器上。那间是备用房、一年用两次，天天用的卧室那套周期就不适用，两年洗一次也说得过去。",
          "租约两个月后到期、押金靠验房结算 —— 要紧的是能出一张收据、排水干净的那一行，做那个，不是大修。如果马上要装修、满屋子灰，装修之后洗，不是之前。",
          "放之四海皆准的一条：不要给马上要拆走的机器付大修那一行；也不要给已经结毡的盘管付清洗那一行。这两种是把这笔钱浪费掉的方式，而且透过格栅看一眼就能避开。",
        ],
      },
      {
        heading: "怎么判断自己在哪一行",
        paragraphs: [
          "打开前面板，取出滤网，用灯照盘管。翅片是银的、缝是透的：清洗就是对的。表面灰或黑、结成一整片、灰尘横跨翅片：就是大修那一行，跟机器多少年无关。",
          "再看水盘。有积水、排水口有黏液或者周围有水痕，说明排水要在保养里一并通开；水已经积到发臭，就约清洗，不要约冲洗。",
          "把这两张照片和铭牌上的匹数发过来，那一行在人到之前就定死了。公布价目的全部意义就在这：决定靠证据做，不靠一句「不冷」。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is an annual wash really necessary in Malaysia?",
        answer:
          "For a bedroom in daily use, a chemical wash once a year is the interval that keeps the coil off the overhaul row — RM 160–250 against RM 640–890. A spare room used twice a year can go longer; the schedule follows use, not the calendar.",
      },
      {
        question: "Can a wash be done without taking the cover off?",
        answer:
          "No. A coil clean needs the cover off and the tray exposed, which is also the only way the drain gets flushed. A twenty-minute visit with the cover on is a filter rinse — worth doing, but not the row and not a year of protection.",
      },
      {
        question: "The technician says it needs an overhaul, not a wash. How do I check?",
        answer:
          "Look at the coil with the filter out. Silver fins with gaps between them: a wash is enough. A grey or black mat bonded across the fins: an overhaul, because water will not lift that layer — and the price difference is RM 160–250 against RM 640–890.",
      },
      {
        question: "What does a blocked drain cost if I wait?",
        answer:
          "Cleared inside a normal service it is RM 120–170. If it runs through a ceiling first, the air-cond part is still that row, but the plaster and paint are somebody else's invoice and are not on our price list at all.",
      },
      {
        question: "Is it worth servicing a unit I am replacing next year?",
        answer:
          "No — and we will say so. If the machine is leaving within the year, an overhaul is money spent on a unit that is going. A wash to get through the season, or nothing at all, is the honest recommendation.",
      },
    ],
    ms: [
      {
        question: "Adakah cucian tahunan benar-benar perlu di Malaysia?",
        answer:
          "Untuk bilik tidur penggunaan harian, cucian kimia sekali setahun ialah selang yang menjauhkan gegelung daripada baris baik pulih — RM 160–250 berbanding RM 640–890. Bilik tetamu yang digunakan dua kali setahun boleh lebih lama; jadual mengikut penggunaan, bukan kalendar.",
      },
      {
        question: "Bolehkah cucian dibuat tanpa membuka penutup?",
        answer:
          "Tidak. Cucian gegelung memerlukan penutup dibuka dan dulang terdedah, dan itulah satu-satunya cara saliran dibilas. Lawatan dua puluh minit dengan penutup tertutup ialah bilasan penapis — wajar dibuat, tetapi bukan barisnya dan bukan perlindungan setahun.",
      },
      {
        question: "Juruteknik kata ia perlukan baik pulih, bukan cucian. Bagaimana saya periksa?",
        answer:
          "Lihat gegelung dengan penapis dikeluarkan. Sirip perak dengan celah antaranya: cucian memadai. Permukaan kelabu atau hitam melekat merentasi sirip: baik pulih, kerana air tidak mengangkat lapisan itu — dan beza harganya RM 160–250 berbanding RM 640–890.",
      },
      {
        question: "Berapa kos saliran tersumbat jika saya tunggu?",
        answer:
          "Dibersihkan dalam servis biasa RM 120–170. Jika ia mengalir melalui siling dahulu, bahagian aircond masih baris itu, tetapi plaster dan cat ialah invois orang lain dan langsung tiada dalam senarai harga kami.",
      },
      {
        question: "Wajarkah menservis unit yang akan saya ganti tahun depan?",
        answer:
          "Tidak — dan kami akan menyatakannya. Jika mesin akan pergi dalam tahun ini, baik pulih ialah wang pada unit yang akan pergi. Cucian untuk melintasi musim ini, atau tiada langsung, ialah saranan jujur.",
      },
    ],
    zh: [
      {
        question: "在马来西亚，真的每年都要洗吗？",
        answer:
          "天天用的卧室，一年一次化学清洗，是让盘管不落到大修那一行的周期 —— RM 160–250 对 RM 640–890。一年用两次的备用房可以更久；周期跟着使用走，不跟日历走。",
      },
      {
        question: "不拆面板也能洗吗？",
        answer:
          "不能。洗盘管必须拆面板、露出水盘，这也是冲排水的唯一办法。面板不拆、二十分钟完事，那是滤网冲洗 —— 值得做，但不是那一行，也保不了一年。",
      },
      {
        question: "师傅说要大修不要清洗，我怎么核？",
        answer:
          "取出滤网看盘管。翅片银亮、缝隙透光：清洗就够。灰或黑的一层粘死在翅片上：要大修，因为水冲不掉那一层 —— 价差是 RM 160–250 对 RM 640–890。",
      },
      {
        question: "排水堵了，拖着会多花多少？",
        answer:
          "在普通保养里通开是 RM 120–170。要是先漏穿了天花，空调这部分还是那一行，但批灰和油漆是别人的单，根本不在我们的价目上。",
      },
      {
        question: "明年就换的机器，还值得保养吗？",
        answer:
          "不值得 —— 我们会直说。一年内就要走的机器，做一次大修是把钱花在要走的机器上。洗一次熬过这个季节，或者什么都不做，才是诚实的建议。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing", "repair"],
    problems: ["weakAirflow", "badSmell", "waterLeaking"],
    posts: ["chemical-wash-vs-basic-service", "how-often-to-service-aircond", "aircond-repair-or-replace"],
  },
};

export default post;
