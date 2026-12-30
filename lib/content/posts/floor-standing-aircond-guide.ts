import type { BlogPost } from "@/lib/content/types";

/**
 * Pricing guide — the cabinet unit.
 *
 * The last published row on the price list that had no page explaining it:
 * floor-standing, 3.0–5.0 HP, RM 350 to service and RM 400 to wash.
 */
const post: BlogPost = {
  slug: "floor-standing-aircond-guide",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "The floor-standing air-cond: RM 350 to service, RM 400 to wash, and why it is not a big wall unit",
    ms: "Penghawa dingin berdiri lantai: RM 350 untuk servis, RM 400 untuk cucian, dan mengapa ia bukan unit dinding besar",
    zh: "落地式空调：保养 RM 350、清洗 RM 400 —— 以及它为什么不是「大号壁挂机」",
  },
  excerpt: {
    en: "A cabinet unit is 3.0–5.0 HP, stands on the floor, and costs roughly double a wall unit of the same size to service. The difference is the type, not the horsepower — and the filter sits exactly where the dust is.",
    ms: "Unit kabinet ialah 3.0–5.0 HP, berdiri di atas lantai, dan berharga kira-kira dua kali unit dinding yang sama saiz untuk diservis. Perbezaannya jenisnya, bukan kuasa kudanya — dan penapisnya duduk tepat di tempat habuk.",
    zh: "柜机是 3.0–5.0 匹、立在地上，同样匹数保养的价钱大约是壁挂机的两倍。差别在机型，不在匹数 —— 而滤网就装在灰尘落下的那个高度。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/floor-standing-aircond-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A tall white floor-standing cabinet air-conditioner at the corner of a Malaysian shop reception area, its top louvres open and a mat in front of the base",
      ms: "Penghawa dingin kabinet berdiri lantai putih yang tinggi di penjuru ruang penerimaan kedai Malaysia, louvre atasnya terbuka dan tikar di hadapan pangkalannya",
      zh: "马来西亚一家店铺接待区角落里的白色落地式柜机，上方出风板打开，底座前面铺着地垫",
    },
  },
  body: {
    en: [
      {
        heading: "What the machine actually is",
        paragraphs: [
          "A floor-standing unit — a cabinet, a floor-stander, the tall white box in the corner of a shop or a hall — is a split indoor unit shaped like a wardrobe. The compressor is outside as usual; the indoor half stands on the floor, roughly 1.7 to 1.9 metres tall, takes air in at the bottom front and blows it out at the top.",
          "In our price list it appears in one band only, 3.0–5.0 HP, because that is what the type is for: spaces too large for a wall unit, with no ceiling void for a cassette, or with a ceiling too high for a wall unit's throw.",
          "You will see them in shop receptions, small halls, clinics, server rooms, restaurants and the occasional long living room. They are not a domestic default in Malaysia — a wall unit or a cassette is — but where a building has a solid ceiling and a big volume, a cabinet is often the only sensible machine.",
        ],
      },
      {
        heading: "The rows, and why they are double a wall unit",
        paragraphs: [
          "The published rows are RM 350 for a basic service and RM 400 for a chemical wash, both fixed, for a 3.0–5.0 HP cabinet. Compare that with RM 170 and RM 250 for a 3.0–3.5 HP wall unit — the same horsepower, twice the price.",
          "The reason is not the capacity. It is the panel count, the height and the containment. A cabinet has more to remove, its coil sits behind a taller front panel, the fan barrel is at shoulder height rather than above a bed, and a wash has to be done with water inside a room where nobody planned for a floor drain.",
          "An overhaul has no fixed row at all — it is quoted after inspection, and that is honest rather than evasive: the difference between a cabinet that needs its coil cleaned and one that needs its barrel and drain pan out is hours of work, and quoting it blind would be a guess dressed as a price.",
        ],
        table: {
          head: ["Unit", "Where it fits", "Basic service", "Chemical wash", "Filter access"],
          rows: [
            ["Wall-mounted 3.0–3.5 HP", "Bedrooms, offices, normal ceilings", "RM 170", "RM 250", "Lift the front flap, standing on a chair"],
            ["Ceiling cassette 3.0–3.5 HP", "Shops and offices with a ceiling void", "RM 230", "RM 270", "Four clips, on a ladder"],
            ["Ceiling cassette 5.0–6.0 HP", "Halls and large open floors", "RM 340", "RM 370", "Four clips, on a taller ladder"],
            ["Floor standing 3.0–5.0 HP", "Solid ceilings, high volumes, glass fronts", "RM 350", "RM 400", "Bottom front grille, at floor level"],
          ],
        },
      },
      {
        heading: "The filter sits where the dust lands",
        paragraphs: [
          "A cabinet takes its return air in at the bottom, which means its filter is the lowest filter in the building — often 20 cm off the floor, behind a grille that stock, display units and a floor mat all sit in front of.",
          "That combination is why the type has a specific failure: the filter clogs faster than a wall unit's, it is the one nobody remembers, and the machine then starves for air at the bottom while blowing warm air at head height. In a shop, the same grille is where a broom pushes dust and where a cardboard box gets stacked for six months.",
          "The cadence that works is a filter rinse every two weeks in a shop and monthly in a home, because the filter is doing more work than its size suggests. It is a two-minute job and it is the whole difference between a cabinet that lasts and one that eats compressors.",
        ],
      },
      {
        heading: "What fails on a cabinet, in order",
        paragraphs: [
          "First the drain pan, which is deep and low and collects everything that falls past the filter. A pan that has silted up smells, then overflows, and a cabinet overflowing onto a tiled floor is a slip hazard rather than a stained ceiling.",
          "Second the blower barrel, which is a long, heavy wheel at the top of the machine. It loads with dust, goes out of balance, and is heard as a rumble at low speed. Cleaning it properly means opening the top of the cabinet, which is most of why a wash is RM 400 rather than RM 250.",
          "Third the coil, which is large and faces the room — accessible, which is good, and hard to wet without making a mess, which is why a cabinet wash is booked with a floor sheet and a plan for where the water goes.",
        ],
      },
      {
        heading: "Cabinet, cassette or two wall units",
        paragraphs: [
          "Choose a cabinet when the ceiling is solid or too high for a wall unit, when the space is glazed and a wall unit would blow on a display, or when the volume is beyond what a 3.5 HP wall split can do and there is no void for a cassette.",
          "Choose a cassette when there is a ceiling void and the room is wide — the throw is better across a shop floor and the unit is out of the way. Choose two wall units when the space is really two spaces, because one cabinet serving two halves of a room through a doorway is a compromise nobody enjoys.",
          "What we do not do: window units, and ducted, concealed, VRV or VRF systems. There is no published row for those because they are not work we take, and a cabinet is the biggest single-phase machine we will quote.",
        ],
      },
      {
        heading: "What to send for a firm price",
        paragraphs: [
          "A photograph of the rating plate, the number of cabinets, and whether the machine is in a shop that trades during the visit. A cabinet sits in a busy room, so the useful question is not only what is wrong but when the room can be given up for an hour and a half.",
          "Also say whether there is a floor drain or a nearby bathroom, because a wash on a tiled shop floor is easy and a wash in a carpeted office is a different job with sheets and a wet vacuum. That single fact moves the price more than the machine's condition does.",
          "The published rows are RM 350 and RM 400. Anything beyond them — an overhaul, a part, a relocation — is quoted after we have seen the machine, and we will say which of those it is before any work starts.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa sebenarnya mesin itu",
        paragraphs: [
          "Unit berdiri lantai — kabinet, floor-stander, kotak putih tinggi di penjuru kedai atau dewan — ialah unit dalaman split yang berbentuk almari. Kompressornya di luar seperti biasa; separuh dalamannya berdiri di atas lantai, kira-kira 1.7 hingga 1.9 meter tinggi, mengambil udara di bahagian bawah depan dan meniupnya keluar di bahagian atas.",
          "Dalam senarai harga kami ia muncul dalam satu jalur sahaja, 3.0–5.0 HP, kerana itulah tujuan jenis ini: ruang terlalu besar untuk unit dinding, tiada rongga siling untuk cassette, atau siling terlalu tinggi untuk tiupan unit dinding.",
          "Anda akan melihatnya di ruang penerimaan kedai, dewan kecil, klinik, bilik pelayan, restoran dan sesekali ruang tamu yang panjang. Ia bukan pilihan lalai domestik di Malaysia — unit dinding atau cassette ialah pilihan itu — tetapi apabila sesebuah bangunan bersiling pepejal dan berisi padu besar, kabinet sering satu-satunya mesin yang masuk akal.",
        ],
      },
      {
        heading: "Baris harganya, dan mengapa dua kali unit dinding",
        paragraphs: [
          "Baris terbitan ialah RM 350 untuk servis asas dan RM 400 untuk cucian kimia, kedua-duanya tetap, untuk kabinet 3.0–5.0 HP. Bandingkan dengan RM 170 dan RM 250 untuk unit dinding 3.0–3.5 HP — kuasa kuda yang sama, dua kali harga.",
          "Sebabnya bukan kapasiti. Ia bilangan panel, ketinggian dan pengurungan. Kabinet ada lebih banyak untuk ditanggalkan, gegelungnya di belakang panel depan yang lebih tinggi, tong kipasnya pada ketinggian bahu dan bukan di atas katil, dan cucian mesti dilakukan dengan air di dalam bilik yang tiada siapa merancang untuk lantai berlongkang.",
          "Baik pulih tiada baris tetap langsung — ia disebut harga selepas pemeriksaan, dan itu jujur dan bukan mengelak: perbezaan antara kabinet yang perlu gegelungnya dicuci dan yang perlu tong dan dulang salirannya dikeluarkan ialah berjam-jam kerja, dan menyebut harga tanpa melihat ialah tekaan yang berpakaian harga.",
        ],
        table: {
          head: ["Unit", "Di mana ia sesuai", "Servis asas", "Cucian kimia", "Akses penapis"],
          rows: [
            ["Dinding 3.0–3.5 HP", "Bilik tidur, pejabat, siling biasa", "RM 170", "RM 250", "Angkat flap depan, berdiri di atas kerusi"],
            ["Cassette siling 3.0–3.5 HP", "Kedai dan pejabat dengan rongga siling", "RM 230", "RM 270", "Empat klip, di atas tangga"],
            ["Cassette siling 5.0–6.0 HP", "Dewan dan lantai terbuka besar", "RM 340", "RM 370", "Empat klip, di atas tangga lebih tinggi"],
            ["Berdiri lantai 3.0–5.0 HP", "Siling pepejal, isi padu tinggi, muka kaca", "RM 350", "RM 400", "Grill bawah depan, pada paras lantai"],
          ],
        },
      },
      {
        heading: "Penapis duduk di tempat habuk mendarat",
        paragraphs: [
          "Kabinet mengambil udara masuk di bahagian bawah, bermakna penapisnya penapis paling rendah dalam bangunan — sering 20 cm dari lantai, di belakang grill yang di hadapannya ada stok, unit pameran dan tikar lantai.",
          "Gabungan itu sebabnya jenis ini ada kegagalan khusus: penapisnya tersumbat lebih cepat daripada penapis unit dinding, ia yang tiada siapa ingat, dan mesin kemudian kelaparan udara di bawah sambil meniup udara hangat pada ketinggian kepala. Di kedai, grill yang sama ialah tempat penyapu menolak habuk dan tempat kotak kadbod disimpan enam bulan.",
          "Irama yang berkesan ialah bilasan penapis setiap dua minggu di kedai dan bulanan di rumah, kerana penapis itu melakukan kerja lebih daripada saiznya. Ia kerja dua minit dan ia seluruh perbezaan antara kabinet yang bertahan dan yang memakan kompressor.",
        ],
      },
      {
        heading: "Apa yang gagal pada kabinet, mengikut urutan",
        paragraphs: [
          "Pertama dulang saliran, yang dalam dan rendah serta mengumpul segala yang jatuh melepasi penapis. Dulang yang termendap berbau, kemudian melimpah, dan kabinet yang melimpah ke lantai berjubin ialah bahaya tergelincir dan bukan kesan pada siling.",
          "Kedua tong blower, iaitu roda panjang dan berat di bahagian atas mesin. Ia dimuatkan habuk, hilang keseimbangan, dan kedengaran sebagai gemuruh pada kelajuan rendah. Membersihkannya dengan betul bermakna membuka bahagian atas kabinet, dan itulah sebahagian besar sebab cucian RM 400 dan bukan RM 250.",
          "Ketiga gegelung, yang besar dan menghadap bilik — mudah dicapai, yang bagus, dan sukar dibasahi tanpa kekecohan, sebab itulah cucian kabinet ditempah dengan kain lantai dan rancangan ke mana air pergi.",
        ],
      },
      {
        heading: "Kabinet, cassette atau dua unit dinding",
        paragraphs: [
          "Pilih kabinet apabila siling pepejal atau terlalu tinggi untuk unit dinding, apabila ruang berkaca dan unit dinding akan meniup pameran, atau apabila isi padunya melebihi kemampuan split dinding 3.5 HP dan tiada rongga untuk cassette.",
          "Pilih cassette apabila ada rongga siling dan biliknya lebar — tiupannya lebih baik merentasi lantai kedai dan unitnya tidak menghalang. Pilih dua unit dinding apabila ruang itu sebenarnya dua ruang, kerana satu kabinet yang melayani dua separuh bilik melalui pintu ialah kompromi yang tiada siapa nikmati.",
          "Apa yang kami tidak lakukan: unit tingkap, dan sistem ducted, tersembunyi, VRV atau VRF. Tiada baris terbitan untuk itu kerana ia bukan kerja yang kami ambil, dan kabinet ialah mesin fasa tunggal terbesar yang kami sebut harga.",
        ],
      },
      {
        heading: "Apa perlu dihantar untuk harga muktamad",
        paragraphs: [
          "Gambar plat penilaian, bilangan kabinet, dan sama ada mesin itu di kedai yang beroperasi semasa lawatan. Kabinet duduk di bilik yang sibuk, jadi soalan berguna bukan hanya apa yang rosak tetapi bila bilik itu boleh dikosongkan selama satu setengah jam.",
          "Sebut juga sama ada ada longkang lantai atau bilik mandi berdekatan, kerana cucian di lantai kedai berjubin itu mudah dan cucian di pejabat berkarpet ialah kerja berbeza dengan kain dan vakum basah. Satu fakta itu menggerakkan harga lebih daripada keadaan mesin.",
          "Baris terbitan ialah RM 350 dan RM 400. Apa-apa melebihi itu — baik pulih, bahagian, penempatan semula — disebut harga selepas kami melihat mesin, dan kami akan kata yang mana satu sebelum apa-apa kerja bermula.",
        ],
      },
    ],
    zh: [
      {
        heading: "这台机器到底是什么",
        paragraphs: [
          "落地机 —— 柜机、floor-stander、店里或者礼堂角落里那个白色高柜 —— 是一台做成衣柜形状的分体室内机。压缩机照旧在外面；室内那一半立在地上，大约 1.7 到 1.9 米高，从前下方进风、从顶部出风。",
          "在我们的价目上它只出现在一档：3.0–5.0 匹。这正是这个机型的用途 —— 房间大到壁挂机管不了、又没有吊顶可以做天花机、或者层高太高壁挂机的射程够不着。",
          "您会在店铺接待处、小礼堂、诊所、机房、餐厅，偶尔在狭长的客厅里见到它。在马来西亚它不是家用默认选项（那是壁挂机和天花机），但当一栋楼是实心天花加大空间，柜机往往是唯一说得通的机器。",
        ],
      },
      {
        heading: "价目上的两行，为什么是壁挂机的两倍",
        paragraphs: [
          "公布价是：基本保养 RM 350、化学清洗 RM 400，都是定价，适用 3.0–5.0 匹柜机。对比 3.0–3.5 匹壁挂机的 RM 170 和 RM 250 —— 同样匹数，两倍价钱。",
          "原因不在制冷量，在面板数量、高度和「把水围住」。柜机要拆的件更多；盘管在高得多的前面板后面；风筒在肩膀高度，而不是床的上方；而清洗要在一个人家从来没规划过地漏的房间里用水干活。",
          "大修根本没有固定价 —— 看了现场才报。这不是回避：一台只需要洗盘管的柜机，和一台要把风筒加接水盘拆出来的柜机，差的是好几个钟头；不看就报，是把猜测穿上价格的外衣。",
        ],
        table: {
          head: ["机型", "适合哪里", "基本保养", "化学清洗", "滤网怎么够"],
          rows: [
            ["壁挂 3.0–3.5 匹", "卧室、办公室、正常层高", "RM 170", "RM 250", "掀前面板，站椅子上"],
            ["天花机 3.0–3.5 匹", "有吊顶的店面和办公室", "RM 230", "RM 270", "四个卡扣，上梯子"],
            ["天花机 5.0–6.0 匹", "礼堂和大开间", "RM 340", "RM 370", "四个卡扣，更高梯子"],
            ["落地 3.0–5.0 匹", "实心天花、大空间、玻璃立面", "RM 350", "RM 400", "前下方格栅，在地面高度"],
          ],
        },
      },
      {
        heading: "滤网装在灰尘落下来的那个高度",
        paragraphs: [
          "柜机从底部回风，所以它的滤网是整栋楼里位置最低的滤网 —— 常常离地 20 cm，在货品、展示柜和一块地垫都挡着的格栅后面。",
          "这个组合就是这个机型特有的失效：滤网堵得比壁挂机快，而它正是没人想得起来的那一张；机器于是在底部缺氧，却在头部高度吹着温风。店里的同一个格栅，还是扫帚把灰推过去、纸箱一放就是半年的地方。",
          "行得通的节奏是店里每两周冲一次、家里每月一次 —— 因为这张滤网干的活比它的面积多。两分钟的活，却是「柜机能活」和「柜机吃压缩机」之间的全部差别。",
        ],
      },
      {
        heading: "柜机上会坏的东西，按顺序",
        paragraphs: [
          "第一是接水盘：又深又低，凡是从滤网漏过去的都积在里面。淤住的盘先臭、再溢；柜机溢在瓷砖地上，不是天花水印，是滑倒风险。",
          "第二是风筒：又长又重，在机器上部。积灰后动平衡跑了，低速时听起来是闷响。要真正洗干净得拆开柜体上部 —— 这基本就是「清洗 RM 400 而不是 RM 250」的理由。",
          "第三是盘管：大、正对房间，好够得着（这是好事），也很难在不弄得一团糟的前提下弄湿 —— 所以柜机清洗要带着地布去，还得先想好水流到哪儿。",
        ],
      },
      {
        heading: "柜机、天花机，还是两台壁挂",
        paragraphs: [
          "天花板是实心的、或者高到壁挂机够不着；空间是玻璃立面、壁挂机会吹到展品；或者体积超过 3.5 匹壁挂和没有吊顶可做天花机的时候 —— 选柜机。",
          "有吊顶、房间又宽的时候选天花机：射程在店面地坪上更好，机器也不碍事。空间其实是两个空间的时候，选两台壁挂 —— 一台柜机隔着一道门给两个半边服务，是没人会喜欢的折中。",
          "我们不做的是：窗机，以及风管机、暗装、VRV、VRF。价目上没有那些行，因为那不是我们接的活；柜机是我们会报价的最大的单相机型。",
        ],
      },
      {
        heading: "要一个确定价，发什么",
        paragraphs: [
          "铭牌照片、柜机台数、以及机器所在的店在您上门时是否营业。柜机待在一间忙的房间里，所以有用的问题不只是「哪儿坏了」，还有「这间房什么时候能让出来一个半小时」。",
          "还要说有没有地漏或者附近的卫生间：在瓷砖店面地上洗是一个活，在铺地毯的办公室洗是另一个活，要地布、要吸水机。这一个事实对价格的影响，比机器的状况更大。",
          "公布价是 RM 350 和 RM 400。超出的部分 —— 大修、零件、移机 —— 都是看过机器之后报价，而且我们会事前说清是哪一种。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why does a floor-standing unit cost RM 350 when a 3.5 HP wall unit is RM 170?",
        answer:
          "The type, not the horsepower. A cabinet has more panels, a taller body, a blower barrel at shoulder height, a deep drain pan, and a wash that has to be contained in a room with no floor drain.",
      },
      {
        question: "Is there a fixed price for a floor-standing overhaul?",
        answer:
          "No — it is quoted after inspection. The difference between a coil clean and a full strip-down is hours of work, and a blind figure would be a guess dressed up as a price.",
      },
      {
        question: "How often should the filter be cleaned?",
        answer:
          "Every two weeks in a shop and monthly at home. The filter is at floor level, where dust, stock and floor mats collect, so it clogs faster than a wall unit's.",
      },
      {
        question: "Can a floor-standing unit go in a normal living room?",
        answer:
          "It can, if the room is large and long, but a wall unit or cassette is usually cheaper to run and cheaper to service. The cabinet earns its place in solid-ceiling, high-volume spaces.",
      },
      {
        question: "Do you service window units or ducted systems?",
        answer:
          "No. Window units, ducted and concealed systems, and VRV or VRF are not work we take, and there is no published row for them. A floor-standing cabinet is the largest single-phase machine we quote.",
      },
    ],
    ms: [
      {
        question: "Mengapa unit berdiri lantai RM 350 sedangkan unit dinding 3.5 HP RM 170?",
        answer:
          "Jenisnya, bukan kuasa kudanya. Kabinet ada lebih banyak panel, badan lebih tinggi, tong blower pada ketinggian bahu, dulang saliran yang dalam, dan cucian yang mesti diurungkan dalam bilik tanpa longkang lantai.",
      },
      {
        question: "Adakah harga tetap untuk baik pulih unit berdiri lantai?",
        answer:
          "Tiada — ia disebut harga selepas pemeriksaan. Perbezaan antara cucian gegelung dan pembongkaran penuh ialah berjam-jam kerja, dan angka buta ialah tekaan yang berpakaian harga.",
      },
      {
        question: "Berapa kerap penapis perlu dicuci?",
        answer:
          "Setiap dua minggu di kedai dan bulanan di rumah. Penapis itu pada paras lantai, tempat habuk, stok dan tikar berkumpul, jadi ia tersumbat lebih cepat daripada penapis unit dinding.",
      },
      {
        question: "Bolehkah unit berdiri lantai diletakkan di ruang tamu biasa?",
        answer:
          "Boleh, jika biliknya besar dan panjang, tetapi unit dinding atau cassette biasanya lebih murah untuk dijalankan dan lebih murah untuk diservis. Kabinet wajar di ruang siling pepejal dan berisi padu besar.",
      },
      {
        question: "Adakah anda menyervis unit tingkap atau sistem ducted?",
        answer:
          "Tidak. Unit tingkap, sistem ducted dan tersembunyi, serta VRV atau VRF bukan kerja yang kami ambil, dan tiada baris terbitan untuknya. Kabinet berdiri lantai ialah mesin fasa tunggal terbesar yang kami sebut harga.",
      },
    ],
    zh: [
      {
        question: "3.5 匹壁挂是 RM 170，落地机为什么要 RM 350？",
        answer:
          "是机型，不是匹数。柜机要拆的件更多、机身更高、风筒在肩膀高度、接水盘更深，而且清洗的水必须在一个没有地漏的房间里围住。",
      },
      {
        question: "落地机大修有固定价吗？",
        answer:
          "没有 —— 看了现场才报。只洗盘管和整机拆开，差的是好几个钟头；不看就报，是把猜测穿上价格的外衣。",
      },
      {
        question: "滤网多久洗一次？",
        answer:
          "店里每两周、家里每月。滤网在地面高度 —— 灰尘、货品、地垫都在那儿 —— 所以比壁挂机的滤网堵得快。",
      },
      {
        question: "普通客厅能装落地机吗？",
        answer:
          "房间又大又长的话可以，但壁挂机或者天花机通常更省电、保养也更便宜。柜机的价值在实心天花、大空间那些地方。",
      },
      {
        question: "你们修窗机或者风管机吗？",
        answer:
          "不修。窗机、风管机和暗装系统、VRV/VRF 都不是我们接的活，价目上也没有这些行。落地柜机是我们会报价的最大单相机型。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["badSmell", "weakAirflow"],
    posts: ["aircond-service-price-malaysia-2026", "ceiling-cassette-aircond-price-guide", "commercial-vs-residential-aircond-service"],
  },
};

export default post;
