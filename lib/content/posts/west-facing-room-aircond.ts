import type { BlogPost } from "@/lib/content/types";

/**
 * Guide — why one room never cools at 3pm.
 *
 * Heat gain through glazing and a west wall is a sizing question, not a fault
 * question, and the fix is not a lower setpoint. Uses published rows only.
 */
const post: BlogPost = {
  slug: "west-facing-room-aircond",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "The west-facing room: why it never gets cold at 3pm",
    ms: "Bilik menghadap barat: mengapa ia tidak sejuk pada pukul 3 petang",
    zh: "朝西的房间：为什么下午三点永远不冷",
  },
  excerpt: {
    en: "The unit is working perfectly. The room is asking it to remove more heat than it was sized for. What the afternoon sun does to a bedroom, how to measure it, and the four fixes in order of what they cost.",
    ms: "Unit berfungsi dengan sempurna. Bilik meminta ia membuang haba lebih banyak daripada kapasiti yang dipilih. Apa matahari petang lakukan pada bilik tidur, cara mengukurnya, dan empat pembetulan mengikut kosnya.",
    zh: "机器工作得好好的。是这个房间要它搬走的热，超过了当初按匹数配的量。下午的太阳对卧室做了什么、怎么量出来、以及四个按花费排序的办法。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/west-facing-room-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Afternoon sun streaming through a west-facing bedroom window onto a bed, with a wall-mounted air-conditioner above it",
      ms: "Matahari petang menembusi tingkap bilik tidur menghadap barat ke atas katil, dengan penghawa dingin dinding di atasnya",
      zh: "下午的阳光穿过朝西的卧室窗户照在床上，上方是一台壁挂空调",
    },
  },
  body: {
    en: [
      {
        heading: "The machine is not broken. The room is asking too much.",
        paragraphs: [
          "A bedroom that is comfortable at nine in the morning and unbearable at four in the afternoon is not describing a failing air-cond. It is describing a room whose heat load changes by the hour, and a machine that was sized for the average of that load rather than the worst hour of it.",
          "A west wall takes the full afternoon sun, and glass lets that energy straight through into the room, where it becomes heat that the unit has to remove. The same room with the same unit and the same setting can be under capacity at 4pm and oversized at 6am.",
          "That is why the standard advice — turn it down, run the fan higher, service it — does not fix this one. The setpoint cannot create capacity, and a clean coil cannot remove heat that is arriving faster than the coil can absorb it.",
        ],
      },
      {
        heading: "What the afternoon sun actually delivers",
        paragraphs: [
          "Sunlight through glass is not the same as warm air. A single-glazed window in Malaysian afternoon sun admits a large heat load per square metre, and it arrives exactly when the outdoor air is also at its hottest — so the machine is fighting both at once, with a condenser that is rejecting heat into 34 °C air instead of 28 °C.",
          "A west or south-west wall adds conducted heat through the masonry, and that heat keeps arriving after the sun has moved off the glass, because the wall has been storing it all afternoon. This is the reason the room stays warm until well after sunset.",
          "Curtains help if they are closed before the sun lands, and much less if they are closed at 4pm when the wall is already hot. Blinds inside the glass stop some of the radiation; they do not stop the wall.",
        ],
      },
      {
        heading: "How to measure it before you spend anything",
        paragraphs: [
          "Take the temperature of the air coming out of the louvres and the temperature of the room, twice in one day: mid-morning and mid-afternoon, after the unit has run for at least twenty minutes each time. Use any thermometer; a cheap kitchen probe is enough.",
          "A healthy machine gives an 8–10 °C drop between room air and supply air at both readings. If the drop is 9 °C at 10am and 5 °C at 3pm, the machine is not degrading through the day — the room has gained more heat than the coil can take, and the supply air is being warmed by a hotter return.",
          "If the drop is 4 °C at both times, that is a different problem: a fault or a matted coil, and the diagnosis belongs in the not-cold guide, not here.",
        ],
      },
      {
        heading: "The four fixes, cheapest first",
        paragraphs: [
          "Shade the glass from the outside, not the inside. An external blind, an awning, a trellis or a neighbouring wall stops the radiation before it becomes heat in the room. This is the only fix that works at the source, and it is usually the cheapest thing on this list.",
          "Close what you have before noon. Lined curtains, drawn early, cut the radiant load noticeably; they are already paid for. A solar film on the glass is the next step up, and it is a glazing product rather than an air-cond one — we do not install it and will not price it.",
          "Reduce the volume the unit has to cool: keep the door shut, and if the room opens into a corridor or a stairwell, close that connection during the hottest hours. Cooling a room with an open door to a hot hallway is a capacity problem you cannot buy your way out of.",
          "Then, and only then, consider capacity. If the room is a 1.0 HP room by volume but faces west with a large window, it may need the 1.5 HP row at replacement time — and the difference at installation is RM 360 against RM 420, plus whatever the pipe and bracket come to. Uprating is a decision for the day the unit is replaced, not a repair.",
        ],
        table: {
          head: ["Fix", "What it changes", "Order of cost"],
          rows: [
            ["External shade or awning", "Removes the radiation before it becomes heat", "Cheapest, and the only one that works at the source"],
            ["Lined curtains drawn before noon", "Cuts the radiant load on the glass", "Already paid for"],
            ["Solar film on the glazing", "Reduces transmitted radiation; a glazing product, not ours", "Middle — quoted by a film installer"],
            ["Door and stairwell closed", "Reduces the air volume being cooled", "Free"],
            ["Higher capacity at replacement", "Matches the machine to the worst hour, not the average", "Installation RM 420 instead of RM 360 at wall-mount 1.5 HP"],
          ],
        },
      },
      {
        heading: "What does not work, and why people try it",
        paragraphs: [
          "Setting 16 °C is the most common attempt. The compressor runs at one capacity; a lower setpoint only means it never reaches the number and therefore never cycles off. The room gets no colder, the machine runs longer, and the bill goes up.",
          "Running the fan on high helps a little, because moving air across skin increases evaporative cooling, and it is free. It does not lower the room temperature, and it is why a ceiling fan plus 25 °C often feels better than an air-cond at 22 °C with still air.",
          "Booking a chemical wash helps only if the coil is actually matted. On a unit that was washed last year and still loses the afternoon, the wash is a RM 160–250 answer to a heat-gain question, and the room will be exactly as warm afterwards.",
        ],
      },
      {
        heading: "When it is worth changing the machine",
        paragraphs: [
          "If the room is thermally difficult and the unit is near the end of its life, the choice at replacement is between one larger unit and two small ones — and for a single room the larger unit is almost always the right answer, because two units in one room fight each other's sensors.",
          "If the room is part of a house where the afternoon problem is general — a west-facing living room, a upstairs bedroom under an uninsulated roof — the honest answer may be that the building is doing this, and no air-cond capacity will make 4pm feel like 9am. Roof insulation and external shading are building work, not air-cond work, and we will say so rather than sell a bigger machine into it.",
          "What we will not do is quote a compressor or a gas top-up for a room that is merely hot. The measurement above takes twenty minutes and settles which of the three conversations you are actually having: a fault, a dirty coil, or a room that is bigger than its machine in the afternoon.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mesin tidak rosak. Bilik yang meminta terlalu banyak.",
        paragraphs: [
          "Bilik tidur yang selesa pada pukul sembilan pagi dan tidak tertahan pada pukul empat petang bukan menggambarkan aircond yang gagal. Ia menggambarkan bilik yang beban habanya berubah setiap jam, dan mesin yang dipilih untuk purata beban itu dan bukan untuk jam terburuknya.",
          "Dinding barat menerima matahari petang sepenuhnya, dan kaca membiarkan tenaga itu terus masuk ke dalam bilik, di mana ia menjadi haba yang perlu dibuang oleh unit. Bilik yang sama, unit yang sama dan tetapan yang sama boleh kurang kapasiti pada 4 petang dan terlebih kapasiti pada 6 pagi.",
          "Sebab itulah nasihat biasa — turunkan suhu, lajukan kipas, servis — tidak menyelesaikan yang ini. Titik set tidak boleh mencipta kapasiti, dan gegelung bersih tidak boleh membuang haba yang tiba lebih cepat daripada yang dapat diserapnya.",
        ],
      },
      {
        heading: "Apa yang sebenarnya dibawa matahari petang",
        paragraphs: [
          "Cahaya matahari melalui kaca bukan sama dengan udara panas. Tingkap satu lapis dalam matahari petang Malaysia membenarkan beban haba yang besar setiap meter persegi, dan ia tiba tepat ketika udara luar juga paling panas — jadi mesin melawan kedua-duanya serentak, dengan kondenser yang membuang haba ke udara 34 °C dan bukan 28 °C.",
          "Dinding barat atau barat daya menambah haba konduksi melalui bata, dan haba itu terus tiba selepas matahari beralih dari kaca, kerana dinding telah menyimpannya sepanjang petang. Inilah sebabnya bilik kekal panas jauh selepas matahari terbenam.",
          "Langsir membantu jika ditutup sebelum matahari sampai, dan jauh kurang jika ditutup pada 4 petang ketika dinding sudah panas. Blind di dalam kaca menghalang sebahagian sinaran; ia tidak menghalang dinding.",
        ],
      },
      {
        heading: "Cara mengukurnya sebelum berbelanja apa-apa",
        paragraphs: [
          "Ambil suhu udara yang keluar dari louvre dan suhu bilik, dua kali sehari: pertengahan pagi dan pertengahan petang, selepas unit beroperasi sekurang-kurangnya dua puluh minit setiap kali. Guna termometer apa pun; probe dapur murah sudah memadai.",
          "Mesin sihat memberi penurunan 8–10 °C antara udara bilik dan udara bekalan pada kedua-dua bacaan. Jika penurunannya 9 °C pada 10 pagi dan 5 °C pada 3 petang, mesin tidak merosot sepanjang hari — bilik telah mendapat haba lebih daripada yang dapat diambil gegelung, dan udara bekalan dipanaskan oleh udara kembali yang lebih panas.",
          "Jika penurunannya 4 °C pada kedua-dua waktu, itu masalah lain: kerosakan atau gegelung berlapis, dan diagnosisnya ada dalam panduan tidak sejuk, bukan di sini.",
        ],
      },
      {
        heading: "Empat pembetulan, paling murah dahulu",
        paragraphs: [
          "Lorekkan kaca dari luar, bukan dari dalam. Blind luaran, awning, trellis atau dinding jiran menghentikan sinaran sebelum ia menjadi haba di dalam bilik. Ini satu-satunya pembetulan yang bertindak pada puncanya, dan biasanya yang termurah dalam senarai ini.",
          "Tutup apa yang sudah ada sebelum tengah hari. Langsir berlapik, ditutup awal, mengurangkan beban sinaran dengan nyata; ia sudah dibayar. Filem solar pada kaca ialah langkah seterusnya, dan ia produk kaca dan bukan produk aircond — kami tidak memasangnya dan tidak akan menghargakannya.",
          "Kurangkan isipadu yang perlu disejukkan unit: tutup pintu, dan jika bilik terbuka ke koridor atau tangga, tutup sambungan itu pada jam paling panas. Menyejukkan bilik dengan pintu terbuka ke lorong panas ialah masalah kapasiti yang tidak boleh dibeli jalan keluarnya.",
          "Kemudian, dan hanya kemudian, pertimbangkan kapasiti. Jika bilik itu bilik 1.0 HP mengikut isipadu tetapi menghadap barat dengan tingkap besar, ia mungkin perlukan baris 1.5 HP pada masa penggantian — dan bezanya pada pemasangan ialah RM 360 berbanding RM 420, ditambah paip dan braket. Menaikkan kapasiti ialah keputusan untuk hari unit diganti, bukan pembaikan.",
        ],
        table: {
          head: ["Pembetulan", "Apa yang berubah", "Urutan kos"],
          rows: [
            ["Lorekan luaran atau awning", "Menghapuskan sinaran sebelum ia menjadi haba", "Termurah, dan satu-satunya yang bertindak pada punca"],
            ["Langsir berlapik ditutup sebelum tengah hari", "Mengurangkan beban sinaran pada kaca", "Sudah dibayar"],
            ["Filem solar pada kaca", "Mengurangkan sinaran yang masuk; produk kaca, bukan kami", "Pertengahan — disebut oleh pemasang filem"],
            ["Pintu dan tangga ditutup", "Mengurangkan isipadu udara yang disejukkan", "Percuma"],
            ["Kapasiti lebih tinggi semasa penggantian", "Memadankan mesin dengan jam terburuk, bukan purata", "Pemasangan RM 420 berbanding RM 360 pada dinding 1.5 HP"],
          ],
        },
      },
      {
        heading: "Apa yang tidak berkesan, dan mengapa orang mencubanya",
        paragraphs: [
          "Menetapkan 16 °C ialah percubaan paling biasa. Kompressor berjalan pada satu kapasiti; titik set lebih rendah hanya bermakna ia tidak pernah mencapai angka itu dan oleh itu tidak pernah berhenti. Bilik tidak menjadi lebih sejuk, mesin berjalan lebih lama, dan bil meningkat.",
          "Menjalankan kipas pada kelajuan tinggi membantu sedikit, kerana udara bergerak merentasi kulit meningkatkan penyejukan sejatan, dan ia percuma. Ia tidak menurunkan suhu bilik, dan sebab itulah kipas siling dengan 25 °C sering terasa lebih baik daripada aircond 22 °C dengan udara diam.",
          "Menempah cucian kimia membantu hanya jika gegelung benar-benar berlapis. Pada unit yang dicuci tahun lepas dan masih kalah pada waktu petang, cucian itu jawapan RM 160–250 kepada soalan perolehan haba, dan bilik akan sama panasnya selepas itu.",
        ],
      },
      {
        heading: "Bila wajar menukar mesin",
        paragraphs: [
          "Jika bilik itu sukar secara terma dan unit hampir hujung hayatnya, pilihan semasa penggantian ialah antara satu unit lebih besar dan dua unit kecil — dan untuk satu bilik unit lebih besar hampir selalu jawapan yang betul, kerana dua unit dalam satu bilik saling melawan sensor.",
          "Jika bilik itu sebahagian rumah yang masalah petangnya umum — ruang tamu menghadap barat, bilik tidur tingkat atas di bawah bumbung tanpa penebat — jawapan jujurnya mungkin bangunan yang melakukan ini, dan tiada kapasiti aircond akan menjadikan 4 petang terasa seperti 9 pagi. Penebat bumbung dan lorekan luaran ialah kerja bangunan, bukan kerja aircond, dan kami akan menyatakannya daripada menjual mesin lebih besar untuk itu.",
          "Apa yang kami tidak akan lakukan ialah menyebut harga kompressor atau tambahan gas untuk bilik yang cuma panas. Ukuran di atas mengambil dua puluh minit dan menentukan perbualan mana yang sebenarnya anda hadapi: kerosakan, gegelung kotor, atau bilik yang lebih besar daripada mesinnya pada waktu petang.",
        ],
      },
    ],
    zh: [
      {
        heading: "机器没坏，是房间要得太多",
        paragraphs: [
          "早上九点舒服、下午四点待不住的卧室，说的不是一台正在坏掉的空调，而是一个热负荷随钟点变化的房间，和一台按「平均值」而不是按「最差那一小时」配的机器。",
          "朝西的墙整下午都在晒太阳，玻璃把这份能量直接放进房间，变成机器必须搬走的热。同一个房间、同一台机器、同一个设定，下午四点可能不够力，早上六点却绰绰有余。",
          "所以「调低一点、风速开大、洗一洗」这套常规建议治不了这个。设定值变不出能力；干净的盘管也搬不走比它吸收得更快的热。",
        ],
      },
      {
        heading: "下午的太阳到底送来多少",
        paragraphs: [
          "透过玻璃进来的阳光跟热空气不是一回事。马来西亚下午的太阳，单层玻璃每平方米放进来的热负荷很大，而它来的时间正好也是室外空气最热的时候 —— 机器同时在打两场仗，冷凝器是在往 34 °C 而不是 28 °C 的空气里排热。",
          "朝西或西南的墙还会通过砖体传热，而且太阳离开玻璃之后热还在来，因为墙已经存了一下午。这就是为什么太阳下山很久了，房间还是热的。",
          "窗帘在太阳照到之前拉上有用；下午四点墙面已经热透了再拉，效果小得多。装在玻璃内侧的百叶挡掉一部分辐射，挡不住那面墙。",
        ],
      },
      {
        heading: "花钱之前先量一量",
        paragraphs: [
          "量出风口的风温和室温，一天两次：上午中段、下午中段，每次开机至少二十分钟之后。什么温度计都行，一支便宜的厨房探针就够。",
          "健康的机器，两次读数下室温与出风的差都是 8–10 °C。如果上午十点差 9 °C、下午三点只差 5 °C，那不是机器一天里在退化 —— 是房间进来的热超过了盘管能吸收的，出风被更热的回风抬高了。",
          "如果两次都只差 4 °C，那是另一回事：故障或者盘管结毡，去「不冷」那篇，不是这一篇。",
        ],
      },
      {
        heading: "四个办法，从最便宜开始",
        paragraphs: [
          "从外面挡，不要从里面挡。外遮阳、雨棚、棚架、邻居的墙，在阳光变成房间里的热之前就拦住。这是唯一从源头下手的办法，通常也是这张单子上最便宜的。",
          "把已有的用起来：遮光窗帘，中午之前拉上，辐射负荷立刻小一截，钱早就花过了。再往上一档是玻璃贴膜，那是玻璃产品不是空调产品 —— 我们不装，也不报价。",
          "把要冷的体积减下来：关上门；房间通向走廊或楼梯间的，最热的几个小时把这处连通关掉。门开着通向热走廊，是在拿能力硬扛，买不回来。",
          "然后、也只有然后，才考虑匹数。一个按体积算 1.0 匹的房间，朝西、窗又大，换机时可能要 1.5 匹那一行 —— 安装差是 RM 360 对 RM 420，再加上管和支架。升匹数是换机那天的决定，不是一次维修。",
        ],
        table: {
          head: ["办法", "改变了什么", "花费顺序"],
          rows: [
            ["外遮阳或雨棚", "在阳光变成热之前拦住它", "最便宜，也是唯一从源头解决的"],
            ["中午前拉上遮光窗帘", "减少玻璃上的辐射负荷", "已经花过的钱"],
            ["玻璃贴膜", "减少透进来的辐射；属于玻璃产品，不是我们的", "中等 —— 由贴膜商报价"],
            ["关房门、关楼梯间", "减少要冷却的空气体积", "免费"],
            ["换机时升匹数", "按最差那一小时配，而不是按平均", "1.5 匹壁挂安装 RM 420，而不是 RM 360"],
          ],
        },
      },
      {
        heading: "不管用的办法，和人们为什么还试",
        paragraphs: [
          "设 16 °C 是最常见的一招。压缩机就一个能力；设得低只意味着它永远到不了那个数，于是永远不停机。房间没更冷，机器转更久，电费往上走。",
          "风速开到最大有一点用，因为流动的空气让皮肤蒸发更快，而且不花钱。它不降低室温 —— 这也是为什么吊扇加 25 °C，常常比空调 22 °C 加一屋死气更舒服。",
          "约化学清洗只在盘管真的结毡时有用。去年洗过、下午照样输的机器，清洗是一个 RM 160–250 的答案，回答的却是热负荷的问题，洗完房间一样热。",
        ],
      },
      {
        heading: "什么情况下值得换机器",
        paragraphs: [
          "如果房间本身热工条件差、机器又接近寿命终点，换机时的选择是一台更大的还是两台小的 —— 单间房几乎总是选大那台，因为两台在一个房间里，传感器会互相打架。",
          "如果下午的问题是整栋房子的 —— 朝西的客厅、无隔热屋顶下的楼上卧室 —— 诚实的答案可能是这栋楼就是这样，再大的匹数也变不出早上九点的下午四点。屋顶隔热和外遮阳是建筑的活，不是空调的活，我们会直说，而不是借机卖大机器。",
          "我们不会为一间「只是热」的房间报压缩机或加冷媒。上面那二十分钟的测量，就能定下您到底在谈哪件事：一个故障、一个脏盘管，还是下午比机器更大的那个房间。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Will a bigger unit fix a west-facing room?",
        answer:
          "Sometimes, and it is the last thing to try rather than the first. Shading the glass from outside removes the load at the source; uprating buys capacity to fight it. If the room needs it, the difference at installation is RM 360 against RM 420 on a wall unit at 1.0–1.5 HP against 2.0–2.5 HP.",
      },
      {
        question: "Does setting 16 °C help in the afternoon?",
        answer:
          "No. The compressor runs at one capacity regardless of the setpoint; a lower number only stops it cycling off. The room does not get colder and the machine runs longer. 24–25 °C with a fan moving air is the cheaper way to feel cool.",
      },
      {
        question: "How can I tell heat gain from a fault?",
        answer:
          "Measure the drop between room air and supply air twice in a day. 8–10 °C at both readings is a healthy machine fighting a hot room; 4 °C at both is a fault. A drop that sags only in the afternoon is heat gain.",
      },
      {
        question: "Do curtains help if I close them late?",
        answer:
          "Much less. A curtain stops radiation reaching the room, so it has to be closed before the sun lands on the glass. After that the wall is already storing heat, and closing the curtain at 4pm mostly keeps the room dark.",
      },
      {
        question: "Is solar film worth it, and do you install it?",
        answer:
          "It reduces transmitted radiation and can help a difficult room, but it is a glazing product — we neither install nor price it. Ask a film installer, and ask for the total solar energy rejection figure rather than the percentage of UV blocked.",
      },
    ],
    ms: [
      {
        question: "Adakah unit lebih besar membaiki bilik menghadap barat?",
        answer:
          "Kadangkala, dan ia perkara terakhir untuk dicuba dan bukan yang pertama. Melorek kaca dari luar menghapuskan beban pada puncanya; menaikkan kapasiti membeli kuasa untuk melawannya. Jika bilik memerlukannya, beza pada pemasangan ialah RM 360 berbanding RM 420 pada unit dinding 1.0–1.5 HP berbanding 2.0–2.5 HP.",
      },
      {
        question: "Adakah menetapkan 16 °C membantu pada waktu petang?",
        answer:
          "Tidak. Kompressor berjalan pada satu kapasiti tanpa mengira titik set; angka lebih rendah hanya menghentikannya daripada berhenti beroperasi. Bilik tidak menjadi lebih sejuk dan mesin berjalan lebih lama. 24–25 °C dengan kipas menggerakkan udara ialah cara lebih murah untuk terasa sejuk.",
      },
      {
        question: "Bagaimana saya bezakan perolehan haba daripada kerosakan?",
        answer:
          "Ukur penurunan antara udara bilik dan udara bekalan dua kali sehari. 8–10 °C pada kedua-dua bacaan ialah mesin sihat melawan bilik panas; 4 °C pada kedua-duanya ialah kerosakan. Penurunan yang merosot hanya pada waktu petang ialah perolehan haba.",
      },
      {
        question: "Adakah langsir membantu jika saya tutup lewat?",
        answer:
          "Jauh kurang. Langsir menghalang sinaran sampai ke bilik, jadi ia perlu ditutup sebelum matahari sampai ke kaca. Selepas itu dinding sudah menyimpan haba, dan menutup langsir pada 4 petang kebanyakannya hanya membuat bilik gelap.",
      },
      {
        question: "Adakah filem solar berbaloi, dan adakah anda memasangnya?",
        answer:
          "Ia mengurangkan sinaran yang masuk dan boleh membantu bilik yang sukar, tetapi ia produk kaca — kami tidak memasang dan tidak menghargakannya. Tanya pemasang filem, dan minta angka penolakan tenaga suria keseluruhan dan bukan peratusan UV yang disekat.",
      },
    ],
    zh: [
      {
        question: "换大一点的机器能解决朝西的房间吗？",
        answer:
          "有时候能，但那是最后才试的，不是第一个。从外面挡住玻璃，负荷就没了；升匹数是买能力去硬扛。真要升，安装差是壁挂 1.0–1.5 匹 RM 360 对 2.0–2.5 匹 RM 420。",
      },
      {
        question: "下午设 16 °C 有用吗？",
        answer:
          "没用。压缩机能力固定，跟设定值无关；设得低只让它不停机。房间不会更冷，机器转更久。24–25 °C 加风扇吹动空气，是更便宜地「觉得凉」的办法。",
      },
      {
        question: "怎么区分是热负荷还是故障？",
        answer:
          "一天量两次室温与出风的差。两次都 8–10 °C，是健康机器在跟热房间较劲；两次都只有 4 °C，是故障；只有下午那一量掉下去，是热负荷。",
      },
      {
        question: "窗帘晚拉还有用吗？",
        answer:
          "差很多。窗帘是挡住辐射到房间，所以要在太阳照上玻璃之前拉。之后再拉，墙已经存了热，下午四点拉窗帘主要是让房间变暗。",
      },
      {
        question: "贴膜值得吗？你们做吗？",
        answer:
          "它能减少透进来的辐射，对难搞的房间有帮助，但那是玻璃产品 —— 我们不装也不报价。找贴膜商，要问「太阳能总阻隔率」，不是紫外线阻隔百分比。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "highBill"],
    posts: ["aircond-hp-room-size-guide", "aircond-electricity-cost-malaysia", "one-big-unit-vs-two-small-units"],
  },
};

export default post;
