import type { BlogPost } from "@/lib/content/types";

/**
 * Guides — a secondhand split, bought on the platform, moved in a van.
 *
 * What to test before paying, what the move costs on top, and the two things
 * that make a cheap unit expensive.
 */
const post: BlogPost = {
  slug: "buying-a-used-aircond",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Buying a secondhand air-cond: the tests to run before you pay",
    ms: "Membeli aircond terpakai: ujian yang perlu dijalankan sebelum membayar",
    zh: "买二手空调：付钱之前要做的几个测试",
  },
  excerpt: {
    en: "A used split is often a good buy — but the price is only part of the cost, and two of the checks need doing while the unit is still running in somebody else's flat.",
    ms: "Split terpakai sering pembelian yang baik — tetapi harganya hanya sebahagian daripada kos, dan dua daripada pemeriksaan perlu dilakukan semasa unit masih berjalan di flat orang lain.",
    zh: "二手分体机常常是划算的买卖 —— 但价钱只是成本的一部分，而其中两项检查必须在机器还在别人家里运转的时候做。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/buying-a-used-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A used white wall-mounted air-conditioner indoor unit resting on a tiled floor next to its outdoor condenser, with insulated pipes coiled between them",
      ms: "Unit dalaman penghawa dingin dinding putih terpakai diletakkan di atas lantai berjubin di sebelah kondenser luarnya, dengan paip bertebat digulung di antaranya",
      zh: "一台二手白色壁挂空调室内机放在地砖上，旁边是它的室外机，两者之间盘着保温管",
    },
  },
  body: {
    en: [
      {
        heading: "The price is not the cost",
        paragraphs: [
          "A secondhand 1.0 HP split advertised at a few hundred ringgit is not a few hundred ringgit of air-conditioning. Getting it out of the seller's flat is a dismantle at RM 120–180, putting it into yours is an installation at RM 360–460, and anything beyond a standard run is extra: pipe at RM 23–35 per foot, wire at RM 12 per foot, brackets at RM 50 or RM 85.",
          "So compare the used unit against a new one on the all-in figure. A used unit at a low price plus dismantle plus installation can land close to a new budget unit installed, and the new one has a manufacturer's warranty while the used one may have none.",
          "The used unit still wins in two situations: a short-term rental where you will not be there in five years, and a machine that is genuinely young — two or three years old, from a household that serviced it — being sold because somebody is moving.",
        ],
      },
      {
        heading: "Read the plate before you read the advert",
        paragraphs: [
          "The rating plate gives the model, the capacity and the refrigerant, and the model code tells you roughly how old the range is. Ask for a photograph of the plate and of the outdoor unit's plate as well; the two should match.",
          "The refrigerant matters more on a used unit than a new one. R22 machines are being phased out and cannot be refilled with anything else, so a cheap R22 unit is cheap partly because its future is short. R32 and R410A are both still serviceable, and R410A units are the commonest thing on the secondhand market.",
          "Ask why it is being sold. \"Renovating\", \"moving\", \"upgrading to a cassette\" are all consistent with a working unit. \"Doesn't get cold\" sold as \"just needs gas\" is a unit with a leak, and a leak is a repair, not a top-up.",
        ],
        table: {
          head: ["Check", "How", "Why it decides the deal"],
          rows: [
            ["Age from the model and plate", "Photograph both plates; ask for the purchase year", "A unit over eight years old is close to the end of its compressor's life"],
            ["Refrigerant type", "The plate states R32, R410A or R22", "R22 is a dead end; R410A is the safe secondhand buy"],
            ["Does it actually cool", "Ask for a video of it running, or visit", "A unit that does not cool is a repair job, not a bargain"],
            ["Indoor coil condition", "Torch through the louvres; look for grey matting", "A matted coil needs a wash at RM 160–250 before it works properly"],
            ["Outdoor unit fins", "Look for white powder or flattened fins", "Coastal corrosion is not fixable at a sensible price"],
            ["Whether the pipes come with it", "Insulated copper, or cut off", "Cut pipes mean new pipework at RM 23–35 per foot"],
            ["Who dismantles it", "A technician who recovers the gas", "Cutting the pipes loses the charge and cancontaminate the system"],
          ],
        },
      },
      {
        heading: "The two checks that must happen while it runs",
        paragraphs: [
          "First, watch it run. A cold room, air from the louvres that is clearly colder than the room, and a compressor that starts without a struggle. If it has been switched off for hours before you arrive and the seller will not run it, that is a decision to walk away from.",
          "Second, listen to the outdoor unit. A compressor that hums and clicks off, a fan that rattles, or a board that beeps and refuses to start are all things that are much cheaper to discover in somebody else's flat than in yours.",
          "If you cannot test it running, price it as a gamble — not as a working unit. The honest secondhand price for an untested split is close to scrap value, because that is what it might be.",
        ],
      },
      {
        heading: "What the move and the install will cost",
        paragraphs: [
          "Dismantling a wall unit is RM 120–180 by band, and a proper dismantle recovers the refrigerant into the outdoor unit rather than venting it — which matters both for the environment and because a system that has lost its charge needs a vacuum and a refill at your place.",
          "Installation is RM 360/420/460 for a wall unit by band, and it assumes a sensible position, a bracket and a standard run. Pipes cut at the seller's flat mean new copper and new insulation, and a long run to the outdoor position adds more.",
          "If the unit needs a wash before it goes up — and most secondhand units do — that is RM 160–250. Doing it before installation is cheaper than doing it after, because the unit is already on the ground and open.",
        ],
      },
      {
        heading: "What the warranty really is",
        paragraphs: [
          "A manufacturer's warranty usually attaches to the unit and runs from the original installation date, not from yours — so a three-year-old machine may still have compressor cover left, and the brand's service centre can confirm from the serial number. That is worth a phone call before you pay.",
          "Our own one-month workmanship warranty covers the installation we do, not the machine we did not sell. If a secondhand unit fails a fortnight after we hang it, we will tell you what failed and what it costs, and the warranty does not turn a worn compressor into our liability.",
          "What we will not do is promise that a used unit will last a stated number of years. Nobody can, and a seller who does is selling confidence rather than a machine.",
        ],
      },
    ],
    ms: [
      {
        heading: "Harga bukan kosnya",
        paragraphs: [
          "Split 1.0 HP terpakai yang diiklankan beberapa ratus ringgit bukanlah aircond beberapa ratus ringgit. Mengeluarkannya dari flat penjual ialah penanggalan pada RM 120–180, memasangnya di tempat anda ialah pemasangan pada RM 360–460, dan apa-apa melebihi laluan standard ialah tambahan: paip RM 23–35 per kaki, wayar RM 12 per kaki, braket RM 50 atau RM 85.",
          "Jadi bandingkan unit terpakai dengan yang baharu pada angka menyeluruh. Unit terpakai pada harga rendah ditambah penanggalan ditambah pemasangan boleh mendarat dekat dengan unit bajet baharu yang dipasang, dan yang baharu ada jaminan pengeluar sementara yang terpakai mungkin tiada.",
          "Unit terpakai masih menang dalam dua keadaan: sewa jangka pendek di mana anda tidak akan berada di situ lima tahun kemudian, dan mesin yang benar-benar muda — dua tiga tahun, dari isi rumah yang menyervisnya — dijual kerana seseorang berpindah.",
        ],
      },
      {
        heading: "Baca plat sebelum baca iklan",
        paragraphs: [
          "Plat penilaian memberi model, kapasiti dan refrigeran, dan kod model memberitahu kira-kira setua mana julat itu. Minta gambar plat itu dan plat unit luar juga; kedua-duanya sepatutnya sepadan.",
          "Refrigeran lebih penting pada unit terpakai berbanding baharu. Mesin R22 sedang dihapuskan dan tidak boleh diisi dengan apa-apa lain, jadi unit R22 yang murah itu murah sebahagiannya kerana masa depannya pendek. R32 dan R410A kedua-duanya masih boleh diservis, dan unit R410A ialah barang paling biasa di pasaran terpakai.",
          "Tanya mengapa ia dijual. \"Ubah suai\", \"berpindah\", \"naik taraf ke cassette\" semuanya konsisten dengan unit yang berfungsi. \"Tidak sejuk\" yang dijual sebagai \"cuma perlu gas\" ialah unit yang bocor, dan kebocoran ialah pembaikan, bukan tambahan.",
        ],
        table: {
          head: ["Periksa", "Cara", "Mengapa ia menentukan urus niaga"],
          rows: [
            ["Usia dari model dan plat", "Gambar kedua-dua plat; tanya tahun pembelian", "Unit melebihi lapan tahun hampir ke penghujung hayat kompressornya"],
            ["Jenis refrigeran", "Plat menyatakan R32, R410A atau R22", "R22 jalan mati; R410A pembelian terpakai yang selamat"],
            ["Adakah ia benar-benar menyejuk", "Minta video ia berjalan, atau lawat", "Unit yang tidak menyejuk ialah kerja pembaikan, bukan tawaran"],
            ["Keadaan gegelung dalaman", "Lampu suluh melalui louvre; cari lapisan kelabu", "Gegelung berlapis perlukan cucian RM 160–250 sebelum ia berfungsi betul"],
            ["Sirip unit luar", "Cari serbuk putih atau sirip kemek", "Kakisan pesisir tidak boleh dibaiki pada harga munasabah"],
            ["Sama ada paip disertakan", "Tembaga bertebat, atau dipotong", "Paip dipotong bermakna paip baharu RM 23–35 per kaki"],
            ["Siapa yang menanggalkan", "Juruteknik yang memulihkan gas", "Memotong paip menghilangkan cas dan boleh mencemarkan sistem"],
          ],
        },
      },
      {
        heading: "Dua pemeriksaan yang mesti berlaku semasa ia berjalan",
        paragraphs: [
          "Pertama, lihat ia berjalan. Bilik yang sejuk, udara dari louvre yang jelas lebih sejuk daripada bilik, dan kompressor yang bermula tanpa bergelut. Jika ia dimatikan berjam-jam sebelum anda tiba dan penjual tidak mahu menghidupkannya, itu keputusan untuk berundur.",
          "Kedua, dengar unit luar. Kompressor yang berdengung lalu berklik mati, kipas yang gemeretuk, atau papan yang berbiip dan enggan bermula — semuanya jauh lebih murah ditemui di flat orang lain daripada di flat anda.",
          "Jika anda tidak boleh mengujinya berjalan, hargailah ia sebagai taruhan — bukan sebagai unit yang berfungsi. Harga terpakai jujur bagi split yang tidak diuji hampir dengan nilai sekerap, kerana itulah mungkin keadaannya.",
        ],
      },
      {
        heading: "Berapa kos pemindahan dan pemasangannya",
        paragraphs: [
          "Menanggalkan unit dinding ialah RM 120–180 mengikut jalur, dan penanggalan yang betul memulihkan refrigeran ke dalam unit luar dan bukan melepaskannya — yang penting bagi alam sekitar dan kerana sistem yang kehilangan casnya perlukan vakum dan isian semula di tempat anda.",
          "Pemasangan ialah RM 360/420/460 untuk unit dinding mengikut jalur, dan ia menganggap kedudukan munasabah, braket dan laluan standard. Paip yang dipotong di flat penjual bermakna tembaga dan penebat baharu, dan laluan panjang ke kedudukan luar menambah lagi.",
          "Jika unit perlu dicuci sebelum dipasang — dan kebanyakan unit terpakai perlu — itu RM 160–250. Melakukannya sebelum pemasangan lebih murah daripada selepas, kerana unit sudah di atas lantai dan terbuka.",
        ],
      },
      {
        heading: "Apa jaminannya sebenarnya",
        paragraphs: [
          "Jaminan pengeluar biasanya terikat pada unit dan berjalan dari tarikh pemasangan asal, bukan tarikh anda — jadi mesin berusia tiga tahun mungkin masih ada perlindungan kompressor, dan pusat servis jenama boleh mengesahkannya daripada nombor siri. Itu wajar satu panggilan telefon sebelum anda membayar.",
          "Jaminan kerja kami sebulan meliputi pemasangan yang kami buat, bukan mesin yang kami tidak jual. Jika unit terpakai gagal dua minggu selepas kami menggantungnya, kami akan memberitahu apa yang gagal dan berapa kosnya, dan jaminan itu tidak mengubah kompressor yang haus menjadi liabiliti kami.",
          "Apa yang kami tidak akan lakukan ialah berjanji unit terpakai akan bertahan beberapa tahun tertentu. Tiada siapa boleh, dan penjual yang berbuat demikian menjual keyakinan dan bukan mesin.",
        ],
      },
    ],
    zh: [
      {
        heading: "价钱不是成本",
        paragraphs: [
          "标价几百块的一台二手 1.0 匹分体机，不是几百块钱的空调。从卖家家里拆出来是 RM 120–180 的拆机，装进您家是 RM 360–460 的安装，超出标准走管的都是加项：铜管每英尺 RM 23–35、电线每英尺 RM 12、支架 RM 50 或 RM 85。",
          "所以拿全包价跟新机比。便宜的二手价加拆机加安装，可能已经贴近一台入门新机装好；而新机有厂家保修，二手的可能什么都没有。",
          "二手仍然赢两种情况：五年内不会长住的短租；以及真正年轻的机器 —— 两三年、出自一个做过保养的家庭 —— 因为搬家而卖。",
        ],
      },
      {
        heading: "先看铭牌，再看广告",
        paragraphs: [
          "铭牌写着型号、匹数和冷媒；型号代码大致透露这一代是哪个年份的。要铭牌照片，也要室外机那块 —— 两块的型号要对得上。",
          "冷媒在二手机上比新机更要紧。R22 正在淘汰、不能换成别的，一台便宜的 R22 之所以便宜，一半是因为它的未来很短。R32 和 R410A 都还能修，而 R410A 是二手市场上最常见的东西。",
          "问为什么要卖。「装修」「搬家」「升级天花机」都跟一台正常运转的机器对得上。「不冷、只是要加气」的，就是一台漏的机器，而漏是维修，不是加气。",
        ],
        table: {
          head: ["检查项", "怎么查", "为什么决定这笔买卖"],
          rows: [
            ["从型号和铭牌看年龄", "两块铭牌都拍；问购买年份", "超过八年的机器，压缩机的寿命也快到尽头"],
            ["冷媒种类", "铭牌写着 R32、R410A 或 R22", "R22 是死路；R410A 是安全的二手选择"],
            ["到底冷不冷", "要一段运转的视频，或者上门看", "不冷的机器是维修活，不是便宜货"],
            ["室内盘管状态", "用灯照进出风口看有没有灰毡", "结毡的盘管装上去之前得先花 RM 160–250 洗"],
            ["室外机翅片", "看白色粉末或者压扁的翅片", "海边腐蚀按合理价钱修不回来"],
            ["管子带不带", "带保温的铜管，还是被剪断", "剪断的管子意味着每英尺 RM 23–35 的新管"],
            ["谁负责拆", "会收冷媒的师傅", "直接剪管会丢掉冷媒，还可能污染系统"],
          ],
        },
      },
      {
        heading: "两项必须在它运转时做的检查",
        paragraphs: [
          "第一，看它跑。房间是凉的、出风明显比房间冷、压缩机启动不吃力。如果人到之前几小时就关了、卖家又不肯开机，那就是该走人的信号。",
          "第二，听室外机。压缩机嗡嗡一声跳掉、风扇咔咔响、板子哔哔叫不肯启动 —— 这些在别人家里发现，比在您家里发现便宜太多。",
          "没法试运行的，就按「赌一把」定价，而不是按「好机器」定价。一台没试过的分体机，诚实的二手价接近废品价 —— 因为它可能就是这个。",
        ],
      },
      {
        heading: "搬和装要多少钱",
        paragraphs: [
          "拆一台壁挂机按档位 RM 120–180，正规拆机会把冷媒收回室外机而不是放掉 —— 这对环境有意义，也因为丢了冷媒的系统，到您那边还得抽真空再充注。",
          "安装是壁挂按档位 RM 360/420/460，假设位置合理、含支架、走管在标准内。在卖家那边被剪断的管子，意味着新铜管和新保温；到室外机位置的路走远了，还要再加。",
          "如果机器装上去之前需要清洗 —— 多数二手机都需要 —— 那是 RM 160–250。装之前洗比装之后洗便宜，因为机器已经在地上、已经打开。",
        ],
      },
      {
        heading: "保修到底是什么",
        paragraphs: [
          "厂家保修一般跟着机器、从原始安装日算，不是从您买的那天算 —— 所以一台三年的机器可能还剩压缩机保修，品牌服务中心凭序列号查得到。付钱之前值得打这一通电话。",
          "我们自己一个月的施工保修，保的是我们做的安装，不是我们没卖的机器。二手机挂上去两星期就坏，我们会告诉您坏在哪、要多少钱，而那条保修不会把一台磨损的压缩机变成我们的责任。",
          "我们不会承诺一台二手机能用多少年。没人能承诺；这么承诺的卖家，卖的是信心，不是机器。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "What should I check before paying for a used air-cond?",
        answer:
          "That it actually cools while you watch, that the outdoor compressor starts without a struggle, the plate's refrigerant type, and the condition of both coils. If it cannot be run, price it as a gamble.",
      },
      {
        question: "How much does it cost to install a secondhand unit?",
        answer:
          "The same as any wall unit — RM 360/420/460 by band — plus dismantling at the seller's place at RM 120–180, and any new pipework at RM 23–35 per foot if the old pipes were cut.",
      },
      {
        question: "Is an R22 unit worth buying cheaply?",
        answer:
          "Rarely. R22 is being phased out and cannot be refilled with anything else, so its remaining life is short. R410A is the safer secondhand buy; R32 is fine too.",
      },
      {
        question: "Is the manufacturer's warranty still valid?",
        answer:
          "Often yes, because it runs from the original installation date and attaches to the unit. The brand's service centre can confirm from the serial number — worth a call before you pay.",
      },
      {
        question: "Do you warranty a secondhand unit you install?",
        answer:
          "Our one-month warranty covers the workmanship of the installation, not the machine. If it fails, we tell you what failed and what it costs to fix.",
      },
    ],
    ms: [
      {
        question: "Apa yang patut saya periksa sebelum membayar aircond terpakai?",
        answer:
          "Bahawa ia benar-benar menyejuk semasa anda melihat, bahawa kompressor luar bermula tanpa bergelut, jenis refrigeran pada plat, dan keadaan kedua-dua gegelung. Jika ia tidak boleh dijalankan, hargailah sebagai taruhan.",
      },
      {
        question: "Berapa kos memasang unit terpakai?",
        answer:
          "Sama seperti mana-mana unit dinding — RM 360/420/460 mengikut jalur — ditambah penanggalan di tempat penjual pada RM 120–180, dan sebarang paip baharu pada RM 23–35 per kaki jika paip lama dipotong.",
      },
      {
        question: "Adakah unit R22 berbaloi dibeli dengan murah?",
        answer:
          "Jarang. R22 sedang dihapuskan dan tidak boleh diisi dengan apa-apa lain, jadi hayatnya yang tinggal pendek. R410A pembelian terpakai yang lebih selamat; R32 juga baik.",
      },
      {
        question: "Adakah jaminan pengeluar masih sah?",
        answer:
          "Selalunya ya, kerana ia berjalan dari tarikh pemasangan asal dan terikat pada unit. Pusat servis jenama boleh mengesahkannya daripada nombor siri — wajar satu panggilan sebelum membayar.",
      },
      {
        question: "Adakah anda menjamin unit terpakai yang anda pasang?",
        answer:
          "Jaminan sebulan kami meliputi mutu kerja pemasangan, bukan mesin. Jika ia gagal, kami beritahu apa yang gagal dan berapa kos membaikinya.",
      },
    ],
    zh: [
      {
        question: "买二手空调付钱之前该查什么？",
        answer:
          "当着您的面它确实制冷、室外压缩机启动不吃力、铭牌上的冷媒种类、以及两个盘管的状态。如果没法试运行，就按赌一把定价。",
      },
      {
        question: "装一台二手机要多少钱？",
        answer:
          "跟任何壁挂机一样 —— 按档位 RM 360/420/460 —— 加上在卖家那边拆机 RM 120–180；原来的管子被剪断的话，新管每英尺 RM 23–35。",
      },
      {
        question: "便宜的 R22 值得买吗？",
        answer:
          "很少值得。R22 正在淘汰、不能换成别的冷媒，剩下的寿命很短。R410A 是更安全的二手选择，R32 也可以。",
      },
      {
        question: "厂家保修还有效吗？",
        answer:
          "常常还有效，因为它是从原始安装日算、跟着机器的。品牌服务中心凭序列号查得到 —— 付钱之前值得打这个电话。",
      },
      {
        question: "你们装的二手机会给保修吗？",
        answer:
          "我们一个月的保修保的是安装工艺，不是机器。机器坏了，我们会说清楚坏在哪、修多少钱。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "gasLeak"],
    posts: ["aircond-dismantle-and-relocate", "aircond-used-home-checklist", "r22-keep-retrofit-or-replace"],
  },
};

export default post;
