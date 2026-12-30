import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 1 of 8 — the northeast monsoon.
 *
 * This is not a "rainy day tips" list. It is the week of work that decides
 * whether a unit survives November to February, written around the three
 * failures the season actually produces: a drain that cannot keep up, an
 * outdoor unit sitting in standing water, and a board that dies on the first
 * surge of the season.
 */
const post: BlogPost = {
  slug: "monsoon-aircond-preparation-malaysia",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Before the monsoon: the four hours of work that save an air-cond",
    ms: "Sebelum monsun: empat jam kerja yang menyelamatkan aircond",
    zh: "季风来临前：那四个小时的活儿，能救一台冷气",
  },
  excerpt: {
    en: "The northeast monsoon does not break air-conditioners. It finds the drain that was already half blocked, the outdoor unit already sitting in water, and the board already living on borrowed time.",
    ms: "Monsun timur laut tidak merosakkan aircond. Ia hanya menemui saliran yang sudah separuh tersumbat, unit luar yang sudah duduk dalam air, dan papan litar yang sudah lama menunggu masa.",
    zh: "东北季风不会弄坏冷气。它只是把早就半堵的排水、早就泡在水里的室外机、早就撑着的电板找出来而已。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/monsoon-aircond-preparation-malaysia.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An air-cond outdoor unit on a wet ledge during heavy rain, with water running past the bracket",
      ms: "Unit luar aircond di birai basah ketika hujan lebat, air mengalir melepasi braket",
      zh: "大雨中放在湿漉漉机位上的空调室外机，水从支架旁流过",
    },
  },
  body: {
    en: [
      {
        heading: "What the season actually does",
        paragraphs: [
          "Between November and February the Klang Valley gets its rain in bursts rather than in a steady drizzle: an hour of hard vertical water, then sun, then another hour. Condensation load swings with it, because a room at 32°C with 85% humidity asks far more of the coil than the same room at 28°C.",
          "That swing is what breaks things. A unit sized for a normal afternoon runs flat out during the bursts, the drain carries more water than it does in June, and the outdoor unit sits in the wettest conditions it will see all year. None of this is dramatic — it is just a season that finds every weak point at once.",
        ],
      },
      {
        heading: "1. The drain, before anything else",
        paragraphs: [
          "The single most common monsoon failure is not a broken machine. It is a drain line that was 60% blocked in October, carried 60% more water in December, and backed up into a ceiling.",
          "A gravity drain needs a continuous fall of about 1 in 50 — roughly 2 cm per metre — and no sagging loop anywhere along the run. A drain pump needs its reservoir and float cleaned, and the outlet checked where it discharges, because a monsoon is exactly when a contractor discovers the outlet is behind a wall that was built over it.",
          "Test it with water, not by looking at it. Pour a litre into the pan and watch it leave; if it drains slowly, or gurgles, or the level rises before it falls, that is the blockage that will find you in the first heavy week.",
        ],
      },
      {
        heading: "2. The outdoor unit is now standing in water",
        paragraphs: [
          "A wall bracket should hold the condenser at least 10–15 cm clear of the floor, and a floor stand should sit on feet, not on a slab that pools. Where the ledge has no fall, or the drain hole is blocked with leaves, the base pan fills and the bottom row of fins sits in water for days at a time.",
          "Wet fins corrode from the bottom up. That is why an outdoor unit that is eight years old can look new on top and be crumbling at the base, and why the bracket, not the compressor, is the part that eventually fails.",
          "Clear the ledge, check the drain hole, and look at the bracket fixings while the wall is wet — a fixing that has been quietly rusting is easier to see now than after it lets go.",
        ],
      },
      {
        heading: "3. Surges, and the board that dies in week one",
        paragraphs: [
          "Lightning does not have to strike the building. A surge arriving on the supply is enough to take a varistor, a fuse, a contactor coil or the control board, and the failures cluster in the first storms of the season because that is when the supply is disturbed after months of stability.",
          "If the unit is dead after a storm, do not keep pressing the remote. Switch it off at the isolator and have it checked: a board that has taken a surge can often be repaired for less than the price of a new one, and the difference between a RM 250–450 minor repair and a RM 650–1,500 inverter board is decided by what is actually damaged, not by the model's reputation.",
          "A voltage-protection device at the isolator is cheap insurance on a unit with a board in it. It is not a surge arrester for the whole house, and it is not a substitute for a proper earth — but it is the difference between a nuisance trip and a dead board.",
        ],
      },
      {
        heading: "4. The room that gets damp while nobody is in it",
        paragraphs: [
          "A unit that sits unused for a fortnight in a wet month grows mould on the coil and in the blower housing, because the condensate that stayed behind never dried. The smell on the first switch-on in December is not dirt from the filter; it is a biological film that was given two weeks of perfect conditions.",
          "The cheap fix is a habit: after the last use of the day, run the fan-only mode for twenty minutes, or leave the unit on a dry mode for half an hour. The expensive fix is a chemical wash at RM 160 for a 1.0–1.5 HP wall unit, RM 210 at 2.0–2.5 HP and RM 250 at 3.0–3.5 HP, which is what a mouldy coil actually needs.",
        ],
      },
      {
        heading: "The four hours, in order",
        paragraphs: [
          "Work through it in this sequence — the cheap checks first, because the expensive ones only make sense once the cheap answers are known.",
        ],
        bullets: [
          "Pour a litre of water into the drain pan and time how long it takes to leave. Slow means clean it now, not in January.",
          "Clear the outdoor ledge: leaves, the drain hole, and anything stacked against the condenser.",
          "Look at the bracket fixings and the base of the outdoor unit for rust lines. Photograph them — a warranty claim or a bracket replacement starts with a picture taken before the failure.",
          "Clean the filters, then look through the grille at the coil. If the fins are grey and felted rather than silver, book a wash rather than rinsing again.",
          "Check the isolator and the plug top for heat marks or a smell of hot plastic. That is a electrician's job, not an air-cond one, and it is worth doing before the season rather than during it.",
        ],
      },
      {
        heading: "What a season of neglect costs",
        paragraphs: [
          "The figures are not dramatic individually, which is why people skip the work. A blocked drain that stains a ceiling tile is a repair and a repaint; a seized drain pump on a cassette is RM 350–550 plus RM 400 to fit; a board that took a surge is RM 250–1,500 depending on what sits on it.",
          "Put together, the season's bill for a unit that was not prepared is routinely more than a chemical wash and a bracket check on every unit in the house. That is the argument, and it is the same argument every year.",
        ],
        table: {
          head: ["What fails first", "What it looks like", "Published price"],
          rows: [
            ["Blocked drain", "Water at the ceiling line, or dripping from the indoor unit", "Cleared within a service: RM 120–170 wall, RM 160–340 cassette"],
            ["Drain pump", "Drips only during long runs, pump runs continuously", "RM 350–550, plus RM 400 to fit"],
            ["Mouldy coil and blower", "Musty smell in the first ten minutes, then it fades", "Chemical wash RM 160–250 wall, RM 190–370 cassette"],
            ["Board after a surge", "Dead, or trips the breaker immediately", "Repair RM 250–450 minor, RM 650–1,500 inverter"],
            ["Bracket and base", "Rust line at the bottom of the outdoor unit, loose fixing", "Bracket RM 50 standard, RM 85 heavy-duty, plus labour"],
          ],
        },
      },
      {
        heading: "When to book it",
        paragraphs: [
          "Late October and early November, before the first proper week of rain. After that, the queue lengthens exactly when a leak is most expensive: a ceiling that has been wet for three days needs a plasterer as well as a technician.",
          "If the unit is already dripping, do not wait for a dry day. Switch it off at the isolator, put a bucket under the indoor unit, and book a visit — a drain that is cleared on a wet Tuesday is cheaper than a ceiling that is replaced in January.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang musim ini sebenarnya lakukan",
        paragraphs: [
          "Antara November dan Februari, Lembah Klang menerima hujan secara bertempuh dan bukan gerimis berterusan: sejam air menegak yang lebat, kemudian matahari, kemudian sejam lagi. Beban kondensasi berayun bersama-samanya, kerana bilik pada 32°C dengan kelembapan 85% menuntut jauh lebih banyak daripada gegelung berbanding bilik yang sama pada 28°C.",
          "Ayunan itulah yang memecahkan sesuatu. Unit yang bersaiz untuk petang biasa berjalan habis-habisan semasa tempuhan, saliran membawa lebih banyak air daripada bulan Jun, dan unit luar berada dalam keadaan paling basah sepanjang tahun. Tiada satu pun dramatik — ia hanya musim yang menemui setiap titik lemah serentak.",
        ],
      },
      {
        heading: "1. Saliran, sebelum apa-apa lagi",
        paragraphs: [
          "Kegagalan monsun yang paling biasa bukan mesin rosak. Ia ialah talian saliran yang 60% tersumbat pada Oktober, membawa 60% lebih air pada Disember, dan melimpah ke siling.",
          "Saliran graviti memerlukan kejatuhan berterusan kira-kira 1 dalam 50 — lebih kurang 2 cm setiap meter — dan tiada gelung meleding di mana-mana sepanjang laluan. Pam saliran memerlukan takungan dan pelampungnya dicuci, dan alur keluar diperiksa di tempat ia dilepaskan, kerana monsunlah masa seorang kontraktor menemui alur keluar itu tertutup dinding yang dibina di atasnya.",
          "Ujinya dengan air, bukan dengan melihatnya. Tuang satu liter ke dalam dulang dan perhatikan ia keluar; jika ia mengalir perlahan, atau berbunyi guk-guk, atau parasnya naik sebelum turun, itulah penyumbatan yang akan menemui anda pada minggu hujan pertama.",
        ],
      },
      {
        heading: "2. Unit luar kini berdiri dalam air",
        paragraphs: [
          "Braket dinding sepatutnya memegang kondenser sekurang-kurangnya 10–15 cm dari lantai, dan pendirian lantai sepatutnya duduk di atas kaki, bukan di atas papak yang menakung air. Di mana birai tiada kejatuhan, atau lubang saliran tersumbat daun, dulang bawah terisi dan barisan bawah sirip duduk dalam air berhari-hari.",
          "Sirip basah berkarat dari bawah ke atas. Itulah sebabnya unit luar berusia lapan tahun boleh kelihatan baharu di atas dan hancur di pangkalannya, dan sebabnya braket, bukan pemampat, ialah bahagian yang akhirnya gagal.",
          "Bersihkan birai, periksa lubang saliran, dan lihat pengikat braket semasa dinding basah — pengikat yang berkarat secara senyap lebih mudah dilihat sekarang daripada selepas ia terlepas.",
        ],
      },
      {
        heading: "3. Lonjakan, dan papan litar yang mati pada minggu pertama",
        paragraphs: [
          "Petir tidak perlu menyambar bangunan. Lonjakan yang tiba melalui bekalan sudah cukup untuk merosakkan varistor, fius, gegelung kontaktor atau papan kawalan, dan kegagalan itu berkelompok pada ribut pertama musim ini kerana itulah masa bekalan terganggu selepas berbulan-bulan stabil.",
          "Jika unit mati selepas ribut, jangan terus menekan alat kawalan. Matikan pada pengasing dan minta ia diperiksa: papan yang terkena lonjakan kerap boleh dibaiki dengan kos lebih rendah daripada papan baharu, dan perbezaan antara pembaikan kecil RM 250–450 dan papan inverter RM 650–1,500 ditentukan oleh apa yang sebenarnya rosak, bukan oleh reputasi model.",
          "Peranti perlindungan voltan pada pengasing ialah insurans murah untuk unit yang ada papan di dalamnya. Ia bukan penangkap lonjakan untuk seluruh rumah, dan bukan pengganti pembumian yang betul — tetapi ia ialah perbezaan antara trip yang menyusahkan dan papan yang mati.",
        ],
      },
      {
        heading: "4. Bilik yang menjadi lembap ketika tiada orang",
        paragraphs: [
          "Unit yang tidak digunakan selama dua minggu dalam bulan basah akan menumbuhkan kulat pada gegelung dan dalam selongsong blower, kerana kondensat yang tertinggal tidak pernah kering. Bau pada suis pertama Disember bukan habuk dari penapis; ia filem biologi yang diberi dua minggu keadaan sempurna.",
          "Pembaikan murahnya ialah tabiat: selepas penggunaan terakhir pada hari itu, jalankan mod kipas sahaja selama dua puluh minit, atau biarkan unit pada mod kering selama setengah jam. Pembaikan mahalnya ialah cucian kimia pada RM 160 untuk unit dinding 1.0–1.5 HP, RM 210 pada 2.0–2.5 HP dan RM 250 pada 3.0–3.5 HP, iaitu apa yang gegelung berkulat sebenarnya perlukan.",
        ],
      },
      {
        heading: "Empat jam itu, mengikut urutan",
        paragraphs: [
          "Lakukan mengikut urutan ini — pemeriksaan murah dahulu, kerana yang mahal hanya berbaloi setelah jawapan murah diketahui.",
        ],
        bullets: [
          "Tuang satu liter air ke dalam dulang saliran dan catat berapa lama ia keluar. Perlahan bermakna cuci sekarang, bukan pada Januari.",
          "Bersihkan birai luar: daun, lubang saliran, dan apa-apa yang ditimbun pada kondenser.",
          "Lihat pengikat braket dan dasar unit luar untuk garis karat. Ambil gambar — tuntutan waranti atau penggantian braket bermula dengan gambar yang diambil sebelum kegagalan.",
          "Cuci penapis, kemudian lihat melalui gril pada gegelung. Jika sirip kelabu dan seperti felt dan bukan perak, tempah cucian dan bukan bilas lagi.",
          "Periksa pengasing dan kepala palam untuk tanda panas atau bau plastik hangit. Itu kerja juruelektrik, bukan kerja aircond, dan wajar dilakukan sebelum musim dan bukan semasa musim.",
        ],
      },
      {
        heading: "Kos pengabaian satu musim",
        paragraphs: [
          "Angka itu tidak dramatik satu-satu, dan itulah sebabnya orang melangkaunya. Saliran tersumbat yang mengotorkan jubin siling ialah pembaikan dan kerja cat semula; pam saliran cassette yang tersekat ialah RM 350–550 tambah RM 400 untuk memasang; papan yang terkena lonjakan ialah RM 250–1,500 bergantung pada apa yang ada di atasnya.",
          "Digabungkan, bil semusim bagi unit yang tidak disediakan lazimnya lebih besar daripada cucian kimia dan pemeriksaan braket pada setiap unit dalam rumah. Itulah hujahnya, dan hujah yang sama setiap tahun.",
        ],
        table: {
          head: ["Apa yang gagal dahulu", "Rupanya", "Harga diterbitkan"],
          rows: [
            ["Saliran tersumbat", "Air pada garis siling, atau menitis dari unit dalaman", "Dibersihkan dalam servis: RM 120–170 dinding, RM 160–340 cassette"],
            ["Pam saliran", "Menitis hanya semasa operasi panjang, pam berjalan berterusan", "RM 350–550, tambah RM 400 untuk memasang"],
            ["Gegelung dan blower berkulat", "Bau hapak dalam sepuluh minit pertama, kemudian hilang", "Cuci kimia RM 160–250 dinding, RM 190–370 cassette"],
            ["Papan selepas lonjakan", "Mati, atau memutuskan pemutus serta-merta", "Baiki RM 250–450 kecil, RM 650–1,500 inverter"],
            ["Braket dan dasar", "Garis karat di bawah unit luar, pengikat longgar", "Braket RM 50 standard, RM 85 heavy-duty, tambah upah"],
          ],
        },
      },
      {
        heading: "Bila perlu ditempah",
        paragraphs: [
          "Akhir Oktober dan awal November, sebelum minggu hujan pertama yang sebenar. Selepas itu, barisan memanjang tepat ketika kebocoran paling mahal: siling yang basah tiga hari memerlukan tukang plaster serta juruteknik.",
          "Jika unit sudah menitis, jangan tunggu hari kering. Matikan pada pengasing, letakkan baldi di bawah unit dalaman, dan tempah lawatan — saliran yang dibersihkan pada Selasa basah lebih murah daripada siling yang diganti pada Januari.",
        ],
      },
    ],
    zh: [
      {
        heading: "这个季节到底做了什么",
        paragraphs: [
          "十一月至二月，巴生谷的雨是「一阵一阵」的，而不是连绵细雨：一个小时的直立大雨，然后出太阳，然后再来一个小时。冷凝负荷跟着摆动，因为 32°C、湿度 85% 的房间对盘管的要求，远高于同样房间在 28°C 时的要求。",
          "真正把东西弄坏的，是这个摆动。按普通下午配的机器在暴雨里满负荷跑，排水要送走比六月多得多的水，室外机则处在一整年最湿的条件下。单看每一件都不戏剧化 —— 只是一个季节把所有弱点一次找齐。",
        ],
      },
      {
        heading: "一、先看排水，别的都往后",
        paragraphs: [
          "季风季最常见的故障不是机器坏，而是十月时已经堵了六成的排水管，十二月要送多六成的水，最后从天花开回去。",
          "重力排水需要约 1:50 的连续坡度 —— 大约每米 2 厘米 —— 而且全程不能有下垂的弯。提升泵则要清理水槽与浮子，还要检查出水口落下的位置，因为季风正是承包商才发现出水口被后来砌的墙封住的时候。",
          "用水试，不要用眼睛看。往接水盘里倒一升水，看它多久流走；如果流得慢、咕噜响、或者水位先涨后降，那就是会在第一场大雨里找上门的堵塞。",
        ],
      },
      {
        heading: "二、室外机现在泡在水里",
        paragraphs: [
          "壁挂支架应让冷凝器离地至少 10–15 厘米；落地架应该站在脚上，而不是站在会积水的平台上。机位没有坡度、或者排水孔被树叶堵住时，底盆就会积水，最下面一排翅片一泡好几天。",
          "湿翅片是自下而上锈的。所以一台八年的室外机常常上面还很新，底座已经烂了；也所以最终失效的部件是支架，不是压缩机。",
          "清理机位、通排水孔，趁墙还是湿的时候看支架的固定件 —— 悄悄锈掉的螺栓，现在看得见，等它松脱就太晚了。",
        ],
      },
      {
        heading: "三、电涌，和第一周就死的电板",
        paragraphs: [
          "雷不必打到这栋楼。从供电进来的电涌就足以带走压敏电阻、保险丝、接触器线圈或控制板；而这些故障集中在季节的头几场雷雨，因为那是供电在几个月稳定之后第一次被打扰的时候。",
          "雷雨后机器死了，不要一直按遥控器。先在隔离开关处断电，再请人检查：挨过电涌的电板，常常修比换便宜，而 RM 250–450 的小修和 RM 650–1,500 的变频板之间的差别，取决于实际坏了什么，不取决于型号的名声。",
          "在隔离开关处装一个过压保护器，是对带电路板的机器很便宜的保险。它不是全屋的防雷器，也不能替代正确的接地 —— 但它决定了是「跳一下很烦」还是「电板报废」。",
        ],
      },
      {
        heading: "四、没人在时变潮的那间房",
        paragraphs: [
          "在潮湿的月份，闲置两周的机器会在盘管和风轮壳里长霉，因为留下的冷凝水一直没干。十二月第一次开机的那股味不是滤网的灰，而是被给了两周完美条件的一层生物膜。",
          "便宜的解法是习惯：当天最后一次使用之后，开送风模式二十分钟，或者让它开除湿半小时。贵的解法是化学清洗 —— 1.0–1.5 匹壁挂机 RM 160、2.0–2.5 匹 RM 210、3.0–3.5 匹 RM 250 —— 那才是发霉的盘管真正需要的。",
        ],
      },
      {
        heading: "那四个小时，按顺序做",
        paragraphs: [
          "按这个顺序做 —— 先做便宜的那几项，因为贵的那些，只有在便宜的问题排除之后才值得做。",
        ],
        bullets: [
          "往接水盘倒一升水，计时看多久流走。慢，就是现在就清，不是等到一月。",
          "清理室外机位：树叶、排水孔，以及靠在冷凝器上的任何东西。",
          "看支架固定件与室外机底座有没有锈线，并拍照 —— 保修主张或换支架，都从失效前的那张照片开始。",
          "洗滤网，然后从格栅看盘管。翅片若是发灰、像毛毡而不是银亮，就预约清洗，别再冲一次了事。",
          "检查隔离开关与插头有没有发热痕迹或焦塑料味。那是电工的活，不是空调的活，而且应该在季节前做，不是在季节里做。",
        ],
      },
      {
        heading: "一季不管，要花多少",
        paragraphs: [
          "单看每一项都不夸张，所以大家才跳过。排水堵掉弄脏一块天花，是维修加重新油漆；天花机排水泵卡死，是 RM 350–550 再加 RM 400 安装；电板挨了电涌，是 RM 250–1,500，看板上有什么。",
          "合起来，一台没准备的机器一个季节的账单，通常高过全屋每台做一次化学清洗加支架检查。这就是理由，而且每年都是同一个理由。",
        ],
        table: {
          head: ["先坏什么", "长什么样", "公布价格"],
          rows: [
            ["排水堵塞", "天花线处有水，或室内机滴水", "保养中疏通：壁挂 RM 120–170，天花机 RM 160–340"],
            ["排水泵", "只在长时间运行时滴水，泵一直在转", "RM 350–550，另加 RM 400 安装"],
            ["盘管与风轮发霉", "头十分钟有霉味，之后淡去", "化学清洗 壁挂 RM 160–250，天花机 RM 190–370"],
            ["电涌后的电板", "完全不亮，或一开就跳闸", "小修 RM 250–450，变频板 RM 650–1,500"],
            ["支架与底座", "室外机底部锈线、固定件松动", "支架 RM 50 标准、RM 85 重型，另加工钱"],
          ],
        },
      },
      {
        heading: "什么时候预约",
        paragraphs: [
          "十月下旬到十一月初，在第一场像样的雨之前。之后，队伍会在漏水最贵的时候变长：湿了三天的天花，除了技师还需要泥水匠。",
          "如果已经在滴水，不要等晴天。在隔离开关处断电，室内机下面放个桶，然后预约 —— 湿漉漉的星期二清掉排水，比一月换天花便宜。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is one service a year enough before the monsoon?",
        answer:
          "For a bedroom unit running eight hours a night, yes — if the drain is tested with water and the outdoor ledge is cleared. For a unit that runs twelve hours a day, or one in a coastal or very dusty area, twice a year is the honest interval: the coil loads faster than the calendar suggests.",
      },
      {
        question: "My unit only drips when it rains hard. Is that a coincidence?",
        answer:
          "No. Rain raises the humidity, the coil produces more condensate, and a drain that copes in dry weather overflows in wet weather. It is the clearest early warning a drain gives, and it usually appears a season before the ceiling stain does.",
      },
      {
        question: "The outdoor unit is under a leaking gutter. Is that a problem?",
        answer:
          "It is, and it is a common one in older terraces. Constant water on the casing and the fins shortens the life of both, and it washes debris into the base pan. Move the gutter, extend the downpipe, or shield the unit — the cheapest of the three is usually the downpipe.",
      },
      {
        question: "Should I switch the air-cond off at the isolator during a storm?",
        answer:
          "If you are at home when a storm starts and the unit is not needed, yes — switching off at the isolator removes one path for a surge. It is not a substitute for a surge device or for proper earthing, and it does nothing for a unit that is running when the surge arrives.",
      },
      {
        question: "How do I know if a dead unit is the board or the surge?",
        answer:
          "You do not, from outside — and anyone who says otherwise on the phone is guessing. A technician checks the supply, the fuse or breaker, the isolator, the contactor and the board in that order. Half the \"dead board\" calls we attend end at a fuse or a loose terminal.",
      },
    ],
    ms: [
      {
        question: "Adakah satu servis setahun cukup sebelum monsun?",
        answer:
          "Untuk unit bilik tidur yang berjalan lapan jam semalam, ya — jika saliran diuji dengan air dan birai luar dibersihkan. Untuk unit yang berjalan dua belas jam sehari, atau di kawasan pantai atau sangat berhabuk, dua kali setahun ialah selang yang jujur: gegelung lebih cepat kotor daripada yang kalendar cadangkan.",
      },
      {
        question: "Unit saya hanya menitis ketika hujan lebat. Kebetulan?",
        answer:
          "Tidak. Hujan menaikkan kelembapan, gegelung menghasilkan lebih banyak kondensat, dan saliran yang mampu dalam cuaca kering akan melimpah dalam cuaca basah. Itu amaran awal paling jelas yang diberikan saliran, dan biasanya ia muncul satu musim sebelum kesan siling.",
      },
      {
        question: "Unit luar berada di bawah talang yang bocor. Masalahkah?",
        answer:
          "Ya, dan ia biasa di teres lama. Air berterusan pada selongsong dan sirip memendekkan hayat kedua-duanya, dan ia membawa serpihan ke dalam dulang bawah. Alihkan talang, panjangkan paip turun, atau lindungi unit — yang paling murah biasanya paip turun.",
      },
      {
        question: "Patutkah saya matikan aircond pada pengasing semasa ribut?",
        answer:
          "Jika anda di rumah ketika ribut bermula dan unit tidak diperlukan, ya — mematikan pada pengasing membuang satu laluan untuk lonjakan. Ia bukan pengganti peranti lonjakan atau pembumian yang betul, dan ia tidak membantu unit yang sedang berjalan ketika lonjakan tiba.",
      },
      {
        question: "Bagaimana saya tahu unit mati itu papan atau lonjakan?",
        answer:
          "Anda tidak tahu, dari luar — dan sesiapa yang berkata sebaliknya di telefon sedang meneka. Juruteknik memeriksa bekalan, fius atau pemutus, pengasing, kontaktor dan papan mengikut urutan itu. Separuh panggilan \"papan mati\" yang kami hadiri berakhir pada fius atau terminal longgar.",
      },
    ],
    zh: [
      {
        question: "季风前一年做一次保养够吗？",
        answer:
          "每晚跑八小时的卧室机，够 —— 前提是排水用水试过、室外机位清干净。每天跑十二小时的机器，或者靠海、灰尘大的地方，半年一次才诚实：盘管脏得比日历快。",
      },
      {
        question: "我的机器只在大雨时才滴水，是巧合吗？",
        answer:
          "不是。下雨湿度升高，盘管产生的冷凝水更多，晴天撑得住的排水，在雨天就会漫出来。这是排水给出最清楚的早期警告，通常比天花上的水渍早一个季节出现。",
      },
      {
        question: "室外机在漏水的水槽下面，有问题吗？",
        answer:
          "有，老排屋很常见。水长期打在机壳和翅片上，两者都短命，还会把杂物冲进底盆。移水槽、延长落水管，或者给机器加挡板 —— 通常最便宜的是延长落水管。",
      },
      {
        question: "打雷时应该把空调的隔离开关关掉吗？",
        answer:
          "如果雷雨开始时您在家、又不用空调，可以 —— 在隔离开关断电，等于少一条电涌进来的路。但它不能替代防雷器或正确接地，对正在运行的机器也没有帮助。",
      },
      {
        question: "机器死了，怎么知道是电板还是电涌？",
        answer:
          "从外面看不出来 —— 在电话里说得出来的人都是在猜。技师会按顺序查供电、保险丝或断路器、隔离开关、接触器、电板。我们接到的「电板死了」电话，有一半最后停在一个保险丝或一颗松掉的端子上。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["waterLeaking", "drainPump", "pcb"],
    posts: ["wall-mounted-aircond-water-dripping", "cassette-aircond-drain-pump-failure", "aircond-outdoor-unit-placement"],
  },
};

export default post;
