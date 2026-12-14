import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "cassette-aircond-drain-pump-failure",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "When a cassette's drain pump fails",
    ms: "Bila pam saliran cassette rosak",
    zh: "卡式机排水泵坏了怎么办",
  },
  excerpt: {
    en: "A cassette cannot drain by gravity, so a failed pump is not a slow leak — it is a ceiling waiting to stain. The symptoms, the float switch, and what fails.",
    ms: "Cassette tidak boleh menyalir secara graviti, jadi pam rosak bukan kebocoran perlahan — ia siling yang menunggu dikotori. Simptom, suis apungan, dan punca.",
    zh: "卡式机没法靠重力排水，所以泵一坏就不是「慢慢漏」，而是等着出黄印的天花。症状、浮子开关，以及一只泵和一片天花的账怎么算。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/cassette-aircond-drain-pump-failure.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A brown water stain on a ceiling tile beneath a cassette, with a bucket on the floor under it",
      ms: "Kesan air coklat pada jubin siling di bawah cassette, dengan baldi di lantai bawahnya",
      zh: "卡式机下方天花板上的一片褐色水渍，地板上放着一个接水的桶",
    },
  },
  body: {
    en: [
      {
        heading: "Why a cassette needs a pump at all",
        paragraphs: [
          "A wall unit sits above its drain, so gravity does the work. A cassette hangs below the ceiling with its pan inside the casing, and the drain has to leave through the ceiling void — often uphill, or across a room to a stack, or into a riser that is higher than the pan.",
          "So every cassette has a small condensate pump with a float switch. The float rises as water collects, the pump runs, and the water is pushed out through a thin flexible line. When the pump stops working, the pan fills, and the first you know about it is usually a mark on a ceiling tile.",
          "That is the difference from a wall unit. A blocked wall-unit drain drips into a room you can see. A blocked cassette pump drips into the ceiling of the floor below, and by the time it shows, the water has been travelling for a while.",
        ],
      },
      {
        heading: "The symptoms, in the order they appear",
        paragraphs: [
          "First, a gurgling or ticking sound from the unit while it runs — the pump trying to start or running dry. It is quiet and easy to miss, and it is the cheapest moment to act.",
          "Second, the unit cuts out on its own after twenty to forty minutes. Most cassettes use the float switch as a safety: water at the high level shuts the cooling down so the pan does not overflow. A cassette that stops by itself and restarts later is telling you the pan is filling.",
          "Third, water at the panel: drips from the corner of the louvre assembly, a damp patch on the ceiling tile beside the unit, or a brown ring on the tile. By this point the pan has been overflowing for some time, and the ceiling is already wet.",
          "Fourth, an error code. Many brands show a water-full or drain fault code, and it should be read rather than cleared — clearing it just resets the timer on the damage.",
        ],
      },
      {
        heading: "What actually fails",
        paragraphs: [
          "The pump motor itself, usually from age or from running dry because the pan was full of sludge and the inlet was choked. The impeller wears, the pump gets noisy, then it stops.",
          "The float switch, which sticks in the down position so the pump never runs, or sticks up so the unit refuses to cool even though the pan is empty. A stuck float is the fault most often misdiagnosed as a board failure.",
          "The line, which kinks, scales up, or is blocked by the biofilm that grows in any standing condensate. A pump can be perfectly healthy and still fail to move water through a blocked tube.",
          "And the drain pan itself, which cracks at the outlet or corrodes through — rare, but it presents exactly like a failed pump and cannot be fixed by replacing the pump.",
        ],
      },
      {
        heading: "What to do before the technician arrives",
        paragraphs: [
          "Switch the unit off at the remote and, if water is anywhere near the ceiling board or a light fitting, at the isolator. Do not keep resetting the error and running it: every cycle adds water to a pan that already cannot empty.",
          "Put a bucket or towel under the panel, and if the ceiling is a plasterboard one, check the floor above for a damp patch — water that has left the pan is now in the ceiling, and the ceiling is the expensive part.",
          "Do not open the panel to look. The pan is above the electrical parts on most cassettes, and a wet board turns a pump replacement into a board replacement.",
        ],
      },
      {
        heading: "Pump, float, line or pan — the four outcomes",
        paragraphs: [
          "The diagnosis matters because the four outcomes are priced very differently. A blocked line is a flush. A stuck float is a clean or a switch. A failed pump is a part. A cracked pan is a much bigger job, and one that is worth knowing about before agreeing to a pump.",
          "A good technician will test in that order: blow the line through, check the float with the pan dry, then run the pump into a container and watch the flow. If the pump runs and nothing moves, the line is blocked. If the pump does not run and the float is free, the pump or its supply has failed.",
          "Ask which of the four it was. It changes what gets replaced, and it changes what you should expect to pay.",
        ],
        table: {
          head: ["Symptom", "Most likely", "Test", "Fix"],
          rows: [
            ["Gurgling while running, no water yet", "Pump struggling or running dry", "Run the pump into a container", "Clear the line, then the pump"],
            ["Unit stops after 20–40 minutes, restarts later", "Float switch at high level", "Check float movement with pan dry", "Clean or replace the switch"],
            ["Water at the panel or a ceiling tile", "Pan overflowing", "Inspect pan and outlet", "Clear the blockage, dry the ceiling"],
            ["Error code returns after clearing", "Pump or float fault", "Read the code, test the pump", "Replace the failed part"],
            ["Pump runs, no water moves", "Blocked or kinked line", "Disconnect at the outlet", "Flush or re-run the line"],
          ],
        },
      },
      {
        heading: "Why this belongs in the service, not in the repair bill",
        paragraphs: [
          "The pump and float are tested during a proper cassette wash — that is one of the reasons a cassette costs more to service than a wall unit. A service that does not test them has skipped the part of the job that prevents the ceiling stain.",
          "If a pump fails a month after a wash, the first question is whether it was tested at the time. A pump that was already noisy then, and was left in place, is a conversation about the last invoice, not a new fault.",
          "On a building with twenty cassettes, one failed pump a year is normal. Twenty is a maintenance problem: sludge in every pan, and nobody checking the floats.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kenapa cassette memerlukan pam",
        paragraphs: [
          "Unit dinding berada di atas salirannya, jadi graviti melakukan kerja. Cassette tergantung di bawah siling dengan dulang di dalam selongsong, dan saliran mesti keluar melalui ruang siling — selalunya menaik, atau merentas bilik ke paip tegak, atau ke dalam riser yang lebih tinggi daripada dulang.",
          "Jadi setiap cassette mempunyai pam kondensat kecil dengan suis apungan. Apungan naik apabila air terkumpul, pam berjalan, dan air ditolak keluar melalui saluran fleksibel nipis. Apabila pam berhenti berfungsi, dulang penuh, dan perkara pertama yang anda tahu biasanya ialah kesan pada jubin siling.",
          "Itulah bezanya dengan unit dinding. Saliran unit dinding yang tersumbat menitis ke bilik yang anda nampak. Pam cassette yang tersumbat menitis ke siling tingkat bawah, dan apabila ia muncul, air itu sudah bergerak lama.",
        ],
      },
      {
        heading: "Simptom, mengikut urutan kemunculan",
        paragraphs: [
          "Pertama, bunyi bergelenyar atau berketik dari unit semasa ia beroperasi — pam cuba bermula atau berjalan kering. Ia perlahan dan mudah terlepas pandang, dan itulah saat termurah untuk bertindak.",
          "Kedua, unit terhenti sendiri selepas dua puluh hingga empat puluh minit. Kebanyakan cassette menggunakan suis apungan sebagai keselamatan: air pada paras tinggi mematikan penyejukan supaya dulang tidak melimpah. Cassette yang berhenti sendiri dan bermula semula kemudian memberitahu anda dulang sedang terisi.",
          "Ketiga, air pada panel: titisan dari penjuru pemasangan louvre, kesan lembap pada jubin siling di sebelah unit, atau cincin coklat pada jubin. Pada peringkat ini dulang sudah melimpah beberapa lama, dan siling sudah basah.",
          "Keempat, kod ralat. Banyak jenama menunjukkan kod penuh air atau kerosakan saliran, dan ia perlu dibaca dan bukan dihapuskan — menghapuskannya hanya menetapkan semula pemasa kerosakan.",
        ],
      },
      {
        heading: "Apa yang sebenarnya rosak",
        paragraphs: [
          "Motor pam itu sendiri, biasanya kerana usia atau kerana berjalan kering apabila dulang penuh lumpur dan alur masuk tersumbat. Impeler haus, pam menjadi bising, kemudian ia berhenti.",
          "Suis apungan, yang tersangkut pada kedudukan bawah sehingga pam tidak pernah berjalan, atau tersangkut naik sehingga unit enggan menyejukkan walaupun dulang kosong. Apungan tersangkut ialah kerosakan yang paling kerap disalah anggap sebagai kegagalan papan litar.",
          "Saluran, yang terlipat, berskala, atau tersumbat oleh biofilem yang tumbuh dalam mana-mana kondensat bertakung. Pam boleh sihat sepenuhnya dan masih gagal menggerakkan air melalui tiub tersumbat.",
          "Dan dulang takungan itu sendiri, yang retak pada alur keluar atau terhakis — jarang, tetapi ia kelihatan sama seperti pam rosak dan tidak boleh dibaiki dengan mengganti pam.",
        ],
      },
      {
        heading: "Apa yang perlu dibuat sebelum juruteknik tiba",
        paragraphs: [
          "Matikan unit pada alat kawalan dan, jika air berhampiran papan siling atau lampu, pada pengasing. Jangan terus menetapkan semula ralat dan menjalankannya: setiap kitaran menambah air ke dulang yang sudah tidak dapat dikosongkan.",
          "Letakkan baldi atau tuala di bawah panel, dan jika siling ialah papan gypsum, periksa lantai di atas untuk kesan lembap — air yang telah keluar dari dulang kini berada dalam siling, dan siling itulah bahagian yang mahal.",
          "Jangan buka panel untuk melihat. Dulang berada di atas bahagian elektrik pada kebanyakan cassette, dan papan yang basah menukar penggantian pam menjadi penggantian papan.",
        ],
      },
      {
        heading: "Pam, apungan, saluran atau dulang — empat kemungkinan",
        paragraphs: [
          "Diagnosis penting kerana empat hasil itu dinilai dengan sangat berbeza. Saluran tersumbat ialah bilasan. Apungan tersangkut ialah pencucian atau suis. Pam rosak ialah alat ganti. Dulang retak ialah kerja yang jauh lebih besar, dan wajar diketahui sebelum bersetuju dengan pam.",
          "Juruteknik yang baik akan menguji mengikut urutan itu: hembus saluran, periksa apungan dengan dulang kering, kemudian jalankan pam ke dalam bekas dan lihat alirannya. Jika pam berjalan dan tiada yang bergerak, saluran tersumbat. Jika pam tidak berjalan dan apungan bebas, pam atau bekalan elektriknya gagal.",
          "Tanya yang mana satu daripada empat itu. Ia mengubah apa yang diganti, dan mengubah apa yang patut anda jangkakan untuk bayar.",
        ],
        table: {
          head: ["Simptom", "Paling mungkin", "Ujian", "Penyelesaian"],
          rows: [
            ["Bergelenyar semasa beroperasi, belum ada air", "Pam bergelut atau berjalan kering", "Jalankan pam ke dalam bekas", "Bersihkan saluran, kemudian pam"],
            ["Unit berhenti selepas 20–40 minit, bermula semula", "Suis apungan pada paras tinggi", "Periksa pergerakan apungan dengan dulang kering", "Bersihkan atau ganti suis"],
            ["Air pada panel atau jubin siling", "Dulang melimpah", "Periksa dulang dan alur keluar", "Bersihkan sekatan, keringkan siling"],
            ["Kod ralat kembali selepas dihapuskan", "Kerosakan pam atau apungan", "Baca kod, uji pam", "Ganti bahagian yang gagal"],
            ["Pam berjalan, air tidak bergerak", "Saluran tersumbat atau terlipat", "Tanggalkan pada alur keluar", "Bilas atau pasang semula saluran"],
          ],
        },
      },
      {
        heading: "Kenapa ini sebahagian daripada servis, bukan bil pembaikan",
        paragraphs: [
          "Pam dan apungan diuji semasa cucian cassette yang betul — itulah salah satu sebab cassette lebih mahal untuk diservis daripada unit dinding. Servis yang tidak mengujinya telah melangkau bahagian kerja yang menghalang kesan siling.",
          "Jika pam rosak sebulan selepas cucian, soalan pertama ialah sama ada ia diuji pada masa itu. Pam yang sudah bising ketika itu, dan dibiarkan di tempatnya, ialah perbualan tentang invois terakhir, bukan kerosakan baharu.",
          "Pada bangunan dengan dua puluh cassette, satu pam rosak setahun adalah normal. Dua puluh ialah masalah penyelenggaraan: lumpur dalam setiap dulang, dan tiada siapa memeriksa apungan.",
        ],
      },
    ],
    zh: [
      {
        heading: "卡式机为什么非得有泵",
        paragraphs: [
          "壁挂机在排水口上方，重力干活。卡式机吊在天花下面、接水盘在机壳里，排水必须穿过天花净空出去 —— 常常是往上走、横穿整个房间去立管、或者进一个比接水盘更高的管井。",
          "所以每台卡式机都有一个小冷凝水泵加浮子开关。水积起来浮子上升，泵启动，水被推过一根细软管排出去。泵一停，盘就满 —— 而你通常是从天花板上的一块黄印才知道的。",
          "这就是它和壁挂机的区别。壁挂机排水堵了，水滴在你看得见的地板上；卡式机泵坏了，水滴滴在楼下那层的天花里，等你看见的时候，它已经走了很久。",
        ],
      },
      {
        heading: "症状，按出现的顺序",
        paragraphs: [
          "一、运行时机器里有咕噜声或者嗒嗒声 —— 泵在试着启动，或者在空转。声音很轻，容易忽略，而这是最便宜的处理时机。",
          "二、机器二三十分钟后自己停，过一阵又起来。多数卡式机把浮子开关当保护：水位到高限就切断制冷，免得盘溢出。一台会自己停、过一会儿又自己开的机器，是在告诉你盘在进水。",
          "三、面板出水：格栅组件角落滴水、机器旁边的天花板上出现湿痕、或者一个褐色的圈。到这一步盘已经溢了一段时间，天花板也已经湿了。",
          "四、报故障码。不少品牌会显示「水满」或者排水故障码 —— 要读它，不是清它。清掉只是把损坏的计时器重置了一次。",
        ],
      },
      {
        heading: "真正坏的是哪一处",
        paragraphs: [
          "泵电机本身，通常是老，或者是盘里积泥、进水口堵住导致它空转。叶轮磨损、泵变吵、然后停转。",
          "浮子开关，卡在下面所以泵永远不启动，或者卡在上面所以盘是空的机器也不制冷。卡住的浮子，是最常被误判成「电路板坏了」的那个故障。",
          "排水软管，被折弯、结垢、或者被任何积水里都会长的生物膜堵住。泵可以完全健康，却推不动水过一根堵住的管子。",
          "以及接水盘本身 —— 出水口裂、或者锈穿。少见，但它表现和泵坏一模一样，而且换个泵解决不了。",
        ],
      },
      {
        heading: "技师来之前该做的",
        paragraphs: [
          "先用遥控器关机；如果水靠近天花或者灯具，在隔离开关处断电。不要反复清代码再开 —— 每跑一轮，都是往一个本来排不出去的盘里再加一次水。",
          "面板下面放个桶或者铺条毛巾；如果天花是石膏板，上去看一眼楼板有没有湿痕 —— 离开接水盘的水现在在天花里，而天花才是贵的那部分。",
          "不要自己拆面板看。多数卡式机的接水盘在电气件上方，一块湿了的板子会把「换个泵」变成「换个板」。",
        ],
      },
      {
        heading: "泵、浮子、管子、盘子 —— 四种结局",
        paragraphs: [
          "诊断之所以重要，是因为这四种结局的价钱差了很远。管子堵了：冲一冲。浮子卡了：清或者换开关。泵坏了：换件。盘裂了：大得多的活，而且在答应换泵之前就该知道。",
          "好的技师会按这个顺序测：先吹通软管，再在盘干的状态下看浮子，然后把泵接到容器里看流量。泵转但水不动，是管子堵；泵不转而浮子自由，是泵或者它的供电。",
          "问清楚是哪一种。它决定换什么，也决定你该预期付多少。",
        ],
        table: {
          head: ["症状", "最可能", "怎么测", "怎么解决"],
          rows: [
            ["运行时咕噜响，还没出水", "泵吃力或在空转", "把泵接到容器里", "先通管，再看泵"],
            ["二三十分钟后停机，过会儿又起", "浮子开关到高限", "盘干时看浮子动不动", "清或者换开关"],
            ["面板出水或天花板有水渍", "接水盘溢出", "看盘和出水口", "通堵，烘干天花"],
            ["清掉代码后又出现", "泵或浮子故障", "读代码，测泵", "换掉坏的那个件"],
            ["泵转，水不动", "软管堵或折", "在出水口处断开", "冲通或重新走管"],
          ],
        },
      },
      {
        heading: "为什么这算在保养里，不算在维修单里",
        paragraphs: [
          "正规的卡式机清洗会测泵和浮子 —— 这也是卡式机比壁挂机贵的原因之一。没测的那次保养，等于跳过了「防止天花出黄印」的那一段。",
          "如果泵在洗完一个月后坏，第一个问题是：那次有没有测。当时已经响、还被原样留下的泵，是上一张发票的事，不是新故障。",
          "一栋楼二十台卡式机，一年坏一个泵是正常的。坏二十个就是维护问题：每个盘里都是泥，没人在看浮子。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can I just keep resetting the error and using it?",
        answer:
          "No. The float switch cuts cooling because the pan is full. Resetting it lets the unit run and fill the pan again, and the water goes into the ceiling, not into a tray you can see.",
      },
      {
        question: "Is a pump replacement a big job?",
        answer:
          "No — it is a small part behind the panel, usually done in under an hour including the access and the test. It becomes a big job only when water has been sitting in the ceiling, or when the pan itself has failed.",
      },
      {
        question: "Does every cassette have a pump?",
        answer:
          "Almost all of them, because the pan sits below the drain outlet. A few installations use a gravity drain where the ceiling void allows a fall to an outside wall; those are more reliable and worth asking for when the building permits it.",
      },
      {
        question: "The pump is noisy but the unit still drains. Can it wait?",
        answer:
          "Not long. A pump that has started to rattle or buzz intermittently is usually a float or a bearing on the way out, and the failure mode is water in the ceiling, not a slow decline.",
      },
      {
        question: "Can a cassette be converted to gravity drain?",
        answer:
          "Sometimes, if the ceiling void and the route allow a fall. It removes a part that fails, but it also removes the flexibility that let the unit hang there. Ask for the fall in millimetres per metre, in writing.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya terus menetapkan semula ralat dan menggunakannya?",
        answer:
          "Tidak. Suis apungan mematikan penyejukan kerana dulang penuh. Menetapkannya semula membolehkan unit berjalan dan memenuhi dulang lagi, dan air itu masuk ke siling, bukan ke dulang yang anda nampak.",
      },
      {
        question: "Adakah penggantian pam kerja besar?",
        answer:
          "Tidak — ia bahagian kecil di belakang panel, biasanya siap dalam masa kurang sejam termasuk akses dan ujian. Ia menjadi kerja besar hanya apabila air telah lama berada dalam siling, atau apabila dulang itu sendiri telah gagal.",
      },
      {
        question: "Adakah setiap cassette mempunyai pam?",
        answer:
          "Hampir semuanya, kerana dulang berada di bawah alur keluar saliran. Sebilangan kecil pemasangan menggunakan saliran graviti di tempat ruang siling membenarkan cerun ke dinding luar; itu lebih boleh dipercayai dan berbaloi diminta apabila bangunan membenarkannya.",
      },
      {
        question: "Pam berbunyi tetapi unit masih mengalirkan air. Boleh tunggu?",
        answer:
          "Tidak lama. Pam yang mula berdetar atau berdengung berselang biasanya apungan atau galas yang hampir rosak, dan cara gagalnya ialah air di siling, bukan penurunan perlahan.",
      },
      {
        question: "Bolehkah cassette ditukar kepada saliran graviti?",
        answer:
          "Kadang-kadang, jika ruang siling dan laluan membenarkan kejatuhan. Ia membuang satu bahagian yang boleh rosak, tetapi ia juga membuang fleksibiliti yang membolehkan unit digantung di situ. Minta kejatuhan dalam milimeter per meter, secara bertulis.",
      },
    ],
    zh: [
      {
        question: "我反复清代码继续用行不行？",
        answer:
          "不行。浮子开关切断制冷，是因为盘满了。清掉之后机器继续跑，盘又满一次，水去的是天花，不是你放着的那个桶。",
      },
      {
        question: "换泵是大工程吗？",
        answer:
          "不是 —— 那是面板后面的一个小件，连开面板和测试通常一小时以内。只有当水在天花里泡了很久、或者接水盘本身坏了，才会变成大工程。",
      },
      {
        question: "每台卡式机都有泵吗？",
        answer:
          "几乎都有，因为接水盘在排水口下方。少数安装在天花净空足够找坡到外墙时走重力排水；那种更可靠，建筑条件允许时值得主动要求。",
      },
      {
        question: "泵有声音但还在排水，可以等吗？",
        answer:
          "不能等太久。开始间歇异响的泵通常是浮子或轴承快坏了，它坏的后果是天花板里进水，不是慢慢变差。",
      },
      {
        question: "天花机能改成自然排水吗？",
        answer:
          "有时可以，取决于吊顶空间和管路有没有落差。这样是去掉一个会坏的零件，但也去掉了让机器能挂在那里的弹性。要对方书面写出每米的落差毫米数。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["waterLeaking", "notCooling", "switchingOff"],
    posts: ["ceiling-cassette-1-way-2-way-4-way", "ceiling-cassette-servicing", "cassette-aircond-rattling-after-service"],
  },
};

export default post;
