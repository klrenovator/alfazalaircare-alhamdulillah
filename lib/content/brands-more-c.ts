import type { BrandContent } from "@/lib/content/types";

/**
 * Brand pages, part four: two Japanese names with very different service
 * stories, and York, which is the commercial workhorse of older shophouses.
 */

export const toshiba: BrandContent = {
  slug: "toshiba",
  name: "Toshiba",
  tier: 3,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Toshiba Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Toshiba",
    zh: "东芝空调保养与安装",
  },
  summary: {
    en: "Fewer on the wall than a decade ago, but the ones still running are well built — and their capacitor-and-drain faults are the most predictable repairs in the trade.",
    ms: "Bilangannya di dinding lebih sedikit berbanding sedekad lalu, tetapi yang masih berjalan dibina dengan baik — dan kerosakan kapasitor serta salirannya ialah pembaikan paling mudah dijangka dalam kerja ini.",
    zh: "墙上能见到的比十年前少了，但还在跑的那些做得扎实——而它们的电容和排水故障，是这一行里最容易预测的维修。",
  },
  overview: {
    en: [
      "Toshiba's air-cond business in Malaysia has shrunk from its peak, so you meet these units mostly in older condominiums and in homes where the owner bought well once and kept it. The equipment holds up: the compressors are strong, the coil circuits are generous, and the fan motors last.",
      "Because the installed base is older, the faults we see are the classic ones of age rather than design. Start and run capacitors drift out of tolerance, the drain pan and spout accumulate a decade of sludge, and the remote receiver eventually gives up. None of that is a design failure; it is what happens to any machine left in our humidity.",
      "The useful thing to know is that most Toshiba repairs are cheap. A capacitor, a drain flush and a proper chemical wash will bring a fifteen-year-old unit back to usable performance for a fraction of a new installation. The exceptions are boards, which have to be ordered and cost real money.",
    ],
    ms: [
      "Perniagaan aircond Toshiba di Malaysia telah mengecil daripada puncaknya, jadi anda lebih banyak bertemu unit ini di kondo lama dan di rumah tempat pemiliknya membeli sekali dengan baik lalu menyimpannya. Peralatannya bertahan: kompresornya kuat, litar gegelungnya lapang, dan motor kipasnya tahan lama.",
      "Kerana bilangan unitnya lebih tua, kerosakan yang kami lihat ialah yang klasik akibat usia dan bukan reka bentuk. Kapasitor mula dan jalan terpesong keluar toleransi, dulang saliran dan muncungnya mengumpul sedekad enapcemar, dan penerima alat kawalan jauh akhirnya menyerah. Semua itu bukan kegagalan reka bentuk; itulah yang berlaku kepada mana-mana mesin yang ditinggalkan dalam kelembapan kita.",
      "Yang berguna untuk diketahui ialah kebanyakan pembaikan Toshiba murah. Kapasitor, bilasan saliran dan cuci chemical yang betul akan memulihkan unit berusia lima belas tahun ke prestasi boleh guna dengan sebahagian kecil kos pemasangan baharu. Pengecualiannya ialah papan, yang perlu ditempah dan berharga sebenar.",
    ],
    zh: [
      "东芝空调在马来西亚的生意从巅峰缩了不少，所以这些机器多半出现在老公寓，或者那些业主当年一次买对、之后一直用着的家里。设备是站得住的：压缩机强、翅片回路做得宽裕、风扇马达耐用。",
      "因为机龄偏老，我们看到的故障是年龄带来的经典问题，不是设计缺陷。启动和运转电容漂出容差、水盘和出水嘴积了十年的泥、遥控接收器最后罢工。这些都不是设计失败，而是任何机器丢在我们这种湿度里都会发生的事。",
      "值得知道的是，东芝的维修大多便宜。一个电容、一次通排水、一次认真的化学清洗，就能让十五年的机器回到可用的状态，代价只是新装的一小部分。例外是电控板，那得订，而且真的要钱。",
    ],
  },
  faults: {
    en: [
      {
        title: "Start capacitor on a unit that hums and trips",
        body: "The outdoor fan turns, the compressor hums for a few seconds and the breaker goes. Nine times out of ten on a Toshiba of this age it is the capacitor. We test capacitance and the compressor winding together, because a capacitor replaced onto a failing compressor is money wasted twice.",
      },
      {
        title: "Sludge in the pan and spout",
        body: "After eight or ten years the drain path on a Toshiba narrows to a slit, and water starts appearing at the corner of the indoor unit rather than at the wall. Flushing with pressure and cleaning the pan properly fixes it. We do not pour drain cleaner down and leave — that dissolves the sludge into the coil where it sets again.",
      },
      {
        title: "Remote receiver stops responding",
        body: "The receiver on the indoor board gives up before the rest of the board does, and the unit becomes usable only from the manual switch. On some models the receiver is a separate module and cheap to change; on others it means a board. We check which yours is before quoting.",
      },
    ],
    ms: [
      {
        title: "Kapasitor mula pada unit yang berdengung lalu terputus",
        body: "Kipas luaran berpusing, kompresor berdengung beberapa saat dan pemutus litar terputus. Sembilan daripada sepuluh kali pada Toshiba seusia ini ia ialah kapasitor. Kami uji kapasitans dan belitan kompresor serentak, kerana kapasitor yang diganti pada kompresor yang sedang rosak ialah wang terbuang dua kali.",
      },
      {
        title: "Enapcemar dalam dulang dan muncung",
        body: "Selepas lapan atau sepuluh tahun laluan saliran Toshiba menyempit menjadi celah, dan air mula muncul di penjuru unit dalaman dan bukan di dinding. Bilas bertekanan dan cuci dulang dengan betul menyelesaikannya. Kami tidak menuang pencuci saliran lalu beredar — itu melarutkan enapcemar ke dalam gegelung tempat ia mengeras semula.",
      },
      {
        title: "Penerima jauh tidak lagi bertindak balas",
        body: "Penerima pada papan dalaman menyerah sebelum bahagian lain papan, dan unit hanya boleh digunakan dari suis manual. Pada sesetengah model penerima ialah modul berasingan dan murah untuk ditukar; pada yang lain ia bermakna papan. Kami periksa yang mana satu sebelum sebut harga.",
      },
    ],
    zh: [
      {
        title: "嗡嗡响然后跳闸的启动电容",
        body: "室外风扇在转，压缩机嗡几秒，断路器就跳。这个年纪的东芝，十次有九次是电容。我们把电容量和压缩机绕组一起测，因为给一台本来就快坏的压缩机换电容，钱是白花两次。",
      },
      {
        title: "水盘和出水嘴里的泥",
        body: "八到十年之后，东芝的排水通道会窄成一条缝，水开始从室内机的角上冒出来，而不是从墙上。加压冲洗、认真洗水盘就能解决。我们不会倒一瓶通管剂就走——那只是把泥溶进翅片里，然后重新凝固。",
      },
      {
        title: "遥控接收器不响应",
        body: "室内板上的接收器总比板的其他部分先死，机器只剩下应急开关能用。有些型号的接收器是独立模块，换起来便宜；有些就得换整块板。报价之前我们先确认你是哪一种。",
      },
    ],
  },
  parts: {
    en: "Toshiba parts remain available through the Malaysian air-cond trade for the models sold here, and the common items — capacitors, fan motors, drain pans — are not a problem. Boards for older series are the exception: they are ordered, and the wait is real. We check availability before you commit, and if a board no longer exists we will say so and quote a replacement indoor unit from a current range rather than keeping a dead machine alive for sentiment.",
    ms: "Alat ganti Toshiba masih ada melalui perdagangan aircond Malaysia untuk model yang dijual di sini, dan barang biasa — kapasitor, motor kipas, dulang saliran — bukan masalah. Papan untuk siri lama ialah pengecualian: ia ditempah, dan tempoh tunggunya nyata. Kami periksa ketersediaan sebelum anda komited, dan jika papan tidak lagi wujud kami akan beritahu serta sebut harga unit dalaman daripada rangkaian semasa dan bukan menghidupkan mesin mati atas dasar sentimental.",
    zh: "在这里卖过的东芝型号，零件在本地空调行里还找得到，常见件——电容、风扇马达、水盘——都不是问题。旧系列的板是例外：要订，等的时间是真的。你决定之前我们先查有没有货；板已经不存在的，我们直说，然后报一台现行产品线的室内机，而不是为了感情把一台死机硬续命。",
  },
  installation: {
    en: "Toshiba units are forgiving to install and that is part of why so many old ones still work. The two things that shorten their life here are a bracket that lets the outdoor unit sit in its own hot air, and a drain run that goes uphill at the last metre to reach the nearest downpipe. We route the drain to fall all the way, even if the pipe is longer, and we leave the outdoor unit with room to breathe.",
    ms: "Unit Toshiba mudah dipasang dan itu sebahagian sebabnya begitu banyak yang lama masih berfungsi. Dua perkara yang memendekkan hayatnya di sini ialah pendakap yang membiarkan unit luaran duduk dalam udara panasnya sendiri, dan laluan saliran yang menaik pada meter terakhir untuk sampai ke paip turun terdekat. Kami atur saliran menurun sepanjang jalan, walaupun paipnya lebih panjang, dan kami biarkan unit luaran mempunyai ruang bernafas.",
    zh: "东芝装起来容错高，这也是为什么那么多老机还在工作。在这里缩短它们寿命的两件事：支架让室外机坐在自己的热气里；排水管为了接到最近的落水管，最后一米往上走。我们的排水一路向下，管长一点也照做；室外机也一定留出喘气的空间。",
  },
  faqs: {
    en: [
      {
        question: "My Toshiba is fifteen years old. Is it worth a chemical wash?",
        answer:
          "Usually yes, if the compressor is strong and the coil is not corroded through. A wash and a drain flush restore airflow and remove the smell. We inspect first and tell you if the money would be better put towards a new unit.",
      },
      {
        question: "Can you still get parts for older Toshiba models?",
        answer:
          "Common parts, yes. Boards, sometimes. We confirm availability before quoting rather than after taking a deposit.",
      },
      {
        question: "Is Toshiba still a good brand to buy today?",
        answer:
          "The units sold here now are built on a shared platform with another major manufacturer, which is normal in this industry. We service them the same way and see no pattern of unusual failure.",
      },
    ],
    ms: [
      {
        question: "Toshiba saya berusia lima belas tahun. Adakah wajar dicuci chemical?",
        answer:
          "Biasanya ya, jika kompresornya kuat dan gegelungnya tidak terhakis tembus. Cucian dan bilasan saliran memulihkan aliran udara dan menghilangkan bau. Kami periksa dahulu dan beritahu jika wang itu lebih baik dimasukkan ke unit baharu.",
      },
      {
        question: "Bolehkah anda masih mendapatkan alat ganti untuk model Toshiba lama?",
        answer:
          "Alat ganti biasa, ya. Papan, kadang-kadang. Kami sahkan ketersediaan sebelum sebut harga, bukan selepas mengambil deposit.",
      },
      {
        question: "Adakah Toshiba masih jenama yang baik untuk dibeli hari ini?",
        answer:
          "Unit yang dijual di sini sekarang dibina atas platform kongsi dengan pengeluar besar lain, yang normal dalam industri ini. Kami menyervisnya dengan cara yang sama dan tidak melihat corak kegagalan luar biasa.",
      },
    ],
    zh: [
      {
        question: "我的东芝十五年了，还值得做化学清洗吗？",
        answer:
          "通常值得，前提是压缩机还有力、翅片没蚀穿。清洗加通排水能恢复风量、去掉味道。我们先看，再告诉你这笔钱是不是更适合拿去买新机。",
      },
      {
        question: "旧款东芝的零件还找得到吗？",
        answer:
          "常用件找得到。板，有时有。我们是先确认有货才报价，不是收了订金才去查。",
      },
      {
        question: "东芝今天还值得买吗？",
        answer:
          "现在这里卖的机型是跟另一家大厂共用平台的，这行里很平常。我们照同样方式做，也没看到异常的故障规律。",
      },
    ],
  },
  confirmed: true,
};

export const hitachi: BrandContent = {
  slug: "hitachi",
  name: "Hitachi",
  tier: 3,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Hitachi Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Hitachi",
    zh: "日立空调保养与安装",
  },
  summary: {
    en: "The compressor is the strongest part of a Hitachi and the electricals are the weakest, especially on R22 units still running in shophouses.",
    ms: "Kompresor ialah bahagian paling kuat pada Hitachi dan bahagian elektriknya paling lemah, terutamanya pada unit R22 yang masih berjalan di rumah kedai.",
    zh: "日立最结实的是压缩机，最弱的是电气部分，尤其是那些还在店屋里运转的 R22 老机。",
  },
  overview: {
    en: [
      "Hitachi splits earned their reputation on the compressor, and it is deserved: we open twenty-year-old units with the original compressor still pulling full current. If you have one of these and it still cools, the machine owes you nothing and is worth maintaining.",
      "The weak side is the electrical panel — the capacitor, the contactor on the larger units, and the terminal block where the supply lands. In shophouses, where the outdoor unit sits on a back lane wall under a leaking gutter, corrosion does more damage than running hours ever will.",
      "Older Hitachi units in Malaysia often run R22. That matters for two reasons: the gas is being phased out and is priced accordingly, and a system designed for R22 cannot simply be filled with R32 or R410A. Anyone who tells you otherwise is selling you a compressor replacement you did not ask for.",
    ],
    ms: [
      "Split Hitachi membina reputasinya pada kompresor, dan itu wajar: kami membuka unit berusia dua puluh tahun dengan kompresor asal masih menarik arus penuh. Jika anda ada salah satunya dan ia masih menyejukkan, mesin itu sudah membayar dirinya dan wajar diselenggara.",
      "Sisi lemahnya ialah panel elektrik — kapasitor, kontaktor pada unit lebih besar, dan blok terminal tempat bekalan masuk. Di rumah kedai, tempat unit luaran duduk di dinding lorong belakang di bawah parit bocor, kakisan melakukan lebih banyak kerosakan daripada jam berjalan.",
      "Unit Hitachi lama di Malaysia sering menggunakan R22. Itu penting atas dua sebab: gas itu sedang dihapuskan dan harganya mengikut, dan sistem yang direka untuk R22 tidak boleh hanya diisi dengan R32 atau R410A. Sesiapa yang berkata sebaliknya sedang menjual penggantian kompresor yang anda tidak minta.",
    ],
    zh: [
      "日立分体机的口碑建立压缩机上，而且名副其实：我们打开过二十年的机器，原装压缩机还能拉满电流。你手上如果有这样一台，现在还在冷，那它早就回本了，值得继续养。",
      "弱的一边是电气盘——电容、大机上的接触器，还有进线落脚的端子排。在店屋里，室外机挂在后巷墙上、头顶是漏水的檐槽，腐蚀造成的损害比运行小时数大得多。",
      "马来西亚的老日立很多用 R22。这点很要紧，有两个原因：这种冷媒正在淘汰，价钱也跟着走；而按 R22 设计的系统，不能直接灌 R32 或 R410A。跟你说可以的人，是在卖你一次你没要求的压缩机更换。",
    ],
  },
  faults: {
    en: [
      {
        title: "Contactor and capacitor on shophouse units",
        body: "The contactor pits and welds shut, the capacitor swells, and the unit either will not start or starts and trips. On a commercial supply the contactor carries real current, so we replace it with the correct rating rather than the nearest one in the van. We also check the terminal block for heat discolouration — a loose lug is a fire waiting to happen.",
      },
      {
        title: "Corroded outdoor board and fan motor",
        body: "A Hitachi outdoor unit under a leaking gutter will show green corrosion on the board and a fan motor whose bearing has rusted solid. Cleaning and drying the board sometimes saves it; more often the motor is the part that has to go. We will tell you which before spending your money.",
      },
      {
        title: "R22 top-up decisions",
        body: "When an R22 Hitachi is low, the honest options are: find and fix the leak and refill with R22, or plan a replacement. Topping up without finding the leak is a rental-landlord solution, and we price it as such — with a note that the next call will be sooner.",
      },
    ],
    ms: [
      {
        title: "Kontaktor dan kapasitor pada unit rumah kedai",
        body: "Kontaktor berlubang dan melekat tertutup, kapasitor membengkak, dan unit sama ada tidak mahu bermula atau bermula lalu terputus. Pada bekalan komersial kontaktor membawa arus sebenar, jadi kami menggantikannya dengan kadaran yang betul dan bukan yang terdekat dalam van. Kami juga memeriksa blok terminal untuk perubahan warna haba — lug longgar ialah kebakaran yang menunggu berlaku.",
      },
      {
        title: "Papan luaran dan motor kipas terhakis",
        body: "Unit luaran Hitachi di bawah parit bocor akan menunjukkan kakisan hijau pada papan dan motor kipas yang bearingnya berkarat padu. Mencuci dan mengeringkan papan kadang-kadang menyelamatkannya; lebih kerap motor ialah bahagian yang perlu diganti. Kami akan beritahu yang mana sebelum membelanjakan wang anda.",
      },
      {
        title: "Keputusan tambah R22",
        body: "Apabila Hitachi R22 rendah, pilihan jujurnya ialah: cari dan baiki kebocoran serta isi semula dengan R22, atau rancang penggantian. Menambah tanpa mencari kebocoran ialah penyelesaian tuan rumah sewa, dan kami menghargakannya sedemikian — dengan nota bahawa panggilan seterusnya akan lebih awal.",
      },
    ],
    zh: [
      {
        title: "店屋机上的接触器与电容",
        body: "接触器触点烧凹、粘死，电容鼓起来，机器要么不启动，要么一启动就跳。商用供电的接触器是真的在过大电流，所以我们按正确规格换，不是拿车里最接近的那个。端子排也一定看过热变色——接头一松，就是等着发生的火。",
      },
      {
        title: "室外板与风扇马达腐蚀",
        body: "装在漏水檐槽底下的日立室外机，板上会有绿色的腐蚀，风扇马达的轴承锈死。清洗烘干板子有时能救回来；更多时候要换的是马达。花钱之前，我们会告诉你是哪一种。",
      },
      {
        title: "R22 加注的抉择",
        body: "R22 的日立缺气时，老实的选项只有两个：找到并修好漏点再补 R22，或者规划换机。不查漏就加，是包租公的解法，我们也照这个如实报价——并附一句：下一通电话会来得更早。",
      },
    ],
  },
  parts: {
    en: "Hitachi air-cond parts for the models sold here are available through the trade, and the electrical items are cheap. The difficult items are boards and older compressor protection modules. Where a part is genuinely gone, we will tell you at the first visit instead of after a week of phone calls, and we will price the alternative — a new outdoor or indoor unit — in the same conversation so you can compare like with like.",
    ms: "Alat ganti aircond Hitachi untuk model yang dijual di sini ada melalui perdagangan, dan barang elektriknya murah. Yang sukar ialah papan dan modul perlindungan kompresor yang lebih lama. Jika sesuatu alat ganti benar-benar tiada, kami beritahu pada lawatan pertama dan bukan selepas seminggu panggilan telefon, dan kami hargakan alternatifnya — unit luaran atau dalaman baharu — dalam perbualan yang sama supaya anda boleh membandingkan setara dengan setara.",
    zh: "在这里卖过的日立型号，零件在行里拿得到，电气件也便宜。难的是电控板和老式的压缩机保护模块。真的没有的零件，第一次上门就讲，不会让你等一个星期电话；替代方案——换室外机或室内机——在同一次对话里报给你，让你对等比较。",
  },
  installation: {
    en: "On a Hitachi the installation detail that matters most is where the outdoor unit lives. Under a gutter, in a stairwell with no airflow, or on a wall that gets the afternoon sun, even a strong Hitachi will run hot and short-cycle. We will say so before drilling. Electrically we fit an isolator that can actually be reached and, on commercial supplies, check that the circuit can carry the starting current before connecting anything.",
    ms: "Pada Hitachi, butiran pemasangan yang paling penting ialah di mana unit luarannya tinggal. Di bawah parit, dalam ruang tangga tanpa aliran udara, atau di dinding yang terkena matahari petang, walaupun Hitachi yang kuat akan berjalan panas dan berhenti-mula. Kami akan beritahu sebelum menggerudi. Dari segi elektrik kami pasang isolator yang benar-benar boleh dicapai dan, pada bekalan komersial, periksa sama ada litar mampu menanggung arus permulaan sebelum menyambung apa-apa.",
    zh: "日立装得对不对，最要紧的是室外机住在哪里。在檐槽底下、在没有风的楼梯间、在吃西晒的墙上，再强的日立也会高温、反复启停。钻孔之前我们会说。电方面，隔离开关一定装在真的够得到的地方；商用供电的话，接线之前先确认回路扛得住启动电流。",
  },
  faqs: {
    en: [
      {
        question: "Can my R22 Hitachi be converted to a newer refrigerant?",
        answer:
          "Not by a gas swap. R22 uses a mineral oil that is not compatible with the synthetic oils in R410A or R32 systems, and the pressures differ. A proper conversion means a new outdoor unit.",
      },
      {
        question: "My Hitachi outdoor unit is rusty. Is it unsafe?",
        answer:
          "Rust on the casing is cosmetic until it reaches the electrical panel or the mounting feet. We check the earth, the terminal block and the bracket. If the panel is wet inside, we isolate it before anything else.",
      },
      {
        question: "Do you service Hitachi units in shophouses and small factories?",
        answer:
          "Yes, for split and cassette units on single-phase supply. Three-phase and VRF systems are outside what we do.",
      },
    ],
    ms: [
      {
        question: "Bolehkah Hitachi R22 saya ditukar kepada refrigeren lebih baharu?",
        answer:
          "Bukan dengan tukar gas. R22 menggunakan minyak mineral yang tidak serasi dengan minyak sintetik dalam sistem R410A atau R32, dan tekanannya berbeza. Penukaran yang betul bermakna unit luaran baharu.",
      },
      {
        question: "Unit luaran Hitachi saya berkarat. Adakah ia tidak selamat?",
        answer:
          "Karat pada badan ialah kosmetik sehingga ia sampai ke panel elektrik atau kaki pendakap. Kami periksa pembumian, blok terminal dan pendakap. Jika panel basah di dalam, kami asingkan dahulu sebelum apa-apa.",
      },
      {
        question: "Adakah anda menservis unit Hitachi di rumah kedai dan kilang kecil?",
        answer:
          "Ya, untuk unit split dan cassette pada bekalan fasa tunggal. Sistem tiga fasa dan VRF di luar bidang kami.",
      },
    ],
    zh: [
      {
        question: "我的 R22 日立能改成新冷媒吗？",
        answer:
          "不是换一种气就行。R22 用的矿物油，跟 R410A 或 R32 系统里的合成油不相容，压力也不同。真要改，等于换一台室外机。",
      },
      {
        question: "室外机生锈了，安全吗？",
        answer:
          "外壳生锈只是外观问题，直到它蔓延到电气盘或支架脚。接地、端子排、支架我们都会查。盘里面是湿的，第一件事就是断电隔离。",
      },
      {
        question: "店屋和小工厂的日立你们做吗？",
        answer:
          "做，单相供电的分体机和嵌入式。三相和 VRF 系统不在我们范围内。",
      },
    ],
  },
  confirmed: true,
};

export const york: BrandContent = {
  slug: "york",
  name: "York",
  tier: 3,
  origin: { en: "United States", ms: "Amerika Syarikat", zh: "美国" },
  headline: {
    en: "York Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond York",
    zh: "约克空调保养与安装",
  },
  summary: {
    en: "The quiet workhorse of Malaysian shophouses and small offices. Simple electrics, cheap parts, and a drain pan that rusts before anything else fails.",
    ms: "Pekerja senyap di rumah kedai dan pejabat kecil Malaysia. Elektriknya ringkas, alat ganti murah, dan dulang salirannya berkarat sebelum apa-apa lagi rosak.",
    zh: "马来西亚店屋和小办公室里默默干活的老黄牛。电气简单、零件便宜，最先坏掉的往往是水盘，而不是机器。",
  },
  overview: {
    en: [
      "York units in Malaysia are largely locally assembled, which is why they turn up in so many shoplot ceilings and small office rooms. The design is deliberately plain: a rotary or scroll compressor, a fan, a capacitor, and a control board that does very little compared with a modern inverter.",
      "That plainness is an advantage for a business. A York cassette that has been in a ceiling for twelve years can usually be kept alive with a wash, a capacitor and a contactor, and the parts are on the shelf at the same supplier who sold it. There is no exotic electronics to fail and no long indent.",
      "The recurring problem is water. Ceiling cassettes sit in the hottest, dirtiest air in the building, and their drain pans — often galvanised steel on older units — rust through from the inside. The first sign is a brown stain on the ceiling tile next door, and by then the pan has usually been leaking for weeks.",
    ],
    ms: [
      "Unit York di Malaysia kebanyakannya dipasang secara tempatan, sebab itu ia muncul di begitu banyak siling kedai dan bilik pejabat kecil. Reka bentuknya sengaja ringkas: kompresor rotary atau scroll, kipas, kapasitor, dan papan kawalan yang melakukan sangat sedikit berbanding inverter moden.",
      "Kesederhanaan itu menguntungkan perniagaan. Cassette York yang sudah dua belas tahun di siling biasanya boleh dikekalkan hidup dengan cucian, kapasitor dan kontaktor, dan alat gantinya ada di rak pembekal yang sama yang menjualnya. Tiada elektronik eksotik untuk rosak dan tiada tempahan panjang.",
      "Masalah berulangnya ialah air. Cassette siling duduk dalam udara paling panas dan paling kotor di bangunan, dan dulang salirannya — selalunya keluli bergalvani pada unit lama — berkarat dari dalam. Tanda pertama ialah kesan coklat pada siling jubin sebelah, dan ketika itu dulangnya biasanya sudah bocor berminggu-minggu.",
    ],
    zh: [
      "马来西亚的约克大多是本地组装的，所以才会出现在那么多店屋天花板和小办公室的房间里。设计刻意朴素：旋转式或涡旋式压缩机、风扇、电容，加一块跟现代变频机比起来几乎什么都不做的控制板。",
      "这种朴素对做生意的人是优点。在天花板里待了十二年的约克嵌入式，通常靠一次清洗、一个电容、一个接触器就能继续活，零件就在当年卖它给你的那家供应商的架上。没有花哨的电子件会坏，也不用等长订货。",
      "反复出现的问题是水。天花板嵌入式待在大楼里最热、最脏的空气里，而它们的水盘——旧机常是镀锌钢板——是从里面锈穿的。第一个迹象是隔壁天花板的褐色水渍，而到那时候，盘通常已经漏了好几个星期。",
    ],
  },
  faults: {
    en: [
      {
        title: "Rusted-through drain pan",
        body: "Once a galvanised pan has pinholes it cannot be patched reliably from inside the ceiling. We replace the pan with a stainless or plastic one where the model allows it, because that is the last time anyone will have to do the job. Sealing a rusty pan is a short-term repair that fails in the rainy season.",
      },
      {
        title: "Contactor and capacitor on commercial units",
        body: "A cassette that will not start, or starts and trips the breaker, is usually a pitted contactor or a swollen capacitor. Both are cheap. We check the compressor current against its rating afterwards, because a contactor that has been arcing often does so because the compressor is drawing more than it should.",
      },
      {
        title: "Blocked condensate pump on cassette units",
        body: "Where the drain cannot fall by gravity, a small pump lifts the water. Its reservoir silts up, the float sticks, and water backs into the ceiling. We clean the reservoir and test the float switch — a pump that runs but does not prove its float is a leak waiting for a busy week.",
      },
    ],
    ms: [
      {
        title: "Dulang saliran berkarat tembus",
        body: "Sebaik sahaja dulang bergalvani berlubang halus, ia tidak boleh ditampal dengan boleh dipercayai dari dalam siling. Kami ganti dulang dengan yang keluli tahan karat atau plastik jika model membenarkan, kerana itulah kali terakhir sesiapa perlu melakukannya. Mengedap dulang berkarat ialah pembaikan jangka pendek yang gagal pada musim hujan.",
      },
      {
        title: "Kontaktor dan kapasitor pada unit komersial",
        body: "Cassette yang tidak mahu bermula, atau bermula lalu memutuskan pemutus litar, biasanya kontaktor berlubang atau kapasitor bengkak. Kedua-duanya murah. Kami periksa arus kompresor berbanding kadarnya selepas itu, kerana kontaktor yang telah berbuat arka sering berbuat demikian kerana kompresor menarik lebih daripada sepatutnya.",
      },
      {
        title: "Pam kondensat tersumbat pada unit cassette",
        body: "Di tempat saliran tidak boleh menurun secara graviti, pam kecil mengangkat air. Takungannya dipenuhi kelodak, pelampungnya melekat, dan air masuk semula ke siling. Kami cuci takungan dan uji suis pelampung — pam yang berjalan tetapi tidak membuktikan pelampungnya ialah kebocoran yang menunggu minggu sibuk.",
      },
    ],
    zh: [
      {
        title: "锈穿的水盘",
        body: "镀锌盘一旦出现针孔，在天花板里从内侧补是补不牢的。型号允许的话，我们把它换成不锈钢或塑料盘，因为那是最后一次有人需要做这件事。给锈盘打胶，是撑不过雨季的短期维修。",
      },
      {
        title: "商用机的接触器与电容",
        body: "不启动、或者一启动就跳闸的嵌入式，通常是触点烧凹的接触器或鼓起来的电容。两个都便宜。之后我们会把压缩机电流跟额定值对一遍，因为会拉弧的接触器，往往是因为压缩机本身吃得太多。",
      },
      {
        title: "嵌入式冷凝水泵堵塞",
        body: "排水没法靠重力下落的场合，用一个小泵把水抬上去。它的水槽会淤积，浮子会卡住，水就倒灌回天花板。我们清洗水槽、测试浮子开关——泵会转、但浮子不报信的，就是在等一个忙碌的星期。",
      },
    ],
  },
  parts: {
    en: "York parts are cheap and easy to find because the equipment is simple and locally supported. Capacitors, contactors, fan motors, drain pans and pumps are all standard items at the air-cond suppliers in Puchong and Klang. Boards exist too, and unlike the inverter brands a York board is not usually a painful purchase. This is one of the few brands where a twelve-year-old unit is almost always worth repairing.",
    ms: "Alat ganti York murah dan mudah dicari kerana peralatannya ringkas dan disokong secara tempatan. Kapasitor, kontaktor, motor kipas, dulang saliran dan pam semuanya barang standard di pembekal aircond di Puchong dan Klang. Papan pun ada, dan tidak seperti jenama inverter, papan York biasanya bukan pembelian yang menyakitkan. Ini salah satu daripada sedikit jenama tempat unit berusia dua belas tahun hampir selalu wajar dibaiki.",
    zh: "约克的零件便宜、好找，因为设备简单、本地有人支持。电容、接触器、风扇马达、水盘、水泵，在蒲种和巴生的空调供应商那里都是标准货。板也有，而且跟变频牌子不同，换一块约克的板通常不至于心痛。这是少见的、十二年机几乎总是值得修的牌子之一。",
  },
  installation: {
    en: "For cassette work the ceiling is the whole job. We check that the opening is square and that the unit can be lifted out for service, that the drain falls or has a pump with a float switch wired to the unit, and that the return air is not blocked by a light fitting two inches away. On shoplot ceilings we also look at what the unit is hanging from — a cassette on a bent metal strap will leak from the pan within a year because the pan is no longer level.",
    ms: "Untuk kerja cassette, siling ialah keseluruhan kerja. Kami periksa sama ada bukaannya segi empat sama dan unit boleh diangkat keluar untuk servis, sama ada saliran menurun atau mempunyai pam dengan suis pelampung yang didawai ke unit, dan sama ada udara pulangan tidak disekat oleh lampu dua inci darinya. Pada siling kedai kami juga lihat apa yang menggantung unit itu — cassette pada tali logam bengkok akan bocor dari dulang dalam setahun kerana dulangnya tidak lagi rata.",
    zh: "做嵌入式，天花板就是全部工程。开口要方正、机器要能抬出来保养；排水要么有落差，要么有泵、浮子开关还得接到机器上；回风口不能被两寸外的灯挡住。店屋天花板我们还会看机器是吊在什么上面的——用弯掉的铁带吊着的嵌入式，一年内就会从水盘漏水，因为盘已经不水平了。",
  },
  faqs: {
    en: [
      {
        question: "Water is dripping from my shop ceiling. Is it the air-cond?",
        answer:
          "Usually yes, and usually the pan or the pump. Switch the unit off at the isolator so the pump stops adding water, and put a bucket under the stain. We will find the source rather than just clearing the drain.",
      },
      {
        question: "Can a rusty cassette pan be repaired instead of replaced?",
        answer:
          "We do not recommend it. A patch inside a ceiling holds until the next heavy week. A replacement pan costs more once but ends the problem.",
      },
      {
        question: "Do you service York units outside office hours?",
        answer:
          "We work Monday to Saturday, 9am to 7pm. Bookings that need to sit outside those hours are quoted separately, with an after-hours charge of RM80 to RM150, and we confirm the date before anything is scheduled.",
      },
    ],
    ms: [
      {
        question: "Air menitis dari siling kedai saya. Adakah itu aircond?",
        answer:
          "Biasanya ya, dan biasanya dulang atau pam. Matikan unit pada isolator supaya pam berhenti menambah air, dan letakkan baldi di bawah kesan itu. Kami akan cari puncanya dan bukan sekadar membersihkan saliran.",
      },
      {
        question: "Bolehkah dulang cassette berkarat dibaiki dan bukan diganti?",
        answer:
          "Kami tidak mengesyorkannya. Tampalan di dalam siling bertahan sehingga minggu lebat berikutnya. Dulang pengganti lebih mahal sekali, tetapi menamatkan masalah.",
      },
      {
        question: "Adakah anda menservis unit York di luar waktu pejabat?",
        answer:
          "Kami bekerja Isnin hingga Sabtu, 9 pagi hingga 7 malam. Tempahan yang perlu berada di luar waktu itu disebut harga secara berasingan, dengan caj tambahan RM80 hingga RM150, dan kami sahkan tarikh sebelum apa-apa dijadualkan.",
      },
    ],
    zh: [
      {
        question: "店里天花板在滴水，是空调吗？",
        answer:
          "通常是，而且通常是水盘或水泵。先在隔离开关那里把机器关掉，让泵停止加水，再在水渍下面放个桶。我们会去找源头，不只是通一通排水。",
      },
      {
        question: "锈掉的嵌入式水盘能补，不用换？",
        answer:
          "不建议。天花板里的补丁，只是撑到下一个大雨周。换一个盘一次贵一点，但问题就结束了。",
      },
      {
        question: "约克你们做非办公时间的服务吗？",
        answer:
          "我们的时间是周一到周六，上午九点到晚上七点。需要排在这个时段之外的工程会另行报价，加收 RM80 至 RM150，而且日期要在排期之前确认。",
      },
    ],
  },
  confirmed: true,
};
