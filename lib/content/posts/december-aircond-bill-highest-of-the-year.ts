import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 5 of 8 — year-end / December.
 *
 * Not another "how to save electricity" post — the site has one. This one is
 * about why that particular bill is the highest of the twelve, and what in the
 * last two weeks of December is worth doing about it.
 */
const post: BlogPost = {
  slug: "december-aircond-bill-highest-of-the-year",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Why the December bill is the highest of the year, and the one job that changes it",
    ms: "Mengapa bil Disember paling tinggi dalam setahun, dan satu kerja yang mengubahnya",
    zh: "为什么十二月的账单是全年最高的，以及唯一真正改变它的那件事",
  },
  excerpt: {
    en: "School holidays, visiting family, and a condenser that has spent eleven months collecting dust. Three of the four causes are free to fix; the fourth is a wash.",
    ms: "Cuti sekolah, keluarga berkunjung, dan kondenser yang menghabiskan sebelas bulan mengumpul habuk. Tiga daripada empat puncanya percuma untuk diperbaiki; yang keempat ialah cucian.",
    zh: "学校假期、来访的家人，还有一片收了十一个月灰尘的冷凝器。四个成因里有三个不用花钱；第四个是一次清洗。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/december-aircond-bill-highest-of-the-year.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An electricity bill on a dining table beside an air-cond remote, with a Christmas tree and suitcases blurred in the background",
      ms: "Bil elektrik di atas meja makan di sebelah alat kawalan aircond, dengan pokok Krismas dan beg pakaian kabur di latar belakang",
      zh: "餐桌上一张电费单和冷气遥控器，背景是虚化的圣诞树和行李箱",
    },
  },
  body: {
    en: [
      {
        heading: "Four causes, only one of which is the unit's fault",
        paragraphs: [
          "The last two weeks of December are school holidays in every state, Christmas is in the middle of them, and New Year follows a week later. Three things happen at once: the unit runs more hours, the house has more people in it, and the outdoor unit is asked to reject heat in the wettest month of the year.",
          "There is a fourth cause, and it is the one nobody thinks about in December: the condenser has spent eleven months pulling in dust. A coated condenser raises the head pressure, and higher head pressure means more current for the same amount of cooling. That is a fault you cannot hear and cannot see from inside the room.",
        ],
      },
      {
        heading: "The free part: hours and setpoint",
        paragraphs: [
          "The single largest change in a December bill is not efficiency, it is hours. A unit that runs from 2pm to midnight while the family is at home, plus a guest room running all night, is simply more machine-hours than November.",
          "The second is setpoint. Every degree below 24°C keeps the compressor running longer without making the room cooler any faster. 24°C with a ceiling fan is comfortable in this climate and is the cheapest thing you can do in the last week of December.",
          "The third is discipline about doors. A unit fighting an open balcony door and a hot corridor will not reach setpoint, and a unit that never reaches setpoint never gets to idle. This is where the guests matter: it is not that they consume more cooling, it is that the door stays open.",
        ],
      },
      {
        heading: "The part you cannot see: the condenser",
        paragraphs: [
          "The indoor filter gets washed because it is visible and easy. The outdoor coil gets nothing, for years, because it is outside and nobody looks at it.",
          "Look at it this week. If the fins are grey rather than a dull silver, and a finger wiped across them leaves a line, the condenser is carrying a year of dust. In December that matters more than in June, because the air it is trying to reject heat into is already humid and the unit is running longer.",
          "Cleaning it is not a DIY job with a pressure washer — a jet bends the fins and makes the problem permanent. It is done during a service, from the front, at low pressure, with the power off.",
        ],
      },
      {
        heading: "What the last week of December is actually good for",
        paragraphs: [
          "If you do one thing in the last week of December, make it a booking for January. The rest of this list takes an afternoon.",
        ],
        bullets: [
          "Booking January's wash now. The first week of January is the calm before the Chinese New Year rush, and it is the last easy slot until March.",
          "A filter wash on every unit in the house, including the ones in rooms that will be full this week and empty again in January.",
          "A test run on the guest room unit, one hour, before anyone sleeps in there — the same check that saves a night in February saves one this week too.",
          "Wiping the outdoor unit's front grille with a cloth, to see whether it needs the service booked above.",
        ],
      },
      {
        heading: "The costs, if you are deciding what to book",
        paragraphs: [
          "A basic service — filter, blower, drain, and the outdoor grille — is RM 120 for a 1.0–1.5 HP wall unit, RM 140 at 2.0–2.5 HP and RM 170 at 3.0–3.5 HP. A chemical wash, which is what a coated coil needs, is RM 160, RM 210 and RM 250.",
          "If the bill is high and the unit is also slow to cool, book the diagnostic visit instead: RM 120, absorbed into the repair if it is fixed on the same visit. A gas top-up is RM 3 per PSI for R32 and R410A, RM 2.50 for R22, and it is worth saying that a top-up is a repair for a leak, not a treatment for a high bill.",
        ],
        table: {
          head: ["Job", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Basic service, wall unit", "RM 120", "RM 140", "RM 170"],
            ["Chemical wash, wall unit", "RM 160", "RM 210", "RM 250"],
            ["Diagnostic visit, absorbed into a same-visit repair", "RM 120", "RM 120", "RM 120"],
            ["Gas top-up, R32 / R410A per PSI", "RM 3", "RM 3", "RM 3"],
            ["Gas top-up, R22 per PSI", "RM 2.50", "RM 2.50", "RM 2.50"],
          ],
        },
      },
      {
        heading: "What not to do in December",
        paragraphs: [
          "Do not buy a new unit because the bill went up. The bill went up because the house was full for two weeks; that is a behaviour change, not a hardware failure. A unit replaced in a panic in December is a unit replaced before anyone has checked whether a RM 160 wash explains the difference.",
          "Do not top up gas to \"improve cooling\" on a system that is not short of gas. If the pressure is right, the extra refrigerant does nothing except raise the pressure in a system that was already correct.",
          "And do not skip the outdoor unit. In a year where the indoor units were all washed and the bill still rose, the condenser is the first place to look, and the cheapest thing to fix while someone is already there.",
        ],
      },
    ],
    ms: [
      {
        heading: "Empat punca, hanya satu yang salah unit",
        paragraphs: [
          "Dua minggu terakhir Disember ialah cuti sekolah di setiap negeri, Krismas di tengahnya, dan Tahun Baru seminggu kemudian. Tiga perkara berlaku serentak: unit berjalan lebih banyak jam, rumah ada lebih ramai orang, dan unit luar diminta membuang haba pada bulan paling basah dalam setahun.",
          "Ada punca keempat, dan itulah yang tiada siapa fikirkan pada Disember: kondenser telah menghabiskan sebelas bulan menyedut habuk. Kondenser bersalut menaikkan tekanan kepala, dan tekanan kepala lebih tinggi bermakna arus lebih tinggi untuk jumlah penyejukan yang sama. Itu kerosakan yang tidak boleh didengar dan tidak boleh dilihat dari dalam bilik.",
        ],
      },
      {
        heading: "Bahagian percuma: jam dan suhu",
        paragraphs: [
          "Perubahan terbesar dalam bil Disember bukan kecekapan, tetapi jam. Unit yang berjalan dari 2 petang hingga tengah malam ketika keluarga di rumah, ditambah bilik tetamu yang berjalan sepanjang malam, sememangnya lebih banyak jam mesin daripada November.",
          "Kedua ialah suhu tetapan. Setiap darjah di bawah 24°C membuatkan kompressor berjalan lebih lama tanpa menyejukkan bilik lebih cepat. 24°C dengan kipas siling selesa dalam iklim ini dan itulah perkara paling murah yang boleh anda lakukan pada minggu terakhir Disember.",
          "Ketiga ialah disiplin pintu. Unit yang bertarung dengan pintu balkoni terbuka dan koridor panas tidak akan mencapai suhu tetapan, dan unit yang tidak pernah mencapai suhu tetapan tidak pernah berehat. Di sinilah tetamu memberi kesan: bukan mereka menggunakan lebih banyak penyejukan, tetapi pintu kekal terbuka.",
        ],
      },
      {
        heading: "Bahagian yang tidak kelihatan: kondenser",
        paragraphs: [
          "Penapis dalaman dicuci kerana ia kelihatan dan mudah. Gegelung luar tidak mendapat apa-apa, selama bertahun-tahun, kerana ia di luar dan tiada siapa memandangnya.",
          "Pandang minggu ini. Jika sirip kelabu dan bukan perak kusam, dan sapuan jari meninggalkan garis, kondenser membawa setahun habuk. Pada Disember itu lebih penting daripada Jun, kerana udara yang cuba dibuang habanya sudah lembap dan unit berjalan lebih lama.",
          "Membersihkannya bukan kerja DIY dengan pencuci tekanan — jet membengkokkan sirip dan menjadikan masalah itu kekal. Ia dibuat semasa servis, dari hadapan, pada tekanan rendah, dengan kuasa dimatikan.",
        ],
      },
      {
        heading: "Untuk apa minggu terakhir Disember sebenarnya berguna",
        paragraphs: [
          "Jika anda hanya buat satu perkara pada minggu terakhir Disember, jadikan ia tempahan untuk Januari. Selebihnya dalam senarai ini mengambil masa satu petang.",
        ],
        bullets: [
          "Menempah cucian Januari sekarang. Minggu pertama Januari ialah ketenangan sebelum kesibukan Tahun Baru Cina, dan ia slot mudah yang terakhir sehingga Mac.",
          "Cuci penapis setiap unit dalam rumah, termasuk yang di bilik yang akan penuh minggu ini dan kosong semula pada Januari.",
          "Uji unit bilik tetamu selama sejam sebelum sesiapa tidur di situ — pemeriksaan yang menyelamatkan satu malam pada Februari juga menyelamatkan satu malam minggu ini.",
          "Sapu gril hadapan unit luar dengan kain, untuk melihat sama ada ia memerlukan servis yang ditempah di atas.",
        ],
      },
      {
        heading: "Kosnya, jika anda sedang memutuskan apa untuk ditempah",
        paragraphs: [
          "Servis biasa — penapis, blower, saliran dan gril luar — ialah RM 120 untuk unit dinding 1.0–1.5 HP, RM 140 pada 2.0–2.5 HP dan RM 170 pada 3.0–3.5 HP. Cucian kimia, yang diperlukan gegelung bersalut, ialah RM 160, RM 210 dan RM 250.",
          "Jika bil tinggi dan unit juga lambat sejuk, tempah lawatan diagnostik: RM 120, diserap ke pembaikan jika dibaiki pada lawatan yang sama. Tambahan gas ialah RM 3 per PSI untuk R32 dan R410A, RM 2.50 untuk R22, dan wajar dinyatakan bahawa tambahan gas ialah pembaikan untuk kebocoran, bukan rawatan untuk bil tinggi.",
        ],
        table: {
          head: ["Kerja", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Servis biasa, unit dinding", "RM 120", "RM 140", "RM 170"],
            ["Cuci kimia, unit dinding", "RM 160", "RM 210", "RM 250"],
            ["Lawatan diagnostik, diserap ke pembaikan lawatan sama", "RM 120", "RM 120", "RM 120"],
            ["Tambahan gas, R32 / R410A per PSI", "RM 3", "RM 3", "RM 3"],
            ["Tambahan gas, R22 per PSI", "RM 2.50", "RM 2.50", "RM 2.50"],
          ],
        },
      },
      {
        heading: "Apa yang tidak patut dibuat pada Disember",
        paragraphs: [
          "Jangan beli unit baharu kerana bil naik. Bil naik kerana rumah penuh selama dua minggu; itu perubahan tingkah laku, bukan kerosakan perkakasan. Unit yang diganti secara panik pada Disember ialah unit yang diganti sebelum sesiapa memeriksa sama ada cucian RM 160 menjelaskan perbezaannya.",
          "Jangan tambah gas untuk \"memperbaiki penyejukan\" pada sistem yang tidak kekurangan gas. Jika tekanannya betul, refrigeran tambahan tidak berbuat apa-apa melainkan menaikkan tekanan dalam sistem yang sudah betul.",
          "Dan jangan abaikan unit luar. Pada tahun di mana semua unit dalaman telah dicuci dan bil tetap naik, kondenser ialah tempat pertama untuk dilihat, dan perkara paling murah untuk diperbaiki semasa seseorang sudahpun berada di situ.",
        ],
      },
    ],
    zh: [
      {
        heading: "四个成因里，只有一个是机器的错",
        paragraphs: [
          "十二月最后两周，每个州属都在放学校假期，圣诞节夹在中间，一周后又是新年。三件事同时发生：机器开的时间更长、屋里人更多、室外机要在全年最湿的月份里排热。",
          "还有第四个成因，而这个十二月没人会想到：冷凝器已经吸了十一个月的灰。冷凝器有了涂层，排气压力就上去，而压力上去意味着同样的冷量要更多电流。这是一种听不见、在房间里也看不见的故障。",
        ],
      },
      {
        heading: "不用花钱的那部分：时长与设定温度",
        paragraphs: [
          "十二月账单里最大的变化不是效率，是时长。机器从下午两点开到半夜、客房整晚开着 —— 机器小时就是比十一月多。",
          "第二是设定温度。每往下调一度，压缩机就多跑一段时间，房间却不会更快冷。这个气候里 24°C 加吊扇是舒服的，也是十二月最后一周最便宜的调整。",
          "第三是门。机器一边跟敞开的阳台门和热走廊较劲，就一边永远到不了设定温度；到不了设定温度，它就永远等不到可以歇下来的那一刻。客人的影响就在这里：不是他们用掉更多冷量，是门一直开着。",
        ],
      },
      {
        heading: "看不见的那部分：冷凝器",
        paragraphs: [
          "室内的滤网会被洗，因为它看得见、又好拆。室外那片盘管几年都没人碰，因为它在外面，没人看它。",
          "这一周去看一眼。如果翅片是灰的、不是暗银色，手指一抹会留下一条线，那冷凝器就在带着一年的灰。十二月比六月更在乎这件事，因为它要排进去的空气本来就潮湿，而机器开的时间更长。",
          "清洗它不是拿高压水枪自己冲 —— 水柱会把翅片打弯，问题就永久了。这是保养时做的：从正面、低压、断电。",
        ],
      },
      {
        heading: "十二月最后一周真正适合做的事",
        paragraphs: [
          "十二月最后一周如果只做一件事，就把它做成「一月的一个预约」。清单上其余的，一个下午就能做完。",
        ],
        bullets: [
          "现在就把一月的清洗订下来。一月第一周是农历新年忙季之前的安静期，也是到三月之前最后一个好排的档期。",
          "把全屋每一台机器的滤网都洗一遍，包括那些这周会住满、一月又空掉的房间。",
          "客房机提前试机一个小时，在有人进去睡之前 —— 二月能省掉一个晚上的那个检查，这周同样能省。",
          "用布擦一下室外机正面的格栅，看看要不要顺手把上面那次保养订了。",
        ],
      },
      {
        heading: "如果您正在决定订什么，价钱是这样",
        paragraphs: [
          "普通保养 —— 滤网、风轮、排水、室外格栅 —— 壁挂机 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 140、3.0–3.5 匹 RM 170。而冷凝器有涂层时需要的是化学清洗：RM 160、RM 210、RM 250。",
          "如果账单高、机器又难冷，请约检查上门：RM 120，当天修好就并入维修费。R32 与 R410A 加气每 PSI RM 3，R22 每 PSI RM 2.50 —— 也说清楚：加气是补漏的维修，不是治高账单的方法。",
        ],
        table: {
          head: ["工程", "1.0–1.5 匹", "2.0–2.5 匹", "3.0–3.5 匹"],
          rows: [
            ["壁挂机普通保养", "RM 120", "RM 140", "RM 170"],
            ["壁挂机化学清洗", "RM 160", "RM 210", "RM 250"],
            ["检查上门，当天修好即并入维修费", "RM 120", "RM 120", "RM 120"],
            ["加气，R32 / R410A 每 PSI", "RM 3", "RM 3", "RM 3"],
            ["加气，R22 每 PSI", "RM 2.50", "RM 2.50", "RM 2.50"],
          ],
        },
      },
      {
        heading: "十二月不该做的事",
        paragraphs: [
          "不要因为账单涨了就换机器。账单涨，是因为家里满了两周；那是行为变了，不是硬件坏了。十二月慌着换掉的机器，往往是在还没人试过「一次 RM 160 的清洗能不能解释这个差额」之前就换掉的。",
          "不要在系统不缺气的时候以「提升制冷」为理由加气。压力本来就对的系统，多加冷媒只会让压力变高。",
          "也别跳过室外机。室内机全洗过、账单还是涨的那一年，第一个该看的地方就是冷凝器，而且它也是「人都已经来了」时最便宜的修法。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why is my bill higher in December when the weather is cooler?",
        answer:
          "Hours and people, not temperature. School holidays, Christmas and New Year mean the unit runs longer and the door opens more. A coated outdoor condenser adds to it, because a dirty condenser draws more current for the same cooling.",
      },
      {
        question: "Does a wash really show up on the bill?",
        answer:
          "A blocked indoor coil and a coated condenser both make the unit work harder for the same result, so yes, but slowly — it is a change you see over a month, not a switch. The larger December jumps are almost always hours and setpoint.",
      },
      {
        question: "Should I set 18°C to cool the room faster before guests arrive?",
        answer:
          "No. The unit does not cool faster by being told to try harder; it just never reaches setpoint and never idles. 24°C with a fan is the fastest comfortable result, and it is the cheapest.",
      },
      {
        question: "Is December a good time to book a service, or should I wait for January?",
        answer:
          "Book now for the first week of January. December itself is fine too — the rush starts in the fortnight before Chinese New Year — but the useful thing is to hold a slot before the calendar fills.",
      },
      {
        question: "The bill is high and the room is not cold. Wash or diagnostic?",
        answer:
          "Diagnostic, at RM 120, absorbed into the repair if fixed on the same visit. High bill plus poor cooling can be a dirty coil, a low charge or a failing capacitor, and a wash will not fix the last two.",
      },
    ],
    ms: [
      {
        question: "Mengapa bil saya lebih tinggi pada Disember sedangkan cuaca lebih sejuk?",
        answer:
          "Jam dan orang, bukan suhu. Cuti sekolah, Krismas dan Tahun Baru bermakna unit berjalan lebih lama dan pintu lebih kerap dibuka. Kondenser luar bersalut menambahnya, kerana kondenser kotor menarik arus lebih tinggi untuk penyejukan yang sama.",
      },
      {
        question: "Adakah cucian benar-benar kelihatan pada bil?",
        answer:
          "Gegelung dalaman tersumbat dan kondenser bersalut kedua-duanya membuatkan unit bekerja lebih keras untuk hasil yang sama, jadi ya, tetapi perlahan — ia perubahan yang dilihat sebulan, bukan suis. Lonjakan Disember yang besar hampir selalu jam dan suhu tetapan.",
      },
      {
        question: "Patutkah saya set 18°C supaya bilik cepat sejuk sebelum tetamu tiba?",
        answer:
          "Tidak. Unit tidak menyejuk lebih cepat kerana disuruh berusaha lebih; ia hanya tidak pernah mencapai suhu tetapan dan tidak pernah berehat. 24°C dengan kipas ialah hasil selesa terpantas, dan paling murah.",
      },
      {
        question: "Adakah Disember masa yang baik untuk tempah servis, atau tunggu Januari?",
        answer:
          "Tempah sekarang untuk minggu pertama Januari. Disember sendiri juga tidak mengapa — kesibukan bermula dua minggu sebelum Tahun Baru Cina — tetapi yang berguna ialah memegang slot sebelum kalendar penuh.",
      },
      {
        question: "Bil tinggi dan bilik tidak sejuk. Cucian atau diagnostik?",
        answer:
          "Diagnostik, pada RM 120, diserap ke pembaikan jika dibaiki pada lawatan yang sama. Bil tinggi dengan penyejukan lemah boleh jadi gegelung kotor, cas rendah atau kapasitor yang hampir rosak, dan cucian tidak membaiki dua yang terakhir.",
      },
    ],
    zh: [
      {
        question: "天气明明比较凉，为什么十二月账单更高？",
        answer:
          "是时长和人，不是气温。学校假期、圣诞与新年意味着机器开得更久、门开得更频。室外冷凝器有涂层会再加一层，因为脏冷凝器要更多电流才换来同样的冷量。",
      },
      {
        question: "清洗真的会反映在账单上吗？",
        answer:
          "室内盘管堵了、室外冷凝器有涂层，都会让机器为同样的结果更费力，所以会，但很慢 —— 是一个月看出来的变化，不是一个开关。十二月那种大跳升，几乎都是时长和设定温度。",
      },
      {
        question: "客人到之前，先设 18°C 会不会冷得更快？",
        answer:
          "不会。机器不会因为被要求更用力就冷得更快；它只是永远到不了设定温度、也永远不歇。24°C 加风扇是最快也最便宜的舒服结果。",
      },
      {
        question: "十二月适合预约保养，还是等一月？",
        answer:
          "现在订一月第一周。十二月本身也可以 —— 忙季是农历新年前两周才开始 —— 但有意义的是在档期被填满之前先占住一个。",
      },
      {
        question: "账单高、房间又不冷。该清洗还是该检查？",
        answer:
          "该检查，RM 120，当天修好就并入维修费。账单高加制冷差，可能是脏盘管、缺冷媒，或电容快坏；清洗治不了后两个。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["highBill", "notCooling", "weakAirflow"],
    posts: ["reduce-aircond-electricity-bill", "how-often-to-service-aircond", "chinese-new-year-aircond-service-deadline"],
  },
};

export default post;
