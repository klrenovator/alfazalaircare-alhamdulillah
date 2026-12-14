import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-water-leaking-causes",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Air-cond water leaking: the four real causes, ranked by how often we see them",
    ms: "Aircond bocor air: empat punca sebenar, disusun mengikut kekerapan kami melihatnya",
    zh: "空调漏水：四个真正的原因，按我们见到的频率排序",
  },
  excerpt: {
    en: "Eight out of ten leaking indoor units are a blocked drain. The other two are worth knowing, because they cost ten times as much if you assume it is the drain again.",
    ms: "Lapan daripada sepuluh unit dalaman yang bocor ialah saliran tersumbat. Dua yang lain wajar diketahui, kerana kosnya sepuluh kali ganda jika anda menganggapnya saliran lagi.",
    zh: "十台漏水的室内机，八台是排水堵。剩下两台值得知道 —— 因为如果您又当成排水问题，代价是十倍。",
  },
  date: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-water-leaking-causes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Water dripping from the underside of a wall-mounted air conditioner into a basin on the floor",
      ms: "Air menitis dari bawah unit aircond dinding ke dalam besen di lantai",
      zh: "水从挂机底部滴进地上的塑料盆里",
    },
  },
  body: {
    en: [
      {
        heading: "One: blocked drain, the answer most of the time",
        paragraphs: [
          "Condensate forms on the coil constantly and runs into the pan, then out through a small bore hose. In Malaysian humidity a wall unit produces a surprising volume of water — several litres a day in a busy room. That hose is narrow, it runs at a shallow fall, and it ends somewhere you never look.",
          "Biofilm grows inside it. Dust and insect debris join it. Within a year the effective bore can halve, and within two it can close. When it closes the pan fills, the water finds the nearest gap, and it comes out of the casing onto your wall.",
          "The giveaway is where the water appears: usually along the bottom edge of the indoor unit, in a line, not a spray. If water is dripping steadily from the unit's underside while it runs, a blocked drain is the first hypothesis and the right one about eighty percent of the time.",
        ],
      },
      {
        heading: "Two: a pan or hose that has failed, not blocked",
        paragraphs: [
          "The pan is a moulded plastic or thin metal tray under the coil. After enough years the plastic cracks at the drain spigot — the point where the hose connects, which is also the point of greatest stress. A cracked spigot leaks exactly like a blocked drain and clearing the drain changes nothing.",
          "Hoses fail too: UV makes the cheap clear hose brittle where it leaves the building, and it splits. Joints that were pushed together rather than properly fitted separate over time.",
          "The test is simple. If the drain runs freely and the leak continues, the pan or spigot is the problem. Replacing a pan is a bigger job than clearing a drain, and a technician who clears and leaves without testing the flow will be back in two weeks.",
        ],
      },
      {
        heading: "Three: the unit is icing and then melting",
        paragraphs: [
          "A unit that freezes up produces water in a sudden rush when it defrosts — often half an hour after it was switched off, not while it was running. That timing is the clue. Water on the floor with the unit off, and a coil that was visibly frosted earlier, points at icing, not at drainage.",
          "Icing has its own short list: a dirty coil restricting airflow, a dirty blower doing the same, low refrigerant from a leak, or a thermistor reading wrong so the unit never cycles off. Each has a different fix, and only one of them is a cleaning job.",
          "If your unit ices, do not simply turn the temperature up. It will ice again.",
        ],
      },
      {
        heading: "Four: the drain has nowhere to go",
        paragraphs: [
          "This one is common in renovations and in apartments where the original discharge point was removed. A hose that was rerouted into a wall cavity, a planter, or a shared service shaft can back up when the destination fills, and the water returns to the unit.",
          "We see it most in kitchens converted to open plan, where the wall the drain ran through no longer exists, and in condominiums where a neighbour's renovation blocked a shared discharge. Water appearing only during long heavy use, and stopping in dry weather, suggests a discharge that cannot keep up rather than a partial blockage.",
        ],
      },
      {
        heading: "What to do in the first ten minutes",
        paragraphs: [
          "Turn the unit off. Water plus a running electrical appliance is the only genuinely dangerous part of this problem, and switching off removes it.",
          "Put a bucket or towel under the leak and, if you can reach it, check whether the outdoor drain outlet is dripping. If it is dripping normally while the indoor unit leaks, the blockage is downstream or the pan is the issue. If it has stopped dripping entirely, the blockage is upstream of the outlet and a flush will likely fix it.",
          "Do not keep running the unit to \"see if it clears\". It will not, and the water will find the plasterboard, the cornice and eventually the wardrobe behind the wall.",
        ],
      },
      {
        heading: "Why we flush rather than poke",
        paragraphs: [
          "The quick fix in this trade is to push a wire down the hose until water moves. It restores flow for a fortnight, because it makes a hole through the blockage instead of removing it, and the biofilm closes around the hole again.",
          "A proper clear is a pressure flush from the indoor end with the pan cleaned out, followed by a flow test that runs for several minutes. It takes longer and costs more, and it is the difference between a repair and a repeat visit.",
        ],
      },
      {
        heading: "When it is worth replacing instead of repairing",
        paragraphs: [
          "If the pan has cracked in more than one place, or the crack is at the spigot on an old unit whose parts are no longer made, a replacement pan may not be available or may cost a meaningful fraction of a new unit. We will tell you the number either way rather than steering you.",
          "If the same hose has needed clearing three times in a year, the fall is wrong or the hose is undersized, and the fix is rerouting rather than another flush. That is a small job and it ends the cycle.",
        ],
      },
    {
      heading: "Where the water appears tells you what it is",
      paragraphs: [
        "The same fault looks different depending on where the water comes out, and the location is the fastest diagnostic you have — faster than anyone can arrive.",
      ],
      table: {
        head: ["Where you see it", "Most likely cause", "What it needs"],
        rows: [
          ["Dripping from the vent, onto the floor in front", "Pan overflow, usually a blocked drain", "A flush from the outlet, not a poke from inside"],
          ["Running down the wall behind the unit", "Drain disconnected, or the pan has cracked", "The casing opened and the joint remade"],
          ["Water along the pipe lagging", "Condensation on an uninsulated or split section", "New lagging on the whole run"],
          ["A wet patch on the ceiling", "Drain discharging into the ceiling void", "Reroute the drain, then repair the board"],
          ["Ice on the indoor unit, then a puddle", "Airflow restriction, or a slow gas leak", "Filter, then coil, then pressure test"],
          ["Water at the outdoor unit", "Normal condensate, or a drain that ends where it should not", "Reroute the outlet away from walls and walkways"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Satu: saliran tersumbat, jawapan kebanyakan masa",
        paragraphs: [
          "Kondensat terbentuk pada gegelung secara berterusan dan mengalir ke dalam dulang, kemudian keluar melalui hos berlubang kecil. Dalam kelembapan Malaysia, unit dinding menghasilkan isipadu air yang mengejutkan — beberapa liter sehari dalam bilik yang sibuk. Hos itu sempit, ia berjalan pada kecondongan cetek, dan hujungnya di tempat yang anda tidak pernah lihat.",
          "Biofilm tumbuh di dalamnya. Habuk dan serpihan serangga menyertainya. Dalam setahun lubang berkesan boleh berkurang separuh, dan dalam dua tahun ia boleh tertutup. Apabila ia tertutup, dulang penuh, air mencari celah terdekat, dan ia keluar dari selongsong ke dinding anda.",
          "Petandanya ialah di mana air muncul: biasanya di sepanjang tepi bawah unit dalaman, dalam satu garisan, bukan semburan. Jika air menitis dengan stabil dari bawah unit semasa ia beroperasi, saliran tersumbat ialah hipotesis pertama dan yang betul kira-kira lapan puluh peratus masa.",
        ],
      },
      {
        heading: "Dua: dulang atau hos yang gagal, bukan tersumbat",
        paragraphs: [
          "Dulang ialah dulang plastik acuan atau logam nipis di bawah gegelung. Selepas cukup tahun plastik itu retak pada muncung saliran — titik di mana hos bersambung, yang juga titik tekanan terbesar. Muncung yang retak bocor tepat seperti saliran tersumbat dan membersihkan saliran tidak mengubah apa-apa.",
          "Hos juga gagal: UV menjadikan hos jernih murah rapuh di tempat ia meninggalkan bangunan, dan ia terbelah. Sambungan yang ditolak bersama dan bukan dipasang dengan betul berpisah lama-kelamaan.",
          "Ujiannya mudah. Jika saliran mengalir dengan bebas dan kebocoran berterusan, dulang atau muncung ialah masalahnya. Menggantikan dulang ialah kerja lebih besar daripada membersihkan saliran, dan juruteknik yang membersihkan lalu pergi tanpa menguji aliran akan kembali dalam dua minggu.",
        ],
      },
      {
        heading: "Tiga: unit berais dan kemudian mencair",
        paragraphs: [
          "Unit yang membeku menghasilkan air dalam curahan tiba-tiba apabila ia menyahbeku — selalunya setengah jam selepas ia dimatikan, bukan semasa ia beroperasi. Masa itu petunjuknya. Air di lantai dengan unit mati, dan gegelung yang kelihatan berais lebih awal, menunjuk kepada pembekuan, bukan saliran.",
          "Pembekuan mempunyai senarai pendeknya sendiri: gegelung kotor menyekat aliran udara, blower kotor melakukan perkara sama, refrigeran rendah akibat kebocoran, atau termistor membaca salah sehingga unit tidak pernah berkitar. Setiap satu penyelesaian berbeza, dan hanya satu daripadanya kerja mencuci.",
          "Jika unit anda berais, jangan hanya naikkan suhu. Ia akan berais semula.",
        ],
      },
      {
        heading: "Empat: saliran tiada tempat untuk pergi",
        paragraphs: [
          "Yang ini biasa dalam pengubahsuaian dan dalam apartmen di mana titik pelepasan asal telah dibuang. Hos yang dialihkan ke dalam rongga dinding, pasu tanaman, atau syaf servis kongsi boleh tersekat apabila destinasinya penuh, dan air kembali ke unit.",
          "Kami paling kerap melihatnya di dapur yang diubah menjadi pelan terbuka, di mana dinding yang dilalui saliran sudah tiada, dan dalam kondominium di mana pengubahsuaian jiran menyekat pelepasan kongsi. Air muncul hanya semasa penggunaan panjang yang berat, dan berhenti dalam cuaca kering, menunjukkan pelepasan yang tidak dapat menampung dan bukan penyumbatan separa.",
        ],
      },
      {
        heading: "Apa yang perlu dilakukan dalam sepuluh minit pertama",
        paragraphs: [
          "Matikan unit. Air bersama perkakas elektrik yang beroperasi ialah satu-satunya bahagian yang benar-benar berbahaya dalam masalah ini, dan mematikannya menghilangkannya.",
          "Letakkan baldi atau tuala di bawah kebocoran dan, jika anda boleh mencapainya, periksa sama ada alur keluar saliran luar menitis. Jika ia menitis normal sementara unit dalaman bocor, penyumbatan berada di hilir atau dulang ialah isunya. Jika ia berhenti menitis sepenuhnya, penyumbatan berada di hulu alur keluar dan bilasan mungkin membaikinya.",
          "Jangan terus menjalankan unit untuk \"lihat sama ada ia hilang\". Ia tidak akan, dan air akan mencari papan eternit, cornice dan akhirnya almari di sebalik dinding.",
        ],
      },
      {
        heading: "Mengapa kami membilas dan bukan mencucuk",
        paragraphs: [
          "Pembaikan pantas dalam bidang ini ialah menolak wayar ke bawah hos sehingga air bergerak. Ia memulihkan aliran selama dua minggu, kerana ia membuat lubang melalui penyumbatan dan bukan membuangnya, dan biofilm menutup semula di sekeliling lubang itu.",
          "Pembersihan yang betul ialah bilasan tekanan dari hujung dalaman dengan dulang dicuci bersih, diikuti ujian aliran yang berjalan beberapa minit. Ia mengambil masa lebih lama dan berharga lebih, dan itulah perbezaan antara pembaikan dan lawatan ulang.",
        ],
      },
      {
        heading: "Bila wajar diganti dan bukan dibaiki",
        paragraphs: [
          "Jika dulang telah retak di lebih daripada satu tempat, atau retak itu pada muncung unit lama yang alat gantinya tidak lagi dikeluarkan, dulang pengganti mungkin tidak tersedia atau berharga sebahagian besar daripada unit baharu. Kami akan beritahu anda angkanya sama ada, bukan mengarahkan anda.",
          "Jika hos yang sama perlu dibersihkan tiga kali dalam setahun, kecondongannya salah atau hosnya terlalu kecil, dan penyelesaiannya ialah laluan semula dan bukan bilasan lagi. Itu kerja kecil dan ia menamatkan kitaran.",
        ],
      },
    {
      heading: "Di mana air muncul memberitahu anda apa masalahnya",
      paragraphs: [
        "Kerosakan yang sama kelihatan berbeza bergantung pada tempat air keluar, dan lokasi itu ialah diagnosis terpantas yang anda ada — lebih pantas daripada sesiapa boleh tiba.",
      ],
      table: {
        head: ["Di mana anda lihatnya", "Punca paling mungkin", "Apa yang diperlukannya"],
        rows: [
          ["Menitis dari lubang angin, ke lantai di hadapan", "Dulang melimpah, biasanya saliran tersumbat", "Kumbahan dari alur keluar, bukan cucuk dari dalam"],
          ["Mengalir di dinding di belakang unit", "Saliran tercabut, atau dulang retak", "Selongsong dibuka dan sambungan dibuat semula"],
          ["Air di sepanjang penebat paip", "Kondensat pada bahagian tidak bertebat atau terbelah", "Penebat baharu pada seluruh laluan"],
          ["Tompok basah pada siling", "Saliran dilepaskan ke ruang siling", "Ubah laluan saliran, kemudian baiki papan"],
          ["Ais pada unit dalaman, kemudian lopak", "Aliran udara terhad, atau kebocoran gas perlahan", "Penapis, kemudian gegelung, kemudian ujian tekanan"],
          ["Air pada unit luaran", "Kondensat normal, atau saliran yang berakhir di tempat salah", "Alihkan alur keluar dari dinding dan laluan"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "一、排水堵了 —— 八成时候的答案",
        paragraphs: [
          "冷凝水不断在盘管上形成，流进接水盘，再经一根细软管排出。在马来西亚的湿度下，一台壁挂机产水量惊人 —— 一间有人活动的房间一天好几升。那根软管很细、坡度很浅，末端在您从来不看的地方。",
          "管里会长生物膜，灰尘和虫子的碎屑也一起进去。一年之内有效内径可以少一半，两年之内可以彻底封死。封死以后接水盘满了，水就近找缝，从外壳淌到您的墙上。",
          "判断点是水出现在哪里：通常是室内机底边一整条线，而不是喷溅。如果机器在运转、水从底下持续滴下来，排水堵塞是第一个假设，而且大约八成是对的。",
        ],
      },
      {
        heading: "二、接水盘或软管坏了，而不是堵了",
        paragraphs: [
          "接水盘是盘管下方一个成型塑料或薄金属的托盘。年头久了，塑料会在排水口那儿裂 —— 也就是软管接头的地方，也正是受力最大的地方。裂开的接头漏起来跟排水堵塞一模一样，而通排水一点用都没有。",
          "软管也会坏：便宜的透明管在出墙那段被紫外线晒脆、裂开；当初只是硬套上去、没正经装配的接头，时间一长就脱开。",
          "测试很简单。如果排水是通的、而漏还在继续，问题就在接水盘或接头。换盘比通排水是大得多的活；而一个通完不试水流就走的技师，两周后会再来一趟。",
        ],
      },
      {
        heading: "三、机器结冰，然后化",
        paragraphs: [
          "会结冰的机器在化霜时一下子出很多水 —— 往往是在关机半小时之后，而不是运转当中。那个时间点就是线索。机器关着、地上有水，加上刚才看得见盘管结霜，指向结冰，不是排水。",
          "结冰有它自己那张短清单：盘管脏了挡风、风轮脏了同样挡风、漏气导致冷媒不足、或者热敏电阻读数错让机器永不停机。每一种修法都不同，而其中只有一种是清洗活。",
          "如果您的机器结冰，别只是把温度调高。它会再结一次。",
        ],
      },
      {
        heading: "四、水没地方去",
        paragraphs: [
          "这一条在装修过的单位和原排水点被拆掉的公寓里很常见。软管被改到墙腔里、花池里、或者共用管井里 —— 目的端一满就倒灌，水回到机器。",
          "我们见得最多的是改成开放式的厨房（排水原来穿过的那道墙没了），以及邻居装修把共用排水口堵掉的公寓。水只在长时间高负荷时出现、干燥天气就停 —— 那说明排水能力不够，而不是半堵。",
        ],
      },
      {
        heading: "头十分钟该做什么",
        paragraphs: [
          "关机。水加上一台通电运转的电器，是这个问题里唯一真正危险的部分 —— 关掉就没了。",
          "在漏水处放个桶或毛巾；够得着的话，看看室外排水口还在不在滴。如果室内在漏而室外照常滴，堵塞在出口下游、或者问题在接水盘。如果室外完全不滴了，堵塞在出口上游，冲一次大概率能解决。",
          "不要为了「看看会不会自己好」而继续开机。它不会好，而水会去找石膏板、找檐口、最后找墙背后那个衣柜。",
        ],
      },
      {
        heading: "为什么我们冲，而不是捅",
        paragraphs: [
          "这行里的快速修法，是拿一根铁丝往下捅，捅到水动了为止。它能让水流通两个星期 —— 因为它是在堵塞物上戳了个洞，而不是把堵塞物拿掉；生物膜很快又会在那个洞周围合上。",
          "正经的疏通是从室内端加压冲洗、把接水盘洗干净，然后做一次跑几分钟的水流测试。更花时间、也更贵，但那是「修好了」和「还要再来」的区别。",
        ],
      },
      {
        heading: "什么时候该换，而不是修",
        paragraphs: [
          "如果接水盘裂了不止一处，或者裂口在接口处、而机器老到零件已经不生产了，替换盘可能买不到，或者价钱接近新机的一大部分。两个数字我们都会说，不会推着您走。",
          "如果同一根软管一年要通三次，那是坡度不对或管径太小 —— 该做的是重新走管，而不是再冲一次。那是个小活，而且能把循环结束掉。",
        ],
      },
    {
      heading: "水从哪里出来，就说明了是什么问题",
      paragraphs: [
        "同一个故障，水从不同地方出来，看起来完全不一样；而「位置」是您手上最快的诊断 —— 比任何人赶到都快。",
      ],
      table: {
        head: ["在哪里看到", "最可能的原因", "它需要什么"],
        rows: [
          ["从出风口滴到前面地板上", "接水盘溢出，通常是排水堵了", "从出口端疏通，不是从里面戳"],
          ["顺着机器后面的墙流下来", "排水管脱落，或接水盘裂了", "拆机壳，把接头重做"],
          ["水沿着管子的保温走", "没包保温、或保温破开的地方结露", "整段重包保温"],
          ["天花上一块湿斑", "排水排进了天花夹层", "改排水走向，再修板"],
          ["室内机结冰，然后一汪水", "风量不足，或慢性漏气", "先滤网，再盘管，再打压"],
          ["室外机旁边有水", "正常冷凝水，或排水末端位置不对", "把出水口改离墙面和走道"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["waterLeaking", "freezing"],
  },
faqs: {
  en: [
    {
      question: "Can a dripping unit be fixed without opening the casing?",
      answer: "Sometimes, and only in the blocked-drain case: a wet vacuum at the outlet clears the biofilm and is genuinely the whole fix. What cannot be fixed from outside is a cracked pan, a disconnected hose or a drain with the wrong fall, and a crew that only pokes the outlet will be back.",
    },
    {
      question: "Why does it drip only when the weather is very humid?",
      answer: "Because the coil is producing more condensate than the drain can move, or because a joint that is only just sealed lets go under load. Both point to the same first step: flush the drain and check the pan before anything is replaced.",
    },
    {
      question: "Is a ceiling stain always a drain problem?",
      answer: "Almost always, unless there is a roof or a pipe above. A unit that discharges into the ceiling void stains slowly and is easy to mistake for a roof leak, so ask whether the drain outlet goes somewhere you can see.",
    },
    {
      question: "Can I still use the unit while it is dripping?",
      answer:
        "Only briefly, and not over anything electrical. Water inside the casing usually means a blocked drain or ice, and continued running makes both worse. Switch it off and get the drain seen to.",
    },
    {
      question: "Why does it only leak on very humid days?",
      answer:
        "Because the drain is nearly blocked: it copes with normal condensate and overflows when the load peaks. That is the cheapest moment to clear it, before it becomes a permanent leak.",
    },
  ],
  ms: [
    {
      question: "Bolehkah unit yang menitis dibaiki tanpa membuka selongsong?",
      answer: "Kadangkala, dan hanya dalam kes saliran tersumbat: vakum basah di alur keluar membersihkan biofilem dan benar-benar penyelesaian penuh. Yang tidak boleh dibaiki dari luar ialah dulang retak, hos tercabut atau saliran dengan cerun salah, dan krew yang hanya mencucuk alur keluar akan kembali.",
    },
    {
      question: "Kenapa ia menitis hanya bila cuaca sangat lembap?",
      answer: "Kerana gegelung menghasilkan lebih banyak kondensat daripada yang boleh dialirkan saliran, atau kerana sambungan yang baru cukup kedap gagal di bawah beban. Kedua-duanya menunjuk kepada langkah pertama yang sama: kumbah saliran dan periksa dulang sebelum apa-apa diganti.",
    },
    {
      question: "Adakah kesan siling selalu masalah saliran?",
      answer: "Hampir selalu, kecuali ada bumbung atau paip di atas. Unit yang melepaskan ke ruang siling mengotorkan perlahan dan mudah disalah anggap sebagai kebocoran bumbung, jadi tanya sama ada alur keluar saliran pergi ke tempat yang anda boleh lihat.",
    },
    {
      question: "Bolehkah saya terus menggunakan unit semasa ia menitis?",
      answer:
        "Hanya sebentar, dan bukan di atas apa-apa yang berkenaan elektrik. Air dalam selongsong biasanya bermakna saliran tersumbat atau ais, dan penggunaan berterusan memburukkan kedua-duanya. Matikan dan dapatkan saliran diperiksa.",
    },
    {
      question: "Kenapa ia hanya bocor pada hari sangat lembap?",
      answer:
        "Kerana saliran hampir tersumbat: ia menampung kondensat biasa dan melimpah apabila beban memuncak. Itulah saat paling murah untuk membersihkannya, sebelum ia menjadi kebocoran kekal.",
    },
  ],
  zh: [
    {
      question: "不拆机壳，滴水能修好吗？",
      answer: "有时能，而且只限「排水堵了」这种：在出口用湿式吸尘器把生物膜抽掉，那确实就是完整的修法。外面修不了的，是接水盘裂了、软管脱落、或者坡度做反 —— 只在出口戳一戳的班组，一定还会回来。",
    },
    {
      question: "为什么只在很潮湿的天气才滴？",
      answer: "因为盘管产生的冷凝水超过了排水能带走量；或者一个「勉强算密封」的接头在负荷下失守。两者都指向同一个第一步：先疏通排水、检查接水盘，再谈换东西。",
    },
    {
      question: "天花上的水痕一定都是排水问题吗？",
      answer: "几乎总是，除非上面有屋顶或水管。把排水排进天花夹层的机器，是慢慢染上去的，很容易被当成屋顶漏水 —— 所以问一句：排水出口去了一个您看得见的地方吗？",
    },
    {
      question: "还在滴水的时候能继续用吗？",
      answer:
        "最多短时间，而且不要在有电的东西上方。水出现在外壳里，通常是排水堵了或结冰，继续开会把两个都弄得更糟。关机，安排人看排水。",
    },
    {
      question: "为什么只在很潮的日子才漏？",
      answer:
        "因为排水快堵满了：平时能应付，负荷一高就溢出。这是最便宜的时候去通，别等它变成常漏。",
    },
  ],
},
};

export default post;
