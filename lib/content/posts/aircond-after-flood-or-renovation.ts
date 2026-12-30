import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-after-flood-or-renovation",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Air-cond after a flood or a renovation: the two jobs that look similar and are not",
    ms: "Aircond selepas banjir atau renovasi: dua kerja yang kelihatan serupa tetapi tidak sama",
    zh: "水灾之后、装修之后的空调：两件看着像、其实完全不是一回事的活",
  },
  excerpt: {
    en: "A flooded unit and a dust-filled unit both need urgent attention, but only one of them should be switched on at all before it is cleaned. Getting them confused costs a compressor.",
    ms: "Unit yang dibanjiri dan unit yang penuh habuk kedua-duanya perlukan perhatian segera, tetapi hanya satu daripadanya wajar dihidupkan sebelum dicuci. Mengelirukan keduanya membebankan kompressor.",
    zh: "被水泡过的机器和满是灰尘的机器都需要马上处理，但其中只有一种可以「洗之前先开一下」。搞混了，代价是一个压缩机。",
  },
  date: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-after-flood-or-renovation.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A flood-damaged wall-mounted air conditioner with its cover open, water stains and a tideline below",
      ms: "Unit aircond dinding rosak banjir dengan penutup terbuka, kesan air dan garis lumpur di bawahnya",
      zh: "泡过水的挂机打开外壳，下方墙面留有水渍和泥线",
    },
  },
  body: {
    en: [
      {
        heading: "The rule that matters in the first five minutes",
        paragraphs: [
          "A unit that has been submerged or had water through its casing must not be powered on. Not to test it, not briefly, not 'just to see'. Water in the electrical compartment, in the motor windings or on the board will short, and energising it turns a cleanable machine into a replacement.",
          "A unit in a room that has just been renovated is the opposite: it should keep running if it can, with the filter checked daily, because construction dust is the active problem and airflow through a filter is better than dust settling into a static coil.",
          "Two opposite instructions for two events that people experience as 'the same kind of mess'. Getting them the wrong way round is the most expensive mistake in this page.",
        ],
      },
      {
        heading: "Flood: what water actually damages",
        paragraphs: [
          "If water reached only the indoor unit's casing and not the electrical box, the machine is often recoverable: casing, blower, coil and drain pan cleaned and dried, insulation replaced, board inspected for corrosion. That is a full strip-down, not a wash.",
          "If water reached the outdoor unit's electrical compartment, the assessment changes. The compressor sits in oil; water in the crankcase emulsifies it, and an emulsified lubricant destroys bearings. Capacitors and contactors in a flooded compartment are usually scrap.",
          "If the unit was submerged for more than a day in muddy water, the honest answer is usually replacement — and the insurance claim is easier to make with a written assessment than with an opinion.",
        ],
      },
      {
        heading: "Flood: the copper and the insulation",
        paragraphs: [
          "Water does not damage copper directly, but it destroys the insulation around it and the lagging that keeps it dry. Wet lagging on a copper line is a corrosion cell, and the pipe pits from the outside in over the following year.",
          "Any run that was submerged should have its insulation replaced, not dried. Drying leaves moisture inside the foam where you cannot see it, and the symptoms arrive months later as a leak you cannot locate.",
          "The same applies to the drain: a flooded drain line is full of silt, and silt sets like concrete once it dries.",
        ],
      },
      {
        heading: "Flood: what we will not do",
        paragraphs: [
          "We will not 'just clean it and try'. A machine that has been under water and is switched on to see whether it works may arc, and the failure is not always confined to the unit.",
          "We will not certify a flooded unit as safe over the phone. An assessment needs the casing open and the electrical compartment inspected.",
          "And we will not quote a repair before the insurance question is settled if the machine is a write-off — you should not pay twice.",
        ],
      },
      {
        heading: "Renovation: dust is the lesser problem",
        paragraphs: [
          "Construction dust is fine, abrasive and gets everywhere. It coats the coil, loads the blower, and packs into the drain pan where it combines with condensate into a paste that sets.",
          "The bigger problem is what happens to the unit's own materials. Solvent-based paint fumes and cement dust are both corrosive to coil coatings and to aluminium fins. A unit that runs throughout a renovation ends up with a coil that looks clean at the face and is pitted underneath.",
          "The practical answer is to cover the indoor unit during heavy work, run it as little as possible in the dusty phases, and book a full chemical wash when the work is finished rather than a basic service.",
        ],
      },
      {
        heading: "Renovation: the drain is where it fails first",
        paragraphs: [
          "Builders move drains. A hose that was rerouted during a renovation may now run uphill, may terminate in a wall cavity, or may have been cut and rejoined with tape. The first symptom is usually water on a newly painted wall, which is the worst possible surface to discover it on.",
          "Ask whoever did the work where the air-cond drain now goes. If nobody can answer, that is why the wash after a renovation should include a drain trace and a flow test, not just a coil clean.",
        ],
      },
      {
        heading: "What to do, in order",
        paragraphs: [
          "After a flood: switch off at the isolator, photograph everything for the insurer, do not run anything, and get an assessment with the casing open. Then decide repair or replace on the written assessment.",
          "After a renovation: keep the filters clean during the work, cover the indoor units, do not run them in the dustiest phase if you can avoid it, and book a chemical wash rather than a service when the work ends.",
          "In both cases, the visit that matters is the first one — the one where somebody opens the machine rather than quoting from the doorway.",
        ],
      },
    {
      heading: "What water reaches, and what survives it",
      paragraphs: [
        "A flooded unit is not one decision. Water ruins some parts in hours and leaves others untouched, and the difference decides whether the unit is dried, rebuilt or replaced.",
      ],
      table: {
        head: ["Part", "What water does", "Verdict"],
        rows: [
          ["Control board", "Corrosion on the tracks, sometimes hidden under lacquer", "Replace if it was submerged, not just splashed"],
          ["Fan motor", "Water in the bearing, rust starting within days", "Dry and test; replace if it grumbles"],
          ["Insulation on the copper", "Soggy lagging holds water against the pipe", "Replace the lagging, always"],
          ["Copper and flares", "Mud in the joints, then a leak", "Flush and re-flare, do not just wipe"],
          ["Compressor", "Water in the oil if the casing was submerged", "Replace — an oil change is not possible on a sealed unit"],
          ["Casing and bracket", "Rust that starts at the seams and the bolt holes", "Clean, treat, and check the bracket before reuse"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Peraturan yang penting dalam lima minit pertama",
        paragraphs: [
          "Unit yang tenggelam atau dilalui air pada selongsongnya tidak boleh dihidupkan. Bukan untuk menguji, bukan sebentar, bukan 'sekadar nak lihat'. Air dalam ruang elektrik, dalam belitan motor atau pada papan akan memintas, dan memberi tenaga menjadikan mesin yang boleh dicuci sebagai pengganti.",
          "Unit dalam bilik yang baru direnovasi sebaliknya: ia wajar terus beroperasi jika boleh, dengan penapis diperiksa setiap hari, kerana habuk pembinaan ialah masalah aktif dan aliran udara melalui penapis lebih baik daripada habuk mendap ke dalam gegelung pegun.",
          "Dua arahan bertentangan untuk dua peristiwa yang orang alami sebagai 'kekotoran yang sama jenis'. Terbalikkan keduanya dan itulah kesilapan paling mahal di halaman ini.",
        ],
      },
      {
        heading: "Banjir: apa yang sebenarnya dirosakkan air",
        paragraphs: [
          "Jika air hanya sampai ke selongsong unit dalaman dan bukan kotak elektrik, mesin itu sering boleh dipulihkan: selongsong, blower, gegelung dan dulang saliran dicuci dan dikeringkan, penebat diganti, papan diperiksa untuk kakisan. Itu buka-penuh, bukan cucian.",
          "Jika air sampai ke petak elektrik unit luaran, penilaian berubah. Kompressor duduk dalam minyak; air dalam karter mengemulsikan minyak itu, dan pelincir beremulsi memusnahkan bearing. Kapasitor dan kontaktor dalam petak yang dibanjiri biasanya besi buruk.",
          "Jika unit tenggelam lebih daripada sehari dalam air berlumpur, jawapan jujurnya biasanya penggantian — dan tuntutan insurans lebih mudah dibuat dengan penilaian bertulis daripada dengan pendapat.",
        ],
      },
      {
        heading: "Banjir: tembaga dan penebat",
        paragraphs: [
          "Air tidak merosakkan tembaga secara langsung, tetapi ia memusnahkan penebat di sekelilingnya dan lapisan yang menjaganya kering. Lapisan basah pada talian tembaga ialah sel kakisan, dan paip berlubang dari luar ke dalam sepanjang tahun berikutnya.",
          "Mana-mana laluan yang tenggelam wajar penebatnya diganti, bukan dikeringkan. Mengeringkan meninggalkan kelembapan di dalam busa di tempat yang anda tidak nampak, dan gejalanya tiba berbulan-bulan kemudian sebagai kebocoran yang anda tidak dapat mengesan.",
          "Perkara sama berlaku pada saliran: talian saliran yang dibanjiri penuh lumpur, dan lumpur mengeras seperti simen apabila kering.",
        ],
      },
      {
        heading: "Banjir: apa yang kami tidak akan lakukan",
        paragraphs: [
          "Kami tidak akan 'cucikan sahaja dan cuba'. Mesin yang telah berada di bawah air dan dihidupkan untuk melihat sama ada ia berfungsi mungkin memercik, dan kegagalan tidak selalu terbatas pada unit itu.",
          "Kami tidak akan mengesahkan unit yang dibanjiri sebagai selamat melalui telefon. Penilaian memerlukan selongsong dibuka dan petak elektrik diperiksa.",
          "Dan kami tidak akan menyebut harga pembaikan sebelum persoalan insurans diselesaikan jika mesin itu kerugian total — anda tidak wajar membayar dua kali.",
        ],
      },
      {
        heading: "Renovasi: habuk ialah masalah yang lebih kecil",
        paragraphs: [
          "Habuk pembinaan halus, melelas dan masuk ke mana-mana. Ia menyaluti gegelung, membebani blower, dan memadat ke dalam dulang saliran di mana ia bergabung dengan kondensat menjadi pes yang mengeras.",
          "Masalah lebih besar ialah apa yang berlaku pada bahan unit itu sendiri. Wap cat berasaskan pelarut dan habuk simen kedua-duanya menghakis pada salutan gegelung dan pada sirip aluminium. Unit yang beroperasi sepanjang renovasi berakhir dengan gegelung yang kelihatan bersih di muka dan berlubang di bawahnya.",
          "Jawapan praktikal ialah menutup unit dalaman semasa kerja berat, mengurangkan operasinya dalam fasa berhabuk, dan menempah cucian kimia penuh apabila kerja selesai dan bukan servis biasa.",
        ],
      },
      {
        heading: "Renovasi: saliran ialah tempat ia gagal dahulu",
        paragraphs: [
          "Pembina memindahkan saliran. Hos yang dialihkan semasa renovasi mungkin kini menaik, mungkin berakhir dalam rongga dinding, atau mungkin dipotong dan disambung semula dengan pita. Gejala pertama biasanya air pada dinding yang baru dicat, iaitu permukaan paling teruk untuk menemuinya.",
          "Tanya sesiapa yang melakukan kerja itu ke mana saliran aircond sekarang pergi. Jika tiada siapa dapat menjawab, itulah sebabnya cucian selepas renovasi wajar termasuk jejak saliran dan ujian aliran, bukan hanya mencuci gegelung.",
        ],
      },
      {
        heading: "Apa yang perlu dilakukan, mengikut urutan",
        paragraphs: [
          "Selepas banjir: matikan pada pengasing, gambar semuanya untuk penanggung insurans, jangan jalankan apa-apa, dan dapatkan penilaian dengan selongsong terbuka. Kemudian putuskan baiki atau ganti berdasarkan penilaian bertulis.",
          "Selepas renovasi: pastikan penapis bersih semasa kerja, tutup unit dalaman, jangan jalankannya dalam fasa paling berhabuk jika boleh dielakkan, dan tempah cucian kimia dan bukan servis apabila kerja tamat.",
          "Dalam kedua-dua kes, lawatan yang penting ialah yang pertama — yang di mana seseorang membuka mesin dan bukan menyebut harga dari pintu.",
        ],
      },
    {
      heading: "Apa yang air sampai, dan apa yang terselamat",
      paragraphs: [
        "Unit yang dibanjiri bukan satu keputusan. Air merosakkan sesetengah bahagian dalam beberapa jam dan membiarkan yang lain tidak tersentuh, dan perbezaan itu menentukan sama ada unit dikeringkan, dibina semula atau diganti.",
      ],
      table: {
        head: ["Bahagian", "Apa yang air lakukan", "Keputusan"],
        rows: [
          ["Papan kawalan", "Karat pada trek, kadangkala tersembunyi di bawah lakuer", "Ganti jika ia tenggelam, bukan hanya terpercik"],
          ["Motor kipas", "Air dalam galas, karat bermula dalam beberapa hari", "Keringkan dan uji; ganti jika berbunyi"],
          ["Penebat pada tembaga", "Lapisan basah menahan air pada paip", "Ganti lapisan itu, selalu"],
          ["Tembaga dan flare", "Lumpur dalam sambungan, kemudian kebocoran", "Kumbah dan flare semula, jangan hanya dilap"],
          ["Kompressor", "Air dalam minyak jika casis tenggelam", "Ganti — tukar minyak tidak mungkin pada unit tertutup"],
          ["Selongsong dan braket", "Karat bermula pada sambungan dan lubang bolt", "Cuci, rawat, dan periksa braket sebelum guna semula"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "头五分钟里唯一重要的一条",
        paragraphs: [
          "被泡过、或者水进过外壳的机器，绝对不能通电。不是为了测、不是为了试一下、不是「就看看还能不能转」。电气腔、电机绕组、电路板上的水会短路，而通电会把一台本来能洗干净的机器变成一台要换的机器。",
          "刚装修完的房间里的机器正好相反：能开就继续开着，滤网每天查 —— 因为施工粉尘才是当下活跃的问题，让空气穿过滤网，好过让灰沉进一个不动的盘管里。",
          "两件在人们体验上都叫「一团脏」的事，处理方向完全相反。搞反了，就是这一页里最贵的一个错误。",
        ],
      },
      {
        heading: "水灾：水到底毁了什么",
        paragraphs: [
          "如果水只到了室内机外壳、没进电气盒，机器通常是救得回来的：外壳、风轮、盘管、接水盘洗清吹干，保温换新，电路板查腐蚀。那是一次整体拆解，不是一次清洗。",
          "如果水进了室外机的电气腔，评估就变了。压缩机坐在油里；曲轴箱进水会让油乳化，而乳化后的润滑油会毁掉轴承。被淹过的电气腔里的电容和接触器，基本就是废件。",
          "如果在泥水里泡了一天以上，老实的答案通常是换新 —— 而一份书面评估比一句「我觉得」，更容易拿去理赔。",
        ],
      },
      {
        heading: "水灾：铜管与保温",
        paragraphs: [
          "水不直接伤铜，但它毁掉铜外面的保温，也毁掉那层让铜保持干燥的东西。湿掉的保温棉裹着铜管，就是一个腐蚀电池，接下来一年里管子从外往里被点穿。",
          "任何被泡过的管段，保温都该换，而不是「吹干」。吹干会把水分留在泡棉里您看不见的地方，而症状会在几个月后以「一个找不到的漏点」出现。",
          "排水也一样：被淹过的排水管里全是淤泥，而淤泥一干，硬得像水泥。",
        ],
      },
      {
        heading: "水灾：我们不会做的事",
        paragraphs: [
          "我们不会「先洗洗试试」。一台泡过水的机器，为了「看看能不能用」而通电，可能会打弧 —— 而失效不一定只留在那台机器里。",
          "我们不会在电话里把一台泡过水的机器认定为安全。评估要把外壳打开、把电气腔看过。",
          "如果这台机是报废级别，而保险还没谈妥，我们不会先报一个维修价 —— 您不该付两次钱。",
        ],
      },
      {
        heading: "装修：粉尘反而是小的那个问题",
        paragraphs: [
          "施工粉尘很细、有磨蚀性、无孔不入。它糊住盘管、压住风轮、挤进接水盘，在那儿跟冷凝水混成一块会硬化的浆。",
          "更大的问题是机器自己的材料吃了什么。溶剂型油漆的挥发物和水泥粉尘，对盘管涂层和铝翅片都有腐蚀性。装修全程开着的那台机，最后会是一台「表面看着干净、底下已经点蚀」的盘管。",
          "实际的做法是：大工程期间把室内机盖住、粉尘最大的阶段尽量别开、工程结束订一次完整的化学清洗而不是普通保养。",
        ],
      },
      {
        heading: "装修：先出问题的往往是排水",
        paragraphs: [
          "施工的人会挪排水。装修期间改过道的软管，现在可能在上坡、可能末端塞进了墙腔、可能被剪断又用胶带接回去。第一个症状通常是一面刚刷好的墙上出现水痕 —— 那是最糟糕的发现面。",
          "去问做那项工程的人：空调排水现在去哪了？如果没人答得出来，那就是为什么「装修后的清洗」该包含一次排水走向追查和水流测试，而不只是洗盘管。",
        ],
      },
      {
        heading: "该做什么，按顺序",
        paragraphs: [
          "水灾之后：在隔离开关处断电、为保险拍照存证、什么都别开、要一次开着外壳做的评估。然后依据书面评估决定修还是换。",
          "装修之后：施工期间保持滤网干净、把室内机盖住、粉尘最大的阶段尽量别开、工程结束时订化学清洗而不是保养。",
          "两种情况里，最重要的都是第一次上门 —— 那次有人把机器打开看，而不是站在门口报价。",
        ],
      },
    {
      heading: "水能到哪儿，什么能活下来",
      paragraphs: [
        "泡过水的机器不是一个决定，而是一串决定。水几小时内毁掉某些部件，又完全碰不到另一些；这个差别决定机器是「吹干」、「重建」还是「换掉」。",
      ],
      table: {
        head: ["部件", "水对它做了什么", "结论"],
        rows: [
          ["控制电板", "线路锈蚀，有时藏在三防漆底下", "泡过水就换，不能只是溅到"],
          ["风扇马达", "轴承进水，几天内开始生锈", "吹干再测；响就换"],
          ["铜管上的保温", "吸了水的保温贴着管子不放", "一定换掉"],
          ["铜管与喇叭口", "接头里进泥，然后漏", "冲洗并重做喇叭口，不是擦一擦"],
          ["压缩机", "机壳泡过，油里进水", "换 —— 封闭式机组没法换油"],
          ["机壳与支架", "锈从接缝和螺栓孔开始", "清洗、处理，再用前检查支架"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["chemicalWash", "chemicalOverhaul"],
    problems: ["waterLeaking", "badSmell"],
    posts: ["aircond-mould-prevention", "aircond-long-vacancy", "aircond-smelly-causes"],
  },
faqs: {
  en: [
    {
      question: "Our unit was only splashed, not submerged. Can we just run it?",
      answer: "Not before it is opened and dried. A splash reaches the board and the terminals, and running it wet is how a cheap drying job becomes a board replacement. Isolate, open, dry, then test — in that order, on the same visit.",
    },
    {
      question: "The ceiling was wet above the unit. Who checks that?",
      answer: "The air-cond technician checks the unit; the ceiling board, the wiring above it and the plaster are a separate job, usually the management office or a contractor. Photograph both before either is touched, because an insurer will ask which caused which.",
    },
    {
      question: "Is a flooded unit worth repairing at all?",
      answer: "If the compressor casing was submerged, no — the oil is contaminated and cannot be changed on a sealed unit. If only the indoor unit got wet, often yes: a board, a motor and new lagging is cheaper than a replacement, and the copper can be saved.",
    },
    {
      question: "The unit was submerged. Can it be dried out and used?",
      answer:
        "The electronics and the motor bearings usually cannot. A unit that sat in floodwater needs the board, the motor and the insulation checked, and often the honest answer is replacement rather than a repair that fails in a month.",
    },
    {
      question: "After renovation dust, is a filter clean enough?",
      answer:
        "No. Renovation dust settles on the blower and the pan and coats the coil. A filter rinse leaves the rest of it, which is why the smell and the weak airflow come back within days.",
    },
  ],
  ms: [
    {
      question: "Unit kami hanya terpercik, bukan tenggelam. Bolehkah kami terus jalankannya?",
      answer: "Tidak sebelum ia dibuka dan dikeringkan. Percikan sampai ke papan dan terminal, dan menjalankannya basah ialah cara kerja pengeringan murah menjadi penggantian papan. Asingkan, buka, keringkan, kemudian uji — mengikut urutan itu, dalam lawatan yang sama.",
    },
    {
      question: "Siling di atas unit basah. Siapa yang memeriksanya?",
      answer: "Juruteknik aircond memeriksa unit; papan siling, pendawaian di atasnya dan lepa ialah kerja berasingan, biasanya pejabat pengurusan atau kontraktor. Gambar kedua-duanya sebelum mana-mana disentuh, kerana penanggung insurans akan bertanya mana menyebabkan mana.",
    },
    {
      question: "Adakah unit yang dibanjiri berbaloi dibaiki langsung?",
      answer: "Jika casis kompressor tenggelam, tidak — minyaknya tercemar dan tidak boleh ditukar pada unit tertutup. Jika hanya unit dalaman basah, selalunya ya: papan, motor dan lapisan baharu lebih murah daripada penggantian, dan tembaganya boleh diselamatkan.",
    },
    {
      question: "Unit telah ditenggelami air. Boleh dikeringkan dan digunakan?",
      answer:
        "Elektronik dan galas motor biasanya tidak. Unit yang direndam air banjir memerlukan papan, motor dan penebatan diperiksa, dan selalunya jawapan jujurnya ialah penggantian daripada pembaikan yang gagal dalam sebulan.",
    },
    {
      question: "Selepas habuk renovasi, cukupkah penapis dicuci?",
      answer:
        "Tidak. Habuk renovasi mendap pada blower dan dulang serta menyaluti gegelung. Membilas penapis meninggalkan selebihnya, sebab itulah bau dan aliran lemah kembali dalam beberapa hari.",
    },
  ],
  zh: [
    {
      question: "我们的机器只是被水溅到，没泡水，能直接开吗？",
      answer: "打开、吹干之前不行。水花会到电板和端子，带电湿着跑，就是「便宜吹干」升级成「换电板」的路径。断电、打开、吹干、再测 —— 顺序如此，最好同一趟做完。",
    },
    {
      question: "机器上方的天花湿了，谁来看？",
      answer: "冷气技师看机器；天花板块、上面的电线和灰泥是另一件事，通常归管理处或装修承包。两边都动之前先拍照，因为保险会问「哪个导致哪个」。",
    },
    {
      question: "泡过水的机器还值得修吗？",
      answer: "压缩机壳泡过水，不值得 —— 油被污染，封闭机组换不了油。只有室内机进水，往往值得：一块电板、一个马达、新保温，比换机便宜，铜管还能救。",
    },
    {
      question: "机器被水淹过，晾干还能用吗？",
      answer:
        "电路和电机轴承通常不行。泡过洪水的机器要查主板、电机和绝缘，诚实的答案往往是换机，而不是修完一个月又坏。",
    },
    {
      question: "装修灰之后，洗滤网就够了吗？",
      answer:
        "不够。装修灰会沉在风轮和接水盘上、糊在翅片上。冲滤网把其余的都留下了 —— 这就是味道和风弱几天内又回来的原因。",
    },
  ],
},
};

export default post;
