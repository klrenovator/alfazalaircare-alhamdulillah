import type { BlogPost } from "@/lib/content/types";

/**
 * Maintenance guide — the house with animals in it.
 *
 * Pet hair is coarser and longer than house dust and it reaches the coil in
 * weeks. A cadence guide, with the honest note that a filter cannot catch it
 * all and a wash eventually has to.
 */
const post: BlogPost = {
  slug: "pets-and-aircond-filters",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Cats, dogs and the air-cond: a filter cadence that actually works",
    ms: "Kucing, anjing dan aircond: irama penapis yang benar-benar berkesan",
    zh: "猫、狗与空调：一套真正行得通的滤网节奏",
  },
  excerpt: {
    en: "Pet hair is coarser than house dust, it binds with dander and grease, and it reaches the coil in weeks rather than months. Two-weekly rinses and a wash that follows the animals, not the calendar.",
    ms: "Bulu haiwan lebih kasar daripada habuk rumah, ia mengikat dengan kelemumur dan gris, dan ia sampai ke gegelung dalam beberapa minggu dan bukan bulan. Bilasan dua minggu sekali dan cucian yang mengikut haiwan, bukan kalendar.",
    zh: "宠物毛比家里的灰粗，会跟皮屑和油粘在一起，几周就能到盘管上 —— 不是几个月。两周一冲，清洗跟着动物走，不跟日历走。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/pets-and-aircond-filters.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A cat sitting on a bed beneath a wall-mounted air-conditioner in a Malaysian bedroom, with visible pet hair on the bedcover",
      ms: "Kucing duduk di atas katil di bawah penghawa dingin dinding di bilik tidur Malaysia, dengan bulu haiwan kelihatan pada sarung katil",
      zh: "马来西亚卧室里，一只猫坐在壁挂空调下方的床上，床罩上能看到宠物毛",
    },
  },
  body: {
    en: [
      {
        heading: "Animal hair is not house dust with a different name",
        paragraphs: [
          "House dust is fine and it settles. Pet hair is long, coarse and it carries dander and skin oil with it — which is why it sticks to a filter rather than falling off it, and why it forms a felt rather than a dusting.",
          "The mesh on a split unit's filter catches the long hairs and lets the dander through. The dander, which is the part that carries the smell and the allergen, lands on the coil and combines with condensation to make the same biofilm that a bedroom without animals takes a year to build.",
          "That is the whole mechanism, and it explains why a household with two dogs can need its coil washed twice as often as the same flat without them, at the same setpoint and the same hours of use.",
        ],
      },
      {
        heading: "What the hair does to each part",
        paragraphs: [
          "The filter mats within weeks. A matted filter does not just reduce airflow — it stops catching anything, so the hair that would have stopped there goes straight to the coil.",
          "The blower wheel collects a fine felt of hair and dander that unbalances it, which is heard as a low hum or a rattle at low fan speed and cannot be cleaned without opening the casing.",
          "The coil face picks up a mat that is part hair, part biofilm and part dust. It is water-resistant, so a rinse does not touch it, and it is the reason a pet household's \"annual\" wash arrives late at the overhaul row — RM 640–890 for a wall unit by band, against RM 160–250 for the wash.",
        ],
        table: {
          head: ["Household", "Filter rinse", "Chemical wash", "What to watch"],
          rows: [
            ["No pets, bedroom in daily use", "Monthly", "Annually", "The usual: dust and mould"],
            ["One cat or small dog, indoors", "Every 2 weeks", "Every 6–9 months", "Hair felt on the coil face and blower"],
            ["Two or more, or a long-haired breed", "Every 2 weeks, and check weekly", "Every 6 months", "Airflow dropping before the smell does"],
            ["Pets that sleep on the bed", "Every 2 weeks", "Every 6 months", "Dander in the room, not only in the unit"],
            ["Grooming done indoors", "After every groom", "Every 6 months", "A single groom can load a filter in an hour"],
          ],
        },
      },
      {
        heading: "The two-minute rinse, done properly",
        paragraphs: [
          "Lift the front cover, slide the filter out, and rinse it from the clean side with running water — not the dirty side, which drives the hair into the mesh. Use your fingers or a soft brush along the frame, not a scourer.",
          "Shake it out and let it dry fully before refitting. A damp filter in a humid room grows mould between rinses, which is how a pet household ends up with the musty smell that people assume is the animal.",
          "While the filter is out, look at the coil with a torch and wipe the louvres with a damp cloth. Two minutes, and it tells you whether the coil is still silver or already felting — the difference between booking a wash on schedule and booking it late.",
        ],
      },
      {
        heading: "Why the smell comes back quickly",
        paragraphs: [
          "Dander and skin oil in the coil and the blower are what the room smells of, and they sit below the filter's reach. A surface clean of the filter and casing does nothing about them, which is why a pet household can have a clean-looking unit that smells the moment the fan starts.",
          "The wash that fixes it is the coil-and-blower wash, not a filter rinse — RM 160–250 for a wall unit. If the felt has been there long enough to mat, it is the overhaul row instead, and the honest answer is that the cadence was the cheaper option.",
          "And the room matters as much as the machine: washing bedding weekly, vacuuming with a machine that has a filter rather than a brush, and grooming outdoors all reduce the load the unit has to handle.",
        ],
      },
      {
        heading: "Living with it rather than fighting it",
        paragraphs: [
          "The two changes that make the biggest difference are the filter cadence and the grooming location. Rinsing every two weeks is free; grooming the animal outdoors in the shade, rather than on the bed, removes a large share of what would otherwise reach the coil.",
          "A washable pre-filter — a thin foam or fabric layer over the existing mesh — catches a good part of the hair before the filter does and can be rinsed in the sink. It is not a substitute for the wash, and it does slow the rate at which the coil felts.",
          "What we would not recommend is running the unit on a higher fan speed to \"push through\" a matted filter. It does not clean anything, it moves the hair further into the coil, and it makes the room louder without making it cooler.",
        ],
      },
      {
        heading: "One thing that is not an air-cond question",
        paragraphs: [
          "If a person in the house reacts to the air — sneezing, itchy eyes, a cough that appears only in one room — the air-cond is one part of the picture and not the whole of it. A wash removes the reservoir in the machine; it does not remove the dander from the mattress, the curtains or the carpet.",
          "We can tell you what is in the unit and clean it, and that is where our part ends. The rest is bedding, flooring and a conversation with a doctor if the symptoms are significant.",
          "What we will not do is sell an anti-allergen treatment or a \"sterilising\" add-on. There is no row for it on our list, and the honest advice is a clean coil, a clean filter and a house that is vacuumed properly.",
        ],
      },
    ],
    ms: [
      {
        heading: "Bulu haiwan bukan habuk rumah dengan nama lain",
        paragraphs: [
          "Habuk rumah halus dan ia mendap. Bulu haiwan panjang, kasar dan membawa kelemumur serta minyak kulit bersamanya — sebab itulah ia melekat pada penapis dan bukan jatuh daripadanya, dan sebabnya ia membentuk felt dan bukan lapisan habuk.",
          "Jaringan pada penapis unit split menangkap bulu panjang dan membiarkan kelemumur melaluinya. Kelemumur, iaitu bahagian yang membawa bau dan alergen, mendarat pada gegelung dan bergabung dengan kondensasi membentuk biofilem yang sama yang diambil oleh bilik tidur tanpa haiwan selama setahun.",
          "Itulah seluruh mekanismenya, dan ia menjelaskan mengapa rumah dengan dua ekor anjing boleh perlukan gegelungnya dicuci dua kali lebih kerap daripada flat yang sama tanpa mereka, pada titik set yang sama dan jam penggunaan yang sama.",
        ],
      },
      {
        heading: "Apa yang bulu lakukan pada setiap bahagian",
        paragraphs: [
          "Penapis berlapis dalam beberapa minggu. Penapis berlapis bukan sekadar mengurangkan aliran udara — ia berhenti menangkap apa-apa, jadi bulu yang sepatutnya berhenti di situ terus ke gegelung.",
          "Roda blower mengumpul felt halus bulu dan kelemumur yang mengganggu keseimbangannya, yang kedengaran sebagai dengung rendah atau gemeretuk pada kelajuan kipas rendah dan tidak boleh dicuci tanpa membuka selongsong.",
          "Muka gegelung mengumpul lapisan yang sebahagiannya bulu, sebahagiannya biofilem dan sebahagiannya habuk. Ia tahan air, jadi bilasan tidak menyentuhnya, dan ia sebabnya cucian \"tahunan\" rumah berhaiwan tiba lewat pada baris baik pulih — RM 640–890 untuk unit dinding mengikut jalur, berbanding RM 160–250 untuk cucian.",
        ],
        table: {
          head: ["Isi rumah", "Bilasan penapis", "Cucian kimia", "Apa yang perlu diperhatikan"],
          rows: [
            ["Tiada haiwan, bilik tidur penggunaan harian", "Bulanan", "Setahun sekali", "Yang biasa: habuk dan kulat"],
            ["Seekor kucing atau anjing kecil, dalam rumah", "Setiap 2 minggu", "Setiap 6–9 bulan", "Felt bulu pada muka gegelung dan blower"],
            ["Dua atau lebih, atau baka berbulu panjang", "Setiap 2 minggu, dan periksa setiap minggu", "Setiap 6 bulan", "Aliran udara jatuh sebelum baunya"],
            ["Haiwan tidur atas katil", "Setiap 2 minggu", "Setiap 6 bulan", "Kelemumur di dalam bilik, bukan hanya dalam unit"],
            ["Pengemasan dilakukan dalam rumah", "Selepas setiap pengemasan", "Setiap 6 bulan", "Satu pengemasan boleh memenuhi penapis dalam sejam"],
          ],
        },
      },
      {
        heading: "Bilasan dua minit, dibuat dengan betul",
        paragraphs: [
          "Angkat penutup depan, tarik penapis keluar, dan bilas dari sisi bersih dengan air mengalir — bukan sisi kotor, yang menolak bulu ke dalam jaringan. Guna jari atau berus lembut di sepanjang bingkai, bukan penggosok.",
          "Goncang dan biarkan kering sepenuhnya sebelum dipasang semula. Penapis lembap dalam bilik lembap menumbuhkan kulat antara bilasan, iaitu bagaimana rumah berhaiwan berakhir dengan bau hapak yang orang sangka datang daripada haiwan itu.",
          "Semasa penapis dikeluarkan, lihat gegelung dengan lampu suluh dan lap louvre dengan kain lembap. Dua minit, dan ia memberitahu anda sama ada gegelung masih perak atau sudah berfelt — perbezaan antara menempah cucian mengikut jadual dan menempahnya lewat.",
        ],
      },
      {
        heading: "Mengapa baunya cepat kembali",
        paragraphs: [
          "Kelemumur dan minyak kulit dalam gegelung dan blower ialah apa yang berbau di bilik, dan ia duduk di bawah jangkauan penapis. Pembersihan permukaan penapis dan selongsong tidak melakukan apa-apa tentangnya, sebab itulah rumah berhaiwan boleh ada unit yang kelihatan bersih tetapi berbau sebaik kipas berputar.",
          "Cucian yang membaikinya ialah cucian gegelung dan blower, bukan bilasan penapis — RM 160–250 untuk unit dinding. Jika felt sudah cukup lama untuk berlapis, ia baris baik pulih, dan jawapan jujurnya ialah irama itu pilihan yang lebih murah.",
          "Dan bilik sama penting dengan mesin: mencuci cadar setiap minggu, memvakum dengan mesin yang ada penapis dan bukan berus, dan mengemas di luar rumah semuanya mengurangkan beban yang perlu ditanggung unit.",
        ],
      },
      {
        heading: "Hidup dengannya dan bukan melawannya",
        paragraphs: [
          "Dua perubahan yang memberi perbezaan terbesar ialah irama penapis dan lokasi pengemasan. Membilas setiap dua minggu adalah percuma; mengemas haiwan di luar rumah di tempat berlorek, dan bukan di atas katil, membuang sebahagian besar daripada apa yang akan sampai ke gegelung.",
          "Penapis awal yang boleh dicuci — lapisan buih atau kain nipis di atas jaringan sedia ada — menangkap sebahagian besar bulu sebelum penapis, dan boleh dibilas di sinki. Ia bukan pengganti cucian, dan ia memperlahankan kadar gegelung berfelt.",
          "Apa yang kami tidak akan sarankan ialah menjalankan unit pada kelajuan kipas lebih tinggi untuk \"menolak melalui\" penapis berlapis. Ia tidak membersihkan apa-apa, ia menggerakkan bulu lebih jauh ke dalam gegelung, dan ia menjadikan bilik lebih bising tanpa lebih sejuk.",
        ],
      },
      {
        heading: "Satu perkara yang bukan soalan aircond",
        paragraphs: [
          "Jika seseorang di rumah bertindak balas terhadap udara — bersin, mata gatal, batuk yang hanya muncul di satu bilik — aircond ialah satu bahagian gambaran dan bukan keseluruhannya. Cucian membuang takungan dalam mesin; ia tidak membuang kelemumur daripada tilam, langsir atau permaidani.",
          "Kami boleh memberitahu apa yang ada dalam unit dan mencucinya, dan di situlah bahagian kami berakhir. Selebihnya tilam, lantai, dan perbualan dengan doktor jika gejalanya serius.",
          "Apa yang kami tidak akan lakukan ialah menjual rawatan anti-alergen atau tambahan \"pensterilan\". Tiada baris untuknya dalam senarai kami, dan nasihat jujurnya ialah gegelung bersih, penapis bersih dan rumah yang divakum dengan betul.",
        ],
      },
    ],
    zh: [
      {
        heading: "宠物毛不是换了个名字的灰",
        paragraphs: [
          "家里的灰很细，会沉下去。宠物毛又长又粗，还带着皮屑和皮脂 —— 所以它是粘在滤网上，不是落在滤网上；结成的是一层毡，不是一层灰。",
          "分体机滤网的网眼拦住长毛，放皮屑过去。皮屑 —— 带着味道和过敏原的那部分 —— 落在盘管上，跟冷凝水结合，做出跟没有宠物的卧室要一年才积起来的一样的生物膜。",
          "机理就这些。它解释了为什么两只狗的家，同样设定、同样时长，盘管要洗得比同款没狗的公寓勤一倍。",
        ],
      },
      {
        heading: "毛对每个部件做了什么",
        paragraphs: [
          "滤网几周就结毡。结毡的滤网不只是风量变小 —— 它不再拦任何东西，本该停在那儿的长毛直接去盘管。",
          "风轮上积一层细毡（毛＋皮屑），动平衡跑了，低速档听起来是低嗡或者咔哒，而不拆机壳洗不到。",
          "盘管表面结的那层，一半毛、一半生物膜、一半灰。它防水，冲不掉；这也是宠物家庭「一年一洗」为什么会迟到、直接落到大修那一行 —— 壁挂机按档位 RM 640–890，而不是 RM 160–250 的清洗。",
        ],
        table: {
          head: ["家庭情况", "冲滤网", "化学清洗", "要留意什么"],
          rows: [
            ["没有宠物、天天用的卧室", "每月", "一年一次", "老问题：灰和霉"],
            ["一只猫或小型犬，室内", "每两周", "每 6–9 个月", "盘管表面和风轮上的毛毡"],
            ["两只以上，或长毛品种", "每两周，每周再查一次", "每 6 个月", "风量先掉，味道后到"],
            ["宠物上床睡", "每两周", "每 6 个月", "皮屑在房间里，不只在机器里"],
            ["在室内梳毛", "每次梳完就冲", "每 6 个月", "一次梳毛能在一小时内把滤网填满"],
          ],
        },
      },
      {
        heading: "两分钟的冲洗，做对才行",
        paragraphs: [
          "掀开前面板，抽出滤网，从干净那一面用流水冲 —— 不是脏的那面，那会把毛推进网眼里。用指腹或软刷顺着边框走，别用百洁布。",
          "甩一甩，彻底晾干再装回去。潮滤网装进潮房间，两次冲洗之间就会长霉 —— 这就是宠物家庭最后闻到那股「像是动物」的霉味的来源。",
          "滤网拿出来的时候，用灯照一眼盘管，顺手用湿布擦一下出风口。两分钟，就能看出盘管还是银的、还是已经起毡 —— 差别是「按计划约清洗」和「约晚了」。",
        ],
      },
      {
        heading: "为什么味道很快回来",
        paragraphs: [
          "房间里的味道来自盘管和风轮上的皮屑与皮脂，它们待在滤网够不到的地方。擦滤网、擦外壳对付不了它们 —— 所以宠物家庭会出现「看着很干净、风扇一转就有味」的机器。",
          "能治的是盘管＋风轮的清洗，不是冲滤网 —— 壁挂机 RM 160–250。毡留得够久结成硬层，就变成大修那一行；诚实的说法是：当初那个更勤的节奏更便宜。",
          "房间跟机器一样要紧：每周洗床品、用带滤网的吸尘器而不是扫帚、在户外梳毛，都在减少机器要扛的负荷。",
        ],
      },
      {
        heading: "跟它共处，而不是跟它对抗",
        paragraphs: [
          "最有效的两个改变是滤网节奏和梳毛地点。两周冲一次不要钱；在户外阴凉处梳毛、而不是在床上，能去掉本来会到盘管上去的一大半。",
          "可洗的前置滤网 —— 在原网上面加一层薄泡棉或布 —— 能在滤网之前拦下相当一部分长毛，水槽里就能冲。它替代不了清洗，但它确实能让盘管起毡慢一点。",
          "我们不建议的，是把风速调高去「顶穿」结毡的滤网。它什么都没清洁，只是把毛往盘管里推得更深，房间更吵而不会更凉。",
        ],
      },
      {
        heading: "有一件事不是空调的问题",
        paragraphs: [
          "家里有人对空气有反应 —— 打喷嚏、眼睛痒、只在一个房间咳 —— 空调是这幅图的一部分，不是全部。清洗去掉机器里的储库；它去不掉床垫、窗帘和地毯上的皮屑。",
          "我们能告诉您机器里有什么、把它洗干净，我们的部分到那儿为止。剩下的是床品、地面，以及症状明显时去看医生。",
          "我们不会卖的，是抗过敏处理或者「杀菌」附加项。价目上没有这一行；诚实的建议是干净的盘管、干净的滤网，和一个吸得干净的家。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How often should I rinse the filter with a cat in the flat?",
        answer:
          "Every two weeks, and check it weekly in shedding season. A pet household's filter mats in weeks rather than months, and a matted filter stops catching hair — it passes it to the coil.",
      },
      {
        question: "Will a wash get rid of the pet smell?",
        answer:
          "Yes, if the smell is dander and skin oil in the coil and blower — a chemical wash at RM 160–250 removes it. If it returns within weeks, the room's bedding and carpet are the next place to look.",
      },
      {
        question: "Can I just run the fan higher to push air through a dirty filter?",
        answer:
          "No. It cleans nothing, drives the hair deeper into the coil and makes the room louder without making it cooler. Rinse the filter instead — it takes two minutes.",
      },
      {
        question: "Do pet hairs damage the machine?",
        answer:
          "Not directly; they starve it of airflow. The damage is indirect — a matted coil ices, the compressor runs longer, and the unit ends up needing an overhaul at RM 640–890 instead of a wash at RM 160–250.",
      },
      {
        question: "Is an anti-allergen treatment worth it?",
        answer:
          "We do not sell one, and there is no row for it on the price list. A clean coil and filter plus proper vacuuming and bedding washing do the work; if reactions are significant, that is a medical conversation.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap saya patut bilas penapis dengan kucing di flat?",
        answer:
          "Setiap dua minggu, dan periksa setiap minggu pada musim bulu gugur. Penapis rumah berhaiwan berlapis dalam beberapa minggu dan bukan bulan, dan penapis berlapis berhenti menangkap bulu — ia menghantarnya ke gegelung.",
      },
      {
        question: "Adakah cucian menghilangkan bau haiwan?",
        answer:
          "Ya, jika baunya kelemumur dan minyak kulit dalam gegelung dan blower — cucian kimia RM 160–250 membuangnya. Jika ia kembali dalam beberapa minggu, cadar dan permaidani bilik ialah tempat seterusnya untuk dilihat.",
      },
      {
        question: "Bolehkah saya hanya lajukan kipas untuk menolak udara melalui penapis kotor?",
        answer:
          "Tidak. Ia tidak membersihkan apa-apa, menolak bulu lebih dalam ke gegelung dan menjadikan bilik lebih bising tanpa lebih sejuk. Bilas penapis — ia mengambil dua minit.",
      },
      {
        question: "Adakah bulu haiwan merosakkan mesin?",
        answer:
          "Bukan secara langsung; ia melaparkan aliran udara. Kerosakannya tidak langsung — gegelung berlapis berais, kompressor berjalan lebih lama, dan unit berakhir perlukan baik pulih RM 640–890 dan bukan cucian RM 160–250.",
      },
      {
        question: "Adakah rawatan anti-alergen berbaloi?",
        answer:
          "Kami tidak menjualnya, dan tiada baris untuknya dalam senarai harga. Gegelung dan penapis bersih ditambah vakum dan pencucian cadar yang betul melakukan kerjanya; jika tindak balas serius, itu perbualan perubatan.",
      },
    ],
    zh: [
      {
        question: "家里有猫，滤网多久冲一次？",
        answer:
          "每两周一次，换毛季每周看一眼。宠物家庭的滤网是几周结毡，不是几个月；结毡之后它不再拦毛，而是把毛送去盘管。",
      },
      {
        question: "洗一次能去掉宠物味吗？",
        answer:
          "味道来自盘管和风轮上的皮屑与皮脂的话，能 —— RM 160–250 的化学清洗去掉它。几周内又回来，下一个该看的是房间的床品和地毯。",
      },
      {
        question: "把风速调大，能把脏滤网「顶穿」吗？",
        answer:
          "不能。它什么都没清洁，只是把毛往盘管里推得更深，房间更吵而不会更凉。冲滤网只要两分钟。",
      },
      {
        question: "宠物毛会损坏机器吗？",
        answer:
          "不直接损坏；它让机器缺氧（风）。损坏是间接的 —— 盘管结毡结冰、压缩机转更久，最后需要 RM 640–890 的大修，而不是 RM 160–250 的清洗。",
      },
      {
        question: "抗过敏处理值得做吗？",
        answer:
          "我们不卖，价目上也没有这一行。干净的盘管和滤网，加上认真的吸尘和洗床品，才是干活的；反应明显的话，那是医疗问题。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["weakAirflow", "badSmell", "freezing"],
    posts: ["how-often-to-service-aircond", "kitchen-aircond-grease", "aircond-smelly-causes"],
  },
};

export default post;
