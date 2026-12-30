import type { BlogPost } from "@/lib/content/types";

/**
 * Price guide — what it costs to stop a leak, by cause.
 *
 * Four different leaks come in through the same phone call, and they range from
 * a row inside a normal service to a pump replacement plus a drain that has to
 * be re-routed. The rows are published; the cause is not, which is what the
 * RM 120 buys.
 */
const post: BlogPost = {
  slug: "aircond-water-leak-repair-cost",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "What it costs to stop an air-cond leak, by the four things that cause it",
    ms: "Berapa kos menghentikan kebocoran aircond, mengikut empat puncanya",
    zh: "止住空调漏水要多少钱：按四种成因分别算",
  },
  excerpt: {
    en: "A blocked drain is a row inside a service at RM 120–230. A failed pump is RM 350–550. A leaking coil starts at RM 180 plus a RM 120 detection. Same complaint, four very different invoices.",
    ms: "Saliran tersumbat ialah baris dalam servis pada RM 120–230. Pam rosak RM 350–550. Gegelung bocor bermula RM 180 ditambah pengesanan RM 120. Aduan sama, empat invois yang sangat berbeza.",
    zh: "排水堵，是 RM 120–230 保养里的一行。泵坏了，RM 350–550。盘管漏，RM 180 起，另加 RM 120 检测。同一句投诉，四张差很远的发票。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-water-leak-repair-cost.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall-mounted air-cond dripping into a plastic container on the floor, with a damp patch spreading on the wall beside it",
      ms: "Unit aircond dinding menitis ke dalam bekas plastik di lantai, dengan kesan lembap merebak di dinding sebelahnya",
      zh: "壁挂空调的水滴进地上的塑料盆，旁边墙面有洇开的水痕",
    },
  },
  body: {
    en: [
      {
        heading: "One complaint, four invoices",
        paragraphs: [
          "\"It is dripping\" covers four faults that cost between RM 120 and about RM 650, and the range is not a sales tactic — it is four different jobs with four different parts.",
          "A blocked drain is the drain line, and clearing it is part of a normal service: RM 120–170 for a wall unit, RM 160–230 for a cassette. A failed drain pump is a part, at RM 350–550 to replace. A leaking coil is a copper repair from RM 180, plus RM 120 to find it first. And water running down a wall from a route inside the wall is not an air-cond repair at all.",
          "Which one you have decides the invoice, and the only honest way to know is to look. That is what the diagnostic visit is for, and it is absorbed into the repair when the repair happens on the same visit.",
        ],
      },
      {
        heading: "The leak that is a service, not a repair",
        paragraphs: [
          "Most dripping is a blocked or partly blocked drain line: dust and biofilm build up in the pan or the pipe, water backs up, and it finds the easiest way out — past the pan lip, down the wall, or through a ceiling tile under a cassette.",
          "Clearing it is not a separate line on our list because it is part of the service: the drain flush is one of the things a normal service covers, at RM 120 at 1.0–1.5 HP, RM 140 at 2.0–2.5 HP and RM 170 at 3.0–3.5 HP for a wall unit, and RM 160–230 for a cassette.",
          "If the unit is also due a wash, the wash is the better buy — RM 160–250 for a wall unit — because the drain treatment is part of it and the coil gets cleaned at the same time. What we will not do is charge a service fee for clearing a drain and then tell you the same drain needs a wash next month.",
        ],
      },
      {
        heading: "The leak that is a part",
        paragraphs: [
          "A cassette pan sits above the ceiling board, so the water has to be lifted by a pump. When the pump stops, the pan fills and the water goes through the tile. Replacement is RM 350–550, and if a gravity route is possible it is worth asking whether the pump should be there at all.",
          "A wall unit normally drains by gravity, which is why a wall-unit leak is usually a blocked pipe rather than a part. The exceptions are a unit installed below the drain outlet, or one where the pipe was run with a dip in it — both are installation problems that show up as a leak a year later.",
          "If the pump has to be added rather than replaced, that is RM 400 to install, on top of whatever has to happen to the drain route. We quote that after seeing the void, not on the phone.",
        ],
      },
      {
        heading: "The leak that is a coil",
        paragraphs: [
          "A coil leak usually announces itself as ice first. The unit freezes, the ice melts, and the water appears a day later in a place nobody connects to the air-cond. Refrigerant leak detection is RM 120, and the repair is a copper repair from RM 180 for a minor accessible leak and from RM 300 for a major one.",
          "After a leak repair the system has to be charged again: R32 and R410A are RM 3 per PSI, R22 is RM 2.50 per PSI. That is a second line on the invoice, and it is the one people forget when they budget for the repair.",
          "This is also the case where a wash is the wrong purchase. Washing a system that is short of refrigerant makes it clean and still not cold, and the second visit is the one that finds the leak.",
        ],
        table: {
          head: ["What you see", "Most likely cause", "The rows", "Likely total"],
          rows: [
            ["Dripping from the indoor unit, cooling still works", "Blocked drain", "Normal service RM 120–170 wall, RM 160–230 cassette", "RM 120–230"],
            ["Water through a ceiling tile under a cassette", "Failed drain pump", "Pump replacement RM 350–550", "RM 350–550"],
            ["No pump fitted, condensate has nowhere to go", "Drain route", "Pump installation RM 400", "RM 400 plus any pipe work"],
            ["Ice on the coil, water later, poor cooling", "Refrigerant leak", "Detection RM 120, copper repair from RM 180, gas RM 3/PSI", "RM 300–600 typical"],
            ["Water down a wall from inside the wall", "Pipe inside the wall", "Not work we price — needs a route change", "Quoted after inspection"],
            ["Dripping and the room smells musty", "Blocked drain plus mould", "Chemical wash RM 160–250 wall, RM 190–270 cassette", "RM 160–270"],
          ],
        },
      },
      {
        heading: "What is not on our list, and why we say so",
        paragraphs: [
          "Ceiling repair, plaster patching and painting are not air-cond work and are not in our price list. If a cassette has stained a tile, stopping the water is our job and replacing the tile is not.",
          "Chasing a pipe out of a wall, re-routing a drain through a bathroom, or making a new penetration through a structural wall are building works. We will tell you what the air-cond needs; the hole is somebody else's trade, and pricing it from a van would be a guess.",
          "Ducted and concealed systems are also outside what we take, which matters here because a leak in a concealed route is the kind of call that starts with \"the ceiling is wet and I do not know where the unit is\". We can tell you whether the unit itself is the cause; we do not open ceilings.",
        ],
      },
      {
        heading: "How to avoid paying twice",
        paragraphs: [
          "Stop running it. A unit that is dripping because the pan is full will keep dripping, and a unit that is iced because the charge is low will keep icing. Switching it off at the isolator costs nothing and stops the damage spreading.",
          "Put a container under it and take a photograph of where the water is coming from — the pan lip, the wall, the ceiling tile, the pipe joint. That photograph is often enough to tell which of the four causes it is before anybody arrives.",
          "Do not let anyone clear the drain and leave without testing it. The test is a litre of water poured into the pan and timed; if it takes more than a minute to leave, the line is still narrowing and the leak comes back in a fortnight.",
          "And if the same drain blocks twice in a year, ask why. A drain that blocks repeatedly is usually a pipe with a dip in it, a pan with a biofilm problem, or a fall that was never there — and the fix is the route, not another flush.",
        ],
      },
    ],
    ms: [
      {
        heading: "Satu aduan, empat invois",
        paragraphs: [
          "\"Ia menitis\" meliputi empat kerosakan yang berharga antara RM 120 dan kira-kira RM 650, dan julat itu bukan taktik jualan — ia empat kerja berbeza dengan empat bahagian berbeza.",
          "Saliran tersumbat ialah paip saliran, dan membersihkannya sebahagian daripada servis biasa: RM 120–170 untuk unit dinding, RM 160–230 untuk cassette. Pam saliran rosak ialah bahagian, RM 350–550 untuk diganti. Gegelung bocor ialah pembaikan tembaga dari RM 180, ditambah RM 120 untuk mencarinya dahulu. Dan air mengalir di dinding daripada laluan dalam dinding bukan pembaikan aircond sama sekali.",
          "Yang mana satu menentukan invois, dan satu-satunya cara jujur untuk tahu ialah melihat. Itulah tujuan lawatan diagnostik, dan ia diserap ke pembaikan apabila pembaikan berlaku pada lawatan yang sama.",
        ],
      },
      {
        heading: "Kebocoran yang merupakan servis, bukan pembaikan",
        paragraphs: [
          "Kebanyakan titisan ialah saliran tersumbat atau separuh tersumbat: habuk dan biofilem terkumpul dalam dulang atau paip, air bertakung, dan ia mencari jalan keluar termudah — melepasi bibir dulang, turun ke dinding, atau menembusi papan siling di bawah cassette.",
          "Membersihkannya bukan baris berasingan dalam senarai kami kerana ia sebahagian daripada servis: bilasan saliran ialah salah satu perkara yang diliputi servis biasa, pada RM 120 di 1.0–1.5 HP, RM 140 di 2.0–2.5 HP dan RM 170 di 3.0–3.5 HP untuk unit dinding, dan RM 160–230 untuk cassette.",
          "Jika unit juga perlu dicuci, cucian ialah pembelian yang lebih baik — RM 160–250 untuk unit dinding — kerana rawatan saliran sebahagian daripadanya dan gegelung dicuci pada masa yang sama. Apa yang kami tidak akan buat ialah mengenakan bayaran servis untuk membersihkan saliran dan kemudian memberitahu saliran yang sama perlu dicuci bulan depan.",
        ],
      },
      {
        heading: "Kebocoran yang merupakan bahagian",
        paragraphs: [
          "Dulang cassette berada di atas papan siling, jadi air perlu diangkat oleh pam. Apabila pam berhenti, dulang penuh dan air menembusi papan. Penggantian RM 350–550, dan jika laluan graviti mungkin, wajar ditanya sama ada pam patut ada di situ.",
          "Unit dinding biasanya mengalir secara graviti, sebab itulah kebocoran unit dinding selalunya paip tersumbat dan bukan bahagian. Pengecualiannya ialah unit yang dipasang di bawah alur keluar saliran, atau yang paipnya dipasang dengan lekuk — kedua-duanya masalah pemasangan yang muncul sebagai kebocoran setahun kemudian.",
          "Jika pam perlu ditambah dan bukan diganti, itu RM 400 untuk dipasang, di atas apa sahaja yang perlu dibuat pada laluan saliran. Kami menyebutnya selepas melihat ruang, bukan di telefon.",
        ],
      },
      {
        heading: "Kebocoran yang merupakan gegelung",
        paragraphs: [
          "Kebocoran gegelung biasanya mengumumkan dirinya sebagai ais dahulu. Unit membeku, ais cair, dan air muncul sehari kemudian di tempat yang tiada siapa kaitkan dengan aircond. Pengesanan kebocoran refrigeran RM 120, dan pembaikannya ialah pembaikan tembaga dari RM 180 untuk kebocoran kecil yang boleh dicapai dan dari RM 300 untuk yang besar.",
          "Selepas pembaikan kebocoran, sistem perlu dicas semula: R32 dan R410A ialah RM 3 per PSI, R22 ialah RM 2.50 per PSI. Itu baris kedua pada invois, dan itulah yang orang lupa ketika menganggarkan pembaikan.",
          "Ini juga kes di mana cucian ialah pembelian yang salah. Mencuci sistem yang kekurangan refrigeran menjadikannya bersih dan masih tidak sejuk, dan lawatan kedua yang menemui kebocoran.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Punca paling mungkin", "Baris-barisnya", "Jumlah lazim"],
          rows: [
            ["Menitis dari unit dalaman, penyejukan masih berfungsi", "Saliran tersumbat", "Servis biasa RM 120–170 dinding, RM 160–230 cassette", "RM 120–230"],
            ["Air menembusi papan siling di bawah cassette", "Pam saliran rosak", "Penggantian pam RM 350–550", "RM 350–550"],
            ["Tiada pam dipasang, kondensat tiada tempat pergi", "Laluan saliran", "Pemasangan pam RM 400", "RM 400 tambah kerja paip"],
            ["Ais pada gegelung, air kemudian, penyejukan lemah", "Kebocoran refrigeran", "Pengesanan RM 120, pembaikan tembaga dari RM 180, gas RM 3/PSI", "RM 300–600 lazim"],
            ["Air turun di dinding dari dalam dinding", "Paip dalam dinding", "Bukan kerja yang kami letak harga — perlu ubah laluan", "Disebut selepas pemeriksaan"],
            ["Menitis dan bilik berbau hapak", "Saliran tersumbat ditambah kulat", "Cucian kimia RM 160–250 dinding, RM 190–270 cassette", "RM 160–270"],
          ],
        },
      },
      {
        heading: "Apa yang tiada dalam senarai kami, dan sebab kami menyatakannya",
        paragraphs: [
          "Pembaikan siling, tampalan plaster dan mengecat bukan kerja aircond dan tiada dalam senarai harga kami. Jika cassette telah mengotorkan papan siling, menghentikan air ialah kerja kami dan mengganti papan bukan.",
          "Mengorek paip keluar dari dinding, mengubah laluan saliran melalui bilik mandi, atau membuat penembusan baharu melalui dinding struktur ialah kerja bangunan. Kami akan memberitahu apa yang aircond perlukan; lubangnya ialah perdagangan orang lain, dan meletakkan harganya dari van ialah tekaan.",
          "Sistem ducted dan tersembunyi juga di luar apa yang kami ambil, dan itu penting di sini kerana kebocoran pada laluan tersembunyi ialah panggilan yang bermula dengan \"siling basah dan saya tidak tahu di mana unitnya\". Kami boleh memberitahu sama ada unit itu puncanya; kami tidak membuka siling.",
        ],
      },
      {
        heading: "Cara mengelak membayar dua kali",
        paragraphs: [
          "Hentikan penggunaannya. Unit yang menitis kerana dulang penuh akan terus menitis, dan unit yang membeku kerana cas rendah akan terus membeku. Mematikannya pada isolator tidak berharga apa-apa dan menghentikan kerosakan merebak.",
          "Letakkan bekas di bawahnya dan ambil gambar dari mana air datang — bibir dulang, dinding, papan siling, sambungan paip. Gambar itu selalunya cukup untuk memberitahu yang mana satu daripada empat punca sebelum sesiapa tiba.",
          "Jangan biarkan sesiapa membersihkan saliran dan pergi tanpa mengujinya. Ujiannya ialah satu liter air dituang ke dalam dulang dan dimasa; jika ia mengambil lebih seminit untuk keluar, laluan masih mengecil dan kebocoran kembali dalam dua minggu.",
          "Dan jika saliran yang sama tersumbat dua kali setahun, tanya mengapa. Saliran yang tersumbat berulang biasanya paip yang berlekuk, dulang yang bermasalah biofilem, atau kecondongan yang tidak pernah ada — dan penyelesaiannya ialah laluan, bukan bilasan lagi.",
        ],
      },
    ],
    zh: [
      {
        heading: "一句投诉，四张发票",
        paragraphs: [
          "「它在滴水」涵盖四种故障，价格从 RM 120 到大约 RM 650 —— 这个跨度不是话术，而是四件不同的活、四种不同的零件。",
          "排水堵，是排水管的事，疏通包含在普通保养里：壁挂机 RM 120–170、天花机 RM 160–230。排水泵坏了，那是换零件，RM 350–550。盘管漏，是 RM 180 起的铜管维修，外加 RM 120 先把它找出来。而水从墙里的管路往下流，根本就不是空调维修。",
          "是哪一种，决定发票；而唯一诚实的判断方式是去看。这就是检查上门的用途 —— 当天修好，这笔费用就并进维修费。",
        ],
      },
      {
        heading: "那种「其实是保养」的漏水",
        paragraphs: [
          "大多数滴水，是排水管堵了或半堵：灰尘和生物膜积在接水盘或管子里，水漫起来，找最容易的出口 —— 越过盘沿、顺墙流、或者穿过天花机下面的天花板。",
          "疏通在我们价目里不是单独一行，因为它是保养的一部分：普通保养就包括冲排水，壁挂机 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 140、3.0–3.5 匹 RM 170，天花机 RM 160–230。",
          "如果机器也到了该洗的时候，清洗更划算 —— 壁挂机 RM 160–250 —— 因为排水处理本来就包含在内，盘管也顺带洗了。我们不会做的，是收一次保养费通排水，然后告诉您同一条排水下个月要清洗。",
        ],
      },
      {
        heading: "那种「其实是零件」的漏水",
        paragraphs: [
          "天花机的接水盘在天花板上方，水要靠泵提上去。泵一停，盘就满，水就穿过板子。换新 RM 350–550；如果做重力排水可行，值得问一句：这个泵到底该不该在。",
          "壁挂机通常靠重力排水，所以壁挂机漏水多半是管子堵，不是零件。例外是机器装得比排水口低，或者管子走得有低洼 —— 两者都是安装问题，一年后才以漏水的样子出现。",
          "如果泵是新增而不是更换，安装费 RM 400，另加排水路线本身的处理。那是看过空腔之后报的，不在电话里报。",
        ],
      },
      {
        heading: "那种「其实是盘管」的漏水",
        paragraphs: [
          "盘管漏，通常先以结冰的样子出现。机器冻住、冰化了，水在一天后出现在一个没人会联想到空调的地方。冷媒泄漏检测 RM 120；维修是可够到的铜管小漏 RM 180 起、大漏 RM 300 起。",
          "补漏之后系统要重新充注：R32 与 R410A 每 PSI RM 3，R22 每 PSI RM 2.50。这是发票上的第二行，也是大家预算维修时最常忘的一行。",
          "这也是「清洗」买错的时候。给冷媒不足的系统洗一遍，它会干净，但仍然不冷，而第二次上门才找到漏点。",
        ],
        table: {
          head: ["您看到什么", "最可能的成因", "对应价目", "常见总额"],
          rows: [
            ["室内机滴水，制冷还正常", "排水堵", "普通保养 壁挂 RM 120–170、天花 RM 160–230", "RM 120–230"],
            ["水穿过天花机下面的天花板", "排水泵坏", "换泵 RM 350–550", "RM 350–550"],
            ["没装泵，冷凝水没地方去", "排水路线", "装泵 RM 400", "RM 400 加管路处理"],
            ["盘管结冰、之后出水、制冷差", "冷媒泄漏", "检测 RM 120、铜管维修 RM 180 起、冷媒每 PSI RM 3", "常见 RM 300–600"],
            ["水顺墙从墙里流下", "墙内管路", "不是我们定价的活 —— 要改路线", "看现场后报"],
            ["滴水，房间还有霉味", "排水堵加霉", "化学清洗 壁挂 RM 160–250、天花 RM 190–270", "RM 160–270"],
          ],
        },
      },
      {
        heading: "价目里没有的，以及我们为什么要说",
        paragraphs: [
          "天花修补、石膏批灰、油漆，不是空调的活，也不在我们的价目里。如果天花机弄脏了一块板，止水是我们的活，换板不是。",
          "把管子从墙里剔出来、把排水改道走浴室、在结构墙上开新的穿孔，都是建筑上的活。我们告诉您空调需要什么；那个洞是别的行当，从维修车上给它定价就是猜。",
          "风管式和隐藏式系统也不在我们接的范围里 —— 这点在这里很要紧，因为隐藏管路的漏水，来电通常是这样开始的：「天花板湿了，我不知道机器在哪」。我们能判断机器本身是不是成因；我们不拆天花板。",
        ],
      },
      {
        heading: "怎么避免付两次",
        paragraphs: [
          "先关掉。接水盘满了会一直滴，冷媒不足的机器会一直结冰。在隔离开关处关掉不要钱，而且能拦住损害扩散。",
          "下面放个盆，把出水的位置拍下来 —— 盘沿、墙面、天花板、管接头。这张照片常常在有人上门之前，就能说清是四种里的哪一种。",
          "别让人通了排水就走，而不做测试。测试是往接水盘倒一升水并计时；如果超过一分钟才流走，管子还在变窄，两周后水还会回来。",
          "同一条排水一年堵两次，就要问为什么。反复堵的排水，通常是有低洼的管子、有生物膜问题的接水盘，或者从来没有做出来的坡度 —— 该修的是路线，不是再冲一次。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is clearing a blocked drain a separate charge?",
        answer:
          "No. The drain flush is part of a normal service — RM 120–170 for a wall unit, RM 160–230 for a cassette — and part of a chemical wash as well. If the unit is due a wash, the wash is the better buy.",
      },
      {
        question: "How do I know whether it is the drain or the pump?",
        answer:
          "By where the water appears and when. A wall unit dripping while still cooling is almost always the drain; a cassette wetting the ceiling tile with the room still cool is usually the pump. The RM 120 diagnostic settles it if you would rather not guess.",
      },
      {
        question: "The ceiling tile is already stained. Is that covered?",
        answer:
          "No. Stopping the water is our work; replacing or painting the tile is not in our price list and is a separate trade. We will tell you what caused it so the same conversation does not happen again next season.",
      },
      {
        question: "What does a coil leak cost in total?",
        answer:
          "Detection at RM 120, a minor accessible copper repair from RM 180 or a major one from RM 300, and a recharge at RM 3 per PSI for R32 or R410A. Most minor-leak jobs land between RM 300 and RM 600 depending on the gas line.",
      },
      {
        question: "Can you re-route a drain through the bathroom?",
        answer:
          "We can fit the pump, the pipe and the route inside the room. Making a new penetration through a wall, or chasing a pipe into plaster, is building work and priced by whoever does it — we will say where the drain needs to go rather than quote a hole.",
      },
    ],
    ms: [
      {
        question: "Adakah membersihkan saliran tersumbat caj berasingan?",
        answer:
          "Tidak. Bilasan saliran sebahagian daripada servis biasa — RM 120–170 untuk unit dinding, RM 160–230 untuk cassette — dan sebahagian daripada cucian kimia juga. Jika unit perlu dicuci, cucian ialah pembelian yang lebih baik.",
      },
      {
        question: "Bagaimana saya tahu sama ada saliran atau pam?",
        answer:
          "Dengan di mana air muncul dan bila. Unit dinding yang menitis sambil masih menyejukkan hampir selalu saliran; cassette yang membasahi papan siling sedangkan bilik masih sejuk biasanya pam. Diagnostik RM 120 menyelesaikannya jika anda lebih suka tidak meneka.",
      },
      {
        question: "Papan siling sudah berbintik. Adakah itu dilindungi?",
        answer:
          "Tidak. Menghentikan air ialah kerja kami; mengganti atau mengecat papan bukan dalam senarai harga kami dan ialah perdagangan berasingan. Kami akan memberitahu puncanya supaya perbualan yang sama tidak berlaku musim depan.",
      },
      {
        question: "Berapa jumlah kos kebocoran gegelung?",
        answer:
          "Pengesanan RM 120, pembaikan tembaga kecil yang boleh dicapai dari RM 180 atau besar dari RM 300, dan cas semula pada RM 3 per PSI untuk R32 atau R410A. Kebanyakan kerja kebocoran kecil mendarat antara RM 300 dan RM 600 bergantung pada baris gas.",
      },
      {
        question: "Bolehkah anda mengubah laluan saliran melalui bilik mandi?",
        answer:
          "Kami boleh memasang pam, paip dan laluan di dalam bilik. Membuat penembusan baharu melalui dinding, atau mengorek paip ke dalam plaster, ialah kerja bangunan dan diletakkan harganya oleh sesiapa yang melakukannya — kami akan memberitahu ke mana saliran perlu pergi dan bukan menyebut harga lubang.",
      },
    ],
    zh: [
      {
        question: "疏通排水是另外收费的吗？",
        answer:
          "不是。冲排水是普通保养的一部分 —— 壁挂机 RM 120–170、天花机 RM 160–230 —— 化学清洗里也包含。如果机器本来就该洗，清洗更划算。",
      },
      {
        question: "怎么知道是排水还是泵？",
        answer:
          "看水从哪儿出来、什么时候出来。壁挂机还在制冷却滴水，几乎都是排水；天花机的房间还冷、板子却湿了，通常是泵。不想猜的话，RM 120 的检查就能定。",
      },
      {
        question: "天花板已经脏了，这笔算在里面吗？",
        answer:
          "不算。止水是我们的活；换板或刷漆不在我们的价目里，是另一个行当。我们会告诉您成因，好让下个季节不再演一次。",
      },
      {
        question: "盘管漏，全部下来多少钱？",
        answer:
          "检测 RM 120、可够到的小漏铜管维修 RM 180 起或大漏 RM 300 起、按 R32 或 R410A 每 PSI RM 3 重新充注。多数小漏维修落在 RM 300 到 RM 600 之间，取决于冷媒那一行。",
      },
      {
        question: "能把排水改走浴室吗？",
        answer:
          "室内这一段，泵、管子和路线我们能做。在墙上开新的穿孔、或者把管子剔进石膏里，是建筑上的活，由做的人定价 —— 我们只说排水该往哪走，不报那个洞的价。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing", "chemicalWash"],
    problems: ["waterLeaking", "drainPump", "ceilingStain"],
    posts: ["wall-mounted-aircond-water-dripping", "drain-pump-vs-gravity-drain", "cassette-aircond-drain-pump-failure"],
  },
};

export default post;
