import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-installation-cost-guide",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "What an air-cond installation really costs in the Klang Valley — and what the cheap quote leaves out",
    ms: "Berapa sebenarnya kos pemasangan aircond di Lembah Klang — dan apa yang ditinggalkan oleh sebut harga murah",
    zh: "巴生谷装一台空调到底多少钱 —— 以及低价报价里少了什么",
  },
  excerpt: {
    en: "Two quotes for the same unit can differ by four hundred ringgit and both be honest. Here is the line item where they differ, and how to read it before you decide.",
    ms: "Dua sebut harga untuk unit yang sama boleh berbeza empat ratus ringgit dan kedua-duanya jujur. Inilah item di mana ia berbeza, dan cara membacanya sebelum anda memutuskan.",
    zh: "同一台机的两份报价可以差四百令吉，而且两份都是诚实的。差别在那个行项上 —— 以下是怎么读懂它。",
  },
  date: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-installation-cost-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician unpacking a new indoor unit beside coiled copper pipes, bracket and a quote sheet",
      ms: "Juruteknik membuka unit dalaman baharu di sebelah paip tembaga bergulung, pendakap dan helaian sebut harga",
      zh: "技师拆开新室内机包装，旁边是盘好的铜管、支架和报价单",
    },
  },
  body: {
    en: [
      {
        heading: "The parts of a price nobody itemises",
        paragraphs: [
          "An installation quote is usually one number. That number is made of six things, and only two of them are visible on the invoice: the unit, the bracket, the copper pipe run, the drain route, the electrical connection, and the labour including the vacuum and commissioning.",
          "The unit and bracket are commodity — everybody quotes roughly the same. The variability is in the pipe run, the drain and the electrical work, because those are the parts that depend on your building rather than the box.",
          "So when a quote is four hundred ringgit cheaper, the saving is almost never on the unit. It is on one of the three building-dependent items, and the question worth asking is which one and what happens later.",
        ],
      },
      {
        heading: "Copper pipe: length, gauge and insulation",
        paragraphs: [
          "Most installations include a standard run of three to five metres. Beyond that, pipe is a per-metre charge, and it varies with the gauge. Thin-walled pipe is cheaper and also thinner, which matters because the system pressure in an R32 or R410A unit is high.",
          "Insulation is where the quiet savings happen. Good closed-cell insulation at adequate thickness costs a little more and stops the pipe sweating; the thin foam used on cheap jobs perishes in two or three years in this climate, the pipe sweats, and the wall behind it goes mouldy. Nobody notices until the wardrobe back panel is black.",
          "Ask for the gauge and the insulation thickness in the quote. A company that can quote those two numbers does this properly.",
        ],
      },
      {
        heading: "The drain: the single most common corner cut",
        paragraphs: [
          "The drain is the cheapest line item and the one that causes the most callbacks. A proper job runs the hose at a continuous fall, insulated where it passes a warm space, and terminated at a discharge point that will not back up — or into a pump if gravity is impossible.",
          "A cheap job runs it into a wall cavity, a planter, or a shared shaft and hopes. That is free on the day and costs a ceiling stain later.",
          "If your installation is in a basement or a unit below the discharge level, it needs a condensate pump. If the quote does not mention one and the geometry demands one, the quote is not finished.",
        ],
      },
      {
        heading: "The vacuum, which is invisible and non-negotiable",
        paragraphs: [
          "Before charging, the system must be evacuated to remove air and moisture. Moisture in a refrigeration circuit forms acid, and acid eats compressor windings. It is the single most consequential step in an installation and it takes twenty to forty minutes with equipment nobody photographs.",
          "Because it is invisible, it is the step most often skipped when a crew is behind schedule. The symptom appears six to eighteen months later as a compressor that fails early, and by then the installer has been paid and is not answering.",
          "Ask directly: will you vacuum to below 500 microns and hold it for ten minutes, and will the reading be on my paperwork? A yes is a good sign. A vague answer is the answer.",
        ],
      },
      {
        heading: "The electrical connection, and why it is a separate trade",
        paragraphs: [
          "An air-cond point needs its own circuit and its own protection. If your house does not have one, that is electrician work, not air-cond work, and a company that does it anyway without an earth is creating a hazard.",
          "This is often where a cheap quote is genuinely cheaper and genuinely worse: tapping an existing lighting circuit is free, and it is also the cause of lights that dim when the compressor starts, of nuisance tripping, and of a fire risk nobody thinks about until it happens.",
          "A proper quote states whether the point already exists and, if not, whether the electrician is included.",
        ],
      },
      {
        heading: "What the price gap usually comes down to",
        paragraphs: [
          "Same unit, same room, two quotes four hundred apart. In our experience the difference is almost always: a shorter included pipe run, thinner insulation, a drain run into the nearest hole, no vacuum, and no commissioning readings.",
          "None of those are visible on the day. All of them are visible in year two.",
          "The fair way to compare two quotes is not the total. It is the included pipe length, the insulation spec, the drain route and termination, whether the vacuum and commissioning are stated, and whether the disposal of the old unit is included. Five questions, and the honest quotes will answer all five.",
        ],
      },
      {
        heading: "What we will not do to win a price",
        paragraphs: [
          "We will not skip the vacuum, reuse an old line set without pressure testing it, or run a drain into a cavity to save a metre. Those are the three ways installations are made cheap, and each one produces a callback we would rather not have.",
          "What we will do is tell you when the honest answer is that a cheaper configuration is fine for your situation — a short run, an existing electrical point, a straightforward drain. That is a real saving and it does not come back to bite you.",
        ],
      },
    {
      heading: "What pushes a quote up, and the question to ask each time",
      paragraphs: [
        "Two quotes for the same unit can differ by a lot without either being dishonest. These six lines are where the difference usually sits, and each has a question that makes it visible before you pay.",
      ],
      table: {
        head: ["Line", "Why it appears", "Ask this"],
        rows: [
          ["Pipe run beyond the included length", "Copper, insulation and labour are charged per metre", "How many metres are included, and how long is my run?"],
          ["High floor or no lift access", "Carrying a condenser up stairs is time and risk", "Is the floor charge in this figure?"],
          ["Ledge or external work", "Fall protection and a second person", "Who provides the anchor, and is it in the price?"],
          ["Concealed route or ceiling access", "Cutting and making good is a different trade", "Does this include patching, or only the hole?"],
          ["Removing the old unit", "Gas recovery, dismantling, disposal", "Is removal and disposal both included?"],
          ["Electrical work", "A new point or a longer circuit", "Is that your electrician or mine?"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Bahagian harga yang tiada siapa itemkan",
        paragraphs: [
          "Sebut harga pemasangan biasanya satu angka. Angka itu diperbuat daripada enam perkara, dan hanya dua kelihatan pada invois: unit, braket, laluan paip tembaga, laluan saliran, sambungan elektrik, dan buruh termasuk vakum dan pentauliahan.",
          "Unit dan braket ialah komoditi — semua orang menyebut lebih kurang sama. Kebolehubahan ada pada laluan paip, saliran dan kerja elektrik, kerana itulah bahagian yang bergantung pada bangunan anda dan bukan pada kotak.",
          "Jadi apabila sebut harga empat ratus ringgit lebih murah, penjimatannya hampir tidak pernah pada unit. Ia pada salah satu daripada tiga item bergantung bangunan itu, dan soalan yang wajar ditanya ialah yang mana dan apa yang berlaku kemudian.",
        ],
      },
      {
        heading: "Paip tembaga: panjang, tolok dan penebat",
        paragraphs: [
          "Kebanyakan pemasangan termasuk laluan standard tiga hingga lima meter. Melebihi itu, paip ialah caj setiap meter, dan ia berbeza mengikut tolok. Paip berdinding nipis lebih murah dan juga lebih nipis, yang penting kerana tekanan sistem dalam unit R32 atau R410A tinggi.",
          "Penebat ialah tempat penjimatan senyap berlaku. Penebat sel tertutup yang baik pada ketebalan mencukupi berharga sedikit lebih dan menghalang paip berpeluh; busa nipis yang digunakan pada kerja murah reput dalam dua atau tiga tahun dalam iklim ini, paip berpeluh, dan dinding di belakangnya berkulat. Tiada siapa perasan sehingga panel belakang almari menjadi hitam.",
          "Minta tolok dan ketebalan penebat dalam sebut harga. Syarikat yang boleh menyebut dua angka itu melakukan ini dengan betul.",
        ],
      },
      {
        heading: "Saliran: sudut yang paling biasa dipotong",
        paragraphs: [
          "Saliran ialah item termurah dan yang menyebabkan paling banyak panggilan balik. Kerja yang betul menjalankan hos pada kecondongan berterusan, berpenebat di tempat ia melalui ruang hangat, dan berakhir di titik pelepasan yang tidak akan tersekat — atau ke dalam pam jika graviti mustahil.",
          "Kerja murah menjalankannya ke dalam rongga dinding, pasu tanaman, atau syaf kongsi dan berharap. Itu percuma pada hari itu dan berharga kesan siling kemudian.",
          "Jika pemasangan anda di bawah tanah atau unit di bawah paras pelepasan, ia memerlukan pam kondensat. Jika sebut harga tidak menyebutnya sedangkan geometri menuntutnya, sebut harga itu belum selesai.",
        ],
      },
      {
        heading: "Vakum, yang tidak kelihatan dan tidak boleh dirunding",
        paragraphs: [
          "Sebelum mengisi, sistem mesti divakum untuk membuang udara dan kelembapan. Kelembapan dalam litar penyejukan membentuk asid, dan asid memakan belitan kompressor. Ia langkah paling berkesan dalam pemasangan dan ia mengambil dua puluh hingga empat puluh minit dengan peralatan yang tiada siapa bergambar.",
          "Kerana ia tidak kelihatan, ia langkah yang paling kerap dilangkau apabila krew ketinggalan jadual. Gejalanya muncul enam hingga lapan belas bulan kemudian sebagai kompressor yang gagal awal, dan pada masa itu pemasang sudah dibayar dan tidak menjawab.",
          "Tanya terus: adakah anda akan vakum di bawah 500 mikron dan menahannya sepuluh minit, dan adakah bacaan itu pada dokumen saya? Jawapan ya ialah tanda baik. Jawapan kabur ialah jawapannya.",
        ],
      },
      {
        heading: "Sambungan elektrik, dan mengapa ia bidang berasingan",
        paragraphs: [
          "Titik aircond memerlukan litar sendiri dan perlindungan sendiri. Jika rumah anda tiada, itu kerja juruelektrik, bukan kerja aircond, dan syarikat yang tetap melakukannya tanpa pembumian sedang mencipta bahaya.",
          "Di sinilah sebut harga murah benar-benar lebih murah dan benar-benar lebih buruk: mengambil daripada litar lampu sedia ada adalah percuma, dan ia juga punca lampu malap apabila kompressor bermula, trip yang menjengkelkan, dan risiko kebakaran yang tiada siapa fikirkan sehingga ia berlaku.",
          "Sebut harga yang betul menyatakan sama ada titik itu sudah ada dan, jika tidak, sama ada juruelektrik termasuk.",
        ],
      },
      {
        heading: "Apa yang biasanya menjadi jurang harga",
        paragraphs: [
          "Unit sama, bilik sama, dua sebut harga berbeza empat ratus. Pada pengalaman kami perbezaannya hampir selalu: laluan paip termasuk lebih pendek, penebat lebih nipis, saliran ke lubang terdekat, tiada vakum, dan tiada bacaan pentauliahan.",
          "Tiada satu pun kelihatan pada hari kejadian. Semuanya kelihatan pada tahun kedua.",
          "Cara adil membandingkan dua sebut harga bukan jumlahnya. Ia ialah panjang paip termasuk, spesifikasi penebat, laluan dan penghujung saliran, sama ada vakum dan pentauliahan dinyatakan, dan sama ada pelupusan unit lama termasuk. Lima soalan, dan sebut harga yang jujur akan menjawab kelimanya.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan lakukan untuk menang harga",
        paragraphs: [
          "Kami tidak akan melangkau vakum, menggunakan semula set paip lama tanpa menguji tekanannya, atau menjalankan saliran ke dalam rongga untuk menjimatkan satu meter. Itu tiga cara pemasangan dijadikan murah, dan setiap satu menghasilkan panggilan balik yang kami lebih suka elakkan.",
          "Apa yang kami akan lakukan ialah memberitahu anda apabila jawapan jujurnya ialah konfigurasi lebih murah memadai untuk keadaan anda — laluan pendek, titik elektrik sedia ada, saliran mudah. Itu penjimatan sebenar dan ia tidak kembali menggigit.",
        ],
      },
    {
      heading: "Apa yang menaikkan sebut harga, dan soalan untuk setiap satu",
      paragraphs: [
        "Dua sebut harga untuk unit yang sama boleh berbeza jauh tanpa mana-mana tidak jujur. Enam baris ini tempat perbezaannya biasanya berada, dan setiap satu ada soalan yang menjadikannya kelihatan sebelum anda membayar.",
      ],
      table: {
        head: ["Baris", "Kenapa ia muncul", "Tanya ini"],
        rows: [
          ["Laluan paip melebihi panjang termasuk", "Tembaga, penebat dan buruh dicaj per meter", "Berapa meter termasuk, dan berapa panjang laluan saya?"],
          ["Tingkat tinggi atau tiada akses lif", "Membawa kondenser naik tangga ialah masa dan risiko", "Adakah caj tingkat dalam angka ini?"],
          ["Kerja birai atau luaran", "Perlindungan jatuh dan orang kedua", "Siapa menyediakan sauh, dan adakah ia dalam harga?"],
          ["Laluan tersembunyi atau akses siling", "Memotong dan menampal ialah kerja tukang lain", "Adakah ini termasuk menampal, atau lubang sahaja?"],
          ["Menanggalkan unit lama", "Pemulihan gas, penanggalan, pelupusan", "Adakah penanggalan dan pelupusan kedua-duanya termasuk?"],
          ["Kerja elektrik", "Titik baharu atau litar lebih panjang", "Adakah itu juruelektrik anda atau saya?"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "报价里没人拆开写的那些部分",
        paragraphs: [
          "安装报价通常就一个数。那个数由六样东西组成，而发票上看得到的只有两样：机器、支架、铜管路、排水路径、电气接线，以及含抽真空和调试的工钱。",
          "机器和支架是大宗货 —— 大家报的差不多。变量在管路、排水和电气上，因为那三样取决于您的房子，而不取决于那个箱子。",
          "所以当一份报价便宜四百令吉时，省下的几乎从来不是机器。省的是那三个「看房子」的项目之一 —— 而值得问的是：省的是哪一项，以后会发生什么。",
        ],
      },
      {
        heading: "铜管：长度、管径和保温",
        paragraphs: [
          "大多数安装含三到五米的标准长度。超出的按米计，而且随管径变价。薄壁管更便宜、也更薄 —— 这在 R32 或 R410A 系统里很重要，因为系统压力高。",
          "保温是「安静的省钱」发生的地方。足够厚度的闭孔保温贵一点，但能防止管子冒汗；便宜活用的薄泡棉在这种气候里两三年就烂，管子开始冒汗，背后的墙发霉。等到衣柜背板发黑，才发现。",
          "报价里让他写清管径和保温厚度。能报出这两个数的公司，是在正经做事。",
        ],
      },
      {
        heading: "排水：最常被砍的那一刀",
        paragraphs: [
          "排水是最便宜的行项，也是造成最多返工的一项。正经做法是让软管保持连续下坡、经过热区的地方包保温、末端接在一个不会倒灌的排放点 —— 或者如果重力做不到，就接一台排水泵。",
          "便宜的活是把它塞进墙腔、塞进花池、塞进共用管井，然后祈祷。当天免费，日后一块天花板水渍。",
          "如果您的车位在地下室、或者机组低于排放点，就必须有排水泵。报价没提、而实际必须有 —— 那份报价就没写完。",
        ],
      },
      {
        heading: "抽真空：看不见，也没得谈",
        paragraphs: [
          "充注之前，系统必须抽真空，把空气和水分抽掉。制冷回路里的水分会生成酸，酸会吃压缩机绕组。这是整个安装里后果最严重的一步，用没人会拍照的设备做二十到四十分钟。",
          "正因为看不见，它是工期一紧最常被跳过的一步。症状在六到十八个月后才出现 —— 压缩机提前报废，而那时装机的早收了钱、也不接电话了。",
          "直接问：你们会不会抽到 500 微米以下并保压十分钟，读数会不会写在我的单子上？回答「会」是好兆头。回答含糊，那就是回答。",
        ],
      },
      {
        heading: "电气接线，以及为什么那是另一门手艺",
        paragraphs: [
          "空调点要自己的回路和自己的保护。如果您家没有，那是电工的活，不是空调的活；而没有地线还照做的公司，是在制造危险。",
          "这里恰恰是便宜报价真的便宜、也真的更糟的地方：从现有照明回路引一条支路是免费的，但它也是压缩机一启动灯就暗、无故跳闸、以及一场没人想到的火灾隐患的原因。",
          "正经报价会写明：点位是否已存在；如果不存在，电工费是否包含。",
        ],
      },
      {
        heading: "价差通常落在哪里",
        paragraphs: [
          "同一台机、同一个房间，两份报价差四百。我们的经验是，差别几乎总是这几样：含的管长更短、保温更薄、排水就近找洞、不抽真空、没有调试读数。",
          "这些当天一样都看不见。第二年全都看得见。",
          "比较两份报价的公平方式不是总额，而是：含多少米管、保温规格、排水走向与末端、抽真空和调试是否写明、旧机清运是否包含。五个问题，诚实的报价五个都答得出来。",
        ],
      },
      {
        heading: "为了赢一个价，我们不会做的事",
        paragraphs: [
          "我们不会跳过抽真空、不会不试压就复用旧管路、不会为了省一米把排水塞进墙腔。那是把安装做便宜的三条路，而每一条都会带来一次我们宁可不接的返工。",
          "我们会做的是：当老实的答案是「您这种情况，便宜配置就够了」时告诉您 —— 管路短、电气点已有、排水简单。那是真正的省钱，而且不会回头咬您。",
        ],
      },
    {
      heading: "什么在推高报价，以及每一项该问的那句话",
      paragraphs: [
        "同一台机器的两份报价可以差很远，而两边都不算不老实。差别通常就在这六行上，每一行都有一个问法，让它在您付钱之前现形。",
      ],
      table: {
        head: ["项目", "它为什么出现", "这样问"],
        rows: [
          ["管路超出包含长度", "铜管、保温、工钱都按米算", "含几米？我家这段有多长？"],
          ["高楼层或没电梯", "把外机扛上楼是时间和风险", "楼层费算在这个数里了吗？"],
          ["机位或外墙作业", "防坠和第二个人", "锚点谁出？算在价里吗？"],
          ["暗管或天花检修", "开孔和修补是另一个工种", "这个价含修补，还是只含开洞？"],
          ["拆走旧机", "回收冷媒、拆卸、清运", "拆和清运都含吗？"],
          ["电力工程", "新点位或更长的回路", "这是你们的电工，还是我要另找？"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "waterLeaking"],
  },
faqs: {
  en: [
    {
      question: "Why is the cheapest quote usually the one that grows?",
      answer: "Because the cheapest quote is written against the smallest scope: the included pipe length is short, the bracket is the basic one, the drain is wiped rather than flushed, and the vacuum is skipped. The growth is not a scam; it is the missing work arriving later, at on-site prices.",
    },
    {
      question: "Should I pay a deposit for an installation?",
      answer: "For a job that needs a unit ordered, a deposit is normal and protects both sides. What matters is that it is paid to a company account, with a written note of what happens if you cancel or the date moves — not to a personal account with no paper.",
    },
    {
      question: "Does a higher price guarantee a better installation?",
      answer: "No, and this is where the guide matters more than the number. What guarantees a better installation is a scope that names the vacuum, the pipe length, the bracket and the drain flush — and a crew that will let you watch the vacuum stage without hurrying you away.",
    },
        {
          question:
            "Is copper pipe included in the installation price?",
          answer:
            "Seven feet of copper pair, seven feet of wiring, ten feet of drain and ten feet of insulation are included per unit. Anything beyond that is charged per foot at the published rate, and it is never discounted by quantity.",
        },
        {
          question:
            "Does the installation charge cover taking the old unit away?",
          answer:
            "No. Dismantling is its own approved line — RM 180 for a 3.0–3.5 HP wall unit, RM 280 for a cassette up to 4.5 HP and RM 350 from 5.0 HP. It is quoted separately so the installation price stays comparable between bids.",
        },
        {
          question:
            "Does the bulk discount reduce the material cost too?",
          answer:
            "No. The 5–25% ladder applies to the installation charge only. Copper, trunking, brackets, hacking, dismantling and transport stay at their published rates.",
        },
      ],
  ms: [
    {
      question: "Kenapa sebut harga termurah biasanya yang membesar?",
      answer: "Kerana sebut harga termurah ditulis terhadap skop terkecil: panjang paip termasuk pendek, braket ialah yang asas, saliran dilap dan bukan dikumbah, dan vakum dilangkau. Pertumbuhan itu bukan penipuan; ia kerja yang tertinggal tiba kemudian, pada harga di tapak.",
    },
    {
      question: "Patutkah saya membayar deposit untuk pemasangan?",
      answer: "Untuk kerja yang memerlukan unit ditempah, deposit itu normal dan melindungi kedua-dua pihak. Yang penting ialah ia dibayar ke akaun syarikat, dengan catatan bertulis tentang apa berlaku jika anda membatalkan atau tarikh berubah — bukan ke akaun peribadi tanpa kertas.",
    },
    {
      question: "Adakah harga lebih tinggi menjamin pemasangan lebih baik?",
      answer: "Tidak, dan di sinilah panduan ini lebih penting daripada angkanya. Yang menjamin pemasangan lebih baik ialah skop yang menyebut vakum, panjang paip, braket dan kumbahan saliran — dan krew yang membiarkan anda melihat peringkat vakum tanpa menyuruh anda beredar.",
    },
        {
          question:
            "Adakah paip tembaga termasuk dalam harga pemasangan?",
          answer:
            "Tujuh kaki tembaga, tujuh kaki wayar, sepuluh kaki saliran dan sepuluh kaki penebat termasuk bagi setiap unit. Melebihi itu dicaj mengikut kaki pada kadar yang diterbitkan, dan tidak didiskaun mengikut kuantiti.",
        },
        {
          question:
            "Adakah caj pemasangan termasuk membuang unit lama?",
          answer:
            "Tidak. Tanggal unit ialah baris berasingan — RM 180 untuk unit dinding 3.0–3.5 HP, RM 280 untuk cassette hingga 4.5 HP dan RM 350 dari 5.0 HP. Ia disebut berasingan supaya harga pemasangan kekal boleh dibandingkan.",
        },
        {
          question:
            "Adakah diskaun pukal mengurangkan kos bahan juga?",
          answer:
            "Tidak. Tangga 5–25% terpakai pada caj pemasangan sahaja. Tembaga, trunking, braket, hacking, tanggal unit dan pengangkutan kekal pada kadar yang diterbitkan.",
        },
      ],
  zh: [
    {
      question: "为什么最便宜的报价，往往就是会长大的那份？",
      answer: "因为最便宜的报价是照着最小的范围写的：含的管短、支架是最基本的、排水只擦不疏通、真空跳过。多出来的钱不是骗，是「漏掉的活」迟到，而且按现场价收。",
    },
    {
      question: "安装该付定金吗？",
      answer: "要订机的活，定金很正常，也保护双方。要紧的是：付到公司账户、写明取消或改期怎么办 —— 不是付到私人账户、连张纸都没有。",
    },
    {
      question: "贵的一定装得更好吗？",
      answer: "不一定，而这正是这份指南比数字更重要的地方。能保证装得更好的，是那份写明真空、管长、支架、疏通排水的范围 —— 以及一组愿意让您看着抽真空、不催您走开的师傅。",
    },
        {
          question:
            "安装价里包含铜管吗？",
          answer:
            "每台包含七英尺铜管、七英尺电线、十英尺排水与十英尺保温。超出部分按英尺以公布价计，且不随数量打折。",
        },
        {
          question:
            "安装费包含拆走旧机吗？",
          answer:
            "不包含。拆机是独立核准项 —— 3.0–3.5 匹壁挂机 RM 180，4.5 匹以下天花机 RM 280，5.0 匹起 RM 350。单独列出，才能让各家的安装价可以直接比较。",
        },
        {
          question:
            "批量折扣会连材料费一起减吗？",
          answer:
            "不会。5–25% 的阶梯只打在安装费上。铜管、线槽、支架、打墙、拆机与运输都按公布价。",
        },
      ],
},
};

export default post;
