import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "ceiling-cassette-servicing",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Ceiling cassette servicing: why it costs more, and what the drain pump has to do with it",
    ms: "Servis kaset siling: mengapa lebih mahal, dan apa kaitannya pam saliran",
    zh: "天花卡式机保养：为什么更贵，跟冷凝水泵又有什么关系",
  },
  excerpt: {
    en: "A cassette is a different job from a wall unit: it lives above a ceiling, drains by pump rather than gravity, and the pan you cannot see is where the smell comes from.",
    ms: "Kaset ialah kerja berbeza daripada unit dinding: ia tinggal di atas siling, menyalir dengan pam bukan graviti, dan dulang yang tidak kelihatan itulah sumber baunya.",
    zh: "卡式机跟挂机不是一回事：它住在天花板上面、靠泵排水而不是靠重力，而你看不见的那个接水盘，正是味道的来源。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/ceiling-cassette-servicing.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A ceiling cassette opened for servicing with its filter removed and the drain pan exposed above an office desk",
      ms: "Kaset siling dibuka untuk servis dengan penapis ditanggalkan dan dulang saliran terdedah di atas meja pejabat",
      zh: "卡式机打开检修，滤网已拆下，接水盘暴露在办公桌上方",
    },
  },
  body: {
    en: [
      {
        heading: "Why a cassette is a different job",
        paragraphs: [
          "A wall unit hangs in front of you. A cassette sits in a 600 mm ceiling grid with 250 to 300 mm of void above it, and everything that matters — the coil, the blower, the drain pan, the pump — is above the ceiling line. Access is the job.",
          "That is why a cassette service takes longer than a wall unit and costs more: the technician works overhead, removes the filter and often the louvre panel, and needs a sheet or a cleaning bag that catches water rather than letting it run into the ceiling.",
          "Never let anyone pressure-wash a cassette in place without a proper bag. Water in a ceiling void soaks insulation, stains the board and starts a mould problem that costs more than the service.",
        ],
      },
      {
        heading: "The drain pump is the part to worry about",
        paragraphs: [
          "Most cassettes cannot drain by gravity — the pan is lower than the discharge point — so they use a small condensate pump. When it fails, water sits in the pan and then finds its way through the ceiling tile, usually directly above a desk or a display.",
          "A proper service checks the pump by pouring water into the pan and watching it discharge, and checks the float switch that cuts the unit off before it overflows. If nobody tested the pump, the service is incomplete.",
          "Ask when the pump was last replaced. On a unit running ten hours a day, five to seven years is a realistic life, and they are cheap compared with a stained ceiling and a closed shop.",
        ],
      },
      {
        heading: "Where the smell comes from",
        paragraphs: [
          "The pan is a shallow tray of standing condensate in a warm, dark void — an ideal place for biofilm. That is why cassettes smell musty long before the coil looks dirty, and why a filter wash does not fix it.",
          "Cleaning the pan, flushing the drain line and treating it is the part of cassette servicing that customers never see and always notice. It should be in every deep clean.",
          "If the smell returns within weeks, the drain line is probably holding water in a sag, or the pan is not draining fully because the unit is not level. Both are installation issues, not cleaning issues.",
        ],
      },
      {
        heading: "What it should cost",
        paragraphs: [
          "Expect RM 190 to RM 270 per cassette for a chemical wash, against RM 160 for a 1.0–1.5 HP wall unit. Height, ceiling type, and whether the unit is above furniture or a staircase all affect the price legitimately.",
          "A basic service — filters, casing, visible coil — is typically RM 120 to RM 150 each, and for offices running six or more cassettes it is worth asking for a per-unit rate and a written schedule.",
          "Be careful with the very cheap per-unit rates advertised for offices. They usually assume filters only, and the pan and pump are exactly what an office needs cleaned.",
        ],
      },
      {
        heading: "Scheduling in a working office",
        paragraphs: [
          "A cassette service generates dust and needs the ceiling open, so it is better done after hours or on a weekend, one zone at a time, so the office can still function.",
          "Agree the sequence in writing: which cassettes on which night, what will be switched off, and who resets the units in the morning. Otherwise a Monday starts with half the office at 30 degrees.",
          "Keep a log with each unit labelled on a floor plan. When a pump fails at 4 pm on a Friday, the person answering the phone needs to know which cassette is above the reception desk.",
        ],
      },
      {
        heading: "When to replace rather than service",
        paragraphs: [
          "Rust in the pan that keeps coming back, a coil that has been leaking refrigerant for two seasons, or a unit whose control board is no longer made — those are replacement signals, not service signals.",
          "Also replace when the cassette is the wrong size for the zone. Offices often inherit a layout where two cassettes are fighting each other, one freezing a corner and the other never reaching it.",
          "A new cassette is a ceiling job as well as a refrigeration job. Plan it with your fit-out contractor, not in the middle of a trading week.",
        ],
      },
      {
        heading: "The parts, and how each one fails",
        paragraphs: [
          "A cassette is a wall unit turned upside down and surrounded by a ceiling, and everything that makes it expensive to service lives in that difference. Four parts carry the risk; each fails with a signature you can hear or see.",
        ],
        table: {
          head: ["Part", "How it fails", "Service or replace"],
          rows: [
            ["Drain pump", "Runs constantly, or stops and the pan overflows", "Replace the pump, not the unit"],
            ["Pan and drain tray", "Sludge, then a blocked outlet and a ceiling stain", "Clean, and flush at every service"],
            ["Blower and scroll", "Dust build-up drops airflow and adds a hum", "Wash with the panel off"],
            ["Four-way panel clips", "Vibration, then a rattle at the grille", "Reclip, cheap and quick"],
            ["Coil, all four faces", "One side blocked while three look fine", "Wash all faces, not just the visible one"],
            ["Condensate float switch", "Fails open, so the pump never starts", "Replace — do not bypass it"],
          ],
        },
      },
      {
        heading: "What a cassette service must include",
        paragraphs: [
          "The panel is the easy part. Everything below the panel is where the difference between a cheap wash and a proper one shows up, and most of it is invisible from the floor.",
        ],
        bullets: [
          "Panel and filters off, and the four coil faces checked, not just the front.",
          "Drain pan emptied by hand and flushed, then the pump tested by pouring water.",
          "Float switch checked, because it is the part that saves the ceiling.",
          "Blower washed with the scroll, since dust on the scroll is what reduces airflow.",
          "Ceiling tiles and the surrounding board photographed before and after.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mengapa kaset ialah kerja berbeza",
        paragraphs: [
          "Unit dinding tergantung di hadapan anda. Kaset duduk dalam grid siling 600 mm dengan ruang 250 hingga 300 mm di atasnya, dan segala yang penting — gegelung, blower, dulang saliran, pam — berada di atas garis siling. Akses ialah kerjanya.",
          "Sebab itu servis kaset mengambil masa lebih lama dan berharga lebih: juruteknik bekerja di atas kepala, menanggalkan penapis dan selalunya panel louvre, serta memerlukan sheet atau beg pembersih yang menadah air dan bukan membiarkannya meresap ke siling.",
          "Jangan biarkan sesiapa menyembur air bertekanan pada kaset di tempat tanpa beg yang betul. Air dalam ruang siling membasahi penebat, mengotorkan papan dan memulakan masalah acuan yang lebih mahal daripada servis itu.",
        ],
      },
      {
        heading: "Pam saliran ialah bahagian yang perlu dibimbangkan",
        paragraphs: [
          "Kebanyakan kaset tidak boleh menyalir secara graviti — dulangnya lebih rendah daripada titik pembuangan — jadi ia menggunakan pam kondensat kecil. Apabila ia gagal, air terkumpul dalam dulang dan kemudian mencari jalan melalui jubin siling, biasanya tepat di atas meja atau pemapar.",
          "Servis yang betul memeriksa pam dengan menuang air ke dalam dulang dan melihatnya keluar, serta memeriksa suis pelampung yang mematikan unit sebelum melimpah. Jika tiada siapa menguji pam, servis itu tidak lengkap.",
          "Tanya bila pam terakhir diganti. Pada unit yang berjalan sepuluh jam sehari, lima hingga tujuh tahun ialah jangka hayat realistik, dan harganya murah berbanding siling berbekas dan kedai yang terpaksa tutup.",
        ],
      },
      {
        heading: "Dari mana bau itu datang",
        paragraphs: [
          "Dulang itu ialah bekas cetek kondensat bertakung dalam ruang gelap yang hangat — tempat ideal untuk biofilm. Sebab itu kaset berbau hapak jauh sebelum gegelungnya kelihatan kotor, dan sebab itu cucian penapis tidak menyelesaikannya.",
          "Mencuci dulang, menyiram talian saliran dan merawatnya ialah bahagian servis kaset yang pelanggan tidak nampak tetapi sentiasa terasa. Ia patut ada dalam setiap cucian mendalam.",
          "Jika bau kembali dalam beberapa minggu, talian saliran mungkin menyimpan air di bahagian melendut, atau dulang tidak mengalir sepenuhnya kerana unit tidak rata. Kedua-duanya isu pemasangan, bukan pembersihan.",
        ],
      },
      {
        heading: "Berapa kosnya",
        paragraphs: [
          "Jangkakan RM 190 hingga RM 270 sekaset untuk cucian kimia, berbanding RM 160 untuk unit dinding 1.0–1.5 HP. Ketinggian, jenis siling, dan sama ada unit berada di atas perabot atau tangga semuanya mempengaruhi harga secara wajar.",
          "Servis asas — penapis, selongsong, gegelung kelihatan — lazimnya RM 120 hingga RM 150 seunit, dan untuk pejabat yang menjalankan enam kaset atau lebih, wajar meminta kadar seunit dan jadual bertulis.",
          "Berhati-hati dengan kadar seunit yang sangat murah untuk pejabat. Ia biasanya menganggap penapis sahaja, sedangkan dulang dan pam itulah yang sebenarnya perlu dicuci di pejabat.",
        ],
      },
      {
        heading: "Menjadualkan dalam pejabat yang beroperasi",
        paragraphs: [
          "Servis kaset menghasilkan habuk dan memerlukan siling dibuka, jadi lebih baik dilakukan di luar waktu atau hujung minggu, satu zon pada satu masa, supaya pejabat masih berfungsi.",
          "Persetujui urutan secara bertulis: kaset mana pada malam mana, apa yang akan dimatikan, dan siapa menghidupkan semula pada pagi. Jika tidak, Isnin bermula dengan separuh pejabat pada 30 darjah.",
          "Simpan log dengan setiap unit dilabel pada pelan lantai. Apabila pam gagal pada 4 petang Jumaat, orang yang menjawab telefon perlu tahu kaset mana di atas meja penyambut tetamu.",
        ],
      },
      {
        heading: "Bila mengganti dan bukan menservis",
        paragraphs: [
          "Karat dalam dulang yang berulang, gegelung yang bocor refrigeran dua musim, atau unit yang papan kawalannya tidak lagi dikeluarkan — itu isyarat penggantian, bukan isyarat servis.",
          "Ganti juga apabila kaset bersaiz salah untuk zon itu. Pejabat kerap mewarisi susun atur di mana dua kaset saling berlawanan, satu membekukan sudut dan satu lagi tidak pernah sampai.",
          "Kaset baharu ialah kerja siling serta kerja penyejukan. Rancangkannya dengan kontraktor ubah suai anda, bukan di tengah minggu perniagaan.",
        ],
      },
      {
        heading: "Bahagian-bahagiannya, dan bagaimana setiap satu gagal",
        paragraphs: [
          "Kaset ialah unit dinding yang diterbalikkan dan dikelilingi siling, dan segala yang menjadikannya mahal untuk diservis terletak pada perbezaan itu. Empat bahagian membawa risiko; setiap satu gagal dengan tanda yang boleh didengar atau dilihat.",
        ],
        table: {
          head: ["Bahagian", "Bagaimana ia gagal", "Servis atau ganti"],
          rows: [
            ["Pam saliran", "Berjalan berterusan, atau berhenti dan dulang melimpah", "Ganti pam, bukan unit"],
            ["Dulang dan bekas saliran", "Enapcemar, kemudian alur tersumbat dan kesan siling", "Cuci, dan kumbah setiap servis"],
            ["Blower dan scroll", "Habuk terkumpul menurunkan aliran udara dan menambah dengung", "Cuci dengan panel ditanggalkan"],
            ["Klip panel empat hala", "Getaran, kemudian bergetar pada gril", "Pasang semula klip, murah dan cepat"],
            ["Gegelung, keempat-empat muka", "Satu sisi tersumbat sementara tiga nampak baik", "Cuci semua muka, bukan yang kelihatan sahaja"],
            ["Suis apungan kondensat", "Gagal terbuka, jadi pam tidak pernah bermula", "Ganti — jangan pintaskan"],
          ],
        },
      },
      {
        heading: "Apa yang mesti termasuk dalam servis kaset",
        paragraphs: [
          "Panel ialah bahagian mudah. Segala di bawah panel ialah tempat perbezaan antara cucian murah dan cucian betul kelihatan, dan kebanyakannya tidak kelihatan dari lantai.",
        ],
        bullets: [
          "Panel dan penapis ditanggalkan, dan keempat-empat muka gegelung diperiksa, bukan hanya hadapan.",
          "Dulang saliran dikosongkan dengan tangan dan dikumbah, kemudian pam diuji dengan menuang air.",
          "Suis apungan diperiksa, kerana ia bahagian yang menyelamatkan siling.",
          "Blower dicuci bersama scroll, kerana habuk pada scroll itulah yang mengurangkan aliran udara.",
          "Jubin siling dan papan sekelilingnya digambar sebelum dan selepas.",
        ],
      },
    ],
    zh: [
      {
        heading: "卡式机为什么是另一回事",
        paragraphs: [
          "挂机就挂在眼前。卡式机嵌在 600 mm 的吊顶格子里，上面留 250 到 300 mm 空间；真正要紧的东西 —— 盘管、风轮、接水盘、水泵 —— 全在吊顶线以上。这台机器，难就难在「够得着」。",
          "所以卡式机保养比挂机久、比挂机贵：技师要举着手干活、拆滤网、常常还要拆面板，并且需要接水布或清洗袋把水兜住，而不是让它往吊顶里跑。",
          "绝不要让人在没有清洗袋的情况下，就地对卡式机高压冲洗。吊顶里的水会泡保温层、把石膏板泡花，然后长出一个比保养费贵得多的霉。",
        ],
      },
      {
        heading: "真正该担心的是冷凝水泵",
        paragraphs: [
          "多数卡式机没法靠重力排水 —— 接水盘比排水口低 —— 所以用一台小冷凝水泵。它一坏，水就积在盘里，然后从吊顶板渗出来，位置通常正好在办公桌或展示柜上方。",
          "正规保养会把水倒进盘里看泵能不能排走，并检查高水位浮子开关（溢水前自动停机）。没人测过泵，这次保养就不算做完。",
          "问一句泵上次是什么时候换的。一天跑十小时的机器，五到七年是合理寿命；比起泡花的天花板和停业一天，这个零件很便宜。",
        ],
      },
      {
        heading: "味道是从哪儿来的",
        paragraphs: [
          "那个接水盘，是一盘积在温暖黑暗吊顶里的冷凝水 —— 生物膜的理想温床。所以卡式机在盘管看起来还很干净的时候就已经有霉味，所以洗滤网救不了它。",
          "洗盘、通排水管、做处理，是卡式机保养里客户看不见、却每次都闻得到的那一段。每一次深度清洗都该包含。",
          "味道几周内又回来，通常是排水管有一段垂着积水，或者机器没装平导致盘里的水排不干净。这两样都是安装问题，不是清洗问题。",
        ],
      },
      {
        heading: "该收多少钱",
        paragraphs: [
          "卡式机化学清洗每台 RM 190 到 RM 270，1.0–1.5 匹挂机 RM 160。高度、吊顶类型、机器下方是家具还是楼梯，都会合理影响价格。",
          "基本保养 —— 滤网、外壳、可见盘管 —— 一般每台 RM 120 到 RM 150；办公室六台以上，值得谈一个单台价加一份书面排程。",
          "办公室里那种特别便宜的单台报价要小心。它通常默认只洗滤网，而办公室真正需要洗的，恰恰是接水盘和水泵。",
        ],
      },
      {
        heading: "办公室还在营业时怎么排",
        paragraphs: [
          "卡式机保养会起尘、要开吊顶，所以最好排在打烊后或周末，一个区一个区做，办公室还能正常用。",
          "把顺序写下来：哪晚做哪几台、哪些会断电、第二天早上谁负责重新开机。不然周一早上就是半个办公室 30 度。",
          "留一本记录，把每台机器标在平面图上。周五下午四点泵坏了，接电话的人必须知道前台头顶上是哪一台。",
        ],
      },
      {
        heading: "什么时候该换，不是该洗",
        paragraphs: [
          "接水盘反复生锈、盘管漏冷媒漏了两季、控制板已经停产 —— 这些是换机的信号，不是保养的信号。",
          "还有一种：卡式机的匹数对这个区根本不对。办公室常接手这种格局 —— 两台机器互相打架，一台把角落冻住，另一台永远够不到。",
          "换卡式机既是冷气工程，也是吊顶工程。跟装修承包商一起排，不要排在营业周的中间。",
        ],
      },
      {
        heading: "它的部件，以及各自怎么坏",
        paragraphs: [
          "卡式机就是把一台挂壁机倒过来，四周包进天花里；它「洗起来贵」的原因全在这个差别里。四个部件承担风险，每个坏起来都有看得见或听得见的征兆。",
        ],
        table: {
          head: ["部件", "怎么坏", "修还是换"],
          rows: [
            ["排水泵", "一直转；或停转后接水盘溢出", "换泵，不是换机"],
            ["接水盘与排水槽", "积泥，出口堵，然后天花出现水痕", "清洗，每次保养都要疏通"],
            ["风轮与蜗壳", "积灰使风量下降，还多出一种嗡嗡声", "拆面板后清洗"],
            ["四方面板的卡扣", "先振动，然后格栅开始咔咔响", "重新上卡扣，便宜又快"],
            ["盘管，四个面", "三个面看着没事，一面已经堵死", "四面都洗，不是只洗看得见的那面"],
            ["冷凝水浮子开关", "卡在「开」位，泵永远不启动", "换掉 —— 不许短接"],
          ],
        },
      },
      {
        heading: "卡式机保养必须包含什么",
        paragraphs: [
          "面板是最容易的部分。面板以下才是「便宜洗」和「认真洗」分界的地方，而那部分从地面上大多看不见。",
        ],
        bullets: [
          "拆面板和滤网，检查盘管的四个面，不只前面。",
          "用手排空接水盘并冲洗，然后倒水测泵。",
          "检查浮子开关，它是替您保住天花的那颗零件。",
          "风轮连同蜗壳一起洗，因为风量下降正是蜗壳上的积灰造成的。",
          "施工前后，给天花板和周边板拍照。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "commercial"],
    problems: ["waterLeaking", "badSmell"],
  },
  faqs: {
    en: [
      {
        question: "Why does a cassette cost more to service than a wall unit?",
        answer: "Because the work is above a ceiling: the panel comes off, access is from a ladder, the pump has to be tested, and the coil has four faces instead of one. It is more labour and more care, not a premium for the same job.",
      },
      {
        question: "How often does a cassette in an office need a wash?",
        answer: "Every three to six months in a working office, and the shorter interval applies to units near a pantry, a printer room or a loading area. The pump is the reason the interval is not stretched: a failed pump is a ceiling stain, not a bad smell.",
      },
      {
        question: "Can the panel be cleaned without touching the coil?",
        answer: "You can wipe the grille, and it will look better for a week. The dust that matters is on the blower and the back faces of the coil, and none of it is reachable with the panel on. That is why a panel wipe is not a service.",
      },
      {
        question:
          "Is a cassette more expensive to service than a wall-mounted unit?",
        answer:
          "Yes, at every matching capacity. A 1.0–1.5 HP wall unit is RM 120 for a service and RM 160 for a flush wash; a cassette of the same capacity is RM 160 and RM 190, because the panel comes off and the work happens overhead.",
      },
      {
        question:
          "Does the bulk ladder apply to cassettes?",
        answer:
          "It does, and wall-mounted and cassette units count together when the tier is set. Each unit is still priced from its own row, so a cassette is never charged at a wall rate.",
      },
      {
        question:
          "What does the 5.0–6.0 HP band cost?",
        answer:
          "RM 340 for a normal service, RM 370 for a chemical wash and RM 1,300 for an overhaul — RM 50 above the 4.0–4.5 HP band's RM 290, RM 320 and RM 1,250. Installation on that band is RM 650, dismantling RM 350 and relocation RM 1,050.",
      },
    ],
    ms: [
      {
        question: "Kenapa kaset lebih mahal untuk diservis daripada unit dinding?",
        answer: "Kerana kerjanya di atas siling: panel ditanggalkan, akses dari tangga, pam perlu diuji, dan gegelung ada empat muka dan bukan satu. Ia lebih banyak buruh dan lebih banyak penjagaan, bukan premium untuk kerja yang sama.",
      },
      {
        question: "Berapa kerap kaset di pejabat perlu dicuci?",
        answer: "Setiap tiga hingga enam bulan di pejabat yang beroperasi, dan selang lebih pendek terpakai untuk unit berhampiran pantri, bilik pencetak atau kawasan pemunggahan. Pam ialah sebab selang itu tidak dipanjangkan: pam yang gagal ialah kesan siling, bukan bau busuk.",
      },
      {
        question: "Bolehkah panel dicuci tanpa menyentuh gegelung?",
        answer: "Anda boleh lap gril, dan ia akan kelihatan lebih baik untuk seminggu. Habuk yang penting ada pada blower dan muka belakang gegelung, dan tiada satu pun boleh dicapai dengan panel terpasang. Itulah sebabnya lap panel bukan servis.",
      },
      {
        question:
          "Adakah cassette lebih mahal untuk diservis berbanding unit dinding?",
        answer:
          "Ya, pada setiap kapasiti yang sama. Unit dinding 1.0–1.5 HP ialah RM 120 untuk servis dan RM 160 untuk cucian; cassette kapasiti sama ialah RM 160 dan RM 190, kerana panelnya dibuka dan kerja dilakukan di atas kepala.",
      },
      {
        question:
          "Adakah tangga pukal terpakai pada cassette?",
        answer:
          "Ya, dan unit dinding serta cassette dikira bersama apabila lapisan ditentukan. Setiap unit tetap dinilai pada barisnya sendiri.",
      },
      {
        question:
          "Berapa kos kelas 5.0–6.0 HP?",
        answer:
          "RM 340 untuk servis biasa, RM 370 untuk cuci kimia dan RM 1,300 untuk overhaul — RM 50 di atas kelas 4.0–4.5 HP (RM 290, RM 320 dan RM 1,250). Pemasangan RM 650, tanggal unit RM 350 dan pindah unit RM 1,050.",
      },
    ],
    zh: [
      {
        question: "卡式机为什么比挂壁机贵？",
        answer: "因为活在天花上面：要拆面板、要爬梯、要测泵，盘管是四个面而不是一个。那是更多的工时和更细的手工，不是同一件事卖更贵。",
      },
      {
        question: "办公室的卡式机多久洗一次？",
        answer: "在正常运转的办公室，三到六个月；靠近茶水间、打印房或卸货区的，取短的那一端。之所以不敢拉长，是因为泵：泵坏了，是天花上的水痕，不是一点味道。",
      },
      {
        question: "不碰盘管，只擦面板行吗？",
        answer: "格栅可以擦，好看一个星期。真正要紧的灰在风轮和盘管背面，面板不拆，一样都够不着 —— 这就是为什么「擦面板」不算保养。",
      },
      {
        question:
          "天花机保养比壁挂机贵吗？",
        answer:
          "同匹数下更贵。1.0–1.5 匹壁挂机保养 RM 120、化学清洗 RM 160；同匹数天花机为 RM 160 与 RM 190，因为要拆面板、在头顶作业。",
      },
      {
        question:
          "批量阶梯适用于天花机吗？",
        answer:
          "适用，而且壁挂机与天花机合并计算档位。每台仍按自己的价格行计价，天花机绝不按壁挂机价。",
      },
      {
        question:
          "5.0–6.0 匹段多少钱？",
        answer:
          "常规保养 RM 340、化学清洗 RM 370、大修 RM 1,300，比 4.0–4.5 匹的 RM 290、RM 320、RM 1,250 高 RM 50。该段安装 RM 650、拆机 RM 350、移机 RM 1,050。",
      },
    ],
  },
  };

export default post;
