import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "wall-mounted-aircond-service-walkthrough",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Inside a wall-mounted air-cond service",
    ms: "Di dalam servis aircond unit dinding",
    zh: "壁挂式空调保养，那一个小时里到底做了什么",
  },
  excerpt: {
    en: "An hour of someone's time, a dirty filter and a receipt is not a service. Here is the order the work happens in, what each step is for, and what a technician should be able to show you at the end.",
    ms: "Satu jam masa seseorang, penapis kotor dan resit bukanlah satu servis. Inilah urutan kerjanya, tujuan setiap langkah, dan apa yang juruteknik sepatutnya boleh tunjukkan pada akhirnya.",
    zh: "一个人一个小时、一块脏滤网加一张收据，不叫保养。这一页讲的是工序的顺序、每一步为什么存在，以及技师在结束前应该能拿出什么给你看。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/wall-mounted-aircond-service-walkthrough.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician's gloved hands brushing the coil of an open wall-mounted unit, with a drip bag and a cloth below",
      ms: "Tangan juruteknik bersarung memberus gegelung unit dinding yang terbuka, dengan beg titisan dan kain di bawahnya",
      zh: "技师戴着手套刷洗打开的壁挂机盘管，下方挂着接水袋和一块布",
    },
  },
  body: {
    en: [
      {
        heading: "Before anything is opened",
        paragraphs: [
          "A service that starts with a screwdriver is a service that will not be able to tell you whether it helped. The first five minutes belong to measurements: room temperature, supply air temperature at the louvre, the running current drawn by the outdoor unit, and how the unit sounds at the moment it starts.",
          "Those four readings are the baseline. Without them, \"it feels colder now\" is the only claim anyone can make, and that claim is worth nothing in a report to a landlord or a warranty conversation with a manufacturer.",
          "This is also when the condition of the unit should be recorded as it was found — a cracked louvre, a stain on the ceiling board, an outdoor bracket with rust at the weld. Anything noted now is a fact; anything noted after the work is an argument.",
        ],
      },
      {
        heading: "Filters and casing: the part you could do yourself",
        paragraphs: [
          "The filters come out, get washed under a tap, dried and refitted. The casing and the louvre are wiped. This is genuinely the part of the job a household can do monthly, and doing it monthly is the cheapest thing anyone can do for an air-cond.",
          "What the technician adds is judgement: whether the filter is torn at the corner, whether dust has already passed it and coated the coil face, whether the blower wheel behind the filter is furry. A filter that looks clean while the coil behind it is grey tells you the filter was cleaned but the machine was not.",
          "On a unit that has run in a kitchen or beside a balcony where laundry dries, expect the filter to be holding lint as much as dust. Lint does not rinse out as easily, and it is one of the reasons a kitchen unit needs a different rhythm from a bedroom unit.",
        ],
      },
      {
        heading: "The coil: dry service versus chemical wash",
        paragraphs: [
          "On a normal service the coil is cleaned dry — brushed and vacuumed on the face you can reach, with the blower turned by hand to clear what has collected on the blades. It restores airflow through the fin pack. It does not remove the film that has bonded to the aluminium.",
          "A chemical wash is the same job plus a coil cleaner: the coil is sprayed, allowed to work, then flushed with water at controlled pressure, with the runoff caught in a bag rather than sent down a wall. That is what the extra money buys, and it is the only way to get back the heat transfer a dirty coil has lost.",
          "A chemical overhaul is a third thing again: the unit comes off the wall, the coil is cleaned from both faces on a bench, and the unit goes back on with a new flare and a pressure test. If a service followed by a wash still leaves the unit weak, the overhaul is the next honest step — and if the coil fins crumble when touched, the honest answer is that no cleaning will bring it back.",
        ],
      },
      {
        heading: "Blower, drain and the two complaints people actually make",
        paragraphs: [
          "Almost every complaint that arrives after a service is one of two things: it smells, or it drips. Both live in the parts nobody photographs — the blower wheel and the drain.",
          "The blower wheel is a cage of blades that collects dust on every one of them, and the dust holds moisture. That is the source of the musty smell that a filter wash never fixes. Wiping the visible part of the wheel is not enough; the blades have to be cleaned around the cage or the smell returns within weeks.",
          "The drain pan gets flushed, the line is blown through and then proved with water poured in at the pan. Proving it matters more than flushing it: a line that drains slowly in the dry season is a ceiling stain in the wet one. On a cassette the pump and float switch are tested at the same time, because a cassette cannot drain by gravity.",
        ],
      },
      {
        heading: "Outdoor unit and the checks that protect the machine",
        paragraphs: [
          "The condenser coil is cleaned from the outside in, with the isolator off. On a unit mounted in a back lane, on a roof deck or on a balcony ledge, the condition of the bracket is part of the job — rust at a weld or a bracket that has lost metal is a reportable defect, not something to refit a condenser onto.",
          "The electrical side is a look, not a repair: the isolator, the plug top or the outdoor supply, and whether the cable insulation has gone brittle in the sun. Anything that needs the consumer unit opened is electrical work and belongs to an electrician, and a service company that starts rewiring during a wash is doing something it should not.",
          "Finally the unit is run and measured again: supply air temperature, running current, and the drain watched under load. The difference between the first readings and these is the only honest measure of what the visit achieved.",
        ],
      },
      {
        heading: "What the report should say",
        paragraphs: [
          "A written record per unit, in plain language: what was measured before and after, what was cleaned, what was found and what it will need. Findings are not upsells — a frayed cable, a bracket with rust, a drain that is holding water in a sag are facts that belong to the person paying for the visit.",
          "If a report says only that the unit was serviced and is in good condition, it tells you nothing you can act on. The useful version has numbers in it.",
        ],
        table: {
          head: ["Step", "Normal service", "Chemical wash"],
          rows: [
            ["Baseline readings", "Yes", "Yes"],
            ["Filters and casing", "Yes", "Yes"],
            ["Coil", "Brushed and vacuumed dry", "Cleaner applied and flushed"],
            ["Blower wheel", "Blown out", "Cleaned around the cage"],
            ["Drain", "Flushed and proved", "Flushed, proved, pan treated"],
            ["Outdoor condenser", "Brushed", "Washed"],
            ["Readings after, and a report", "Yes", "Yes"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Sebelum apa-apa dibuka",
        paragraphs: [
          "Servis yang bermula dengan pemutar skru ialah servis yang tidak akan dapat memberitahu sama ada ia membantu. Lima minit pertama milik pengukuran: suhu bilik, suhu udara keluar pada louvre, arus operasi yang ditarik unit luar, dan bunyi unit pada saat ia dihidupkan.",
          "Empat bacaan itu ialah garis dasar. Tanpanya, \"rasanya lebih sejuk sekarang\" ialah satu-satunya dakwaan yang boleh dibuat, dan dakwaan itu tidak bernilai dalam laporan kepada tuan rumah atau dalam perbualan waranti dengan pengeluar.",
          "Ini juga masa untuk merekod keadaan unit seperti ia dijumpai — louvre retak, kesan pada papan siling, pendakap luar berkarat pada kimpalan. Apa-apa yang dicatat sekarang ialah fakta; apa-apa yang dicatat selepas kerja ialah perbalahan.",
        ],
      },
      {
        heading: "Penapis dan selongsong: bahagian yang anda boleh buat sendiri",
        paragraphs: [
          "Penapis dikeluarkan, dibasuh di bawah paip, dikeringkan dan dipasang semula. Selongsong dan louvre dilap. Ini benar-benar bahagian kerja yang boleh dilakukan isi rumah setiap bulan, dan melakukannya setiap bulan ialah perkara termurah yang boleh dilakukan pada mana-mana aircond.",
          "Apa yang juruteknik tambah ialah pertimbangan: sama ada penapis koyak di penjuru, sama ada habuk sudah melepasinya dan menyaluti permukaan gegelung, sama ada roda blower di belakang penapis sudah berbulu. Penapis yang kelihatan bersih sedangkan gegelung di belakangnya kelabu memberitahu anda penapis dicuci tetapi mesin tidak.",
          "Pada unit yang beroperasi di dapur atau di sebelah balkoni tempat kain dijemur, jangkakan penapis memegang bulu kain sebanyak habuk. Bulu kain tidak mudah dibilas, dan itulah salah satu sebab unit dapur perlukan rentak berbeza daripada unit bilik tidur.",
        ],
      },
      {
        heading: "Gegelung: servis kering berbanding cuci kimia",
        paragraphs: [
          "Pada servis biasa, gegelung dibersihkan secara kering — diberus dan divakum pada permukaan yang boleh dicapai, dengan blower dipusing dengan tangan untuk menyingkirkan apa yang terkumpul pada bilah. Ia memulihkan aliran udara melalui sirip. Ia tidak menyingkirkan filem yang telah melekat pada aluminium.",
          "Cuci kimia ialah kerja yang sama ditambah pencuci gegelung: gegelung disembur, dibiarkan bertindak, kemudian dibilas dengan air pada tekanan terkawal, dengan air buangan ditakung dalam beg dan bukan dibiarkan menuruni dinding. Itulah yang dibeli oleh bayaran tambahan, dan itulah satu-satunya cara memulihkan pemindahan haba yang hilang.",
          "Overhaul kimia ialah perkara ketiga: unit ditanggalkan dari dinding, gegelung dibersihkan dari kedua-dua permukaan di atas bangku, dan unit dipasang semula dengan flare baharu serta ujian tekanan. Jika servis diikuti cucian masih meninggalkan unit lemah, overhaul ialah langkah jujur seterusnya — dan jika sirip gegelung hancur apabila disentuh, jawapan jujurnya ialah tiada pencucian dapat memulihkannya.",
        ],
      },
      {
        heading: "Blower, saliran dan dua aduan yang sebenarnya dibuat orang",
        paragraphs: [
          "Hampir setiap aduan yang datang selepas servis ialah salah satu daripada dua: berbau, atau menitis. Kedua-duanya tinggal di bahagian yang tiada siapa bergambar — roda blower dan saliran.",
          "Roda blower ialah sangkar bilah yang mengumpul habuk pada setiap bilah, dan habuk itu menyimpan lembapan. Itulah sumber bau hapak yang tidak pernah dihilangkan oleh basuhan penapis. Mengelap bahagian roda yang kelihatan tidak memadai; bilah perlu dibersihkan sekeliling sangkar atau bau akan kembali dalam beberapa minggu.",
          "Dulang saliran dibilas, saluran dihembus dan kemudian dibuktikan dengan air dituang ke dalam dulang. Membuktikannya lebih penting daripada membilasnya: saluran yang mengalir perlahan pada musim kering ialah kesan siling pada musim hujan. Pada cassette, pam dan suis apungan diuji pada masa yang sama, kerana cassette tidak boleh menyalir secara graviti.",
        ],
      },
      {
        heading: "Unit luar dan pemeriksaan yang melindungi mesin",
        paragraphs: [
          "Gegelung kondenser dibersihkan dari luar ke dalam, dengan pengasing dimatikan. Pada unit yang dipasang di lorong belakang, di atas dek bumbung atau di birai balkoni, keadaan pendakap ialah sebahagian daripada kerja — karat pada kimpalan atau pendakap yang telah kehilangan logam ialah kecacatan yang perlu dilaporkan, bukan sesuatu untuk memasang semula kondenser di atasnya.",
          "Bahagian elektrik ialah pemerhatian, bukan pembaikan: pengasing, plag atau bekalan luar, dan sama ada penebat kabel telah rapuh di bawah matahari. Apa-apa yang memerlukan papan agihan dibuka ialah kerja elektrik dan milik juruelektrik, dan syarikat servis yang mula mendawai semula semasa cucian sedang melakukan sesuatu yang tidak sepatutnya.",
          "Akhirnya unit dijalankan dan diukur semula: suhu udara keluar, arus operasi, dan saliran diperhati di bawah beban. Perbezaan antara bacaan pertama dan bacaan ini ialah satu-satunya ukuran jujur tentang apa yang dicapai oleh lawatan itu.",
        ],
      },
      {
        heading: "Apa yang laporan sepatutnya katakan",
        paragraphs: [
          "Rekod bertulis seunit, dalam bahasa biasa: apa yang diukur sebelum dan selepas, apa yang dibersihkan, apa yang ditemui dan apa yang akan diperlukan. Penemuan bukan jualan tambahan — kabel yang terhurai, pendakap berkarat, saliran yang menakung air di lekuk ialah fakta milik orang yang membayar lawatan itu.",
          "Jika laporan hanya menyatakan unit telah diservis dan berada dalam keadaan baik, ia tidak memberitahu apa-apa yang boleh anda tindak lanjuti. Versi yang berguna ada angka di dalamnya.",
        ],
        table: {
          head: ["Langkah", "Servis biasa", "Cuci kimia"],
          rows: [
            ["Bacaan garis dasar", "Ya", "Ya"],
            ["Penapis dan selongsong", "Ya", "Ya"],
            ["Gegelung", "Diberus dan divakum kering", "Pencuci disapu dan dibilas"],
            ["Roda blower", "Dihembus", "Dibersihkan sekeliling sangkar"],
            ["Saliran", "Dibilas dan dibuktikan", "Dibilas, dibuktikan, dulang dirawat"],
            ["Kondenser luar", "Diberus", "Dicuci"],
            ["Bacaan selepas, dan laporan", "Ya", "Ya"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "在动手拆任何东西之前",
        paragraphs: [
          "一上来就拿螺丝刀的那种「保养」，事后没法告诉你它到底有没有帮忙。前五分钟应该属于测量：房间温度、出风口送风温度、室外机运行电流，以及机器启动那一刻的声音。",
          "这四个读数就是基线。没有它，「现在感觉凉了」是唯一能说的话 —— 而这句话在给房东的报告里、在向厂家申请保修的对话里，一分钱都不值。",
          "这也是记录机器现状的时候：格栅是否开裂、天花板上有没有水渍、室外支架的焊缝有没有锈。此刻写下来的是事实，干完活再写下来的是争论。",
        ],
      },
      {
        heading: "滤网和外壳：这部分你自己也能做",
        paragraphs: [
          "滤网拆下、水冲、晾干、装回，外壳和格栅擦干净。这一段确实是住户每月都能自己做的，而每月做一次，是任何空调身上最便宜的一件事。",
          "技师多加的是判断：滤网角上有没有裂、灰是不是已经穿过去糊在盘管表面、滤网后面的风轮是不是已经毛了。滤网看着干净、后面盘管却是灰的 —— 说明洗的是滤网，不是机器。",
          "装在厨房里、或者挨着晾衣阳台的机器，滤网上多半一半是棉絮。棉絮比灰难冲，这也正是厨房机需要和卧室机不同的节奏的原因之一。",
        ],
      },
      {
        heading: "盘管：常规保养与化学清洗的区别",
        paragraphs: [
          "常规保养里盘管是干洗的 —— 用刷子和吸尘处理能碰到的正面，用手转动风轮把叶片上的积灰带走。它恢复的是通过翅片的风量，去除不了已经附着在铝面上的那层膜。",
          "化学清洗是同一套工序加上盘管清洁剂：喷涂、等待起效、用受控水压冲净，废水接在袋子里而不是顺着墙流。多出来的钱买的就是这一段，也是唯一能把脏盘管丢掉的换热能力拿回来的办法。",
          "化学大修又是另一件事：机器从墙上拆下来，盘管在台面上正反两面清洗，装回去时换新喇叭口并做压力测试。如果保养加清洗之后机器仍然没劲，大修就是下一步诚实的做法 —— 而如果翅片一碰就碎，诚实的答案是洗不回来了。",
        ],
      },
      {
        heading: "风轮、排水，和人们真正会投诉的两件事",
        paragraphs: [
          "保养之后来的投诉，几乎只有两种：有味道，或者滴水。这两件事都藏在没人拍照的地方 —— 风轮和排水。",
          "风轮是一圈叶片组成的笼子，每一片都积灰，而灰吸水。这就是滤网洗过也去不掉的霉味来源。擦一擦看得见的那段没用；叶片要绕着笼子逐片清，否则几周内味道会回来。",
          "接水盘冲洗、排水管吹通，然后倒水验证。验证比冲洗更要紧：旱季里慢慢流的管子，到了雨季就是天花板上的水渍。卡式机的冷凝水泵和浮子开关要同时测，因为卡式机靠不了重力排水。",
        ],
      },
      {
        heading: "室外机，以及那些保护机器本身的检查",
        paragraphs: [
          "冷凝器盘管断电后由外向内清洗。装在后巷、屋顶平台或阳台檐台上的机器，支架的状态属于这一次的工作 —— 焊缝起锈、支架掉肉，是要写进报告的缺陷，不是把冷凝器装回上去了事。",
          "电气部分只是看，不是修：隔离开关、插头或室外供电，电缆绝缘有没有被晒脆。需要打开配电箱的活儿属于电工；保养途中开始重新布线的公司，是在做它不该做的事。",
          "最后把机器开机再测一遍：送风温度、运行电流，并在带负荷的情况下观察排水。与开头那组读数的差值，才是这次上门唯一诚实的成绩单。",
        ],
      },
      {
        heading: "报告上应该写什么",
        paragraphs: [
          "逐台一份书面记录，用平常话写：前后各测了什么、洗了什么、发现了什么、接下来需要什么。发现不等于推销 —— 磨破的电缆、生锈的支架、在某处下坠积水的排水，都是付钱这一次上门的人应当知道的事实。",
          "如果报告只写「已保养，状况良好」，那它没有任何你能拿来行动的信息。有用的那一版，里面是有数字的。",
        ],
        table: {
          head: ["步骤", "常规保养", "化学清洗"],
          rows: [
            ["基线读数", "有", "有"],
            ["滤网与外壳", "有", "有"],
            ["盘管", "刷洗并干吸", "喷清洁剂后冲净"],
            ["风轮", "吹净", "绕笼逐片清洗"],
            ["排水", "冲通并验证", "冲通、验证、接水盘处理"],
            ["室外冷凝器", "刷洗", "水洗"],
            ["收尾读数与报告", "有", "有"],
          ],
        },
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How long should a wall-mounted service take?",
        answer:
          "Thirty to forty-five minutes per unit for a normal service, and around ninety minutes for a chemical wash, including set-up and the readings at both ends. If a technician is in and out in ten minutes, the coil, the blower and the drain were not touched.",
      },
      {
        question: "Do I have to be home for it?",
        answer:
          "For an indoor unit, yes — someone has to let the technician in and switch the unit on. For an outdoor-only job, a building with a management office and a key is often enough. A report with photographs is what makes it workable when nobody is there.",
      },
      {
        question: "Is a chemical wash worth it every year?",
        answer:
          "For a bedroom used at night, every twelve to eighteen months is usually enough. For a living room used all day, a kitchen unit, or a unit near a road or a renovation, every six to twelve months is the honest interval. The test is airflow, not the calendar.",
      },
      {
        question: "Should I watch the technician work?",
        answer:
          "Yes, at least at the start and the end: see the filter come out, the water test go in, and the drain run. Watching is not distrust; it is how you learn what a normal visit looks like.",
      },
      {
        question: "What should the unit look like when the visit is finished?",
        answer:
          "Dry, level, with the casing fully clipped and no water in the pan or on the floor. Run it before the technician leaves and check both ends: cold air in, warm air and a dry floor out.",
      },
    ],
    ms: [
      {
        question: "Berapa lama servis unit dinding sepatutnya mengambil masa?",
        answer:
          "Tiga puluh hingga empat puluh lima minit seunit untuk servis biasa, dan sekitar sembilan puluh minit untuk cuci kimia, termasuk penyediaan dan bacaan pada kedua-dua hujung. Jika juruteknik masuk dan keluar dalam sepuluh minit, gegelung, blower dan saliran tidak disentuh.",
      },
      {
        question: "Perlukah saya ada di rumah?",
        answer:
          "Untuk unit dalam, ya — seseorang perlu membuka pintu dan menghidupkan unit. Untuk kerja luar sahaja, bangunan dengan pejabat pengurusan dan kunci selalunya memadai. Laporan dengan gambar yang menjadikannya boleh dilaksanakan apabila tiada sesiapa di rumah.",
      },
      {
        question: "Adakah cuci kimia berbaloi setiap tahun?",
        answer:
          "Untuk bilik tidur yang digunakan pada waktu malam, setiap dua belas hingga lapan belas bulan biasanya memadai. Untuk ruang tamu yang digunakan sepanjang hari, unit dapur, atau unit berhampiran jalan atau kerja ubah suai, selang enam hingga dua belas bulan ialah yang jujur. Ujiannya ialah aliran udara, bukan kalendar.",
      },
      {
        question: "Patutkah saya melihat juruteknik bekerja?",
        answer:
          "Ya, sekurang-kurangnya pada permulaan dan akhir: lihat penapis keluar, ujian air masuk, dan saliran mengalir. Melihat bukan tanda tidak percaya; ia cara anda belajar rupa lawatan biasa.",
      },
      {
        question: "Bagaimana unit patut kelihatan selepas lawatan selesai?",
        answer:
          "Kering, rata, selongsong diklip sepenuhnya dan tiada air dalam dulang atau di lantai. Jalankan sebelum juruteknik pergi dan periksa kedua-dua hujung: udara sejuk masuk, udara hangat dan lantai kering keluar.",
      },
    ],
    zh: [
      {
        question: "壁挂机保养应该花多久？",
        answer:
          "常规保养每台三十到四十五分钟，化学清洗约九十分钟，含布置和前后两次读数。如果技师十分钟就进出完事，那盘管、风轮和排水根本没碰过。",
      },
      {
        question: "保养时我需要在场吗？",
        answer:
          "做室内机需要 —— 得有人开门、开机。只做室外的话，有管理处和钥匙通常就够。带照片的报告，就是没人在场也能验收的关键。",
      },
      {
        question: "每年都做化学清洗值得吗？",
        answer:
          "夜里用的卧室，十二到十八个月一次通常够。整天用的客厅、厨房机，或者临街、刚装修过的机器，六到十二个月才是诚实的间隔。判断依据是风量，不是日历。",
      },
      {
        question: "该不该看着技师做？",
        answer:
          "该，至少开头和收尾要看：看滤网拆出来、试水倒进去、排水在流。看不是不信任，是你学着辨认一次正常的上门长什么样。",
      },
      {
        question: "做完之后机器该是什么样？",
        answer:
          "干、平、外壳卡扣全到位，接水盘和地上都没有水。技师走之前开机试：先进冷风，室外出热风、地面是干的。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["notCooling", "badSmell", "waterLeaking"],
    posts: ["wall-mounted-aircond-monthly-check", "what-kills-a-wall-mounted-aircond", "wall-mounted-aircond-water-dripping"],
  },
};

export default post;
