import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-outdoor-unit-placement",
  categoryKey: "guides",
  category: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  title: {
    en: "Where the outdoor unit goes — and why the bracket matters as much as the machine",
    ms: "Di mana unit luar diletakkan — dan kenapa braket sama pentingnya dengan mesin",
    zh: "室外机装哪里 —— 以及为什么支架和机器一样重要",
  },
  excerpt: {
    en: "Placement decides how hard the compressor works, how loud the wall is at night, and whether the unit is still hanging there in ten years.",
    ms: "Kedudukan menentukan berapa kuat kompressor bekerja, berapa kuat dinding berbunyi pada malam hari, dan sama ada unit masih tergantung di situ sepuluh tahun lagi.",
    zh: "摆放位置决定了压缩机多费劲、夜里那面墙多吵，以及十年后那台机还在不在墙上。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-outdoor-unit-placement.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An air-cond outdoor unit on a wall bracket high above a service corridor, with a technician checking the bolts",
      ms: "Unit aircond luaran pada braket dinding tinggi di atas koridor servis, dengan juruteknik memeriksa bolt",
      zh: "服务走道上方的墙架上装着冷气室外机，技师正在检查螺栓",
    },
  },
  body: {
    en: [
      {
        heading: "It is half the system, and it gets none of the attention",
        paragraphs: [
          "The outdoor unit is where the heat goes. If it cannot get rid of that heat, the whole system slows down: head pressure rises, current draw rises, cooling falls, and the compressor runs hotter for longer.",
          "Every one of those symptoms is invisible from inside the house until the bill arrives or the unit stops cooling altogether.",
        ],
      },
      {
        heading: "Clearance is a number in the manual, not a preference",
        paragraphs: [
          "Manufacturers specify minimum distances — commonly around 30 cm behind the coil, considerably more in front of the fan, and open space above. Those figures exist because the unit needs to move a large volume of air through a small box.",
          "A unit with its back 5 cm from a wall is recirculating its own hot air. It will still work, in the same way a person breathing into a paper bag still breathes.",
        ],
      },
      {
        heading: "Sun, shelter and the hot afternoon",
        paragraphs: [
          "A west-facing unit that bakes from 3 pm starts each cycle from a higher ambient temperature and has to work harder to reject the same heat. A simple shade — a louvred screen or an awning that does not block airflow — genuinely helps.",
          "What does not help: a plastic cover, a sealed box, or a cabinet built around the unit because it looked untidy. Those are the fastest way to cook a compressor.",
        ],
      },
      {
        heading: "Where it must not go",
        paragraphs: [
          "Over a walkway, a parking space, a neighbour's window or an entrance. Not because of airflow, but because of the condensate, the noise and the safety of a heavy object above people's heads.",
          "Also not on a decorative ledge that was never designed to carry a machine, not in a light well where the heat has nowhere to go, and not on a balcony where the hot discharge blows back into your own living room.",
        ],
      },
      {
        heading: "The bracket is a structural item",
        paragraphs: [
          "A wall-mounted outdoor unit weighs tens of kilograms and vibrates for hours every night, for years. The bracket has to be rated for that load and fixed into something solid — not into plaster, not into a hollow block with a plastic plug.",
          "Look for rust at the welds, bent arms, and bolts that have worked loose. In coastal areas the salt eats brackets faster than anywhere else in the country, and a bracket failure is not an inconvenience — it is an object falling from height.",
        ],
      },
      {
        heading: "Vibration and noise, which is what the neighbours hear",
        paragraphs: [
          "Rubber pads under the feet, and a bracket that is rigid rather than springy, cut the low hum that travels through the wall. If a unit is loud in the room behind it, the fix is often mounting, not the machine.",
          "A unit that rattles is different: a loose fan blade, a panel screw, or a compressor mount that has perished. That is a repair, and worth doing before it becomes a crack in the bracket.",
        ],
      },
      {
        heading: "What to check at handover",
        paragraphs: [
          "Clearance on all four sides, the unit level, the bracket solid with no visible rust or bending, the drain from the indoor unit routed somewhere sensible, and the whole thing reachable for future servicing.",
          "If you cannot reach the outdoor unit to clean its coil, neither can anyone else — and an uncleaned condenser is the most common reason a five-year-old unit stops performing.",
        ],
      },
      {
        heading: "Six placements, and what each one costs you",
        paragraphs: [
          "Where the outdoor unit sits decides how hard the compressor has to work for the next ten years. It is also the decision made last, on installation day, by whoever is holding the bracket.",
        ],
        table: {
          head: ["Placement", "What happens", "Verdict"],
          rows: [
            ["Boxed into a corner or a service yard", "Heat recirculates, pressure climbs, cooling drops", "Avoid; if unavoidable, add distance and a fan"],
            ["Under a window or beside a bedroom", "Noise and hot air at the opening", "Move it, or accept the complaint"],
            ["Ground level on a bracket", "Good airflow, but flooding and theft risk", "Fine if raised 15 cm and secured"],
            ["Roof or high ledge", "Excellent airflow, expensive access", "Fine, but confirm a technician can reach it"],
            ["Balcony with a louvred grille", "Half the coil is blocked by the grille", "Open the grille or increase clearance"],
            ["Direct afternoon sun all day", "Capacity lost exactly when you need it", "Shade it — a simple awning is enough"],
          ],
        },
      },
      {
        heading: "The clearance check you can do yourself",
        paragraphs: [
          "Four measurements, taken with a tape, tell you whether the placement will work. The manual for your model states the figures; these are the minimums that hold for most household splits in Malaysia.",
        ],
        bullets: [
          "At least 30 cm clear behind the unit, and never against a wall with no gap at all.",
          "At least 60 cm in front, so the fan can push air away rather than into a wall.",
          "Open above the unit — a solid cover traps the hot air it has just rejected.",
          "Nothing stored against it; a store of boxes or paint tins is the most common blockage we find.",
        ],
      },
      {
        heading: "If the ledge is not yours",
        paragraphs: [
          "In most Kuala Lumpur and Kuching apartments the outdoor unit hangs on a wall the tenant does not own, and the grille that blocks half the coil belongs to the building. That changes who you ask, not whether it matters.",
        ],
        bullets: [
          "Ask management in writing before moving a bracket or drilling a new hole; the answer is usually the same week.",
          "Ledge work needs an anchor point and a second person — confirm both before the visit, not on the day.",
          "If the grille cannot be removed, an inward-facing offset of 15 cm is often enough to stop recirculation.",
          "Keep the approval with your tenancy documents; it also answers the question when you move out.",
        ],
      },
    ],
    ms: [
      {
        heading: "Ia separuh sistem, tetapi tidak mendapat perhatian",
        paragraphs: [
          "Unit luar ialah tempat haba dibuang. Jika ia tidak dapat membuang haba itu, seluruh sistem menjadi perlahan: tekanan kepala naik, arus meningkat, penyejukan jatuh, dan kompressor berjalan lebih panas lebih lama.",
          "Setiap gejala itu tidak kelihatan dari dalam rumah sehingga bil tiba atau unit berhenti menyejukkan sepenuhnya.",
        ],
      },
      {
        heading: "Ruang lapang ialah angka dalam manual, bukan pilihan",
        paragraphs: [
          "Pengeluar menetapkan jarak minimum — biasanya sekitar 30 sm di belakang gegelung, jauh lebih banyak di hadapan kipas, dan ruang terbuka di atas. Angka itu wujud kerana unit perlu menggerakkan isipadu udara besar melalui kotak kecil.",
          "Unit yang belakangnya 5 sm dari dinding sedang mengitar semula udara panasnya sendiri. Ia masih berfungsi, sama seperti orang yang bernafas ke dalam beg kertas masih bernafas.",
        ],
      },
      {
        heading: "Matahari, perlindungan dan petang yang panas",
        paragraphs: [
          "Unit menghadap barat yang dipanaskan sejak 3 petang memulakan setiap kitaran dari suhu persekitaran lebih tinggi dan terpaksa bekerja lebih kuat untuk membuang haba yang sama. Lindungan mudah — skrin berlouvre atau awning yang tidak menyekat aliran udara — benar-benar membantu.",
          "Apa yang tidak membantu: penutup plastik, kotak tertutup, atau kabinet dibina mengelilingi unit kerana ia kelihatan tidak kemas. Itu cara terpantas memasak kompressor.",
        ],
      },
      {
        heading: "Di mana ia tidak boleh diletakkan",
        paragraphs: [
          "Di atas laluan pejalan kaki, tempat letak kereta, tingkap jiran atau pintu masuk. Bukan kerana aliran udara, tetapi kerana kondensat, bunyi dan keselamatan objek berat di atas kepala orang.",
          "Juga bukan pada birai hiasan yang tidak direka untuk menanggung mesin, bukan dalam ruang cahaya di mana haba tiada tempat pergi, dan bukan pada balkoni di mana hembusan panas bertiup kembali ke ruang tamu anda sendiri.",
        ],
      },
      {
        heading: "Braket ialah item struktur",
        paragraphs: [
          "Unit luar yang dipasang di dinding beratnya puluhan kilogram dan bergetar berjam-jam setiap malam, bertahun-tahun. Braket mesti dinilai untuk beban itu dan dipasang ke sesuatu yang kukuh — bukan ke plaster, bukan ke blok berongga dengan plag plastik.",
          "Perhatikan karat pada kimpalan, lengan bengkok, dan bolt yang longgar. Di kawasan pantai, garam memakan braket lebih cepat daripada di mana-mana di negara ini, dan kegagalan braket bukan sekadar kesulitan — ia objek jatuh dari ketinggian.",
        ],
      },
      {
        heading: "Getaran dan bunyi, yang didengar jiran",
        paragraphs: [
          "Pad getah di bawah kaki, dan braket yang kaku bukan kenyal, memotong dengung rendah yang merambat melalui dinding. Jika unit kuat berbunyi di bilik di belakangnya, penyelesaiannya selalunya pemasangan, bukan mesin.",
          "Unit yang berdetar berbeza: bilah kipas longgar, skru panel, atau tapak kompressor yang sudah reput. Itu pembaikan, dan wajar dibuat sebelum ia menjadi keretakan pada braket.",
        ],
      },
      {
        heading: "Apa yang perlu diperiksa semasa penyerahan",
        paragraphs: [
          "Ruang lapang di keempat-empat sisi, unit rata, braket kukuh tanpa karat atau bengkok yang kelihatan, saliran dari unit dalaman dialirkan ke tempat yang wajar, dan keseluruhannya boleh dicapai untuk servis masa depan.",
          "Jika anda tidak boleh mencapai unit luar untuk mencuci gegelungnya, tiada siapa pun boleh — dan kondenser yang tidak dicuci ialah punca paling biasa unit berusia lima tahun berhenti berprestasi.",
        ],
      },
      {
        heading: "Enam penempatan, dan apa kos setiap satu",
        paragraphs: [
          "Di mana unit luaran diletakkan menentukan seberapa keras kompressor perlu bekerja untuk sepuluh tahun akan datang. Ia juga keputusan yang dibuat paling akhir, pada hari pemasangan, oleh sesiapa yang memegang braket itu.",
        ],
        table: {
          head: ["Penempatan", "Apa yang berlaku", "Penilaian"],
          rows: [
            ["Terkurung di sudut atau ruang servis", "Haba beredar semula, tekanan naik, penyejukan jatuh", "Elakkan; jika tidak dapat dielakkan, tambah jarak dan kipas"],
            ["Di bawah tingkap atau sebelah bilik tidur", "Bunyi dan udara panas di bukaan", "Pindahkan, atau terima aduan itu"],
            ["Aras tanah pada braket", "Aliran udara baik, tetapi risiko banjir dan kecurian", "Baik jika ditinggikan 15 cm dan dikunci"],
            ["Bumbung atau birai tinggi", "Aliran udara sangat baik, akses mahal", "Baik, tetapi pastikan juruteknik boleh mencapainya"],
            ["Balkoni dengan gril berlamela", "Separuh gegelung disekat oleh gril", "Buka gril atau tambah ruang"],
            ["Matahari petang langsung sepanjang hari", "Kapasiti hilang tepat ketika anda memerlukannya", "Lindungi — awning mudah sudah cukup"],
          ],
        },
      },
      {
        heading: "Pemeriksaan ruang yang anda boleh buat sendiri",
        paragraphs: [
          "Empat ukuran, diambil dengan pita pengukur, memberitahu sama ada penempatan itu akan berkesan. Manual model anda menyatakan angkanya; ini minimum yang terpakai bagi kebanyakan unit split rumah di Malaysia.",
        ],
        bullets: [
          "Sekurang-kurangnya 30 cm ruang di belakang unit, dan jangan sekali-kali rapat pada dinding tanpa jurang.",
          "Sekurang-kurangnya 60 cm di hadapan, supaya kipas boleh menolak udara keluar dan bukan ke dinding.",
          "Terbuka di atas unit — penutup pejal memerangkap udara panas yang baru ditolaknya.",
          "Tiada barang disimpan bersamanya; longgokan kotak atau tin cat ialah penyekat paling biasa kami temui.",
        ],
      },
      {
        heading: "Jika birai itu bukan milik anda",
        paragraphs: [
          "Di kebanyakan pangsapuri Kuala Lumpur dan Kuching, unit luaran tergantung pada dinding yang bukan milik penyewa, dan gril yang menyekat separuh gegelung milik bangunan. Itu mengubah siapa yang anda tanya, bukan sama ada ia penting.",
        ],
        bullets: [
          "Tanya pengurusan secara bertulis sebelum memindahkan braket atau menggerudi lubang baharu; jawapannya biasanya dalam minggu yang sama.",
          "Kerja birai memerlukan titik sauh dan orang kedua — sahkan kedua-duanya sebelum lawatan, bukan pada hari itu.",
          "Jika gril tidak boleh ditanggalkan, jarak ke dalam 15 cm selalunya cukup untuk menghentikan peredaran semula.",
          "Simpan kelulusan bersama dokumen penyewaan anda; ia juga menjawab soalan itu apabila anda berpindah.",
        ],
      },
    ],
    zh: [
      {
        heading: "它是系统的一半，却最没人管",
        paragraphs: [
          "室外机是排热的地方。热排不出去，整套系统就慢下来：高压上升、电流上升、制冷下降，压缩机更烫、跑得更久。",
          "这些症状在屋里一个都看不见 —— 直到账单来了，或者机器干脆不冷了。",
        ],
      },
      {
        heading: "预留空间是说明书上的数字，不是喜好",
        paragraphs: [
          "厂家规定最小距离 —— 常见是盘管背后约 30 公分、风扇前方更多、上方要开。这些数字存在的原因，是机器要把大量空气推过一个小盒子。",
          "背面离墙 5 公分的机器，只是在循环自己吹出来的热气。它还能转，就像对着纸袋呼吸的人也还在呼吸一样。",
        ],
      },
      {
        heading: "日照、遮挡，和那个很热的下午",
        paragraphs: [
          "朝西的机器从下午三点开始烤，每个循环都从更高的环境温度起步，同样的热要排得更费劲。一道不挡风的百叶屏或遮阳板，是真的有用。",
          "没用的是：塑胶罩、封死的箱子、因为「看起来乱」而围着机器做的柜子。那是把压缩机煮熟的捷径。",
        ],
      },
      {
        heading: "不能放的地方",
        paragraphs: [
          "走道上方、车位上方、邻居窗口、门口上方。不是因为风，是因为冷凝水、噪音，以及一个重物挂在人家头顶上的安全。",
          "也不要放在本来就不承重的装饰窄檐上，不要塞进热散不掉的天井，不要装在热风会吹回自己客厅的阳台上。",
        ],
      },
      {
        heading: "支架是结构件",
        paragraphs: [
          "壁挂的室外机有几十公斤，每晚震几个小时，一挂好多年。支架必须按这个载荷选型，并且固定进真正结实的东西 —— 不是灰泥，不是塞塑料塞的空心砖。",
          "看焊口有没有锈、臂有没有弯、螺栓有没有松。沿海地区盐分侵蚀支架最快，而支架失效不是麻烦 —— 是高空坠物。",
        ],
      },
      {
        heading: "震动与噪音，那是邻居听到的",
        paragraphs: [
          "脚垫加橡胶垫、支架要刚不要弹，能削掉顺着墙传的低频嗡嗡声。机器背后的房间如果很吵，问题常在安装，不在机器。",
          "会「哒哒」响的是另一回事：风扇叶松了、面板螺丝松了、压缩机脚垫烂了。那是维修，而且值得在支架裂开之前做。",
        ],
      },
      {
        heading: "交机时该检查的",
        paragraphs: [
          "四面留空、机器平、支架结实且看不出锈和弯、室内排水走向合理，以及整台机器以后修得到。",
          "如果您够不着室外机去洗盘管，别人也够不着 —— 而没洗过的散热器，是五年的机器突然不行的最常见原因。",
        ],
      },
      {
        heading: "六种机位，各自要你付什么代价",
        paragraphs: [
          "室外机放在哪，决定接下来十年压缩机要多辛苦。而它偏偏是安装当天、由拿着支架的那个人最后才决定的事。",
        ],
        table: {
          head: ["机位", "会发生什么", "结论"],
          rows: [
            ["塞在角落或工作阳台", "热气回流、压力升高、制冷下降", "要避开；实在避不开就加距离加风扇"],
            ["窗下或卧室旁边", "噪声和热风直接对着窗口", "移走，或者接受投诉"],
            ["地面支架", "风量好，但有淹水和被偷的风险", "垫高 15 厘米并固定就没问题"],
            ["屋顶或高机位", "风量极好，进出很贵", "可以，但要确认技师到得了"],
            ["有百叶格栅的阳台", "盘管被格栅挡住一半", "打开格栅或加大间距"],
            ["一整天下午直晒", "最需要冷的时候，冷量刚好没了", "遮起来 —— 一个简易遮篷就够"],
          ],
        },
      },
      {
        heading: "自己就能做的间距检查",
        paragraphs: [
          "用卷尺量四个距离，就知道这个机位行不行。具体数字写在您机型的说明书里；下面是马来西亚家用分体机通用的最低要求。",
        ],
        bullets: [
          "机器后面至少留 30 厘米，绝对不要贴着墙一点缝都没有。",
          "前面至少留 60 厘米，让风扇把风往外推，而不是往墙上吹。",
          "机器上方要敞开 —— 实心罩子会把刚排出的热气闷回去。",
          "旁边不要堆东西；纸箱或油漆罐，是我们最常见的堵塞源。",
        ],
      },
      {
        heading: "如果那个机位不是您的",
        paragraphs: [
          "在吉隆坡和古晋的大多数公寓，室外机挂在租户并不拥有的墙上，挡住一半盘管的格栅属于大楼。这改变的是该去问谁，而不是它重不重要。",
        ],
        bullets: [
          "移动支架或新打孔之前，先书面问管理处；通常同一个星期就有答复。",
          "机位作业需要锚点和第二个人 —— 在上门前确认，而不是当天。",
          "格栅拆不掉时，把机器往里挪 15 厘米，往往就足以止住热气回流。",
          "把批文和租约文件放在一起；退租时，它也会替您回答这个问题。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["noisy", "notCooling"],
  },
  faqs: {
    en: [
      {
        question: "Can the outdoor unit be moved after installation?",
        answer: "Yes, and it is a quoted job rather than a small one: new brackets, a longer pipe run, a fresh vacuum and a gas adjustment to the new length. It is worth doing if the current placement recirculates heat, because every year it stays there costs you cooling and compressor life.",
      },
      {
        question: "Does a cover over the outdoor unit help or hurt?",
        answer: "A solid cover hurts — it traps the hot air the unit has just rejected. A louvred or open-sided shade that blocks sun without blocking airflow helps, particularly on a west-facing ledge where the unit is already losing capacity in the afternoon.",
      },
      {
        question: "Our unit sits on a ledge four floors up. Will technicians refuse it?",
        answer: "Some will, and it is better to ask before booking than on the day. Ledge access needs a second person and fall protection, which changes the crew size but not the price per unit. We confirm the anchor point with management before the visit.",
      },
      {
        question: "Can the outdoor unit go on the roof?",
        answer:
          "It can, but the pipe run and the pump height matter. Every extra metre of lift and of pipe costs capacity, and a roof that heats to 50°C makes the condenser work harder all afternoon. It is a last choice, not a first.",
      },
      {
        question: "Does shading the outdoor unit make it quieter?",
        answer:
          "It makes it work less, which is usually the same thing. A unit in direct afternoon sun runs at higher pressure and higher fan speed; a simple shade that still leaves the airflow clear lowers both.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit luaran dipindahkan selepas dipasang?",
        answer: "Boleh, dan ia kerja yang disebut harga, bukan kerja kecil: braket baharu, laluan paip lebih panjang, vakum baharu dan pelarasan gas mengikut panjang baharu. Ia berbaloi dilakukan jika penempatan sekarang mengitar semula haba, kerana setiap tahun ia kekal di situ merugikan penyejukan dan hayat kompressor.",
      },
      {
        question: "Adakah penutup di atas unit luaran membantu atau merugikan?",
        answer: "Penutup pejal merugikan — ia memerangkap udara panas yang baru ditolak unit. Lindungan berlamela atau bersisi terbuka yang menghalang matahari tanpa menyekat aliran udara membantu, terutamanya di birai menghadap barat yang sudah kehilangan kapasiti pada waktu petang.",
      },
      {
        question: "Unit kami di birai tingkat empat. Adakah juruteknik menolaknya?",
        answer: "Ada yang menolak, dan lebih baik bertanya sebelum menempah daripada pada hari itu. Akses birai memerlukan orang kedua dan perlindungan jatuh, yang mengubah saiz krew tetapi bukan harga seunit. Kami sahkan titik sauh dengan pengurusan sebelum lawatan.",
      },
      {
        question: "Bolehkah unit luar diletakkan di atas bumbung?",
        answer:
          "Boleh, tetapi panjang paip dan ketinggian pam penting. Setiap meter tambahan angkat dan paip mengurangkan kapasiti, dan bumbung yang panas hingga 50°C membuat kondenser bekerja lebih kuat sepanjang petang. Ia pilihan terakhir, bukan pertama.",
      },
      {
        question: "Adakah memberi naungan kepada unit luar menjadikannya lebih senyap?",
        answer:
          "Ia mengurangkan kerja unit, yang biasanya perkara sama. Unit di bawah matahari petang terus beroperasi pada tekanan dan kelajuan kipas lebih tinggi; naungan ringkas yang tidak menghalang aliran udara menurunkan kedua-duanya.",
      },
    ],
    zh: [
      {
        question: "装好之后室外机还能移吗？",
        answer: "能，但那是要报价的工程，不是小事：新支架、更长的管路、重新抽真空、按新长度调整冷媒量。如果现在的机位在让热气回流，就值得做 —— 因为它每多待一年，都在吃掉您的冷量和压缩机寿命。",
      },
      {
        question: "室外机加个盖子是帮还是害？",
        answer: "实心盖子是有害的 —— 它把机器刚排出的热气闷回去。有百叶或侧面敞开的遮阳，挡太阳又不挡风，是有帮助的，尤其是本来就下午掉冷量的朝西机位。",
      },
      {
        question: "我们的机器在四楼的窄檐上，技师会拒接吗？",
        answer: "有人会，所以预约前问清楚，比当天才知道好。机位作业需要第二个人和防坠装备，这会改变人手，但不改变单台价格。我们会在上门前和管理处确认锚点。",
      },
      {
        question: "室外机可以放到屋顶吗？",
        answer:
          "可以，但管长和泵送高度很关键。每多一米提升和管长都在吃掉能力，而屋顶下午能热到 50°C，冷凝器整个下午都更吃力。这是最后的选择，不是首选。",
      },
      {
        question: "给室外机遮阴会让它更安静吗？",
        answer:
          "会，因为它没那么吃力，通常是一回事。被西晒直射的机器压力更高、风机转速更高；一个不挡风的简单遮阳棚把两者都降下来。",
      },
    ],
  },
  };

export default post;
