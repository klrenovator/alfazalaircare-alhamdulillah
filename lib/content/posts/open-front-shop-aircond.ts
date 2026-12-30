import type { BlogPost } from "@/lib/content/types";

/**
 * Commercial guide — the shop with no front door.
 *
 * A split recirculates air inside a boundary. When the boundary is the street,
 * the machine is being asked to cool a room that has no wall on one side, and
 * the honest answer is a target, not a promise.
 */
const post: BlogPost = {
  slug: "open-front-shop-aircond",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "An open shopfront and a split unit: what it can hold, and what it cannot",
    ms: "Kedai terbuka dan unit split: apa yang ia boleh tahan, dan apa yang tidak",
    zh: "敞开式店面和分体机：它守得住什么，守不住什么",
  },
  excerpt: {
    en: "A split recirculates air inside four walls. Remove one wall and the target stops being 24 °C and becomes \"cooler than the five-foot way\" — and a bigger unit is not the fix.",
    ms: "Split mengedarkan udara di dalam empat dinding. Buang satu dinding dan sasarannya berhenti menjadi 24 °C dan menjadi \"lebih sejuk daripada kaki lima\" — dan unit lebih besar bukan penyelesaiannya.",
    zh: "分体机在四面墙里面循环空气。少了一面墙，目标就不再是 24 °C，而是「比五脚基凉」—— 而换一台更大的机器不是解法。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/open-front-shop-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A Malaysian shophouse shopfront open to the five-foot way with goods displayed at the entrance, a ceiling cassette air-conditioner visible above the counter inside",
      ms: "Muka kedai rumah kedai Malaysia terbuka ke kaki lima dengan barangan dipamerkan di pintu masuk, penghawa dingin cassette siling kelihatan di atas kaunter di dalam",
      zh: "马来西亚店屋店面敞开对着五脚基，入口摆着货品，里面柜台上方可以看到天花机",
    },
  },
  body: {
    en: [
      {
        heading: "The unit has no idea the front is open",
        paragraphs: [
          "A split or cassette takes air from the space it is in and returns it, cooled, to the same space. It has no concept of a boundary — it simply keeps running while the return air is warmer than the setpoint.",
          "In a closed room that works, because the room holds the cold air. In a shopfront open to the five-foot way, the cold air spills out at the bottom of the opening and warm street air comes in at the top, driven by the temperature difference itself. The machine is cooling a room with a hole in it, and the hole is the size of the shop.",
          "That is why the same 2.0 HP unit that freezes a bedroom cannot make an open shopfront comfortable, and why the honest conversation is about what temperature is achievable rather than whether the unit is broken.",
        ],
      },
      {
        heading: "What a split can still do in that shop",
        paragraphs: [
          "It can make the space measurably cooler than the street, and it can make the area behind the counter — the part furthest from the opening — genuinely comfortable. That is a real, sellable result, and it is what most small Malaysian shops actually need.",
          "It can hold a temperature in a defined zone: a back room, a fitting area, a stock room, a seating section behind a glass partition. Zoning is the fix that works, and it is a layout decision rather than a machine decision.",
          "It can keep staff comfortable even when the front is losing cold air, because the unit's throw aimed across the working area is more effective than a larger unit blowing into the opening. Where the louvres point matters more here than anywhere else.",
        ],
        table: {
          head: ["Shopfront situation", "What to expect from a split", "What to do"],
          rows: [
            ["Fully open front, no door, no curtain", "A few degrees below the street at the back, little effect at the front", "Accept it; aim the throw at the working zone, not the opening"],
            ["Open front with a glass door kept shut in the heat", "A usable room; the door is doing most of the work", "Keep the door closed when the unit runs; it is cheaper than a bigger unit"],
            ["Glass partition or vestibule", "Close to a normal room", "Zone the unit inside the partition, not outside it"],
            ["Counter at the back, goods at the front", "Comfortable staff, warm display area", "One unit over the counter; do not expect it to cool the display"],
            ["Open at both ends (a walk-through)", "Very little cooling anywhere", "A physical barrier first; a machine cannot hold a corridor"],
          ],
        },
      },
      {
        heading: "Why a bigger unit is usually the wrong answer",
        paragraphs: [
          "Doubling the capacity doubles the cold air leaving through the opening. The shop is a little cooler and the electricity bill is a lot higher, and the compressor now runs continuously at full output, which is the condition that shortens its life most.",
          "Worse, an over-sized unit in a humid space cools the air without removing much water. The shop feels chilly and clammy at once, the floor stays damp, and the goods near the unit get condensation on them — a complaint we hear more often than \"not cold enough\".",
          "The honest options are physical: a door, a curtain of air from a separate trade, a glass partition, or accepting a zoned target. We install and service air-conditioners; we do not sell air curtains, and a shop that needs one needs it from somebody who does.",
        ],
      },
      {
        heading: "Sizing for a shop, not for a bedroom",
        paragraphs: [
          "Capacity is chosen from the load, and an open front adds a load that has nothing to do with floor area: every square metre of opening is a door left ajar, all day, in 32 °C air. A rule of thumb based on floor area will under-size the machine every time in this situation.",
          "That is why a shop is quoted after a look rather than over the phone. The questions are how much of the front is open, which way it faces, whether there is a shutter or a glass door, how many people are inside, and what equipment — a chiller cabinet or a coffee machine is a load of its own.",
          "For a shophouse the calculation often lands on a cassette or two rather than one wall unit, because the throw is better across a wide space and the ceiling usually allows it. Cassette installation is a published row: RM 390/450/520/580/650 by band, and servicing is the cassette schedule at RM 190/230/270/320/370 for a wash.",
        ],
      },
      {
        heading: "Keeping it alive in that duty",
        paragraphs: [
          "A shop unit runs twelve hours a day, often seven days, with a front that is open for most of it. That is several times the duty cycle of a bedroom unit, and the maintenance cadence has to match: a wash every three to four months is realistic for a shopfront, and a service monthly.",
          "For businesses the published contract rows are Annual Maintenance at RM 1,299 and RM 2,199 for offices, and RM 3,999 for commercial — the commercial row exists precisely because a shopfront unit is worked harder than an office unit of the same size.",
          "What we will not do is sell a contract that promises a temperature. A maintenance contract keeps the machine efficient and working; it cannot close the front of the shop, and any vendor who implies otherwise is selling a promise the physics does not support.",
        ],
      },
    ],
    ms: [
      {
        heading: "Unit tidak tahu bahagian depannya terbuka",
        paragraphs: [
          "Split atau cassette mengambil udara dari ruang ia berada dan mengembalikannya, disejukkan, ke ruang yang sama. Ia tiada tanggapan tentang sempadan — ia hanya terus berjalan selagi udara masuk lebih hangat daripada titik set.",
          "Dalam bilik tertutup itu berkesan, kerana bilik menahan udara sejuk. Dalam kedai terbuka ke kaki lima, udara sejuk tumpah keluar di bahagian bawah bukaan dan udara jalan yang hangat masuk di bahagian atas, didorong oleh perbezaan suhu itu sendiri. Mesin sedang menyejukkan bilik yang berlubang, dan lubangnya sebesar kedai.",
          "Sebab itulah unit 2.0 HP yang sama yang membekukan bilik tidur tidak boleh menjadikan kedai terbuka selesa, dan sebabnya perbualan jujur ialah tentang suhu apa yang boleh dicapai dan bukan sama ada unit itu rosak.",
        ],
      },
      {
        heading: "Apa yang split masih boleh lakukan di kedai itu",
        paragraphs: [
          "Ia boleh menjadikan ruang itu lebih sejuk secara terukur daripada jalan, dan ia boleh menjadikan kawasan di belakang kaunter — bahagian paling jauh dari bukaan — benar-benar selesa. Itu hasil sebenar yang boleh dijual, dan itulah yang kebanyakan kedai kecil Malaysia perlukan.",
          "Ia boleh menahan suhu dalam zon tertentu: bilik belakang, ruang mencuba, stor, bahagian tempat duduk di belakang sekatan kaca. Penzonan ialah pembaikan yang berkesan, dan ia keputusan susun atur dan bukan keputusan mesin.",
          "Ia boleh mengekalkan keselesaan kakitangan walaupun bahagian depan kehilangan udara sejuk, kerana tiupan unit yang dihalakan merentasi kawasan kerja lebih berkesan daripada unit lebih besar yang meniup ke arah bukaan. Ke mana louvre menunjuk lebih penting di sini daripada di mana-mana.",
        ],
        table: {
          head: ["Keadaan muka kedai", "Apa yang dijangka daripada split", "Apa perlu dibuat"],
          rows: [
            ["Depan terbuka sepenuhnya, tiada pintu, tiada langsir", "Beberapa darjah di bawah jalan di belakang, sedikit kesan di depan", "Terima; halakan tiupan ke zon kerja, bukan ke bukaan"],
            ["Depan terbuka dengan pintu kaca ditutup pada cuaca panas", "Bilik yang boleh digunakan; pintu melakukan sebahagian besar kerja", "Tutup pintu semasa unit berjalan; ia lebih murah daripada unit lebih besar"],
            ["Sekatan kaca atau ruang singgah", "Hampir seperti bilik biasa", "Zonkan unit di dalam sekatan, bukan di luarnya"],
            ["Kaunter di belakang, barangan di depan", "Kakitangan selesa, kawasan pameran hangat", "Satu unit di atas kaunter; jangan harap ia menyejukkan pameran"],
            ["Terbuka di kedua-dua hujung (laluan tembus)", "Penyejukan sangat sedikit di mana-mana", "Penghalang fizikal dahulu; mesin tidak boleh menahan koridor"],
          ],
        },
      },
      {
        heading: "Mengapa unit lebih besar biasanya jawapan yang salah",
        paragraphs: [
          "Menggandakan kapasiti menggandakan udara sejuk yang keluar melalui bukaan. Kedai sedikit lebih sejuk dan bil elektrik jauh lebih tinggi, dan kompressor kini berjalan berterusan pada output penuh, iaitu keadaan yang paling memendekkan hayatnya.",
          "Lebih teruk, unit terlebih besar dalam ruang lembap menyejukkan udara tanpa membuang banyak air. Kedai terasa dingin dan melekit serentak, lantai kekal lembap, dan barangan dekat unit mendapat kondensasi — aduan yang lebih kerap kami dengar daripada \"tidak cukup sejuk\".",
          "Pilihan jujurnya bersifat fizikal: pintu, langsir udara daripada bidang lain, sekatan kaca, atau menerima sasaran berzon. Kami memasang dan menyervis penghawa dingin; kami tidak menjual langsir udara, dan kedai yang perlukannya perlu mendapatkannya daripada pihak yang menjualnya.",
        ],
      },
      {
        heading: "Memilih saiz untuk kedai, bukan bilik tidur",
        paragraphs: [
          "Kapasiti dipilih daripada beban, dan depan yang terbuka menambah beban yang tiada kaitan dengan luas lantai: setiap meter persegi bukaan ialah pintu yang ternganga, sepanjang hari, dalam udara 32 °C. Petua luas lantai akan mensaiz mesin kurang setiap kali dalam keadaan ini.",
          "Sebab itulah kedai disebut harga selepas dilihat dan bukan melalui telefon. Soalannya berapa banyak depan yang terbuka, menghadap mana, ada shutter atau pintu kaca, berapa orang di dalam, dan peralatan apa — peti sejuk pamer atau mesin kopi ialah beban tersendiri.",
          "Untuk rumah kedai kiraannya sering berakhir dengan satu dua cassette dan bukan satu unit dinding, kerana tiupannya lebih baik merentasi ruang lebar dan silingnya biasanya membenarkan. Pemasangan cassette ialah baris terbitan: RM 390/450/520/580/650 mengikut jalur, dan servisnya jadual cassette pada RM 190/230/270/320/370 untuk cucian.",
        ],
      },
      {
        heading: "Menjaganya hidup dalam tugas itu",
        paragraphs: [
          "Unit kedai berjalan dua belas jam sehari, sering tujuh hari, dengan depan terbuka sebahagian besar masa itu. Itu beberapa kali kitaran tugas unit bilik tidur, dan irama penyelenggaraan mesti sepadan: cucian setiap tiga empat bulan realistik untuk muka kedai, dan servis bulanan.",
          "Bagi perniagaan, baris kontrak terbitan ialah Penyelenggaraan Tahunan RM 1,299 dan RM 2,199 untuk pejabat, dan RM 3,999 untuk komersial — baris komersial wujud kerana unit muka kedai bekerja lebih keras daripada unit pejabat yang sama saiz.",
          "Apa yang kami tidak akan lakukan ialah menjual kontrak yang menjanjikan suhu. Kontrak penyelenggaraan memastikan mesin cekap dan berfungsi; ia tidak boleh menutup depan kedai, dan mana-mana penjual yang mengimplikasikan sebaliknya menjual janji yang tidak disokong fizik.",
        ],
      },
    ],
    zh: [
      {
        heading: "机器不知道前面是敞开的",
        paragraphs: [
          "分体机或者天花机从它所在的空间取风、冷却、再送回同一个空间。它没有「边界」这个概念 —— 它只是回风比设定温度热，就一直跑。",
          "关着门的房间这样是可以的，因为房间留得住冷气。敞开对着五脚基的店面，冷气从开口下沿往外淌，街上的热空气从上沿进来，推动它的就是温差本身。机器在给一个有洞的房间降温，而那个洞有整间店那么大。",
          "这就是为什么同一台能把卧室吹冷的 2.0 匹，撑不住一个敞开店面；也是为什么诚实的对话是「能到多少度」，而不是「机器是不是坏了」。",
        ],
      },
      {
        heading: "那种店里，分体机还能做什么",
        paragraphs: [
          "它能让空间比街上明显凉一些，也能让柜台后面 —— 离开口最远的那一块 —— 真的舒服。这是一个真实、可以卖的结果，而多数马来西亚小店要的就是这个。",
          "它能把温度守在一个划定的区里：后房、试衣区、货仓、玻璃隔断后面的座位区。分区才是有效的解法，而分区是布局决定，不是机器决定。",
          "它能让员工舒服，即使前面在漏冷气 —— 因为把风打向工作区，比换一台更大的机器往开口里吹有效得多。导风板朝哪儿，在这里比在任何别的地方都重要。",
        ],
        table: {
          head: ["店面情况", "分体机能指望什么", "该怎么做"],
          rows: [
            ["完全敞开、没门没帘", "后面比街上低几度，前面几乎没效果", "接受它；风打向工作区，不打向开口"],
            ["敞开但热天关玻璃门", "能用的房间；门干了大部分活", "开机时把门关着；比换大机器便宜"],
            ["玻璃隔断或者门斗", "接近普通房间", "机器装在隔断里面，不是外面"],
            ["柜台在后、货在前", "员工舒服，展示区热", "柜台上方一台；别指望它给展示区降温"],
            ["两头都敞开（穿堂）", "哪里都降不了多少", "先做物理隔断；机器守不住一条通道"],
          ],
        },
      },
      {
        heading: "为什么换大机器通常是错答案",
        paragraphs: [
          "匹数翻倍，从开口漏出去的冷气也翻倍。店里凉一点，电费高很多，而压缩机现在全输出连续跑 —— 那正是最缩短它寿命的工况。",
          "更糟的是，潮湿空间里过大的机器只降温、不怎么除水。店里同时觉得冷和黏，地面一直是潮的，机器附近的货还结露 —— 这个抱怨我们听到的次数比「不够冷」多。",
          "诚实的选项都是物理上的：一道门、一道空气幕（那是另一个行当）、一片玻璃隔断，或者接受一个分区的目标。我们装空调、修空调；我们不卖空气幕，需要空气幕的店，得找卖空气幕的人。",
        ],
      },
      {
        heading: "按店配，不按卧室配",
        paragraphs: [
          "匹数按负荷选，而敞开的店面带来一份跟地面积无关的负荷：每一平方米的开口，就是一扇大开的门，开一整天，外面是 32 °C。按地面积套公式，在这种情况下每一次都会配小。",
          "所以店铺是看了现场才报价，而不是电话里报。要问的是：前面敞开多少、朝哪边、有没有卷闸或者玻璃门、里面几个人、有什么设备 —— 一台冷藏展示柜或者咖啡机本身就是一份负荷。",
          "店屋的算法常常落在「一两台天花机」而不是一台壁挂，因为宽空间里天花机的射程更好，而天花板通常也允许。天花机安装是公布价：按档位 RM 390/450/520/580/650；清洗按天花机的档位 RM 190/230/270/320/370。",
        ],
      },
      {
        heading: "在这种工况下让它活得久",
        paragraphs: [
          "店铺机器一天跑十二小时、常常一周七天，而且大部分时间前面是敞的。那是卧室机好几倍的工作量，保养节奏必须跟上：店面每三到四个月一次清洗是现实的，保养则每月一次。",
          "对生意来说，公布的年保价目是办公室 RM 1,299 和 RM 2,199，商用 RM 3,999 —— 商用这一档存在，正是因为店面机器比同匹数的办公室机器干得狠。",
          "我们不会卖的，是一份承诺温度的合同。保养合同保证机器效率、保证它能转；它关不上店门，任何暗示它能做到的供应商，卖的是物理撑不住的承诺。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can a split cool a shop with no front door?",
        answer:
          "It can make the space cooler than the street and keep the counter area comfortable. It cannot hold a temperature in a space open to the five-foot way, because the cold air leaves through the opening.",
      },
      {
        question: "Will a bigger unit fix it?",
        answer:
          "No. Double the capacity and you double the cold air leaving, while the bill rises and the compressor runs flat out. A door, a partition or a zoned target is the honest fix.",
      },
      {
        question: "Why does the shop feel cold and damp at once?",
        answer:
          "Because an over-sized unit in a humid space cools the air without removing much water. The coils run too briefly to dehumidify properly, so the room feels chilly and clammy together.",
      },
      {
        question: "How often does a shopfront unit need servicing?",
        answer:
          "Considerably more often than a bedroom unit — a wash every three to four months and a service monthly is realistic for a unit running twelve hours a day with the front open.",
      },
      {
        question: "Do you install air curtains?",
        answer:
          "No. That is a separate trade and there is no row for it on our price list. We install and service the air-conditioner; the curtain at the door has to come from somebody who supplies them.",
      },
    ],
    ms: [
      {
        question: "Bolehkah split menyejukkan kedai tanpa pintu depan?",
        answer:
          "Ia boleh menjadikan ruang lebih sejuk daripada jalan dan mengekalkan kawasan kaunter selesa. Ia tidak boleh menahan suhu dalam ruang terbuka ke kaki lima, kerana udara sejuk keluar melalui bukaan.",
      },
      {
        question: "Adakah unit lebih besar akan membaikinya?",
        answer:
          "Tidak. Gandakan kapasiti dan anda menggandakan udara sejuk yang keluar, sementara bil naik dan kompressor berjalan penuh. Pintu, sekatan atau sasaran berzon ialah pembaikan yang jujur.",
      },
      {
        question: "Mengapa kedai terasa sejuk dan lembap serentak?",
        answer:
          "Kerana unit terlebih besar dalam ruang lembap menyejukkan udara tanpa membuang banyak air. Gegelung berjalan terlalu sebentar untuk menyahlembap dengan betul, jadi bilik terasa dingin dan melekit bersama.",
      },
      {
        question: "Berapa kerap unit muka kedai perlu diservis?",
        answer:
          "Jauh lebih kerap daripada unit bilik tidur — cucian setiap tiga empat bulan dan servis bulanan adalah realistik untuk unit yang berjalan dua belas jam sehari dengan depan terbuka.",
      },
      {
        question: "Adakah anda memasang langsir udara?",
        answer:
          "Tidak. Itu bidang berasingan dan tiada baris untuknya dalam senarai harga kami. Kami memasang dan menyervis penghawa dingin; langsir di pintu perlu datang daripada pihak yang membekalkannya.",
      },
    ],
    zh: [
      {
        question: "没有前门的分体机能给店里降温吗？",
        answer:
          "它能让空间比街上凉、让柜台区舒服。敞开对着五脚基的空间，它守不住温度，因为冷气从开口走掉了。",
      },
      {
        question: "换大一点的机器能解决吗？",
        answer:
          "不能。匹数翻倍，漏出去的冷气也翻倍，电费涨、压缩机全速跑。门、隔断，或者一个分区的目标，才是诚实的解法。",
      },
      {
        question: "店里为什么同时觉得冷和潮？",
        answer:
          "潮湿空间里过大的机器只降温、除水很少。盘管运行的时间太短，除湿不够，所以房间同时觉得凉和黏。",
      },
      {
        question: "店面机器多久保养一次？",
        answer:
          "比卧室机勤很多 —— 一天跑十二小时、前面还敞着，每三到四个月清洗一次、每月保养一次是现实的。",
      },
      {
        question: "你们装空气幕吗？",
        answer:
          "不装。那是另一个行当，价目上也没有这一行。我们装空调、修空调；门口的空气幕得找供应它的人。",
      },
    ],
  },
  related: {
    services: ["commercial", "installation"],
    problems: ["notCooling", "highBill"],
    posts: ["commercial-vs-residential-aircond-service", "bulk-aircond-servicing-malaysia", "shoplot-office-aircond-installation"],
  },
};

export default post;
