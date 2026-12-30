import type { BlogPost } from "@/lib/content/types";

/**
 * Comparison, 25 of 30 — wall-mounted against ceiling cassette.
 *
 * The decision is made by the ceiling and the drain route, not by the brand or
 * the HP. A cassette needs depth that does not exist in most apartments, and a
 * way for water to leave a pan that sits above the ceiling board.
 */
const post: BlogPost = {
  slug: "wall-mounted-vs-ceiling-cassette-aircond",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Wall-mounted or ceiling cassette? The ceiling decides before the brand does",
    ms: "Dinding atau cassette siling? Siling yang menentukan, bukan jenama",
    zh: "壁挂机还是天花机？先定这件事的是天花板，不是品牌",
  },
  excerpt: {
    en: "A cassette costs RM 390–520 to install against RM 360–460 for a wall unit, and that is the smallest part of the difference. Clearance, the drain above the ceiling board and what a ceiling stain looks like are the rest of it.",
    ms: "Cassette berharga RM 390–520 untuk dipasang berbanding RM 360–460 untuk unit dinding, dan itu bahagian paling kecil daripada perbezaannya. Ruang lapang, saliran di atas papan siling dan rupa kesan siling ialah selebihnya.",
    zh: "天花机安装 RM 390–520，壁挂机 RM 360–460，而这只是差别里最小的一项。其余的，是净空、天花板上方的排水，以及天花板出现水渍时是什么样子。",
  },
  differentiator: {
    en: "A cassette distributes air evenly across a square room and a wall unit throws it in one cone — but the cassette needs 25–30 cm of ceiling void and a lift for its condensate, and that is what decides it, not the specification sheet.",
    ms: "Cassette menyebarkan udara secara sekata dalam bilik segi empat sama dan unit dinding menghamburkannya dalam satu kon — tetapi cassette memerlukan 25–30 cm ruang siling dan lif untuk kondensatnya, dan itulah yang menentukan, bukan helaian spesifikasi.",
    zh: "天花机把风均匀铺满一个方形房间，壁挂机是一束往前吹 —— 但天花机需要 25–30 厘米的天花板空间，冷凝水还得往上提。决定这件事的是这个，不是规格表。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/wall-mounted-vs-ceiling-cassette-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A four-way ceiling cassette in a false ceiling above a dining table, with a wall-mounted unit visible in the room beyond",
      ms: "Cassette siling empat hala dalam siling palsu di atas meja makan, dengan unit dinding kelihatan di ruang sebelah",
      zh: "餐桌上方吊顶里的四面出风天花机，隔壁房间能看到一台壁挂机",
    },
  },
  body: {
    en: [
      {
        heading: "Two different jobs, dressed as one choice",
        paragraphs: [
          "Both machines cool a room and both appear on the same price list. What separates them is where the air goes and where the water goes.",
          "A wall-mounted unit sits on a wall and throws a cone of air in front of it. It is cheap to install, easy to reach for a service, and it leaves a visible box on your wall. A cassette sits in the ceiling and throws air in two or four directions, which suits a square room where people sit all around the space rather than at one end.",
          "The cassette also puts the drain pan inside the ceiling. Water does not run uphill, so either the building has a fall to a discharge point above the ceiling line or the pan needs a pump — and a pump is a part that fails and stains the board it sits behind.",
        ],
      },
      {
        heading: "The ceiling question, which is usually the whole answer",
        paragraphs: [
          "A four-way cassette needs roughly 25–30 cm of clear space above the ceiling board for the body, the drain and the pipework. A condo with a flat 10 cm plaster ceiling over a slab cannot take one without lowering the ceiling in that room, and lowering the ceiling changes the room more than the air-cond does.",
          "Offices, shops and any space with a real false ceiling at 3 m and above are the natural home of the cassette: the void already exists, the ceiling is already a service space, and the four-way throw covers an open floor where desks or tables move around.",
          "In a bedroom or a small living room, the wall unit wins on this point alone — not because the cassette is worse, but because installing one would mean building a ceiling box that costs more than the machine's share of the difference in comfort.",
        ],
      },
      {
        heading: "What each one costs to install and to keep",
        paragraphs: [
          "On our list, a standard wall-unit installation is RM 360 at 1.0–1.5 HP, RM 420 at 2.0–2.5 HP and RM 460 at 3.0–3.5 HP. A cassette is RM 390, RM 450 and RM 520. The gap is RM 30–60, and it is the smallest part of the cost.",
          "Keeping them is where the gap widens. A normal service is RM 120/140/170 for a wall unit and RM 160/200/230 for a cassette; a chemical wash is RM 160/210/250 against RM 190/230/270. The cassette takes longer because the panel comes off, the filter is a set of four, and the technician is working above head height on a step.",
          "The drain is its own line. If the pan can empty by gravity, that is a pipe route and nothing more. If it cannot, a drain pump is RM 400 to install and RM 350–550 to replace when it fails — and it will fail, because it sits in a ceiling where nobody looks at it. That pump is the reason a ceiling stain appears in the room rather than a puddle under a wall unit.",
        ],
        table: {
          head: ["The decision", "Wall-mounted", "Ceiling cassette"],
          rows: [
            ["Ceiling void needed", "None — mounts on the wall", "About 25–30 cm above the board"],
            ["Where the air goes", "One cone in front of the unit", "Two or four directions, even in a square room"],
            ["Installation, 1.0–1.5 HP", "RM 360", "RM 390"],
            ["Installation, 2.0–2.5 HP", "RM 420", "RM 450"],
            ["Normal service, 1.0–1.5 HP", "RM 120", "RM 160"],
            ["Chemical wash, 1.0–1.5 HP", "RM 160", "RM 190"],
            ["Drain", "Gravity, down a wall", "Gravity if the void allows, otherwise a pump"],
            ["Drain pump", "Not fitted", "RM 400 to fit, RM 350–550 to replace"],
            ["When water leaks", "A puddle or a wall stain you can see", "A ceiling stain above the table"],
            ["Access for a service", "A step ladder", "Panel off, working above head height"],
            ["Suits", "Bedrooms, small living rooms, rentals", "Offices, shops, open dining, real false ceilings"],
          ],
        },
      },
      {
        heading: "Where the water shows up",
        paragraphs: [
          "This is the part customers only learn afterwards. A wall unit's blocked drain announces itself on the wall or on the floor beside the bed — visible, annoying, cheap to fix.",
          "A cassette's announces itself on the ceiling, and by the time the board is discoloured the pan has been overflowing slowly for days. The repair is the drain, but the mark stays until the ceiling is repainted, and on a plaster ceiling in a rented unit that is a deposit conversation.",
          "That does not make the cassette a bad choice. It makes the drain pump and the drain route the first thing to check at a service, not the last — which is exactly what our cassette visits include, and why they cost more than a wall unit's.",
        ],
      },
      {
        heading: "The cases where the answer is not close",
        paragraphs: [
          "Take the wall unit when the room is a bedroom, when the ceiling has no void, when the unit is in a rental where the owner wants the least possible building work, and when the seating is on one side of the room. That is most apartments, and it is why wall units are the default.",
          "Take the cassette when the room is wide and square with people on all sides, when a false ceiling already exists at the right height, and when the space is commercial enough that a service panel and a pump are normal rather than unusual.",
          "If the room is a long rectangle, neither of these is the perfect shape — two wall units at opposite ends or a properly placed cassette with a four-way throw are both attempts at the same problem, and the cheaper one is usually the wall units.",
        ],
        bullets: [
          "No ceiling void: wall unit, and the question is over.",
          "Void of 25–30 cm and a square room: cassette earns its extra RM 30–60 to install.",
          "Ceiling must be lowered to fit one: the box costs more than the comfort it buys.",
          "Rental or a room you may sell: fewer moving parts wins.",
        ],
      },
      {
        heading: "What we would not do",
        paragraphs: [
          "We would not put a cassette in a bedroom ceiling that has to be built down 20 cm to receive it. The room gets lower, the pump gets fitted, and the room does not get noticeably more comfortable than a wall unit on the wall beside the bed.",
          "We would not fit a cassette and then run the drain uphill to a nearby bathroom without a pump. It works until the pan fills, and then it is a ceiling.",
          "And we do not sell the machine: our list prices the installation, the servicing and the repairs, so the comparison above is about the work either unit needs, not about which one is a better buy at the shop.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua kerja berbeza, berpakaian sebagai satu pilihan",
        paragraphs: [
          "Kedua-dua mesin menyejukkan bilik dan kedua-duanya ada dalam senarai harga yang sama. Yang memisahkan mereka ialah ke mana udara pergi dan ke mana air pergi.",
          "Unit dinding duduk di dinding dan menghamburkan kon udara di hadapannya. Ia murah dipasang, mudah dicapai untuk servis, dan ia meninggalkan kotak yang kelihatan di dinding anda. Cassette duduk dalam siling dan menghamburkan udara ke dua atau empat arah, yang sesuai untuk bilik segi empat sama di mana orang duduk di sekeliling ruang dan bukan di satu hujung.",
          "Cassette juga meletakkan dulang saliran di dalam siling. Air tidak mengalir ke atas, jadi sama ada bangunan itu mempunyai kecondongan ke titik pembuangan di atas garis siling, atau dulang memerlukan pam — dan pam ialah bahagian yang rosak dan meninggalkan kesan pada papan di belakangnya.",
        ],
      },
      {
        heading: "Soalan siling, yang selalunya seluruh jawapannya",
        paragraphs: [
          "Cassette empat hala memerlukan kira-kira 25–30 cm ruang lapang di atas papan siling untuk badannya, saliran dan paip. Kondominium dengan siling plaster rata 10 cm di atas papak tidak boleh menerimanya tanpa menurunkan siling di bilik itu, dan menurunkan siling mengubah bilik lebih daripada aircond itu sendiri.",
          "Pejabat, kedai dan mana-mana ruang dengan siling palsu sebenar pada 3 m ke atas ialah rumah semula jadi cassette: ruang itu sudah ada, siling itu sudah ruang servis, dan hamburan empat hala meliputi lantai terbuka di mana meja bergerak.",
          "Dalam bilik tidur atau ruang tamu kecil, unit dinding menang pada perkara ini sahaja — bukan kerana cassette lebih teruk, tetapi kerana memasangnya bermakna membina kotak siling yang berharga lebih daripada bahagiannya dalam perbezaan keselesaan.",
        ],
      },
      {
        heading: "Kos pemasangan dan penjagaan setiap satu",
        paragraphs: [
          "Dalam senarai kami, pemasangan standard unit dinding ialah RM 360 pada 1.0–1.5 HP, RM 420 pada 2.0–2.5 HP dan RM 460 pada 3.0–3.5 HP. Cassette ialah RM 390, RM 450 dan RM 520. Jurangnya RM 30–60, dan itu bahagian paling kecil daripada kos.",
          "Menjaganya di sinilah jurang melebar. Servis biasa ialah RM 120/140/170 untuk unit dinding dan RM 160/200/230 untuk cassette; cucian kimia RM 160/210/250 berbanding RM 190/230/270. Cassette mengambil masa lebih lama kerana panel dibuka, penapisnya empat keping, dan juruteknik bekerja di atas paras kepala.",
          "Saliran ialah baris tersendiri. Jika dulang boleh kosong secara graviti, ia hanya laluan paip. Jika tidak, pam saliran berharga RM 400 untuk dipasang dan RM 350–550 untuk diganti apabila rosak — dan ia akan rosak, kerana ia duduk dalam siling yang tiada siapa pandang. Pam itulah sebab kesan siling muncul di dalam bilik dan bukan lopak di bawah unit dinding.",
        ],
        table: {
          head: ["Keputusan", "Unit dinding", "Cassette siling"],
          rows: [
            ["Ruang siling diperlukan", "Tiada — dipasang di dinding", "Kira-kira 25–30 cm di atas papan"],
            ["Ke mana udara pergi", "Satu kon di hadapan unit", "Dua atau empat arah, sekata dalam bilik segi empat"],
            ["Pemasangan, 1.0–1.5 HP", "RM 360", "RM 390"],
            ["Pemasangan, 2.0–2.5 HP", "RM 420", "RM 450"],
            ["Servis biasa, 1.0–1.5 HP", "RM 120", "RM 160"],
            ["Cucian kimia, 1.0–1.5 HP", "RM 160", "RM 190"],
            ["Saliran", "Graviti, turun di dinding", "Graviti jika ruang membenarkan, jika tidak pam"],
            ["Pam saliran", "Tidak dipasang", "RM 400 dipasang, RM 350–550 diganti"],
            ["Bila air bocor", "Lopak atau kesan dinding yang kelihatan", "Kesan siling di atas meja"],
            ["Akses untuk servis", "Tangga lipat", "Panel dibuka, kerja di atas paras kepala"],
            ["Sesuai untuk", "Bilik tidur, ruang tamu kecil, sewaan", "Pejabat, kedai, ruang makan terbuka, siling palsu sebenar"],
          ],
        },
      },
      {
        heading: "Di mana air itu muncul",
        paragraphs: [
          "Inilah bahagian yang pelanggan hanya tahu kemudian. Saliran unit dinding yang tersumbat memberitahu dirinya di dinding atau di lantai sebelah katil — kelihatan, menjengkelkan, murah dibaiki.",
          "Cassette memberitahu dirinya di siling, dan apabila papan sudah berubah warna, dulang telah melimpah perlahan selama beberapa hari. Pembaikannya ialah saliran, tetapi kesannya kekal sehingga siling dicat semula, dan pada siling plaster di unit sewaan itu perbualan deposit.",
          "Itu tidak menjadikan cassette pilihan buruk. Ia menjadikan pam saliran dan laluan saliran perkara pertama yang diperiksa semasa servis, bukan yang terakhir — itulah yang termasuk dalam lawatan cassette kami, dan sebabnya ia berharga lebih daripada unit dinding.",
        ],
      },
      {
        heading: "Kes di mana jawapannya tidak rapat",
        paragraphs: [
          "Ambil unit dinding apabila bilik itu bilik tidur, apabila siling tiada ruang, apabila unit berada dalam sewaan di mana pemilik mahu kerja binaan paling sedikit, dan apabila tempat duduk di satu sisi bilik. Itulah kebanyakan apartmen, dan sebabnya unit dinding menjadi pilihan lalai.",
          "Ambil cassette apabila bilik itu lebar dan segi empat sama dengan orang di semua sisi, apabila siling palsu sudah ada pada ketinggian yang betul, dan apabila ruang itu cukup komersial sehingga panel servis dan pam adalah normal dan bukan luar biasa.",
          "Jika bilik itu segi empat tepat panjang, kedua-duanya bukan bentuk yang sempurna — dua unit dinding di hujung bertentangan atau cassette yang diletakkan betul dengan hamburan empat hala ialah dua cubaan pada masalah yang sama, dan yang lebih murah selalunya unit dinding.",
        ],
        bullets: [
          "Tiada ruang siling: unit dinding, dan soalan selesai.",
          "Ruang 25–30 cm dan bilik segi empat: cassette berbaloi RM 30–60 tambahan pemasangan.",
          "Siling perlu diturunkan untuk memuatkannya: kotak itu berharga lebih daripada keselesaan yang dibelinya.",
          "Sewa atau bilik yang mungkin dijual: bahagian bergerak paling sedikit menang.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan buat",
        paragraphs: [
          "Kami tidak akan memasang cassette pada siling bilik tidur yang perlu diturunkan 20 cm untuk menerimanya. Bilik menjadi lebih rendah, pam dipasang, dan bilik itu tidak menjadi jelas lebih selesa daripada unit dinding di dinding sebelah katil.",
          "Kami tidak akan memasang cassette dan kemudian mengalirkan saliran menaik ke bilik mandi berdekatan tanpa pam. Ia berfungsi sehingga dulang penuh, dan kemudian ia menjadi siling.",
          "Dan kami tidak menjual mesinnya: senarai kami meletakkan harga pemasangan, servis dan pembaikan, jadi perbandingan di atas ialah tentang kerja yang diperlukan kedua-dua unit, bukan tentang mana yang lebih baik dibeli di kedai.",
        ],
      },
    ],
    zh: [
      {
        heading: "两件不同的事，穿成了一道选择题",
        paragraphs: [
          "两台机器都能把一个房间弄凉，两台也都出现在同一份价目表上。真正把它们分开的，是风往哪里去、水往哪里去。",
          "壁挂机挂在墙上，往前吹一束风。装起来便宜、保养好够得着、代价是墙上多一个方盒子。天花机藏在天花板里，往两个或四个方向铺风 —— 适合人坐在四周、而不是坐在一头的方形房间。",
          "天花机还把接水盘放进了天花板。水不会往高处流，所以要么建筑本身有到天花板以上排放点的坡度，要么接水盘要有泵 —— 而泵是会坏的零件，坏起来就在它背后的板子上留下水渍。",
        ],
      },
      {
        heading: "天花板的问题，通常就是全部答案",
        paragraphs: [
          "四面出风的天花机，机身、排水和管路大约需要 25–30 厘米的净空。平顶石膏板只有 10 厘米、上面就是楼板的公寓，除非把那个房间的天花板整体降低，否则装不进去 —— 而降低天花面对的，已经不只是空调的事了。",
          "办公室、店铺，以及任何层高 3 米以上、真有吊顶的空间，才是天花机的地方：空腔已经存在、天花板本来就是管线空间、四面出风也能盖住会移动的桌面。",
          "在卧室或小客厅，光这一条壁挂机就赢了 —— 不是因为天花机更差，而是因为装它要额外做一个吊顶盒子，那个盒子的钱比它换来的舒适差别还贵。",
        ],
      },
      {
        heading: "两台各要多少钱装、多少钱养",
        paragraphs: [
          "按我们的价目，标准壁挂机安装 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460；天花机是 RM 390、RM 450、RM 520。相差 RM 30–60，而这是整笔差别里最小的一段。",
          "养起来差距才拉开。普通保养壁挂机 RM 120/140/170、天花机 RM 160/200/230；化学清洗壁挂机 RM 160/210/250、天花机 RM 190/230/270。天花机更费时，因为面板要拆、滤网是四片、技师是站在高处干活。",
          "排水是单独一笔。能靠重力排掉，就只是一条管路；不能，就要装排水泵 RM 400，坏了换新 RM 350–550 —— 而它会坏，因为它待在天花板里，没人看着。天花板会出现水渍而不是墙边一滩水，就是因为这个泵。",
        ],
        table: {
          head: ["要定的事", "壁挂机", "天花机"],
          rows: [
            ["需要天花板空腔", "不需要，挂墙", "板以上约 25–30 厘米"],
            ["风往哪里去", "机身正前方一束", "两或四个方向，方形房间更均匀"],
            ["安装 1.0–1.5 匹", "RM 360", "RM 390"],
            ["安装 2.0–2.5 匹", "RM 420", "RM 450"],
            ["普通保养 1.0–1.5 匹", "RM 120", "RM 160"],
            ["化学清洗 1.0–1.5 匹", "RM 160", "RM 190"],
            ["排水", "重力，沿墙往下", "有空腔就重力，没有就上泵"],
            ["排水泵", "不装", "装 RM 400，换 RM 350–550"],
            ["漏水时看到什么", "床边一滩水或墙面水渍", "餐桌上方的天花板水渍"],
            ["保养怎么够得着", "一张梯子", "拆面板，站在高处干活"],
            ["适合", "卧室、小客厅、出租房", "办公室、店铺、开放餐厅、真有吊顶"],
          ],
        },
      },
      {
        heading: "水是从哪里现形的",
        paragraphs: [
          "这一点，客户通常都是事后才知道。壁挂机排水堵了，会先在墙上或床边地上现形 —— 看得见、烦、修起来便宜。",
          "天花机的会先在天花板上现形，等板子变色的时候，接水盘已经默默溢了好几天。修的是排水，但那块印子要等天花板重新上漆才消失；在出租房的石膏顶面上，这就是押金的话题。",
          "这不是说天花机不好，而是说：排水泵和排水路线应该是保养时第一个看的，而不是最后一个 —— 这也是我们的天花机上门更贵、也确实更久的原因。",
        ],
      },
      {
        heading: "答案并不接近的几种情况",
        paragraphs: [
          "选壁挂机：房间是卧室、天花板没有空腔、房子是出租的而屋主不想做土木、座位在房间一侧。这是大多数公寓的样子，也是壁挂机成为默认的原因。",
          "选天花机：房间宽而方、四面都坐人、已经有正确高度的吊顶、空间偏商业，服务口和泵在这里是常态而不是例外。",
          "如果房间是狭长的，两种都不是理想形状 —— 两头各一台壁挂机、或者位置摆得对的天花机，都是在解同一道题，而便宜的那个通常是壁挂机。",
        ],
        bullets: [
          "没有天花板空腔：壁挂机，问题到此结束。",
          "有 25–30 厘米空腔、房间方正：天花机值得多花那 RM 30–60 的安装费。",
          "要降天花板才装得进去：那个盒子的钱比它换来的舒适更贵。",
          "出租、或者几年内会换房：零件越少越好。",
        ],
      },
      {
        heading: "我们不会做的事",
        paragraphs: [
          "不会为了塞进一台天花机，把卧室天花板降 20 厘米。房间变矮了、泵装上了，而房间并不会比床边墙上那台壁挂机明显舒服。",
          "不会装完天花机再让排水往上流进旁边的浴室而不用泵。它能撑到接水盘满为止，然后就变成一片天花板。",
          "我们也不卖机器：价目表上是安装、保养和维修的钱，所以上面的比较是关于两种机器各自需要的工，而不是哪一台在店里更值得买。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can any room take a cassette if I lower the ceiling?",
        answer:
          "Physically yes, practically rarely. A lowered ceiling box costs more than the machine, takes 20–30 cm of room height and still needs a drain route or a pump. In a bedroom the wall unit does the same job without any of that.",
      },
      {
        question: "Is a cassette more expensive to service because it is bigger?",
        answer:
          "It is more expensive because it takes longer: four filters instead of one, a panel to remove, and work above head height. That is RM 160 against RM 120 for a normal service at 1.0–1.5 HP, and RM 190 against RM 160 for a chemical wash.",
      },
      {
        question: "How often does a cassette drain pump need replacing?",
        answer:
          "There is no fixed interval, but a pump sits in a hot ceiling and runs every time the unit does, so it is the part we see fail most often in cassette systems. Replacement is RM 350–550, and a slow ceiling stain is the warning sign.",
      },
      {
        question: "My apartment has a false ceiling with about 15 cm of void. What fits?",
        answer:
          "A wall unit. That void will not take a four-way cassette, and forcing one means lowering the whole ceiling in the room. A slim ducted unit would fit the void but that is not work we take — we only do wall, cassette and ceiling-suspended installations.",
      },
      {
        question: "Which is quieter?",
        answer:
          "Broadly similar at the same capacity, and the difference people actually hear is airflow, not machinery: a cassette spreads the same volume across more outlet area, so it sounds softer per opening. A wall unit on high is more concentrated.",
      },
    ],
    ms: [
      {
        question: "Bolehkah mana-mana bilik menerima cassette jika saya turunkan siling?",
        answer:
          "Dari segi fizikal ya, dari segi praktikal jarang. Kotak siling yang diturunkan berharga lebih daripada mesin, mengambil 20–30 cm ketinggian bilik, dan masih memerlukan laluan saliran atau pam. Di bilik tidur, unit dinding melakukan kerja yang sama tanpa semua itu.",
      },
      {
        question: "Adakah cassette lebih mahal untuk diservis kerana ia lebih besar?",
        answer:
          "Ia lebih mahal kerana mengambil masa lebih lama: empat penapis dan bukan satu, panel perlu dibuka, dan kerja di atas paras kepala. Itu RM 160 berbanding RM 120 untuk servis biasa pada 1.0–1.5 HP, dan RM 190 berbanding RM 160 untuk cucian kimia.",
      },
      {
        question: "Berapa kerap pam saliran cassette perlu diganti?",
        answer:
          "Tiada selang tetap, tetapi pam duduk dalam siling panas dan berjalan setiap kali unit berjalan, jadi ia bahagian yang paling kerap kami lihat rosak dalam sistem cassette. Penggantian RM 350–550, dan kesan siling yang perlahan ialah tanda amaran.",
      },
      {
        question: "Apartmen saya ada siling palsu dengan ruang kira-kira 15 cm. Apa yang muat?",
        answer:
          "Unit dinding. Ruang itu tidak akan memuatkan cassette empat hala, dan memaksanya bermakna menurunkan seluruh siling bilik. Unit ducted nipis akan muat tetapi itu bukan kerja yang kami ambil — kami hanya memasang dinding, cassette dan siling tergantung.",
      },
      {
        question: "Mana yang lebih senyap?",
        answer:
          "Kira-kira sama pada kapasiti yang sama, dan perbezaan yang orang sebenarnya dengar ialah aliran udara, bukan mesin: cassette menyebarkan isipadu yang sama ke kawasan keluaran lebih luas, jadi ia kedengaran lebih lembut setiap bukaan. Unit dinding pada kelajuan tinggi lebih tertumpu.",
      },
    ],
    zh: [
      {
        question: "只要降低天花板，任何房间都能装天花机吗？",
        answer:
          "物理上可以，实际上很少值得。做一个下沉天花板盒子比机器本身还贵、吃掉 20–30 厘米层高，还是要解决排水路线或加泵。在卧室里，壁挂机不用这些就做到同样的事。",
      },
      {
        question: "天花机保养更贵，是因为它更大吗？",
        answer:
          "是因为更费时：四片滤网而不是一片、要拆面板、要站在高处干活。所以 1.0–1.5 匹普通保养 RM 160 而不是 RM 120，化学清洗 RM 190 而不是 RM 160。",
      },
      {
        question: "天花机排水泵多久要换？",
        answer:
          "没有固定周期。但泵装在天花板里、温度高，机器每开一次它就转一次，所以在天花机系统里它是最常坏的零件。换新 RM 350–550，预兆是天花板上慢慢扩大的水渍。",
      },
      {
        question: "我家的吊顶空腔大约 15 厘米，能装什么？",
        answer:
          "壁挂机。这个空腔装不下四面出风的天花机，硬装就得把整个房间的天花板降下来。薄型风管机塞得进去，但那种活我们不接 —— 我们只做壁挂、天花和吊顶悬挂式安装。",
      },
      {
        question: "哪一台更安静？",
        answer:
          "同样匹数下大致相当，人真正听到的差别是风，不是机器：天花机把同样的风量分到更大的出风面积，所以每个出风口听起来更柔；壁挂机开高风时更集中。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "chemicalWash"],
    problems: ["ceilingStain", "waterLeaking", "noisy"],
    posts: ["ceiling-cassette-servicing", "drain-pump-vs-gravity-drain", "cassette-wash-vs-overhaul"],
  },
};

export default post;
