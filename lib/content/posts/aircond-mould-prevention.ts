import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-mould-prevention",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Mould in an air-cond: why it grows and how to stop it coming back",
    ms: "Kulat dalam aircond: kenapa ia tumbuh dan cara menghentikannya kembali",
    zh: "冷气里的霉菌：为什么会长，以及怎么让它不再回来",
  },
  excerpt: {
    en: "Mould needs three things: a wet surface, food and warmth. A Malaysian bedroom supplies all three every night, which is why the fix is a routine, not one bottle of spray.",
    ms: "Kulat perlukan tiga perkara: permukaan basah, makanan dan kehangatan. Bilik tidur Malaysia menyediakan ketiga-tiganya setiap malam, sebab itu penyelesaiannya rutin, bukan sebotol semburan.",
    zh: "霉菌只要三样：湿的表面、食物、温度。马来西亚的卧室每晚三样齐备 —— 所以解法是一套习惯，不是一瓶喷剂。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-mould-prevention.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "The open cover of an air-cond indoor unit showing dark mould spots around the blower and drain pan",
      ms: "Penutup unit aircond dalaman terbuka menunjukkan bintik kulat gelap di sekitar blower dan dulang takungan",
      zh: "打开面板的冷气室内机，风轮与接水盘周围可见霉斑",
    },
  },
  body: {
    en: [
      {
        heading: "Where it actually grows",
        paragraphs: [
          "Not on the filter — the filter is dry most of the time. Mould grows where water sits and air moves slowly: the blower wheel, the drain pan, the back face of the coil, and the insulated housing around them.",
          "That is why a unit can look clean from outside, smell strongly, and have a spotless filter. The three dirtiest surfaces in a split unit are all behind the cover.",
        ],
      },
      {
        heading: "The humidity problem is structural",
        paragraphs: [
          "Malaysian air sits at high relative humidity most of the year. A coil runs at around 10 °C, so moisture condenses on it constantly — that is how the machine dehumidifies, and it is unavoidable.",
          "What is avoidable is leaving that moisture behind. Switch off with a wet coil in a closed room and you have created the ideal incubator for the next eight hours, every night.",
        ],
      },
      {
        heading: "The habit that does the most good",
        paragraphs: [
          "Run the fan for fifteen to twenty minutes after switching off the cooling — dry mode or fan-only, with the door open. The coil warms up and dries, and the pan stops holding a shallow pool.",
          "Not every unit has this as a single button; on most, it means setting the mode to fan before you leave the room. It sounds trivial. It is the difference between a coil that dries daily and one that stays wet for sixteen hours a day.",
        ],
      },
      {
        heading: "The cleaning rhythm that keeps it away",
        paragraphs: [
          "Filters every three to four weeks, because a blocked filter means less airflow and a wetter coil. Chemical wash once a year, because that is the only service that reaches the blower wheel and the pan.",
          "If a unit smells musty again within a few weeks of a wash, the drain is not draining, or the room has no ventilation. In both cases cleaning harder is not the answer — fixing the cause is.",
        ],
      },
      {
        heading: "Room conditions you control",
        paragraphs: [
          "Air the room when the unit is off — ten minutes with a window open does more than an hour of air freshener. Keep the door slightly ajar at night so moisture-laden air can leave.",
          "Fix leaks and damp patches near the unit: a wet wall behind an indoor unit keeps the whole assembly humid. And resist the urge to set 18 °C — an over-cold coil with a short cycle leaves more water behind, not less.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not spray disinfectant or fragrance into the intake. It masks the smell for a day and adds another layer of material to the surfaces that are already feeding the growth.",
          "Do not run a \"self-clean\" cycle and assume it is done. It dries the coil a little; it does not clean the blower or the pan, and those are where the problem lives.",
        ],
      },
      {
        heading: "When it is worth a call rather than a bottle",
        paragraphs: [
          "If the smell returns within days of cleaning the filters, if you can see dark speckling on the blower through the grille, or if the room smells musty even when the unit is off, the growth is established and needs to be removed, not treated.",
          "That is a chemical wash with the unit opened — and if it comes back within a few months after that, the cause is the drain or the ventilation, not the cleaning.",
        ],
      },
      {
        heading: "Where mould grows, and why it comes back",
        paragraphs: [
          "Mould is not random. It grows on five surfaces in an air-cond, and each one gets wet for a different reason — which is why a wash that only treats the coil fixes the smell for a season, not a year.",
        ],
        table: {
          head: ["Surface", "Why it stays wet", "What actually dries it"],
          rows: [
            ["Filter mesh", "Dust holds water against the mesh", "Rinse and dry fully before refitting"],
            ["Blower wheel", "Airborne spores settle on the blades", "Physical wash with the wheel removed"],
            ["Back of the coil", "Condensate sits where airflow is weakest", "A wash that reaches behind the coil"],
            ["Drain pan", "Standing water if the fall is wrong", "Correct the fall, then flush"],
            ["Ceiling or wall behind the unit", "A slow drip that nobody sees", "Fix the drain, then treat the surface"],
          ],
        },
      },
      {
        heading: "The habits that keep it away",
        paragraphs: [
          "None of these cost money, and together they do more than any spray on the market. The rule behind all four is the same: do not leave a wet surface inside a closed room.",
        ],
        bullets: [
          "On humid evenings, run the fan for fifteen minutes after switching off cooling.",
          "Rinse the filters every three to four weeks, and never refit them damp.",
          "Leave a gap for air — do not seal a room with the unit on a timer and the windows shut for weeks.",
          "Run a rarely used unit for twenty minutes once a month; a machine that never runs still grows the same film, just slower.",
        ],
      },
      {
        heading: "The two-month test",
        paragraphs: [
          "You do not need to trust a smell to know whether a wash worked. Two months after the visit, run this check — it takes ten minutes and tells you whether the cause was treated or the symptom.",
        ],
        bullets: [
          "Switch the unit on and stand two metres away for the first thirty seconds of fan start.",
          "Look at the drain outlet: steady drip is normal, an intermittent trickle suggests a partial blockage.",
          "Slide the filter out and look at the coil behind it; a grey band means airflow is restricted again.",
          "Smell the air after ten minutes of cooling, not at start-up — start-up smell is the pan.",
        ],
      },
    ],
    ms: [
      {
        heading: "Di mana ia sebenarnya tumbuh",
        paragraphs: [
          "Bukan pada penapis — penapis kering sebahagian besar masa. Kulat tumbuh di tempat air bertakung dan udara bergerak perlahan: roda blower, dulang takungan, bahagian belakang gegelung, dan selongsong berpenebat di sekelilingnya.",
          "Sebab itulah unit boleh kelihatan bersih dari luar, berbau kuat, dan penapisnya bersih sepenuhnya. Tiga permukaan paling kotor dalam unit split semuanya di belakang penutup.",
        ],
      },
      {
        heading: "Masalah kelembapan itu bersifat struktur",
        paragraphs: [
          "Udara Malaysia berada pada kelembapan relatif tinggi sebahagian besar tahun. Gegelung beroperasi sekitar 10 °C, jadi kelembapan memeluwap padanya secara berterusan — begitulah mesin menyahlembapkan, dan itu tidak dapat dielakkan.",
          "Apa yang dapat dielakkan ialah meninggalkan kelembapan itu. Matikan dengan gegelung basah dalam bilik tertutup dan anda mencipta inkubator ideal untuk lapan jam seterusnya, setiap malam.",
        ],
      },
      {
        heading: "Kebiasaan yang paling banyak membantu",
        paragraphs: [
          "Jalankan kipas selama lima belas hingga dua puluh minit selepas mematikan penyejukan — mod dry atau kipas sahaja, dengan pintu terbuka. Gegelung menjadi panas dan kering, dan dulang berhenti menyimpan lopak cetek.",
          "Bukan setiap unit mempunyai ini sebagai satu butang; pada kebanyakan, ia bermakna menetapkan mod ke kipas sebelum anda keluar bilik. Ia kedengaran remeh. Ia perbezaan antara gegelung yang kering setiap hari dan yang kekal basah enam belas jam sehari.",
        ],
      },
      {
        heading: "Rentak cucian yang menjauhkannya",
        paragraphs: [
          "Penapis setiap tiga hingga empat minggu, kerana penapis tersumbat bermakna aliran udara kurang dan gegelung lebih basah. Cucian kimia setahun sekali, kerana itulah satu-satunya servis yang sampai ke roda blower dan dulang.",
          "Jika unit berbau hapak semula dalam beberapa minggu selepas cucian, saliran tidak mengalir, atau bilik tiada pengudaraan. Dalam kedua-dua kes, mencuci lebih kuat bukan jawapannya — membetulkan puncanya.",
        ],
      },
      {
        heading: "Keadaan bilik yang anda kawal",
        paragraphs: [
          "Buka bilik apabila unit dimatikan — sepuluh minit dengan tingkap terbuka berbuat lebih daripada sejam penyegar udara. Biarkan pintu sedikit terbuka pada malam hari supaya udara lembap boleh keluar.",
          "Baiki kebocoran dan kesan lembap berhampiran unit: dinding basah di belakang unit dalaman memastikan seluruh pemasangan lembap. Dan jangan tergoda menetapkan 18 °C — gegelung terlalu sejuk dengan kitaran pendek meninggalkan lebih banyak air, bukan kurang.",
        ],
      },
      {
        heading: "Apa yang tidak patut dibuat",
        paragraphs: [
          "Jangan sembur disinfektan atau pewangi ke dalam penyedut udara. Ia menyembunyikan bau sehari dan menambah lapisan bahan lain pada permukaan yang sudah menyuburkan pertumbuhan itu.",
          "Jangan jalankan kitaran \"self-clean\" dan anggap selesai. Ia mengeringkan gegelung sedikit; ia tidak mencuci blower atau dulang, dan di situlah masalahnya tinggal.",
        ],
      },
      {
        heading: "Bila wajar menelefon, bukan membeli botol",
        paragraphs: [
          "Jika bau kembali dalam beberapa hari selepas mencuci penapis, jika anda boleh melihat bintik gelap pada blower melalui grill, atau jika bilik berbau hapak walaupun unit dimatikan, pertumbuhan itu sudah mantap dan perlu dibuang, bukan dirawat.",
          "Itu cucian kimia dengan unit dibuka — dan jika ia kembali dalam beberapa bulan selepas itu, puncanya saliran atau pengudaraan, bukan cucian.",
        ],
      },
      {
        heading: "Di mana kulat tumbuh, dan kenapa ia kembali",
        paragraphs: [
          "Kulat bukan rawak. Ia tumbuh pada lima permukaan dalam aircond, dan setiap satu menjadi basah atas sebab berbeza — itulah sebabnya cucian yang hanya merawat gegelung membaiki bau untuk satu musim, bukan setahun.",
        ],
        table: {
          head: ["Permukaan", "Kenapa ia kekal basah", "Apa yang benar-benar mengeringkannya"],
          rows: [
            ["Jaringan penapis", "Habuk menahan air pada jaringan", "Bilas dan keringkan sepenuhnya sebelum pasang semula"],
            ["Roda blower", "Spora bawaan udara mendap pada bilah", "Cucian fizikal dengan roda ditanggalkan"],
            ["Belakang gegelung", "Kondensat bertakung di tempat aliran udara paling lemah", "Cucian yang sampai ke belakang gegelung"],
            ["Dulang saliran", "Air bertakung jika cerunnya salah", "Betulkan cerun, kemudian kumbah"],
            ["Siling atau dinding di belakang unit", "Titisan perlahan yang tiada siapa nampak", "Betulkan saliran, kemudian rawat permukaan"],
          ],
        },
      },
      {
        heading: "Tabiat yang menghalangnya",
        paragraphs: [
          "Tiada satu pun berharga wang, dan bersama-sama ia melakukan lebih daripada mana-mana semburan di pasaran. Peraturan di sebalik keempat-empatnya sama: jangan biarkan permukaan basah di dalam bilik tertutup.",
        ],
        bullets: [
          "Pada malam lembap, jalankan kipas lima belas minit selepas mematikan penyejukan.",
          "Bilas penapis setiap tiga hingga empat minggu, dan jangan sekali-kali memasangnya semasa lembap.",
          "Beri ruang untuk udara — jangan tutup bilik rapat dengan unit pada pemasa dan tingkap tertutup berminggu-minggu.",
          "Jalankan unit yang jarang digunakan dua puluh minit sebulan sekali; mesin yang tidak pernah berjalan tetap menumbuhkan filem yang sama, cuma lebih perlahan.",
        ],
      },
      {
        heading: "Ujian dua bulan",
        paragraphs: [
          "Anda tidak perlu mempercayai bau untuk tahu sama ada cucian berkesan. Dua bulan selepas lawatan, buat pemeriksaan ini — ia mengambil sepuluh minit dan memberitahu sama ada puncanya dirawat atau hanya gejalanya.",
        ],
        bullets: [
          "Hidupkan unit dan berdiri dua meter jauhnya pada tiga puluh saat pertama kipas bermula.",
          "Lihat alur keluar saliran: titisan tetap itu normal, titisan berselang menunjukkan penyekatan separa.",
          "Tarik penapis keluar dan lihat gegelung di belakangnya; jalur kelabu bermakna aliran udara terhad semula.",
          "Hidu udara selepas sepuluh minit penyejukan, bukan pada permulaan — bau permulaan ialah dulang.",
        ],
      },
    ],
    zh: [
      {
        heading: "它到底长在哪里",
        paragraphs: [
          "不是滤网上 —— 滤网大部分时间是干的。霉菌长在积水、空气又流得慢的地方：风轮、接水盘、盘管背面，以及包着它们的保温壳体。",
          "所以一台机器可以从外面看很干净、味道却很重，滤网也一尘不染。分体机最脏的三个表面，全在面板后面。",
        ],
      },
      {
        heading: "潮湿是结构性的问题",
        paragraphs: [
          "马来西亚的空气一年里大部分时间湿度都高。盘管大约 10 °C，水气不断在上面凝结 —— 机器就是这样除湿的，避不开。",
          "能避开的是「把那层水留着」。湿着盘管在密闭房间里关机，就是替接下来八小时准备了一个培养箱，每晚一次。",
        ],
      },
      {
        heading: "最有用的一条习惯",
        paragraphs: [
          "关掉制冷后，让风扇再吹十五到二十分钟 —— 除湿模式或纯送风，门开着。盘管回温、变干，水盘也不再积那层浅水。",
          "不是每台机都有一个「干燥」键；多数机型就是离开房间前把模式切到送风。听起来很小。但它决定了盘管是每天干一次，还是一天湿十六个小时。",
        ],
      },
      {
        heading: "让它不再回来的清洗节奏",
        paragraphs: [
          "滤网三到四周一次，因为滤网堵了风就小、盘管就更湿。化学清洗一年一次，因为那是唯一能洗到风轮和水盘的服务。",
          "如果洗完几周又开始臭，那是排水没在排，或者房间没有通风。这两种情况，更用力地洗都不是答案 —— 修好原因才是。",
        ],
      },
      {
        heading: "您能控制的房间条件",
        paragraphs: [
          "机器关着的时候开窗通风 —— 十分钟比一整天的空气清新剂有用。夜里门留一道缝，让带水的空气走得出去。",
          "修好机器附近渗水和潮斑：室内机背后一面湿墙，会让整组东西常年潮湿。还有，别贪 18 °C —— 过冷的盘管加上短循环，留下的水更多，不是更少。",
        ],
      },
      {
        heading: "不该做的",
        paragraphs: [
          "别往进风口喷消毒剂或香精。它把味道盖住一天，同时给那些本来就在养菌的表面又加了一层料。",
          "别按一下「自清洁」就以为做完了。它只把盘管吹干一点；它不洗风轮、不洗水盘，而问题就住在那里。",
        ],
      },
      {
        heading: "什么时候该打电话，而不是买瓶子",
        paragraphs: [
          "洗完滤网几天又臭、隔着格栅能看到风轮上的黑点、或者机器关着房间也有霉味 —— 那是已经长成了，需要清除，不是「处理一下」。",
          "那是一次拆开做的化学清洗；如果几个月后又回来，原因在排水或通风，不在清洗。",
        ],
      },
      {
        heading: "霉长在哪里，为什么又回来",
        paragraphs: [
          "霉不是随机长的。它在冷气的五个表面上生长，每一个变湿的原因都不同 —— 这就是为什么只处理盘管的清洗，只能把味道压住一季，压不住一年。",
        ],
        table: {
          head: ["表面", "为什么总是湿的", "什么才让它干"],
          rows: [
            ["滤网", "灰尘把水留在网眼上", "冲洗后完全晾干再装回"],
            ["风轮", "空气中的孢子落在叶片上", "拆下风轮做实体清洗"],
            ["盘管背面", "冷凝水积在风最弱的地方", "要能洗到盘管背面的清洗"],
            ["接水盘", "坡度错了就积水", "先改正坡度，再疏通"],
            ["机器后面的天花或墙", "没人看得见的慢滴", "先修排水，再处理表面"],
          ],
        },
      },
      {
        heading: "让它不再回来的习惯",
        paragraphs: [
          "这四条都不花钱，加起来的功效比市面上任何喷剂都大。背后的规矩只有一句：不要在密闭房间里留下湿的表面。",
        ],
        bullets: [
          "潮湿的晚上，关掉制冷后再开十五分钟送风。",
          "每三到四周冲一次滤网，绝不在还湿的时候装回去。",
          "留出通风的余地 —— 不要长期用定时器开机、门窗紧闭地把房间封死。",
          "很少用的机器每月开二十分钟；从不运转的机器照样长同样的膜，只是慢一点。",
        ],
      },
      {
        heading: "两个月测试",
        paragraphs: [
          "要判断一次清洗有没有用，不必靠鼻子相信。上门两个月后做这套检查 —— 十分钟，就能知道处理的是原因还是症状。",
        ],
        bullets: [
          "开机，在风机启动的头三十秒里，站在两米外。",
          "看排水出口：稳定滴水是正常的，断断续续说明有部分堵塞。",
          "抽出滤网看后面的盘管；出现一条灰带，说明风量又被压住了。",
          "闻味道要在制冷十分钟之后，不是刚开机 —— 开机那一下的味道来自接水盘。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["badSmell", "weakAirflow"],
  },
  faqs: {
    en: [
      {
        question: "Does the anti-bacterial or self-clean button stop mould?",
        answer: "It dries the coil, which helps, and on a clean unit it is a reasonable habit. On a unit that already has a film on the blower wheel, drying it just sets the film harder. The button is maintenance on top of a clean unit, not a replacement for cleaning one.",
      },
      {
        question: "Is mould in an air-cond actually harmful?",
        answer: "The smell is the obvious part; the exposure is the part people underestimate. Every time the fan starts, spores that have grown on the wheel are blown into the room. For an asthmatic household or a baby room, that is the argument for washing rather than masking.",
      },
      {
        question: "Our unit smells again two months after a wash. What is being missed?",
        answer: "Usually the drain: if water is not leaving the pan, the pan stays wet and the film rebuilds in weeks. The second possibility is a drain that discharges into the ceiling void, which keeps the space above the unit humid all year.",
      },
      {
        question: "Will a chemical wash stop the smell coming back?",
        answer:
          "It removes what is there, not what feeds it. If the room stays above roughly 60% humidity and the coil stays wet after every switch-off, mould returns in weeks. A wash every 12 to 18 months plus the fan-dry habit is what keeps it away.",
      },
      {
        question: "Is the black growth on the blower dangerous?",
        answer:
          "It is spores and biofilm being blown into the room, and it is the usual cause of the musty smell and of morning coughs in a bedroom. It also unbalances the blower, which is why the unit gets noisier as it spreads.",
      },
    ],
    ms: [
      {
        question: "Adakah butang anti-bakteria atau self-clean menghalang kulat?",
        answer: "Ia mengeringkan gegelung, yang membantu, dan pada unit yang bersih ia tabiat yang wajar. Pada unit yang sudah ada filem pada roda blower, mengeringkannya hanya mengeraskan filem itu. Butang itu penyelenggaraan di atas unit yang bersih, bukan pengganti kerja mencuci.",
      },
      {
        question: "Adakah kulat dalam aircond benar-benar berbahaya?",
        answer: "Bau ialah bahagian yang jelas; pendedahan ialah bahagian yang orang terlepas pandang. Setiap kali kipas bermula, spora yang tumbuh pada roda itu ditiup ke dalam bilik. Bagi rumah dengan penghidap asma atau bilik bayi, itulah hujah untuk mencuci dan bukan menyembunyikan.",
      },
      {
        question: "Unit kami berbau semula dua bulan selepas cucian. Apa yang terlepas?",
        answer: "Biasanya saliran: jika air tidak keluar dari dulang, dulang kekal basah dan filem itu terbina semula dalam beberapa minggu. Kemungkinan kedua ialah saliran yang dilepaskan ke dalam ruang siling, yang mengekalkan kelembapan di atas unit sepanjang tahun.",
      },
      {
        question: "Adakah cuci kimia menghalang bau itu kembali?",
        answer:
          "Ia membuang apa yang ada, bukan apa yang memberinya makan. Jika bilik kekal melebihi kira-kira 60% kelembapan dan gegelung basah selepas setiap tutup, kulat kembali dalam beberapa minggu. Cucian setiap 12 hingga 18 bulan serta tabiat keringkan dengan kipas yang menahannya.",
      },
      {
        question: "Adakah kulat hitam pada blower berbahaya?",
        answer:
          "Ia spora dan biofilem yang ditiup ke dalam bilik, dan itulah punca biasa bau hapak serta batuk pagi di bilik tidur. Ia juga mengganggu keseimbangan blower, sebab itu unit semakin bising apabila ia merebak.",
      },
    ],
    zh: [
      {
        question: "抗菌键或自清洁功能能防霉吗？",
        answer: "它把盘管吹干，有帮助；在干净的机器上算是好习惯。但对风轮上已经有膜的机器，吹干只会把膜定得更牢。这个键是在「干净机器」之上的保养，不是清洗的替代品。",
      },
      {
        question: "冷气里的霉真的有害吗？",
        answer: "气味是明显的部分，暴露才是大家低估的部分。每次风机启动，长在风轮上的孢子就被吹进房间。家里有哮喘病人或婴儿房，这就是「该洗」而不是「该盖味」的理由。",
      },
      {
        question: "洗完两个月又有味道，漏了什么？",
        answer: "通常是排水：水没离开接水盘，盘就一直湿，膜几周内就重新长起来。第二种可能是排水排进天花夹层，让机器上方整年都是潮的。",
      },
      {
        question: "化学清洗能让霉味不再回来吗？",
        answer:
          "它清掉已经长出来的，清不掉养它的条件。房间湿度长期高于约 60%、每次关机后翅片都湿着，霉菌几周就会回来。12 至 18 个月洗一次，加上关机前送风吹干的习惯，才守得住。",
      },
      {
        question: "风轮上的黑东西危险吗？",
        answer:
          "那是被吹进房间的孢子与生物膜，也是霉味和卧室晨起咳嗽的常见原因。它还会让风轮失衡，所以蔓延开来时机器会越来越吵。",
      },
    ],
  },
  };

export default post;
