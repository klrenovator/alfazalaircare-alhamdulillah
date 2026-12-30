import type { BlogPost } from "@/lib/content/types";

/**
 * Guide — the roof is the biggest radiator in the house.
 *
 * Upstairs rooms in Malaysian terrace houses and flats sit under a roof that
 * has been in the sun all day. This is about what that does to a room at 8pm
 * and what capacity can and cannot do about it.
 */
const post: BlogPost = {
  slug: "attic-heat-and-upstairs-rooms",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Why the upstairs room is always the hottest — and stays hot after sunset",
    ms: "Mengapa bilik tingkat atas selalu paling panas — dan kekal panas selepas matahari terbenam",
    zh: "为什么楼上的房间总是最热 —— 而且太阳下山后还热着",
  },
  excerpt: {
    en: "A roof in the Malaysian sun reaches well past 50 °C, and the ceiling under it keeps radiating into the room until late evening. That is a building problem with a building fix — and the air-cond is the last thing to change, not the first.",
    ms: "Bumbung di bawah matahari Malaysia mencecah jauh melebihi 50 °C, dan siling di bawahnya terus memancar ke dalam bilik sehingga lewat petang. Itu masalah bangunan dengan pembaikan bangunan — dan aircond ialah perkara terakhir untuk diubah, bukan yang pertama.",
    zh: "马来西亚太阳下的屋顶轻松超过 50 °C，它下面的天花板一直往房间里辐射热，直到深夜。这是建筑的问题，要用建筑的办法解决 —— 空调是最后一个该动的，不是第一个。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/attic-heat-and-upstairs-rooms.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A tiled Malaysian terrace-house roof at sunset, with an upstairs window below and an outdoor air-conditioner on the wall",
      ms: "Bumbung rumah teres Malaysia berjubin pada waktu matahari terbenam, dengan tingkap tingkat atas di bawahnya dan penghawa dingin luar di dinding",
      zh: "日落时马来西亚排屋的瓦屋顶，下方是楼上的窗户，墙上挂着一台空调室外机",
    },
  },
  body: {
    en: [
      {
        heading: "The ceiling is a radiator, and it is on your side of the insulation",
        paragraphs: [
          "On a clear afternoon the tiles on a Malaysian roof get hot enough to be uncomfortable to touch, and the air in the void beneath them is hotter still. That heat has to go somewhere: some of it leaves through vents and eaves, and a large part of it comes down through the ceiling into the room below.",
          "By eight in the evening the sun is long gone and the room is still warm, because the roof structure and the ceiling have been storing heat all day and are now releasing it into the room. An air-cond running at that hour is fighting a surface that is warmer than the air it is trying to cool.",
          "This is why a downstairs room and an upstairs room with the same unit and the same window can behave completely differently. It is not the machine, and it is not the room's size — it is what is directly above it.",
        ],
      },
      {
        heading: "The three rooms that always lose",
        paragraphs: [
          "The upstairs bedroom in a terrace house, directly under the roof pitch, with no ceiling insulation and often a small window for cross-ventilation. This is the classic case, and it is the room people describe as \"the air-cond cannot keep up\" in a house where every other unit is fine.",
          "The top-floor flat under a concrete roof slab. A flat roof with no shading radiates into the top floor for hours after sunset, and the slab holds the heat longer than tiles on a pitch do. The room is hot at 10pm when the outside air has cooled.",
          "Any room whose outdoor unit sits in a hot void or on a sun-exposed roof. A condenser rejecting heat into 45 °C air instead of 32 °C loses capacity exactly when the room needs it most — the two problems compound, and neither is a fault.",
        ],
      },
      {
        heading: "How to measure whether it is the roof",
        paragraphs: [
          "Put a hand, or an infrared thermometer if you have one, on the ceiling at 9pm. A ceiling that is noticeably warmer than the air in the room is radiating into it, and no setpoint will fix that — the machine is cooling a surface that is being heated from above.",
          "Then take the room's air temperature at 6pm and at 10pm, with the unit off. A room that gets hotter between those two hours, after sunset, is holding and releasing heat — that is the roof. A room that cools down with the evening air is not.",
          "And check the outdoor unit's surroundings at the same time. If it is boxed in, under a roof void, or on a surface that is hot to the touch, its capacity is being reduced on top of the ceiling problem.",
        ],
        table: {
          head: ["What you find", "What it means", "Who fixes it"],
          rows: [
            ["Ceiling warm to the touch at 9pm", "Roof heat radiating into the room", "Building work — insulation or a radiant barrier above the ceiling"],
            ["Room hotter at 10pm than at 6pm, unit off", "The structure is releasing stored heat", "Same; the air-cond cannot outrun it"],
            ["Outdoor unit in a hot, enclosed void", "Condenser cannot reject heat; capacity drops", "Re-siting the outdoor unit, agreed at installation or replacement"],
            ["Room cools normally but only slowly", "Capacity is marginal rather than blocked", "A wash, then a capacity conversation at replacement"],
            ["Ceiling dry but stained around the edges", "Could be roof or pipe water, not heat", "A leak check, not an air-cond repair"],
          ],
        },
      },
      {
        heading: "What capacity can and cannot do",
        paragraphs: [
          "A larger unit will make the room cooler, and it will do it by running harder for longer against a heat source that never stops. It works, and it is the most expensive way to solve the problem, because you buy capacity to fight heat that a roll of insulation would have stopped.",
          "What capacity cannot do is make an 8pm room feel like a 9am room without running continuously. If the ceiling is radiating, the machine is removing heat that is being replaced from above at the same time — the room reaches an equilibrium, and that equilibrium is warmer than the setpoint.",
          "The honest sequence is: insulate or shade the roof, ventilate the void, re-site the outdoor unit if it is cooking, and only then ask whether the unit is the right size. Two of those are building work we do not do, and we will say so rather than sell a bigger machine into a hot ceiling.",
        ],
      },
      {
        heading: "The building fixes, in order of value",
        paragraphs: [
          "Insulation on top of the ceiling — mineral wool or a foil-faced blanket — is the single most effective thing, because it stops the heat before it enters the room. It is installed from the void, needs the roof space to be accessible, and it is not our trade.",
          "A radiant barrier or a reflective underlay under the tiles, or a light-coloured roof coating, reduces how much heat the roof absorbs in the first place. Again, roofing work.",
          "Ventilation of the void — ridge vents, whirlybirds, or simply clearing blocked eaves — lets the hot air out so the ceiling does not sit in an oven. Cheap, and often skipped because it is invisible.",
          "And inside the room, the free measures: close the curtains before the afternoon, keep the door shut if the corridor is hotter, and use a fan to move air rather than chasing the number down on the remote.",
        ],
      },
      {
        heading: "When to stop spending on the machine",
        paragraphs: [
          "If a room is uncomfortable at 8pm with a working unit, a clean coil and a correct 8–10 °C temperature drop, the machine is doing its job and the room is asking for building work. Booking a wash on that schedule buys a clean coil and the same evening.",
          "If the unit is near replacement age, the choice is between a larger unit and the building fixes — and the building fixes usually win on cost per degree, because they reduce the load permanently rather than meeting it every night.",
          "What we will do is measure the machine honestly: the drop across the coil, the airflow, the state of the condenser. If those are right, we will tell you the room is the problem — even though the answer is not a job for us.",
        ],
      },
    ],
    ms: [
      {
        heading: "Siling ialah radiator, dan ia di sebelah anda penebat",
        paragraphs: [
          "Pada petang cerah, jubin bumbung Malaysia menjadi cukup panas untuk tidak selesa disentuh, dan udara dalam ruang di bawahnya lebih panas lagi. Haba itu mesti pergi ke suatu tempat: sebahagian keluar melalui bolong dan cucur atap, dan sebahagian besar turun melalui siling ke bilik di bawahnya.",
          "Menjelang lapan malam matahari sudah lama tiada dan bilik masih panas, kerana struktur bumbung dan siling telah menyimpan haba sepanjang hari dan kini melepaskannya ke dalam bilik. Aircond yang beroperasi pada jam itu melawan permukaan yang lebih panas daripada udara yang cuba disejukkannya.",
          "Sebab itulah bilik bawah dan bilik atas dengan unit yang sama dan tingkap yang sama boleh berkelakuan sepenuhnya berbeza. Ia bukan mesinnya, dan bukan saiz biliknya — ia apa yang tepat di atasnya.",
        ],
      },
      {
        heading: "Tiga bilik yang selalu kalah",
        paragraphs: [
          "Bilik tidur tingkat atas rumah teres, tepat di bawah kecerunan bumbung, tanpa penebat siling dan selalunya tingkap kecil untuk pengudaraan silang. Ini kes klasik, dan inilah bilik yang orang gambarkan sebagai \"aircond tidak mampu menampung\" dalam rumah yang setiap unit lain baik.",
          "Flat tingkat atas di bawah papak bumbung konkrit. Bumbung rata tanpa lorekan memancar ke tingkat atas berjam-jam selepas matahari terbenam, dan papak menyimpan haba lebih lama daripada jubin pada kecerunan. Bilik panas pada 10 malam ketika udara luar sudah sejuk.",
          "Mana-mana bilik yang unit luarnya berada dalam ruang panas atau di bumbung terdedah matahari. Kondenser yang membuang haba ke udara 45 °C dan bukan 32 °C kehilangan kapasiti tepat ketika bilik paling memerlukannya — dua masalah bergabung, dan kedua-duanya bukan kerosakan.",
        ],
      },
      {
        heading: "Cara mengukur sama ada ia bumbung",
        paragraphs: [
          "Letakkan tangan, atau termometer inframerah jika ada, pada siling pada 9 malam. Siling yang jelas lebih panas daripada udara di bilik memancar ke dalamnya, dan tiada titik set akan membaikinya — mesin menyejukkan permukaan yang dipanaskan dari atas.",
          "Kemudian ambil suhu udara bilik pada 6 petang dan 10 malam, dengan unit dimatikan. Bilik yang menjadi lebih panas antara dua jam itu, selepas matahari terbenam, sedang menyimpan dan melepaskan haba — itulah bumbung. Bilik yang menyejuk bersama udara malam bukan.",
          "Dan periksa persekitaran unit luar pada masa yang sama. Jika ia terkotak, di bawah ruang bumbung, atau di permukaan yang panas disentuh, kapasitinya dikurangkan di atas masalah siling itu.",
        ],
        table: {
          head: ["Apa yang anda dapati", "Apa maksudnya", "Siapa membaikinya"],
          rows: [
            ["Siling panas disentuh pada 9 malam", "Haba bumbung memancar ke bilik", "Kerja bangunan — penebat atau penghadang sinaran di atas siling"],
            ["Bilik lebih panas pada 10 malam daripada 6 petang, unit mati", "Struktur melepaskan haba tersimpan", "Sama; aircond tidak boleh mendahuluinya"],
            ["Unit luar dalam ruang panas tertutup", "Kondenser tidak dapat membuang haba; kapasiti jatuh", "Memindahkan unit luar, dipersetujui semasa pemasangan atau penggantian"],
            ["Bilik menyejuk biasa tetapi perlahan", "Kapasiti marginal dan bukan tersekat", "Cucian, kemudian perbualan kapasiti semasa penggantian"],
            ["Siling kering tetapi berkesan di tepi", "Boleh jadi air bumbung atau paip, bukan haba", "Pemeriksaan kebocoran, bukan pembaikan aircond"],
          ],
        },
      },
      {
        heading: "Apa yang kapasiti boleh dan tidak boleh lakukan",
        paragraphs: [
          "Unit lebih besar akan menjadikan bilik lebih sejuk, dan ia melakukannya dengan berjalan lebih kuat lebih lama melawan sumber haba yang tidak pernah berhenti. Ia berkesan, dan ia cara termahal menyelesaikan masalah ini, kerana anda membeli kapasiti untuk melawan haba yang sekeping penebat akan hentikan.",
          "Apa yang kapasiti tidak boleh lakukan ialah menjadikan bilik 8 malam terasa seperti bilik 9 pagi tanpa berjalan berterusan. Jika siling memancar, mesin membuang haba yang diganti dari atas pada masa yang sama — bilik mencapai keseimbangan, dan keseimbangan itu lebih panas daripada titik set.",
          "Urutan jujurnya ialah: tebatkan atau lorekkan bumbung, udarakan ruang, pindahkan unit luar jika ia sedang dimasak, dan hanya selepas itu tanya sama ada unit itu saiz yang betul. Dua daripadanya kerja bangunan yang kami tidak lakukan, dan kami akan menyatakannya daripada menjual mesin lebih besar ke dalam siling panas.",
        ],
      },
      {
        heading: "Pembaikan bangunan, mengikut nilai",
        paragraphs: [
          "Penebat di atas siling — bulu mineral atau selimut berlapik foil — ialah perkara paling berkesan, kerana ia menghentikan haba sebelum masuk ke bilik. Ia dipasang dari ruang bumbung, memerlukan ruang bumbung boleh dicapai, dan ia bukan bidang kami.",
          "Penghadang sinaran atau lapisan bawah reflektif di bawah jubin, atau salutan bumbung berwarna cerah, mengurangkan berapa banyak haba bumbung serap pada mulanya. Sekali lagi, kerja bumbung.",
          "Pengudaraan ruang — bolong rabung, whirlybird, atau sekadar membersihkan cucur atap tersumbat — membiarkan udara panas keluar supaya siling tidak duduk dalam ketuhar. Murah, dan sering dilangkau kerana ia tidak kelihatan.",
          "Dan di dalam bilik, langkah percuma: tutup langsir sebelum waktu petang, tutup pintu jika koridor lebih panas, dan guna kipas untuk menggerakkan udara daripada mengejar angka pada alat kawalan.",
        ],
      },
      {
        heading: "Bila berhenti berbelanja pada mesin",
        paragraphs: [
          "Jika bilik tidak selesa pada 8 malam dengan unit yang berfungsi, gegelung bersih dan penurunan suhu 8–10 °C yang betul, mesin sedang menjalankan tugasnya dan bilik meminta kerja bangunan. Menempah cucian pada jadual itu membeli gegelung bersih dan petang yang sama.",
          "Jika unit hampir usia penggantian, pilihannya antara unit lebih besar dan pembaikan bangunan — dan pembaikan bangunan biasanya menang pada kos setiap darjah, kerana ia mengurangkan beban secara kekal dan bukan menemuinya setiap malam.",
          "Apa yang kami akan lakukan ialah mengukur mesin dengan jujur: penurunan merentasi gegelung, aliran udara, keadaan kondenser. Jika semuanya betul, kami akan memberitahu anda biliknya yang bermasalah — walaupun jawapannya bukan kerja untuk kami.",
        ],
      },
    ],
    zh: [
      {
        heading: "天花板是一块散热器，而且在保温层的您这一边",
        paragraphs: [
          "晴朗的下午，马来西亚屋顶的瓦片热到不敢摸，瓦下面空腔里的空气更热。这份热总得有去处：一部分从通风口和屋檐走了，很大一部分穿过天花板，进了下面的房间。",
          "到晚上八点，太阳早就没了，房间还是热的 —— 因为屋架和天花板一整天在存热，现在正往房间里放。那个钟点开着的空调，面对的是一块比它要冷却的空气更热的表面。",
          "这就是为什么楼下和楼上，同样的机器、同样的窗，表现可以完全不一样。不是机器，也不是房间大小 —— 是它正上方是什么。",
        ],
      },
      {
        heading: "永远输的那三种房间",
        paragraphs: [
          "排屋的楼上卧室，正对屋坡，天花板没有保温，通常只有一扇小窗通风。这是最典型的一间，也是在一栋「其他机器都没问题」的房子里，被说成「空调不够力」的那一间。",
          "混凝土屋面板下的顶楼公寓。没有遮阴的平屋顶，太阳下山后会往顶层辐射好几个小时，而楼板存热比坡屋顶的瓦更久。外面已经凉了，房间十点还是热的。",
          "还有室外机装在热空腔里、或者晒在屋顶上的房间。冷凝器往 45 °C 的空气里排热，而不是 32 °C —— 偏偏在房间最需要的时候掉能力。两个问题叠在一起，而两个都不是故障。",
        ],
      },
      {
        heading: "怎么量出「是不是屋顶」",
        paragraphs: [
          "晚上九点，把手放上天花板 —— 有红外温度计更好。天花板明显比房间空气热，就是在往房间里辐射，任何设定值都改不了：机器在给一块被上方加热的表面降温。",
          "然后关机，量六点和十点的室温。太阳下山之后还越变越热的房间，是在存热放热 —— 那就是屋顶。跟着夜风凉下来的房间，不是。",
          "同时看一眼室外机周围。它被围在盒子里、藏在屋架空腔下、或者靠着烫手的表面，能力就在天花板问题之上再被削一层。",
        ],
        table: {
          head: ["您量到什么", "意味着什么", "谁来修"],
          rows: [
            ["晚上九点天花板发烫", "屋顶的热在往房间辐射", "建筑活 —— 天花上方的保温或辐射隔层"],
            ["关机时十点比六点更热", "结构在放存下来的热", "同上；空调跑不赢它"],
            ["室外机在闷热的封闭空间", "冷凝器排不出热，能力下降", "重新选位，安装或换机时谈定"],
            ["房间能凉，只是慢", "能力刚好卡在临界，不是被堵", "先洗一次，换机时再谈匹数"],
            ["天花板是干的，但四周有水渍", "可能是屋顶或管道的水，不是热", "查漏水，不是修空调"],
          ],
        },
      },
      {
        heading: "匹数能做和不能做的",
        paragraphs: [
          "换大一台，房间会更凉；方式是对着一个永远不停的热源，更使劲、跑更久。它确实有效，也是解决这个问题最贵的一条路 —— 您买能力去对抗的热，一卷保温棉本来就能挡住。",
          "匹数做不到的，是让晚上八点的房间像早上九点，而且不用一直转。天花板在辐射，机器搬走的热同时又被上面补回来 —— 房间会到一个平衡点，而那个平衡点比设定值热。",
          "诚实的顺序是：给屋顶做保温或者遮阳、给空腔通风、室外机在「被烤」就挪位置，然后才问这台机器的匹数对不对。其中两样是建筑活，我们不干，也会直说，而不是往一块热天花板底下卖一台更大的机器。",
        ],
      },
      {
        heading: "建筑那一侧的解法，按价值排",
        paragraphs: [
          "在天花板上铺保温 —— 岩棉或者带铝箔的保温卷 —— 是最有效的一件，因为它在热进房间之前就拦住。从屋架空腔施工，要求空腔进得去，这不是我们的行当。",
          "瓦下面加辐射隔层或反射垫，或者给屋顶刷浅色涂层，减少屋顶一开始吸收多少热。同样，是屋顶的活。",
          "给空腔通风 —— 屋脊通风口、涡轮通风器，或者只是把堵住的屋檐清开 —— 让热空气出去，天花板就不用坐在烤箱里。便宜，而且因为看不见，常常被跳过。",
          "房间里面则是那些免费的：下午之前拉窗帘；走廊更热就关房门；用风扇把空气搅动，而不是在遥控器上往下追数字。",
        ],
      },
      {
        heading: "什么时候该停止往机器上加钱",
        paragraphs: [
          "机器是好的、盘管是干净的、8–10 °C 的温差是对的，八点钟房间仍然不舒服 —— 那机器在尽责，是房间在要建筑活。按那个节奏约一次清洗，买到的是一块干净的盘管和一个一模一样的傍晚。",
          "机器接近换机年限时，选择是「换大一台」还是「修建筑」—— 通常是修建筑按每度算更划算，因为它永久地削减负荷，而不是每晚去硬扛它。",
          "我们会做的是如实量机器：盘管前后的温差、风量、冷凝器状态。这些都正常，我们会告诉您问题在房间 —— 哪怕那个答案并不是我们能接的活。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Will a bigger air-cond fix a hot upstairs room?",
        answer:
          "It will make it cooler by running harder against heat that never stops, and it is the most expensive fix. Insulating or shading the roof reduces the load permanently — usually better value per degree, and it is building work rather than air-cond work.",
      },
      {
        question: "Why is the room hotter at 10pm than at 6pm?",
        answer:
          "Because the roof and ceiling stored heat all afternoon and are releasing it into the room after sunset. That is the signature of a structural load, not a machine fault — the unit is removing heat that is being replaced from above.",
      },
      {
        question: "Does ceiling insulation really make a difference?",
        answer:
          "It is the single most effective building measure, because it stops the heat before it enters the room. It is installed from the roof void and is not our trade; we will tell you when the measurements point there rather than selling a bigger unit.",
      },
      {
        question: "The outdoor unit is on the roof and very hot. Does that matter?",
        answer:
          "Yes — a condenser rejecting heat into 45 °C air instead of 32 °C loses capacity exactly when the room needs it. Re-siting it into shade, or off a hot surface, is often worth more than a service.",
      },
      {
        question: "What can I do tonight, without spending anything?",
        answer:
          "Close the curtains before the afternoon sun lands, keep the door shut if the corridor is hotter, run a fan to move air, set 24–25 °C rather than chasing 16, and check the filter. Those are free and they are the whole of the no-cost list.",
      },
    ],
    ms: [
      {
        question: "Adakah aircond lebih besar membaiki bilik tingkat atas yang panas?",
        answer:
          "Ia akan menjadikannya lebih sejuk dengan berjalan lebih kuat melawan haba yang tidak pernah berhenti, dan ia pembaikan termahal. Menebat atau melorek bumbung mengurangkan beban secara kekal — biasanya nilai lebih baik setiap darjah, dan ia kerja bangunan dan bukan kerja aircond.",
      },
      {
        question: "Mengapa bilik lebih panas pada 10 malam daripada 6 petang?",
        answer:
          "Kerana bumbung dan siling menyimpan haba sepanjang petang dan melepaskannya ke bilik selepas matahari terbenam. Itu tanda beban struktur, bukan kerosakan mesin — unit membuang haba yang diganti dari atas.",
      },
      {
        question: "Adakah penebat siling benar-benar memberi perbezaan?",
        answer:
          "Ia langkah bangunan paling berkesan, kerana ia menghentikan haba sebelum masuk ke bilik. Ia dipasang dari ruang bumbung dan bukan bidang kami; kami akan memberitahu apabila ukuran menunjuk ke situ daripada menjual unit lebih besar.",
      },
      {
        question: "Unit luar berada di bumbung dan sangat panas. Adakah itu penting?",
        answer:
          "Ya — kondenser yang membuang haba ke udara 45 °C dan bukan 32 °C kehilangan kapasiti tepat ketika bilik memerlukannya. Memindahkannya ke tempat berlorek, atau keluar dari permukaan panas, selalunya lebih bernilai daripada sesuatu servis.",
      },
      {
        question: "Apa yang boleh saya buat malam ini, tanpa berbelanja?",
        answer:
          "Tutup langsir sebelum matahari petang sampai, tutup pintu jika koridor lebih panas, jalankan kipas untuk menggerakkan udara, tetapkan 24–25 °C dan bukan mengejar 16, dan periksa penapis. Itu percuma dan itulah seluruh senarai tanpa kos.",
      },
    ],
    zh: [
      {
        question: "换大一台空调，楼上那间就不热了吗？",
        answer:
          "会更凉，靠的是对一个从不停止的热源更使劲地跑 —— 也是最贵的解法。给屋顶做保温或遮阳，是永久削减负荷，按每度算通常更划算，而且那是建筑活不是空调活。",
      },
      {
        question: "为什么十点比六点更热？",
        answer:
          "因为屋顶和天花板存了一下午的热，太阳下山后正往房间里放。这是结构负荷的特征，不是机器故障 —— 机器搬走的热，同时又被上面补回来。",
      },
      {
        question: "天花板保温真的有用吗？",
        answer:
          "它是最有效的建筑措施，因为它在热进房间之前就拦住。从屋架空腔施工，不是我们的行当；测出来的数据指向那里时我们会直说，而不是卖您一台更大的机器。",
      },
      {
        question: "室外机在屋顶上、很烫，要紧吗？",
        answer:
          "要紧 —— 冷凝器往 45 °C 而不是 32 °C 的空气里排热，偏偏在房间最需要的时候掉能力。挪到阴凉处、离开烫手的表面，往往比一次保养更值。",
      },
      {
        question: "今晚不花钱能做点什么？",
        answer:
          "下午太阳照到之前拉窗帘；走廊更热就关门；开风扇搅动空气；设 24–25 °C 而不是追 16；看一眼滤网。这些都不花钱，也就是「零成本清单」的全部。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "highBill"],
    posts: ["west-facing-room-aircond", "aircond-hp-room-size-guide", "aircond-outdoor-unit-placement"],
  },
};

export default post;
