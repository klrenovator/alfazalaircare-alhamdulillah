import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "office-aircond-filter-duty",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Who cleans an office's air-cond filters",
    ms: "Siapa cuci penapis aircond pejabat",
    zh: "办公室的滤网到底谁洗",
  },
  excerpt: {
    en: "A quarterly contract cannot keep up with dust that lands daily. The five-minute staff routine nobody is assigned, and how to write it down.",
    ms: "Kontrak suku tahunan tidak dapat mengejar habuk harian. Rutin kakitangan lima minit yang tiada siapa ditugaskan, dan cara menuliskannya.",
    zh: "季度合同追不上每天落下来的灰。谁都没被指派的五分钟例行、按房间分的频率表，以及怎么把它写下来，让人换了还在做。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/office-aircond-filter-duty.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Hands sliding a dusty filter out of a ceiling cassette above an office desk",
      ms: "Tangan menarik keluar penapis berhabuk daripada cassette siling di atas meja pejabat",
      zh: "双手把一块积灰的滤网从办公桌上方的卡式机里抽出来",
    },
  },
  body: {
    en: [
      {
        heading: "The gap between the contract and the dust",
        paragraphs: [
          "An office contract usually says quarterly, half-yearly or annual servicing — a schedule built around the coil, the blower and the drain. Filters are not on that clock. They load up in weeks, and in an office with thirty people, a pantry and a printer room, they load up faster than that.",
          "So the machine arrives at its quarterly wash with a filter that has been blocked for two of those three months. The wash is correct and the result is still poor, and nobody can explain why the unit that was just serviced is not cold.",
          "The fix is not more visits. It is a five-minute routine done by someone in the office, written down, with a name against it.",
        ],
      },
      {
        heading: "Whose job is it, in practice",
        paragraphs: [
          "Three arrangements exist, and only one of them survives staff turnover. The first is nobody's job, which is the most common: everyone assumes the air-cond company does it, and the air-cond company comes four times a year.",
          "The second is the cleaning contractor, which works when the contract says so — their staff are already in the building daily, with a trolley, and a filter rinse is a two-minute addition to a room they are already cleaning.",
          "The third is an assigned staff member — the office manager, the admin, or whoever holds the pantry key. This works best in small offices and fails in large ones, because the person leaves or gets busy and nobody notices until the cooling drops.",
          "Whichever you choose, it has to be one named role, not a department, and it has to be in the service contract or the cleaning scope. \"Everyone\" is how it becomes nobody.",
        ],
      },
      {
        heading: "What the routine actually is",
        paragraphs: [
          "Lift the front panel, slide out the filters, rinse them under a tap from the clean side, shake, and stand them somewhere to dry. Refit them dry. That is the whole job, and it needs no tools, no ladder and no training.",
          "The one rule that matters: do not put them back wet. A damp filter grows things, and the musty smell that follows gets blamed on the building, the carpet or the neighbouring unit.",
          "Add two things while the panel is open: look at the drain pan with a phone torch, and note anything that has changed. A wet pan or a brown tideline is worth a message to the servicing company before the next scheduled visit, not after the ceiling stains.",
        ],
        table: {
          head: ["Room", "Filter interval", "Who", "Why that interval"],
          rows: [
            ["Open office, air-conditioned, windows shut", "Monthly", "Cleaning contractor or admin", "Dust from people, paper and carpets"],
            ["Pantry or staff kitchen", "Fortnightly", "Cleaning contractor", "Grease holds dust onto the filter"],
            ["Printer room or server room", "Fortnightly", "IT or admin", "Paper dust loads a filter fast"],
            ["Meeting rooms used all day", "Monthly", "Cleaning contractor", "High occupancy, long hours"],
            ["Reception and lobby", "Monthly", "Cleaning contractor", "Street dust through the door"],
            ["Warehouse office inside a shed", "Weekly", "Site supervisor", "Ambient dust is the main load"],
          ],
        },
      },
      {
        heading: "Put it in writing, in one page",
        paragraphs: [
          "A laminated card in the pantry, or a line in the cleaning scope, is enough — but it needs five things: which units, how often, who does it, where the tick sheet is, and who to tell when something looks wrong.",
          "Unit labels matter more than they sound. \"The one above reception\" is unambiguous; \"the office units\" is not, and the unit above the printer room is the one that needs doing most.",
          "A tick sheet with a date and initials takes ten seconds to fill and turns a habit into a record. When the servicing company arrives, that sheet tells them which units have been neglected, and the report becomes more useful than a generic \"all units serviced\".",
        ],
      },
      {
        heading: "What it saves, in plain terms",
        paragraphs: [
          "A blocked filter starves the coil of air. The coil freezes, the unit stops cooling properly, and the compressor runs longer for less. That is the path from a ten-ringgit filter to a repair, and it usually happens in the three months between two visits.",
          "It also changes what the quarterly wash achieves. Cleaning a coil that has been running behind a clean filter produces a better result than cleaning one that has been half-blocked since the last visit, for the same money.",
          "And it removes the most common source of complaints in a serviced office: the unit that was \"just done\" and still is not cold. That complaint is nearly always a filter, and it is nearly always nobody's job.",
        ],
      },
      {
        heading: "How to hand it over to a new staff member",
        paragraphs: [
          "Keep the card where the filters are, not in a folder. Show the new person once, on the actual unit, and let them do it while you watch. Two minutes of teaching replaces a paragraph of instructions.",
          "Add a line to the cleaning contractor's scope if you use one, with the frequency per room type and a clause that the tick sheet is checked monthly. That is the version that survives a change of staff, a change of contractor, and a change of manager.",
        ],
      },
    ],
    ms: [
      {
        heading: "Jurang antara kontrak dan habuk",
        paragraphs: [
          "Kontrak pejabat biasanya menyebut servis suku tahunan, separuh tahunan atau tahunan — jadual yang dibina sekitar gegelung, blower dan saliran. Penapis tidak mengikut jam itu. Ia kotor dalam beberapa minggu, dan di pejabat dengan tiga puluh orang, pantri dan bilik pencetak, ia kotor lebih cepat daripada itu.",
          "Jadi mesin tiba pada cucian suku tahunannya dengan penapis yang tersumbat selama dua daripada tiga bulan itu. Cuciannya betul dan hasilnya masih lemah, dan tiada siapa dapat menjelaskan kenapa unit yang baru diservis tidak sejuk.",
          "Penyelesaiannya bukan lebih banyak lawatan. Ia rutin lima minit yang dilakukan oleh seseorang di pejabat, ditulis, dengan nama terhadapnya.",
        ],
      },
      {
        heading: "Kerja siapa, dalam praktiknya",
        paragraphs: [
          "Tiga aturan wujud, dan hanya satu yang bertahan apabila kakitangan bertukar. Yang pertama ialah kerja tiada siapa, yang paling biasa: semua orang menganggap syarikat aircond melakukannya, dan syarikat aircond datang empat kali setahun.",
          "Yang kedua ialah kontraktor pencucian, yang berkesan apabila kontrak menyatakannya — kakitangan mereka sudah berada di bangunan setiap hari, dengan troli, dan membilas penapis ialah tambahan dua minit di bilik yang memang mereka cuci.",
          "Yang ketiga ialah anggota kakitangan yang ditetapkan — pengurus pejabat, admin, atau sesiapa yang memegang kunci pantri. Ini berkesan di pejabat kecil dan gagal di pejabat besar, kerana orang itu berhenti atau sibuk dan tiada siapa perasan sehingga penyejukan menurun.",
          "Mana-mana yang anda pilih, ia mesti satu peranan bernama, bukan satu jabatan, dan ia mesti ada dalam kontrak servis atau skop pencucian. \"Semua orang\" ialah cara ia menjadi tiada siapa.",
        ],
      },
      {
        heading: "Apa rutin itu sebenarnya",
        paragraphs: [
          "Angkat panel depan, tarik keluar penapis, bilas di bawah paip dari sisi bersih, goncang, dan letak untuk kering. Pasang semula dalam keadaan kering. Itulah keseluruhan kerja, dan ia tidak memerlukan alat, tangga atau latihan.",
          "Satu peraturan yang penting: jangan pasang semula dalam keadaan basah. Penapis lembap menumbuhkan sesuatu, dan bau hapak yang menyusul disalahkan pada bangunan, permaidani atau unit sebelah.",
          "Tambah dua perkara semasa panel terbuka: lihat dulang takungan dengan lampu telefon, dan catat apa-apa yang berubah. Dulang basah atau garis mendapan coklat wajar dimaklumkan kepada syarikat servis sebelum lawatan berjadual seterusnya, bukan selepas siling bernoda.",
        ],
        table: {
          head: ["Bilik", "Selang penapis", "Siapa", "Kenapa selang itu"],
          rows: [
            ["Pejabat terbuka, berhawa dingin, tingkap tertutup", "Bulanan", "Kontraktor pencucian atau admin", "Habuk daripada orang, kertas dan permaidani"],
            ["Pantri atau dapur kakitangan", "Dua minggu", "Kontraktor pencucian", "Minyak memerangkap habuk pada penapis"],
            ["Bilik pencetak atau bilik pelayan", "Dua minggu", "IT atau admin", "Habuk kertas mengotorkan penapis cepat"],
            ["Bilik mesyuarat yang digunakan sepanjang hari", "Bulanan", "Kontraktor pencucian", "Penghuni ramai, waktu panjang"],
            ["Penyambut tetamu dan lobi", "Bulanan", "Kontraktor pencucian", "Habuk jalan masuk melalui pintu"],
            ["Pejabat dalam gudang", "Mingguan", "Penyelia tapak", "Habuk persekitaran ialah beban utama"],
          ],
        },
      },
      {
        heading: "Tuliskan, dalam satu halaman",
        paragraphs: [
          "Kad berlamina di pantri, atau satu baris dalam skop pencucian, sudah memadai — tetapi ia memerlukan lima perkara: unit mana, berapa kerap, siapa melakukannya, di mana helaian tanda, dan siapa untuk diberitahu apabila ada yang tidak kena.",
          "Label unit lebih penting daripada bunyinya. \"Yang di atas penyambut tetamu\" tidak kabur; \"unit pejabat\" kabur, dan unit di atas bilik pencetak ialah yang paling perlu dibuat.",
          "Helaian tanda dengan tarikh dan parap mengambil sepuluh saat untuk diisi dan menukar tabiat menjadi rekod. Apabila syarikat servis tiba, helaian itu memberitahu mereka unit mana yang diabaikan, dan laporan menjadi lebih berguna daripada \"semua unit diservis\" yang generik.",
        ],
      },
      {
        heading: "Apa yang ia jimatkan, secara mudah",
        paragraphs: [
          "Penapis tersumbat menghalang udara ke gegelung. Gegelung berais, unit berhenti menyejukkan dengan betul, dan kompressor berjalan lebih lama untuk kurang hasil. Itulah jalan dari penapis sepuluh ringgit ke pembaikan, dan ia biasanya berlaku dalam tiga bulan antara dua lawatan.",
          "Ia juga mengubah apa yang dicapai oleh cucian suku tahunan. Mencuci gegelung yang beroperasi di belakang penapis bersih memberi hasil lebih baik daripada mencuci gegelung yang separuh tersumbat sejak lawatan terakhir, dengan wang yang sama.",
          "Dan ia menyingkirkan punca aduan paling biasa di pejabat yang diservis: unit yang \"baru dibuat\" dan masih tidak sejuk. Aduan itu hampir selalu penapis, dan hampir selalu kerja tiada siapa.",
        ],
      },
      {
        heading: "Cara menyerahkannya kepada kakitangan baharu",
        paragraphs: [
          "Simpan kad itu di tempat penapis, bukan dalam fail. Tunjukkan kepada orang baharu sekali, pada unit sebenar, dan biarkan dia melakukannya sementara anda melihat. Dua minit pengajaran menggantikan satu perenggan arahan.",
          "Tambah satu baris dalam skop kontraktor pencucian jika anda menggunakannya, dengan kekerapan mengikut jenis bilik dan klausa bahawa helaian tanda diperiksa setiap bulan. Itulah versi yang bertahan apabila kakitangan bertukar, kontraktor bertukar, dan pengurus bertukar.",
        ],
      },
    ],
    zh: [
      {
        heading: "合同和灰尘之间的那道缝",
        paragraphs: [
          "办公室合同写的通常是季度、半年或年度保养 —— 那个节奏是围着盘管、风轮和排水定的。滤网不按这个钟走。它是几周就积满的，而一间三十个人、有茶水间和打印室的办公室，比那还快。",
          "于是机器带着一块已经堵了两个月（三个月中两个月）的滤网，来做它的季度清洗。洗得没错，结果还是差，而没人解释得清「刚保养完怎么还不冷」。",
          "解决办法不是多来几趟，而是一个五分钟的例行，由办公室里某个人做，写下来，写上名字。",
        ],
      },
      {
        heading: "这事实际上归谁",
        paragraphs: [
          "现实里有三种安排，只有一种能扛住人员流动。第一种是「没人管」，也最常见：大家都以为空调公司会做，而空调公司一年来四次。",
          "第二种是保洁公司，合同写明就成立 —— 他们的人本来就每天在楼里、推着车，冲一块滤网是两分钟的事，房间本来就在打扫。",
          "第三种是指定一个人 —— 行政、办公室经理、或者拿茶水间钥匙的那位。小办公室这样最好，大办公室容易塌：人一走或者一忙，就没人发现，直到冷了才发现不对劲。",
          "不管选哪种，都要落到一个**有名有姓的岗位**，不是一个「部门」，而且要写进保养合同或者保洁范围里。「大家」就是「没人」的另一种写法。",
        ],
      },
      {
        heading: "这个例行到底是什么",
        paragraphs: [
          "掀起前面板、抽出滤网、从干净的一面用水冲、甩一甩、放着晾干，干了再装回去。整个活就这样，不用工具、不用梯子、不用培训。",
          "唯一要紧的规矩：别湿着装回去。湿的滤网会长东西，接下来的霉味会被算到楼、地毯、隔壁单位头上。",
          "面板开着的时候顺手做两件事：用手机灯照一下接水盘，记下有什么变化。盘里有水、或者一圈褐色的水位线，在下次计划上门之前就该告诉保养公司 —— 不是等天花板出印了再说。",
        ],
        table: {
          head: ["房间", "滤网间隔", "谁做", "为什么是这个间隔"],
          rows: [
            ["开放式办公，开空调、窗关着", "每月", "保洁公司或行政", "人、纸和地毯带来的灰"],
            ["茶水间或员工厨房", "两周", "保洁公司", "油把灰粘在滤网上"],
            ["打印室或机房", "两周", "IT 或行政", "纸粉糊滤网很快"],
            ["全天在用的会议室", "每月", "保洁公司", "人多、时间长"],
            ["前台和门厅", "每月", "保洁公司", "街上带进来的灰"],
            ["仓库里的办公室", "每周", "现场主管", "环境粉尘就是主要负荷"],
          ],
        },
      },
      {
        heading: "写下来，一页就够",
        paragraphs: [
          "茶水间贴一张过塑卡，或者在保洁范围里加一行 —— 但里面要有五样：哪几台、多久一次、谁做、勾选表在哪、发现不对告诉谁。",
          "机位标签比听起来重要。「前台上面那台」不含糊；「办公室那几台」含糊，而打印室上面那台恰恰是最需要做的。",
          "带日期和签字的勾选表，填一次十秒钟，却把一个习惯变成一份记录。保养公司上门时，这张表告诉他们哪几台被落下了，报告也就不再是笼统的「全部已保养」。",
        ],
      },
      {
        heading: "省下的是什么",
        paragraphs: [
          "堵住的滤网让盘管缺风。盘管结冰、制冷变差、压缩机为更少的效果多跑。这就是从一块十块钱的滤网走到一次维修的路，而它通常发生在两次上门之间的那三个月里。",
          "它也改变了季度清洗能拿到什么。洗一块一直躲在干净滤网后面的盘管，和洗一块从上次保养起就半堵着的盘管，同样的钱，结果不同。",
          "它还拿掉了「有保养的办公室」里最常见的投诉来源：刚做过，还是不冷。那条投诉几乎总是滤网，也几乎总是没人管的活。",
        ],
      },
      {
        heading: "怎么移交给新同事",
        paragraphs: [
          "卡片放在滤网旁边，不要放进文件夹。在真机前面教一次，让对方做、你在旁边看。两分钟的教学，胜过一段说明文字。",
          "如果用保洁公司，就在范围里加一行，按房间类型写频率，再加一条「每月检查勾选表」的条款。这个版本能扛过换人、换公司、换经理。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Our contract says quarterly. Does that include filters?",
        answer:
          "It includes the filters on the day of the visit, which is not the same thing. Ask the contractor to state in the report when each filter was cleaned, and you will see the gap immediately.",
      },
      {
        question: "Can staff damage the unit by doing this?",
        answer:
          "Rinsing a filter cannot. The risk is in the two things people do next: forcing a filter back the wrong way, or opening the panel further than it hinges. Show both once and the risk is gone.",
      },
      {
        question: "What if the building has a central plant instead of splits?",
        answer:
          "Filter changes on an AHU or FCU are still a routine, but the access is different and often needs a permit. That is a conversation with the building's M&E team, not an office admin with a tap.",
      },
      {
        question: "Is filter cleaning in a typical office contract?",
        answer:
          "Sometimes, and it is the clause most often assumed rather than read. Put it in the schedule with a frequency and a name, or it becomes nobody's job between visits.",
      },
      {
        question: "How often do office filters actually need cleaning?",
        answer:
          "In a normal office, every two to four weeks. In a dusty or crowded floor, weekly. The unit will tell you: reduced airflow, a musty smell at start-up and a room that takes longer to cool are all the same message.",
      },
    ],
    ms: [
      {
        question: "Kontrak kami menyebut suku tahunan. Adakah itu termasuk penapis?",
        answer:
          "Ia termasuk penapis pada hari lawatan, dan itu bukan perkara yang sama. Minta kontraktor menyatakan dalam laporan bila setiap penapis dicuci, dan anda akan nampak jurangnya dengan segera.",
      },
      {
        question: "Bolehkah kakitangan merosakkan unit dengan melakukan ini?",
        answer:
          "Membilas penapis tidak boleh. Risikonya ada pada dua perkara yang orang buat selepas itu: memaksa penapis masuk dengan cara salah, atau membuka panel melebihi engselnya. Tunjukkan kedua-duanya sekali dan risikonya hilang.",
      },
      {
        question: "Bagaimana jika bangunan mempunyai loji pusat dan bukan unit berasingan?",
        answer:
          "Penukaran penapis pada AHU atau FCU masih satu rutin, tetapi aksesnya berbeza dan selalunya memerlukan permit. Itu perbualan dengan pasukan M&E bangunan, bukan admin pejabat dengan paip air.",
      },
      {
        question: "Adakah cucian penapis termasuk dalam kontrak pejabat biasa?",
        answer:
          "Kadang-kadang, dan itulah klausa yang paling kerap diandaikan bukan dibaca. Masukkan dalam jadual dengan kekerapan dan nama, atau ia menjadi kerja tiada tuan antara lawatan.",
      },
      {
        question: "Berapa kerap penapis pejabat perlu dicuci?",
        answer:
          "Di pejabat biasa, setiap dua hingga empat minggu. Di tingkat berdebu atau sesak, setiap minggu. Unit akan memberitahu anda: aliran udara berkurang, bau hapak ketika mula dan bilik yang lebih lama menyejuk semuanya mesej yang sama.",
      },
    ],
    zh: [
      {
        question: "我们合同是季度的，包含滤网吗？",
        answer:
          "包含的是「上门那天」的滤网，这跟「一直干净」不是一回事。让保养公司在报告里写明每块滤网是哪天清的，缝在哪一眼就看出来了。",
      },
      {
        question: "员工自己做会不会弄坏机器？",
        answer:
          "冲滤网不会。风险在之后两个动作：硬把滤网反着塞回去，或者把面板掰过铰链。这两件各示范一次，风险就没了。",
      },
      {
        question: "如果楼里是中央空调不是分体机呢？",
        answer:
          "AHU 或 FCU 换滤网也还是例行工作，但进出方式不同，常常要办许可。那是跟楼宇机电团队谈的事，不是行政拿个水龙头能解决的。",
      },
      {
        question: "一般办公室合约含洗滤网吗？",
        answer:
          "有时含，而这正是最常靠假定、最少被读的那一条。要在排期里写清频率和负责人，否则两次上门之间就是没人管。",
      },
      {
        question: "办公室滤网实际多久洗一次？",
        answer:
          "普通办公室两到四周一次，灰尘大或人多的楼层每周一次。机器会告诉你：风变小、开机有霉味、房间降温变慢，都是同一句话。",
      },
    ],
  },
  related: {
    services: ["commercial", "servicing"],
    problems: ["notCooling", "weakAirflow", "badSmell"],
    posts: ["office-aircond-service-kl", "commercial-vs-residential-aircond-service", "wall-mounted-aircond-monthly-check"],
  },
};

export default post;
