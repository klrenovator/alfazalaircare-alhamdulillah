import type { BlogPost } from "@/lib/content/types";

/**
 * Comparison, 26 of 30 — a service before handover against one after.
 *
 * Same job, same published rows, different paperwork. In a tenancy the timing
 * decides who pays for the ceiling stain and who carries the deposit argument,
 * and the RM 120 diagnostic is what makes either case provable.
 */
const post: BlogPost = {
  slug: "aircond-service-before-handover-vs-after",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Service before handover or after? In a tenancy, timing decides who pays",
    ms: "Servis sebelum serah kunci atau selepas? Dalam sewaan, masa menentukan siapa bayar",
    zh: "交钥匙前保养，还是交钥匙后？租约里，时间决定谁付钱",
  },
  excerpt: {
    en: "The wash costs RM 160 whichever side of the handover it happens on. What changes is who owns the problem — a mouldy blower and a ceiling stain found at the joint inspection are the tenant's, or the landlord's, depending on when the paper was written.",
    ms: "Cucian berharga RM 160 sama ada sebelum atau selepas serah kunci. Yang berubah ialah siapa pemilik masalahnya — blower berjamur dan kesan siling yang ditemui semasa pemeriksaan bersama menjadi milik penyewa atau pemilik, bergantung pada bila kertas itu ditulis.",
    zh: "清洗都是 RM 160，交钥匙前后都一样。变的是问题归谁 —— 风轮发霉、天花板有水渍，联合查验时发现算租客的，还是屋主的，取决于那张纸是什么时候写的。",
  },
  differentiator: {
    en: "The unit does not care when it is washed. The tenancy does: a service with dated photographs before the joint inspection settles who owns the mould and the stain, and doing the same job a week later leaves the same defects on your side of the ledger.",
    ms: "Unit tidak peduli bila ia dicuci. Sewaan peduli: servis dengan gambar bertarikh sebelum pemeriksaan bersama menyelesaikan siapa pemilik kulat dan kesan itu, dan melakukan kerja yang sama seminggu kemudian meninggalkan kerosakan yang sama di bahagian kira-kira anda.",
    zh: "机器不在乎哪一天洗。租约在乎：在联合查验之前做保养、留下带日期的照片，就定了霉和水渍归谁；同一个活晚一周做，同样的缺陷就留在您的那一栏里。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-service-before-handover-vs-after.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An empty rented apartment with keys, a handover checklist and a phone showing photos on a counter below a wall-mounted air-cond",
      ms: "Apartmen sewaan kosong dengan kunci, senarai semak serah kunci dan telefon yang memaparkan gambar di kaunter bawah unit aircond dinding",
      zh: "空置的出租公寓，台面上放着钥匙、交房清单和显示照片的手机，上方是一台壁挂冷气",
    },
  },
  body: {
    en: [
      {
        heading: "The same job, twice, with one difference",
        paragraphs: [
          "A chemical wash on a 1.5 HP wall unit is RM 160 whether it happens on the 28th of the month or the 3rd of the next one. The unit is equally clean afterwards. Nothing about the work changes.",
          "What changes is the evidence. A service done before the joint inspection produces a dated record of the unit's condition while the outgoing tenant is still responsible for it. A service done after the keys are handed over produces the same clean unit and no record of what it looked like before — which is exactly the position the incoming tenant does not want to be in.",
          "This is the whole comparison, and it is why the answer is almost always \"before\" for the outgoing side and \"before you sign\" for the incoming one.",
        ],
      },
      {
        heading: "What the inspection actually looks at",
        paragraphs: [
          "A handover inspection is not a technical audit. It looks at what is visible and what has been damaged: a ceiling stain under the cassette, water marks on the wall below a wall unit, mould on the blower visible through the flap, a filter that has not been washed in a year, a remote that is missing, and a unit that does not get cold when switched on.",
          "All six of those are cheaper to deal with before the inspection than to argue about after it. A wash removes the mould and the filter complaint; a cleared drain removes the cause of the stain, though not the stain; a gas check answers \"it is not cold\" with a number rather than an opinion.",
          "The one thing a service cannot fix is a mark already on the ceiling. If the tenant caused it, that is a painting conversation; if the landlord knew about it, it should be in the inventory before anyone signs.",
        ],
      },
      {
        heading: "Who books, who pays, and when",
        paragraphs: [
          "Outgoing tenant: book the wash for the week before the inspection, and keep the invoice. It is the difference between \"the unit was mouldy when I moved in\" and a document showing the unit was washed and the mould was not there on the day you left.",
          "Landlord: book it between tenancies, and treat it as part of the turnover rather than a favour. A unit that goes into a new tenancy clean is a unit whose first complaint is not about smell, and the RM 160 is less than the cost of one callback.",
          "Incoming tenant: ask when the unit was last washed and ask to see the invoice. If there is no record, book a diagnostic before you sign — RM 120 for the visit, and the report tells you whether the thing is cooling and draining before it becomes yours.",
        ],
      },
      {
        heading: "The evidence packet that actually settles arguments",
        paragraphs: [
          "A clean unit and a verbal assurance settle nothing. Four things do: the invoice with a date, photographs of the blower and the drain pan before and after, a note of how many units were covered and at what capacity, and — where the complaint is \"not cold\" rather than \"dirty\" — a diagnostic report with the pressures and the air temperature difference written down.",
          "We photograph the unit before and after as a matter of course, and the diagnostic visit at RM 120 produces a named fault rather than a guess. If a landlord or an agent wants the unit checked in your presence, that is what the visit is for.",
          "What we will not do is issue a clean bill for units we have not seen, or backdate an invoice to fit an inspection date. The date on the paper is the date the work happened.",
        ],
        table: {
          head: ["The situation", "Before handover", "After handover"],
          rows: [
            ["Who owns a mouldy blower", "Named in the outgoing tenant's record", "Falls on whoever holds the keys"],
            ["Ceiling stain under a cassette", "Cause fixed, stain documented", "Cause and stain both argued about"],
            ["\"It was not cold when I moved in\"", "Answered by a diagnostic before signing", "Answered by paying for one yourself"],
            ["Cost of the wash, 1.5 HP wall unit", "RM 160", "RM 160"],
            ["Cost of the diagnostic", "RM 120", "RM 120"],
            ["Photographic record", "Before and after, dated", "After only"],
            ["Best for", "Outgoing tenant, landlord between tenancies", "Incoming tenant who has already signed"],
          ],
        },
      },
      {
        heading: "When \"after\" is the right answer",
        paragraphs: [
          "There are honest cases for waiting. If the unit was washed three months ago and the tenancy is ending with no complaint, a service now is money spent to produce a document nobody asked for — take photographs instead, and keep the previous invoice.",
          "If you are the incoming tenant and the handover has already happened, the useful move is a diagnostic within the first fortnight rather than a wash. A wash makes the unit clean today; the diagnostic tells you whether the drain, the charge and the electrical side were sound when you took it on, and that is what a landlord will ask about later.",
          "And if the tenancy is long — two years or more — a maintenance contract is usually better arithmetic than either: RM 399 a year for two units, RM 599 for three, against RM 120–170 a unit per visit. That spreads the servicing across the tenancy instead of compressing it into a handover week.",
        ],
      },
      {
        heading: "What the two visits cost on our list",
        paragraphs: [
          "A normal service is RM 120 at 1.0–1.5 HP, RM 140 at 2.0–2.5 HP and RM 170 at 3.0–3.5 HP. A chemical wash, which is what a mouldy blower needs, is RM 160, RM 210 and RM 250. A cassette is RM 160/200/230 and RM 190/230/270.",
          "The diagnostic visit is RM 120 — no cooling, water leakage, refrigerant leak detection or basic troubleshooting — and it is absorbed into the repair if the fault is fixed on the same visit. Advanced electrical diagnosis is RM 150 and an inverter fault RM 180, because those are measured rather than looked at.",
          "A minor copper leak repair starts at RM 180 and a major one at RM 300. Those are the numbers that turn a deposit argument into an invoice, and they are the reason the timing question matters more than the price question: the work costs the same whenever it is done.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kerja yang sama, dua kali, satu perbezaan",
        paragraphs: [
          "Cucian kimia pada unit dinding 1.5 HP ialah RM 160 sama ada ia berlaku pada 28 haribulan atau 3 haribulan berikutnya. Unit itu sama bersih selepasnya. Tiada apa pada kerjanya yang berubah.",
          "Yang berubah ialah buktinya. Servis yang dibuat sebelum pemeriksaan bersama menghasilkan rekod bertarikh tentang keadaan unit semasa penyewa keluar masih bertanggungjawab ke atasnya. Servis yang dibuat selepas kunci diserahkan menghasilkan unit yang sama bersihnya dan tiada rekod tentang rupanya sebelum itu — dan itulah kedudukan yang penyewa masuk tidak mahu.",
          "Itulah keseluruhan perbandingan ini, dan sebabnya jawapannya hampir selalu \"sebelum\" bagi pihak yang keluar dan \"sebelum anda tandatangan\" bagi pihak yang masuk.",
        ],
      },
      {
        heading: "Apa yang pemeriksaan sebenarnya lihat",
        paragraphs: [
          "Pemeriksaan serah kunci bukan audit teknikal. Ia melihat apa yang kelihatan dan apa yang telah rosak: kesan siling di bawah cassette, kesan air pada dinding di bawah unit dinding, kulat pada blower yang kelihatan melalui flap, penapis yang tidak dicuci setahun, alat kawalan yang hilang, dan unit yang tidak sejuk apabila dihidupkan.",
          "Keenam-enamnya lebih murah diselesaikan sebelum pemeriksaan daripada dibahaskan selepasnya. Cucian membuang kulat dan aduan penapis; saliran yang dibersihkan membuang punca kesan, walaupun bukan kesannya; pemeriksaan gas menjawab \"tidak sejuk\" dengan nombor dan bukan pendapat.",
          "Satu perkara yang servis tidak boleh baiki ialah kesan yang sudah ada pada siling. Jika penyewa yang menyebabkannya, itu perbualan mengecat; jika pemilik sudah tahu, ia patut ada dalam inventori sebelum sesiapa tandatangan.",
        ],
      },
      {
        heading: "Siapa tempah, siapa bayar, dan bila",
        paragraphs: [
          "Penyewa keluar: tempah cucian untuk minggu sebelum pemeriksaan, dan simpan invois. Itulah perbezaan antara \"unit itu berjamur semasa saya masuk\" dan dokumen yang menunjukkan unit telah dicuci dan kulat itu tiada pada hari anda keluar.",
          "Pemilik: tempah di antara dua penyewaan, dan anggap ia sebahagian daripada pusing ganti dan bukan budi. Unit yang masuk ke penyewaan baharu dalam keadaan bersih ialah unit yang aduan pertamanya bukan tentang bau, dan RM 160 itu kurang daripada kos satu panggilan balik.",
          "Penyewa masuk: tanya bila unit terakhir dicuci dan minta lihat invoisnya. Jika tiada rekod, tempah pemeriksaan sebelum tandatangan — RM 120 untuk lawatan, dan laporan itu memberitahu anda sama ada ia menyejukkan dan mengalirkan air sebelum ia menjadi tanggungjawab anda.",
        ],
      },
      {
        heading: "Pakej bukti yang benar-benar menyelesaikan perbalahan",
        paragraphs: [
          "Unit yang bersih dan jaminan lisan tidak menyelesaikan apa-apa. Empat perkara menyelesaikannya: invois bertarikh, gambar blower dan dulang saliran sebelum dan selepas, catatan berapa unit diliputi dan pada kapasiti apa, dan — jika aduannya \"tidak sejuk\" dan bukan \"kotor\" — laporan diagnostik dengan tekanan dan perbezaan suhu udara ditulis.",
          "Kami memotret unit sebelum dan selepas sebagai rutin, dan lawatan diagnostik RM 120 menghasilkan kerosakan yang dinamakan dan bukan tekaan. Jika pemilik atau ejen mahu unit diperiksa di hadapan anda, itulah tujuan lawatan itu.",
          "Apa yang kami tidak akan buat ialah mengeluarkan pengesahan bersih untuk unit yang belum kami lihat, atau memundurkan tarikh invois supaya sesuai dengan tarikh pemeriksaan. Tarikh pada kertas itu ialah tarikh kerja berlaku.",
        ],
        table: {
          head: ["Keadaan", "Sebelum serah kunci", "Selepas serah kunci"],
          rows: [
            ["Siapa pemilik blower berjamur", "Dinamakan dalam rekod penyewa keluar", "Jatuh pada sesiapa yang memegang kunci"],
            ["Kesan siling di bawah cassette", "Punca dibaiki, kesan didokumenkan", "Punca dan kesan sama-sama dibahaskan"],
            ["\"Tidak sejuk semasa saya masuk\"", "Dijawab oleh diagnostik sebelum tandatangan", "Dijawab dengan membayarnya sendiri"],
            ["Kos cucian, unit dinding 1.5 HP", "RM 160", "RM 160"],
            ["Kos diagnostik", "RM 120", "RM 120"],
            ["Rekod fotografi", "Sebelum dan selepas, bertarikh", "Selepas sahaja"],
            ["Terbaik untuk", "Penyewa keluar, pemilik antara penyewaan", "Penyewa masuk yang sudah tandatangan"],
          ],
        },
      },
      {
        heading: "Bila \"selepas\" ialah jawapan yang betul",
        paragraphs: [
          "Ada kes yang jujur untuk menunggu. Jika unit dicuci tiga bulan lalu dan penyewaan berakhir tanpa aduan, servis sekarang ialah wang yang dibelanjakan untuk dokumen yang tiada siapa minta — ambil gambar sahaja, dan simpan invois terdahulu.",
          "Jika anda penyewa masuk dan serah kunci sudah berlaku, langkah berguna ialah diagnostik dalam dua minggu pertama dan bukan cucian. Cucian menjadikan unit bersih hari ini; diagnostik memberitahu anda sama ada saliran, cas dan bahagian elektriknya kukuh semasa anda menerimanya, dan itulah yang pemilik akan tanya kemudian.",
          "Dan jika penyewaan itu panjang — dua tahun atau lebih — kontrak penyelenggaraan selalunya kiraan yang lebih baik daripada kedua-duanya: RM 399 setahun untuk dua unit, RM 599 untuk tiga, berbanding RM 120–170 seunit setiap lawatan. Itu menyebarkan servis sepanjang penyewaan dan bukan memadatkannya ke dalam minggu serah kunci.",
        ],
      },
      {
        heading: "Kos kedua-dua lawatan dalam senarai kami",
        paragraphs: [
          "Servis biasa ialah RM 120 pada 1.0–1.5 HP, RM 140 pada 2.0–2.5 HP dan RM 170 pada 3.0–3.5 HP. Cucian kimia, yang diperlukan blower berjamur, ialah RM 160, RM 210 dan RM 250. Cassette ialah RM 160/200/230 dan RM 190/230/270.",
          "Lawatan diagnostik ialah RM 120 — tidak sejuk, kebocoran air, pengesanan kebocoran refrigeran atau penyelesaian masalah asas — dan ia diserap ke pembaikan jika kerosakan dibaiki pada lawatan yang sama. Diagnostik elektrik lanjutan RM 150 dan kerosakan inverter RM 180, kerana yang itu diukur dan bukan dilihat.",
          "Pembaikan kebocoran tembaga kecil bermula RM 180 dan besar RM 300. Itulah nombor yang menukar perbalahan deposit menjadi invois, dan sebabnya persoalan masa lebih penting daripada persoalan harga: kerjanya berharga sama bila-bila pun ia dibuat.",
        ],
      },
    ],
    zh: [
      {
        heading: "同一个活，做两次，只差一点",
        paragraphs: [
          "1.5 匹壁挂机化学清洗就是 RM 160，无论做在这个月 28 号还是下个月 3 号。做完机器一样干净，工作本身没有任何变化。",
          "变的是证据。联合查验之前做，会在前租客还负有责任的时候，留下一份带日期的状态记录；钥匙交出去之后做，机器照样干净，但没有任何「之前长什么样」的记录 —— 而这正是新租客最不想要的处境。",
          "整篇比较就是这个，也是为什么答案几乎总是：对要搬走的一方是「之前」，对要搬进去的一方是「签之前」。",
        ],
      },
      {
        heading: "查验到底在看什么",
        paragraphs: [
          "交钥匙查验不是技术审计。它看的是看得见、以及已经坏掉的东西：天花机下方的天花板水渍、壁挂机下方墙面的水痕、从出风口能看见的风轮霉斑、一年没洗的滤网、不见了的遥控器，以及开了不冷的机器。",
          "这六项，在查验前处理都比查验后争便宜。清洗解决霉和滤网；疏通排水解决水渍的成因（但解决不了那块印子）；气体检查用数字而不是用意见回答「不冷」。",
          "清洗唯一修不了的，是天花板上已经存在的印子。是租客造成的，那就是刷漆的事；屋主本来就知道的，应该在有人签字之前写进清单里。",
        ],
      },
      {
        heading: "谁订、谁付、什么时候",
        paragraphs: [
          "搬走的租客：在查验前一周订清洗，把发票留着。这是「我搬进来时就是发霉的」跟「文件显示我走的那天清洗过、当时没有霉」之间的区别。",
          "屋主：在两次租约之间订，把它当作翻新的一部分，而不是人情。干净交出去的机器，第一个投诉不会是味道；而那 RM 160，比一次回访还便宜。",
          "搬进来的租客：问上次什么时候洗的、要看发票。没有记录，就在签字前约一次检查 —— 上门 RM 120，报告会告诉您这台机器在变成您的责任之前，冷得怎么样、排水怎么样。",
        ],
      },
      {
        heading: "真能解决问题的证据包",
        paragraphs: [
          "干净的机器加一句口头保证，什么也解决不了。能解决的是四样：带日期的发票、风轮与接水盘清洗前后的照片、覆盖了几台机器和什么匹数的记录，以及 —— 如果抱怨的是「不冷」而不是「脏」—— 一份写清压力和出风温差的检查报告。",
          "我们照例会在清洗前后拍照；RM 120 的检查上门给出的，是一个被命名的故障，不是猜。屋主或中介希望您在场上一起看，那次上门就是干这个的。",
          "我们不会做的：给没见过的机器开「状态良好」的证明，或者为了配合查验日期把发票日期往前写。纸上的日期，就是活发生的日期。",
        ],
        table: {
          head: ["情况", "交钥匙之前", "交钥匙之后"],
          rows: [
            ["风轮发霉算谁的", "写进搬走租客的记录里", "落在拿钥匙的那个人身上"],
            ["天花机下方的天花板水渍", "成因修好，水渍有记录", "成因和水渍一起争"],
            ["「我搬进来时就不冷」", "签字前的检查就回答了", "自己掏钱去回答"],
            ["1.5 匹壁挂机清洗费用", "RM 160", "RM 160"],
            ["检查费用", "RM 120", "RM 120"],
            ["照片记录", "前后都有，带日期", "只有清洗后"],
            ["适合", "搬走的租客、两次租约之间的屋主", "已经签了字的新租客"],
          ],
        },
      },
      {
        heading: "什么时候「之后」才是对的",
        paragraphs: [
          "有些等待是诚实的。如果三个月前刚洗过、退租也没有投诉，这时候做保养，是为了出一份没人要的文件 —— 拍照片、留着上次的发票就好。",
          "如果您是新租客、钥匙已经交了，有用的做法是头两周内做一次检查，而不是清洗。清洗让机器今天干净；检查告诉您接手时排水、冷媒量和电路是什么状态，而那才是屋主日后会问的。",
          "如果租约很长 —— 两年以上 —— 保养合约通常比两边都划算：两台 RM 399 一年、三台 RM 599 一年，而单次是每台 RM 120–170。它把保养摊在整段租约里，而不是挤进交钥匙那一周。",
        ],
      },
      {
        heading: "两种上门在价目表上各是多少",
        paragraphs: [
          "普通保养 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 140、3.0–3.5 匹 RM 170。风轮发霉需要的是化学清洗：RM 160、RM 210、RM 250。天花机是 RM 160/200/230 和 RM 190/230/270。",
          "检查上门 RM 120 —— 不冷、漏水、冷媒泄漏检测或基础排障 —— 当天修好就并入维修费。进阶电路检查 RM 150、变频故障 RM 180，因为那两项是量出来的，不是看出来的。",
          "铜管小漏维修 RM 180 起、大漏 RM 300 起。这些数字就是把押金争执变成一张发票的东西，也是「时间」比「价格」更重要的原因：同样的活，什么时候做都是这个价。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Should the tenant or the landlord pay for the wash before handover?",
        answer:
          "Whoever's name is on the tenancy agreement's maintenance clause, and in most Malaysian agreements a normal service is the tenant's and a repair caused by wear or age is the landlord's. The timing matters more than the payer: an invoice in the outgoing tenant's hand is what ends the argument.",
      },
      {
        question: "Is a wash enough, or do I need the diagnostic before signing?",
        answer:
          "If the complaint is smell or dust, a wash at RM 160–250 is the job. If the complaint is \"not cold\" or \"it drips\", the RM 120 diagnostic is the one that produces a name and a price, and it is absorbed into the repair if it is fixed on the same visit.",
      },
      {
        question: "Can you inspect the unit with the landlord's agent present?",
        answer:
          "Yes. A diagnostic visit is a visit; whoever needs to be in the room can be. What we cannot do is certify a unit we have not seen or write a date that is not the date of the work.",
      },
      {
        question: "The ceiling stain was there when I moved in. What now?",
        answer:
          "Get it into the inventory in writing, with a photograph, before you sign anything further. The service can find and fix the cause — a blocked drain or a failing pump at RM 350–550 — but the mark on the board is a painting job, and it is not one the tenancy should charge to you.",
      },
      {
        question: "We have three units and tenants change every year. Contract or per visit?",
        answer:
          "A contract, at RM 599 a year for three units, against RM 360–510 for three normal service visits a year. It also means the wash happens on a schedule rather than in a panic during a handover week.",
      },
    ],
    ms: [
      {
        question: "Penyewa atau pemilik yang patut bayar cucian sebelum serah kunci?",
        answer:
          "Sesiapa yang namanya ada pada klausa penyelenggaraan dalam perjanjian sewa, dan dalam kebanyakan perjanjian Malaysia servis biasa ialah tanggungan penyewa dan pembaikan akibat haus atau usia ialah tanggungan pemilik. Masa lebih penting daripada pembayar: invois di tangan penyewa keluar yang menamatkan perbalahan.",
      },
      {
        question: "Cucian cukup, atau saya perlukan diagnostik sebelum tandatangan?",
        answer:
          "Jika aduannya bau atau habuk, cucian RM 160–250 ialah kerjanya. Jika aduannya \"tidak sejuk\" atau \"menitis\", diagnostik RM 120 yang menghasilkan nama dan harga, dan ia diserap ke pembaikan jika dibaiki pada lawatan yang sama.",
      },
      {
        question: "Bolehkah anda periksa unit dengan ejen pemilik hadir?",
        answer:
          "Boleh. Lawatan diagnostik ialah lawatan; sesiapa yang perlu berada di dalam bilik boleh hadir. Apa yang kami tidak boleh buat ialah mengesahkan unit yang belum kami lihat atau menulis tarikh yang bukan tarikh kerja.",
      },
      {
        question: "Kesan siling sudah ada semasa saya masuk. Bagaimana sekarang?",
        answer:
          "Masukkan ke dalam inventori secara bertulis, dengan gambar, sebelum anda tandatangan apa-apa lagi. Servis boleh mencari dan membaiki puncanya — saliran tersumbat atau pam yang hampir rosak pada RM 350–550 — tetapi kesan pada papan itu kerja mengecat, dan ia bukan yang patut dicaj kepada anda.",
      },
      {
        question: "Kami ada tiga unit dan penyewa bertukar setiap tahun. Kontrak atau setiap lawatan?",
        answer:
          "Kontrak, pada RM 599 setahun untuk tiga unit, berbanding RM 360–510 untuk tiga lawatan servis biasa setahun. Ia juga bermakna cucian berlaku mengikut jadual dan bukan secara panik semasa minggu serah kunci.",
      },
    ],
    zh: [
      {
        question: "交钥匙前的清洗，该租客付还是屋主付？",
        answer:
          "看租约里保养条款写谁的名字。马来西亚多数租约里，普通保养算租客的，因磨损或年限造成的维修算屋主的。但时间比付款人更重要：发票在搬走的租客手上，争执才结束。",
      },
      {
        question: "只做清洗够吗，签字前要不要做检查？",
        answer:
          "抱怨的是味道或灰尘，RM 160–250 的清洗就是该做的。抱怨的是「不冷」或「滴水」，能给出故障名称和价格的，是 RM 120 的检查；当天修好就并入维修费。",
      },
      {
        question: "可以让屋主的中介在场一起看吗？",
        answer:
          "可以。检查上门就是一次上门，需要进房间的人都可以在。我们不能做的，是给没见过的机器出结论，或者写一个不是实际施工日的日期。",
      },
      {
        question: "天花板水渍我搬进来时就有了，现在怎么办？",
        answer:
          "在签任何东西之前，连同照片一起写进清单。保养可以找到并修好成因 —— 排水堵了，或者泵快坏了，RM 350–550 —— 但板上那块印子是刷漆的活，不该算在您头上。",
      },
      {
        question: "我们有三台机器，每年换租客。签合约还是单次？",
        answer:
          "签合约：三台 RM 599 一年，而单次是 RM 360–510 三次普通保养。而且它让清洗按计划发生，而不是在交钥匙那一周慌了手脚才做。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair", "residential"],
    problems: ["badSmell", "waterLeaking", "notCooling"],
    posts: ["landlord-or-tenant-aircond-repairs", "aircond-handover-defects-dlp", "aircond-rental-airbnb-servicing"],
  },
};

export default post;
