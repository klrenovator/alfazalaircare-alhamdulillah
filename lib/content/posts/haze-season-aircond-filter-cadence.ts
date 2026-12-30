import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 8 of 8 — haze season.
 *
 * The angle is cadence, not cleaning technique: during a haze week the filter
 * needs washing every seven to ten days, and the honest limits of what a split
 * unit can do about PM2.5 air have to be said out loud.
 */
const post: BlogPost = {
  slug: "haze-season-aircond-filter-cadence",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Haze season: wash the filter every week, and be honest about what the unit cannot do",
    ms: "Musim jerebu: cuci penapis setiap minggu, dan jujur tentang apa yang unit tidak mampu",
    zh: "烟霾季：滤网每周洗一次，也老实说清机器做不到什么",
  },
  excerpt: {
    en: "A split unit is not an air purifier — its filter stops fibres, not fine particulate. What it does do is stop the coil matting over, and that changes how often it needs attention.",
    ms: "Unit split bukan penulen udara — penapisnya menahan gentian, bukan zarah halus. Apa yang ia lakukan ialah menghalang gegelung daripada bersalut, dan itu mengubah kekerapan ia perlu dijaga.",
    zh: "分体机不是空气净化器 —— 它的滤网挡纤维，不挡细颗粒。它真正做的是别让盘管结毡，而这改变了它需要多久被照顾一次。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/haze-season-aircond-filter-cadence.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A hazy, pale city skyline through a closed window with a grey filter held in the foreground",
      ms: "Latar langit bandar pucat berkabus melalui tingkap tertutup dengan penapis kelabu dipegang di hadapan",
      zh: "隔着关上的窗户是灰白的城市天际线，前景是一只拿着的灰滤网",
    },
  },
  body: {
    en: [
      {
        heading: "Start with what the machine is",
        paragraphs: [
          "A wall-mounted split unit takes air from the room, cools it, and puts it back. It draws no outside air at all. The mesh filter in front of the coil is there to stop dust and fibres reaching the fins, not to clean the air you breathe.",
          "That matters during haze, because the advice \"run the air-cond to filter the haze\" is only half true. The unit will catch the coarse fraction and it will keep the room sealed, which is worth something. It will not stop PM2.5, and it does not ventilate.",
          "So the honest position is: run it with the windows shut while the API is high, expect it to keep the room comfortable rather than clean, and open the room up when the air clears.",
        ],
      },
      {
        heading: "The reading that decides the week",
        paragraphs: [
          "Malaysia's Air Pollutant Index runs 0–50 good, 51–100 moderate, 101–200 unhealthy, 201–300 very unhealthy and above 300 hazardous. The number that changes your behaviour is 100 — below it, windows and normal life; above it, shut the windows and run the unit.",
          "Above 200, the practical advice is not about the air-cond at all: stay indoors, and if you have a HEPA purifier, run that in the room you are actually in, because it does a job the split unit cannot.",
        ],
      },
      {
        heading: "Why the filter cadence changes, and by how much",
        paragraphs: [
          "In ordinary weather a filter wants washing every three to four weeks. In a haze week, wash it every seven to ten days — and the first of those is almost entirely grey water, which is the point.",
          "The reason is not the filter's own health, it is the coil behind it. Once the filter is loaded, the pressure drop rises, airflow falls, and the fine particulate that does get through lands on a damp coil and mats it. Matting is not reversible with water; it needs a chemical wash.",
          "In practice, a bad haze season moves the annual wash forward by two to four months. A unit washed in March and living through a heavy August usually wants the next one in November rather than the following March.",
        ],
        table: {
          head: ["Situation", "Filter", "Chemical wash"],
          rows: [
            ["API under 100, ordinary month", "every 3–4 weeks", "once a year"],
            ["API 101–200 for a week or more", "every 7–10 days", "bring forward 2–3 months"],
            ["API above 200", "every 5–7 days", "bring forward 3–4 months"],
            ["After the air clears", "twice in the first ten days", "if the coil looks felted"],
          ],
        },
      },
      {
        heading: "The second problem: a sealed room",
        paragraphs: [
          "A split unit recirculates, so a room with the windows shut for five days has no fresh air at all. That is why the room feels stale by day three even though the unit is running — carbon dioxide and humidity build up, and the unit is not touching either.",
          "The useful compromise is to air the room for ten minutes at a time when the API dips, usually early morning, and to keep the unit running rather than cycling it. Ten minutes twice a day loses less cooling than it sounds, and it stops the room turning into a damp box.",
          "Damp box is the phrase to remember, because that is what produces the musty smell people blame on the haze itself. It is not the haze; it is a coil and a drain pan that have been wet and unventilated for a week.",
        ],
      },
      {
        heading: "What to do the week the air clears",
        paragraphs: [
          "Wash the filters again — twice in the first ten days, because the first wash removes the load and the second catches what the machine pulled in while it was working hard to keep the room bearable.",
          "Then look at the coil through the open flap with a torch. Light through the fins means it is still passable. A grey, felted surface means the particulate has matted and no rinse will reach it — that is a chemical wash, RM 160 for a 1.0–1.5 HP wall unit, RM 210 at 2.0–2.5 HP, RM 250 at 3.0–3.5 HP.",
          "Hose the outdoor condenser from the front, power off, at low pressure. Haze settles on it too, and a coated condenser is the coil that decides how much current the compressor draws for the rest of the year.",
        ],
      },
      {
        heading: "And what not to buy",
        paragraphs: [
          "Do not buy an ioniser or an ozone generator to \"clean\" the unit. Ozone attacks rubber and wiring, and it does not remove the film on a coil. If the smell is there, the film is there, and it needs water and chemical, not a device.",
          "Do not tape over the unit's intake in the belief that it filters better. It cuts airflow, which is the opposite of what a haze-loaded machine needs.",
          "Do not skip the outdoor unit because it is outside and out of sight. In a haze season it is quietly collecting the same particulate, and it is the cheapest thing to clean while somebody is already there for the indoor coil.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mulakan dengan apa mesin ini sebenarnya",
        paragraphs: [
          "Unit split dinding mengambil udara dari bilik, menyejukkannya, dan memulangkannya. Ia tidak mengambil udara luar sama sekali. Penapis jaringan di hadapan gegelung berfungsi menahan habuk dan gentian daripada sampai ke sirip, bukan membersihkan udara yang anda hirup.",
          "Itu penting semasa jerebu, kerana nasihat \"jalankan aircond untuk menapis jerebu\" hanya separuh benar. Unit akan menangkap pecahan kasar dan ia akan memastikan bilik tertutup, yang ada nilainya. Ia tidak akan menahan PM2.5, dan ia tidak mengudarakan.",
          "Jadi pendirian jujurnya: jalankan dengan tingkap tertutup semasa API tinggi, jangkakan ia menjaga keselesaan bilik dan bukan kebersihan udaranya, dan buka bilik apabila udara pulih.",
        ],
      },
      {
        heading: "Bacaan yang menentukan minggu itu",
        paragraphs: [
          "Indeks Pencemar Udara Malaysia berjalan 0–50 baik, 51–100 sederhana, 101–200 tidak sihat, 201–300 sangat tidak sihat dan melebihi 300 berbahaya. Nombor yang mengubah tingkah laku anda ialah 100 — di bawahnya, tingkap dan kehidupan biasa; di atasnya, tutup tingkap dan jalankan unit.",
          "Melebihi 200, nasihat praktikalnya bukan tentang aircond sama sekali: kekal di dalam, dan jika anda ada penulen HEPA, jalankan di bilik yang anda duduki, kerana ia melakukan kerja yang unit split tidak mampu.",
        ],
      },
      {
        heading: "Mengapa kekerapan penapis berubah, dan berapa banyak",
        paragraphs: [
          "Dalam cuaca biasa penapis perlu dicuci setiap tiga hingga empat minggu. Dalam minggu jerebu, cuci setiap tujuh hingga sepuluh hari — dan yang pertama itu hampir seluruhnya air kelabu, itulah maksudnya.",
          "Sebabnya bukan kesihatan penapis itu sendiri, tetapi gegelung di belakangnya. Setelah penapis sarat, penurunan tekanan naik, aliran udara turun, dan zarah halus yang melepasi akan mendarat pada gegelung lembap dan menyebabkannya bersalut. Salutan tidak boleh dibalikkan dengan air; ia memerlukan cucian kimia.",
          "Dalam praktiknya, musim jerebu teruk memajukan cucian tahunan dua hingga empat bulan. Unit yang dicuci pada Mac dan melalui Ogos yang teruk biasanya mahu cucian seterusnya pada November dan bukan Mac berikutnya.",
        ],
        table: {
          head: ["Keadaan", "Penapis", "Cucian kimia"],
          rows: [
            ["API bawah 100, bulan biasa", "setiap 3–4 minggu", "sekali setahun"],
            ["API 101–200 selama seminggu atau lebih", "setiap 7–10 hari", "majukan 2–3 bulan"],
            ["API melebihi 200", "setiap 5–7 hari", "majukan 3–4 bulan"],
            ["Selepas udara pulih", "dua kali dalam sepuluh hari pertama", "jika gegelung kelihatan berbulu"],
          ],
        },
      },
      {
        heading: "Masalah kedua: bilik tertutup rapat",
        paragraphs: [
          "Unit split mengitar semula, jadi bilik dengan tingkap tertutup selama lima hari tidak mendapat udara segar sama sekali. Sebab itulah bilik terasa basi menjelang hari ketiga walaupun unit berjalan — karbon dioksida dan kelembapan terkumpul, dan unit tidak menyentuh kedua-duanya.",
          "Kompromi bergunanya ialah mengudarakan bilik sepuluh minit setiap kali apabila API menurun, biasanya awal pagi, dan membiarkan unit berjalan dan bukan menghidup-matikannya. Sepuluh minit dua kali sehari kehilangan penyejukan lebih sedikit daripada yang disangka, dan ia menghalang bilik menjadi kotak lembap.",
          "Kotak lembap ialah frasa yang perlu diingat, kerana itulah yang menghasilkan bau hapak yang orang salahkan pada jerebu itu sendiri. Ia bukan jerebu; ia gegelung dan dulang saliran yang basah tanpa pengudaraan selama seminggu.",
        ],
      },
      {
        heading: "Apa yang perlu dibuat pada minggu udara pulih",
        paragraphs: [
          "Cuci penapis sekali lagi — dua kali dalam sepuluh hari pertama, kerana cucian pertama membuang beban dan yang kedua menangkap apa yang mesin sedut semasa ia bekerja keras menjaga bilik.",
          "Kemudian lihat gegelung melalui flap terbuka dengan lampu suluh. Cahaya menembusi sirip bermakna ia masih boleh dilalui. Permukaan kelabu dan berbulu bermakna zarah sudah bersalut dan tiada bilasan dapat mencapainya — itu cucian kimia, RM 160 untuk unit dinding 1.0–1.5 HP, RM 210 pada 2.0–2.5 HP, RM 250 pada 3.0–3.5 HP.",
          "Sembur kondenser luar dari hadapan, kuasa dimatikan, tekanan rendah. Jerebu juga mendap padanya, dan kondenser bersalut ialah gegelung yang menentukan berapa banyak arus kompressor tarik untuk sepanjang tahun.",
        ],
      },
      {
        heading: "Dan apa yang tidak perlu dibeli",
        paragraphs: [
          "Jangan beli pengion atau penjana ozon untuk \"membersihkan\" unit. Ozon menyerang getah dan pendawaian, dan ia tidak membuang filem pada gegelung. Jika bau ada, filem ada, dan ia perlukan air dan bahan kimia, bukan alat.",
          "Jangan tampal bahagian masuk unit dengan harapan ia menapis lebih baik. Itu memotong aliran udara, iaitu lawan kepada apa yang mesin sarat jerebu perlukan.",
          "Jangan abaikan unit luar kerana ia di luar dan tidak kelihatan. Dalam musim jerebu ia senyap mengumpul zarah yang sama, dan ia perkara paling murah untuk dibersihkan semasa seseorang sudah berada di situ untuk gegelung dalaman.",
        ],
      },
    ],
    zh: [
      {
        heading: "先说清这台机器是什么",
        paragraphs: [
          "壁挂分体机把房间里的空气吸进去、冷却、再送回来。它完全不引入室外空气。盘管前面那层网，作用是不让灰尘与纤维碰到翅片，不是净化您呼吸的空气。",
          "烟霾季这点很重要，因为「开着空调过滤烟霾」这句建议只对一半。机器会拦下粗颗粒，也会让房间保持密闭，这有价值。它挡不住 PM2.5，它也不换气。",
          "所以诚实的立场是：API 高的时候关窗开着它，期待它让房间舒服，而不是让空气干净；空气好转就把房间打开。",
        ],
      },
      {
        heading: "决定这一周的那个数字",
        paragraphs: [
          "马来西亚的空气污染指数分 0–50 良好、51–100 中等、101–200 不健康、201–300 很不健康、300 以上危险。真正改变您行为的数字是 100 —— 以下，开窗、照常生活；以上，关窗、开机器。",
          "超过 200，实际建议就跟空调无关了：待在室内；家里有 HEPA 净化器，就在您真正待着的那间房里开它，因为它做的是分体机做不到的事。",
        ],
      },
      {
        heading: "滤网的频率为什么变了，变多少",
        paragraphs: [
          "平常天气，滤网每三到四周洗一次。烟霾周，每七到十天洗一次 —— 而且第一次洗出来的水几乎全是灰的，重点就在这里。",
          "原因不在滤网自己，而在它后面的盘管。滤网一堵，压降上去、风量下来，而穿过去的细颗粒落在一张潮的盘管上就结成毡。结毡用水冲不回来，要化学清洗。",
          "实际上，一个严重的烟霾季会把年度清洗提前两到四个月。三月洗过、又熬过一个严重八月的机器，下一次通常要在十一月至明年三月之间。",
        ],
        table: {
          head: ["情况", "滤网", "化学清洗"],
          rows: [
            ["API 低于 100 的平常月份", "每 3–4 周", "一年一次"],
            ["API 101–200 持续一周以上", "每 7–10 天", "提前 2–3 个月"],
            ["API 超过 200", "每 5–7 天", "提前 3–4 个月"],
            ["空气好转后", "头十天洗两次", "盘管看起来结毡才做"],
          ],
        },
      },
      {
        heading: "第二个问题：密不透风的房间",
        paragraphs: [
          "分体机是循环风，所以关窗五天的房间，一点新鲜空气都没有。这就是为什么机器明明开着，第三天房间还是闷 —— 二氧化碳和湿度在累积，而机器两样都不管。",
          "有用的折中办法是：趁 API 下降的时候（通常在清晨）每次通十分钟风，同时让机器连续开着，而不是反复开关。一天两次、每次十分钟，损失的冷量比听起来少，而且能避免房间变成一个潮盒子。",
          "「潮盒子」这个词值得记住，因为那才是霉味的来源，而人们常把它怪在烟霾头上。不是烟霾 —— 是湿了一整个星期、又没有通风的盘管和接水盘。",
        ],
      },
      {
        heading: "空气好转那一周该做的",
        paragraphs: [
          "再洗一次滤网 —— 头十天洗两次，因为第一次洗掉的是积下来的，第二次捞的是机器在努力维持房间时吸进去的。",
          "然后用灯照着打开的出风口看盘管。光能穿过翅片，说明还通得过。表面灰、结毡，说明颗粒已经咬住，冲水到不了 —— 那是化学清洗：壁挂机 1.0–1.5 匹 RM 160、2.0–2.5 匹 RM 210、3.0–3.5 匹 RM 250。",
          "室外冷凝器从正面冲水，断电、低压。烟霾一样会落在上面，而那片有涂层的冷凝器，会决定压缩机在这一年里要拉多少电流。",
        ],
      },
      {
        heading: "以及不必买的东西",
        paragraphs: [
          "不要买负离子或臭氧机来「清」机器。臭氧伤橡胶和线材，而它去不掉盘管上的膜。有味道就是有膜，要的是水和药剂，不是一台设备。",
          "不要把机器的进风贴起来，以为这样过滤得更好。那会砍掉风量 —— 正是被烟霾灌满的机器最不需要的。",
          "也别因为室外机在外面、看不见就跳过它。烟霾季它一样在静静收集同样的颗粒，而且它是在人已经为了室内盘管到场时，最便宜的顺带清洁。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Should I run the air-cond during haze?",
        answer:
          "Yes, with the windows shut, once the API is above about 100. It will keep the room comfortable and catch the coarse dust, but it is not a purifier and it does not bring in fresh air — a HEPA unit is what you want for the fine particulate.",
      },
      {
        question: "How often should the filter be washed during a bad haze week?",
        answer:
          "Every seven to ten days, and every five to seven above API 200. The filter is protecting the coil behind it, and a loaded filter is what lets fine particulate reach the fins and mat them.",
      },
      {
        question: "The room smells musty after a week of closed windows. Is that the haze?",
        answer:
          "No. It is a damp coil and drain pan with no ventilation. Wash the filters, air the room for ten minutes when the API drops, and if the smell stays through a whole session, the coil needs a chemical wash rather than a spray.",
      },
      {
        question: "Do I need an ioniser or an air purifier for the unit?",
        answer:
          "No. Ozone devices attack rubber and wiring and do not remove the film on a coil. If you want cleaner air, a HEPA purifier in the occupied room does that job; the split unit's job is cooling and airflow.",
      },
      {
        question: "Does a haze season mean an extra wash?",
        answer:
          "Often yes — a heavy season moves the annual wash forward by two to four months. Check the coil through the flap: if light still passes through the fins, the scheduled wash is enough; if the surface looks felted, bring it forward.",
      },
    ],
    ms: [
      {
        question: "Patutkah saya jalankan aircond semasa jerebu?",
        answer:
          "Ya, dengan tingkap tertutup, setelah API melebihi kira-kira 100. Ia menjaga keselesaan bilik dan menangkap habuk kasar, tetapi ia bukan penulen dan ia tidak membawa udara segar masuk — unit HEPA yang anda mahu untuk zarah halus.",
      },
      {
        question: "Berapa kerap penapis perlu dicuci dalam minggu jerebu teruk?",
        answer:
          "Setiap tujuh hingga sepuluh hari, dan setiap lima hingga tujuh hari melebihi API 200. Penapis melindungi gegelung di belakangnya, dan penapis sarat itulah yang membenarkan zarah halus sampai ke sirip dan menyebabkannya bersalut.",
      },
      {
        question: "Bilik berbau hapak selepas seminggu tingkap tertutup. Itu jerebu?",
        answer:
          "Bukan. Itu gegelung lembap dan dulang saliran tanpa pengudaraan. Cuci penapis, udarakan bilik sepuluh minit apabila API menurun, dan jika bau kekal sepanjang sesi, gegelung perlukan cucian kimia dan bukan semburan.",
      },
      {
        question: "Perlukah pengion atau penulen udara untuk unit ini?",
        answer:
          "Tidak. Peranti ozon menyerang getah dan pendawaian dan tidak membuang filem pada gegelung. Jika anda mahu udara lebih bersih, penulen HEPA di bilik yang diduduki melakukan kerja itu; kerja unit split ialah penyejukan dan aliran udara.",
      },
      {
        question: "Adakah musim jerebu bermakna cucian tambahan?",
        answer:
          "Selalunya ya — musim teruk memajukan cucian tahunan dua hingga empat bulan. Periksa gegelung melalui flap: jika cahaya masih menembusi sirip, cucian berjadual memadai; jika permukaannya kelihatan berbulu, majukannya.",
      },
    ],
    zh: [
      {
        question: "烟霾期间该开着空调吗？",
        answer:
          "该，关着窗开，API 大约超过 100 之后。它让房间舒服、也拦下粗灰尘，但它不是净化器、也不引入新风 —— 细颗粒要靠 HEPA 净化器。",
      },
      {
        question: "严重烟霾周滤网多久洗一次？",
        answer:
          "每七到十天；API 超过 200 时每五到七天。滤网保护的是它后面的盘管，堵了的滤网正是让细颗粒碰到翅片、并结成毡的原因。",
      },
      {
        question: "关窗一周后有霉味，是烟霾吗？",
        answer:
          "不是。那是潮湿又没有通风的盘管和接水盘。洗滤网、趁 API 下降时通十分钟风；如果整个时段都有味道，盘管要的是化学清洗，不是喷剂。",
      },
      {
        question: "需要给机器配负离子或空气净化器吗？",
        answer:
          "不需要。臭氧设备伤橡胶和线材，也去不掉盘管上的膜。想让空气更干净，就在有人待的房间里开 HEPA 净化器；分体机的本分是制冷和风量。",
      },
      {
        question: "烟霾季是不是要多洗一次？",
        answer:
          "常常是 —— 严重的一季会把年度清洗提前两到四个月。从出风口看盘管：光还能穿过翅片，按计划洗就够；表面看起来结毡，就提前。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["weakAirflow", "badSmell", "dustFromVents"],
    posts: ["post-haze-aircond-cleaning", "how-often-to-service-aircond", "aircond-mould-prevention"],
  },
};

export default post;
