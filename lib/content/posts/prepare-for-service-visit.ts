import type { BlogPost } from "@/lib/content/types";

/**
 * Maintenance guide — the ten minutes before we arrive.
 *
 * Every visit has a version where the unit is reachable and a version where
 * somebody has to move a wardrobe. This is the difference, and what to have
 * ready so the visit diagnoses rather than discovers.
 */
const post: BlogPost = {
  slug: "prepare-for-service-visit",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Before the technician arrives: ten minutes that make a service call worth more",
    ms: "Sebelum juruteknik tiba: sepuluh minit yang menjadikan panggilan servis lebih bernilai",
    zh: "师傅上门之前：十分钟，让这次服务更值钱",
  },
  excerpt: {
    en: "A clear unit, a tap, a parking space and a note of what it has been doing. The visits that end in a repair rather than a return visit are usually the prepared ones.",
    ms: "Unit yang boleh dicapai, paip air, tempat letak kereta dan catatan apa yang ia lakukan. Lawatan yang berakhir dengan pembaikan dan bukan lawatan semula biasanya yang bersedia.",
    zh: "机器够得着、有水龙头、有车位、还有一张「它最近怎么了」的记录。能以修好收场、而不是再约一次的，通常都是有准备的那些。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/prepare-for-service-visit.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A cleared space beneath a wall-mounted air-conditioner with a drop sheet on the floor, a bucket and a step ladder ready beside a bed moved away from the wall",
      ms: "Ruang yang telah dikosongkan di bawah penghawa dingin dinding dengan kain pelindung di lantai, baldi dan tangga sedia di sebelah katil yang dialihkan dari dinding",
      zh: "壁挂空调下方的空间已经清空，地上铺着保护布，旁边放着水桶和梯子，床也已经从墙边挪开",
    },
  },
  body: {
    en: [
      {
        heading: "Access is the first thing that costs time",
        paragraphs: [
          "The unit has to be reachable from below with a step ladder, and the floor under it has to be clear. A bed pushed against the wall, a wardrobe in front, a desk of equipment under the unit — each of those turns a forty-minute service into an hour and puts somebody's furniture at risk.",
          "If the unit is above a bed, have the bedding off and the mattress protected, or tell us in advance so we bring a sheet. Water and chemical wash run downhill, and the floor is usually the bed.",
          "High ceilings, mezzanine units and units above a stairwell are worth mentioning when booking, not on arrival. Those need a different ladder, and sometimes two people.",
        ],
      },
      {
        heading: "Water and power",
        paragraphs: [
          "A chemical wash needs a water supply and somewhere for the dirty water to go. A bathroom tap within hose distance is ideal; a kitchen sink on the other side of the flat means longer hoses and a slower job. If there is no accessible tap, say so when booking.",
          "A power point near the unit is useful for the wash pump and for testing. If the only socket is across the room, an extension lead saves time — ours or yours.",
          "And the unit's own isolator or plug should be reachable. If the isolator is behind a wardrobe or inside a sealed pelmet, that is worth knowing before the visit rather than during it.",
        ],
        table: {
          head: ["Have ready", "Why it matters", "If it is not there"],
          rows: [
            ["Clear floor under the unit", "The service and the wash both happen from below", "Time is spent moving furniture, and things get knocked"],
            ["A bathroom tap within hose distance", "Chemical wash needs water in and water out", "Longer hoses, slower job, sometimes a second visit"],
            ["A power point near the unit", "Wash pump and testing", "An extension lead, or a search for one"],
            ["Access to the isolator or plug", "Switching off safely before the casing comes off", "The whole unit has to be isolated at the DB"],
            ["Parking nearby, or visitor access arranged", "The visit starts when the technician arrives, not when he parks", "Condo visitor passes and lift access take time"],
            ["The remote, out and working", "Every function gets tested before we leave", "Features are left untested, and a fault gets missed"],
          ],
        },
      },
      {
        heading: "The note that saves a return visit",
        paragraphs: [
          "Write down what the unit has been doing, in plain words, with times. \"Cold at midnight, warm by 4am.\" \"Drips for the first ten minutes, then stops.\" \"Only the first hour after switching on.\" Those sentences are worth more than an hour of guessing on site.",
          "Note when it started, whether anything changed around then — a renovation, a new wardrobe, a partition wall, a change of tariff — and what has already been tried. If somebody has topped up the gas, that is important: a top-up without a leak repair changes what the fault means.",
          "Keep the last invoice if there is one. It tells us the age, the band and what was done last time, and it stops a paid diagnosis re-establishing facts you already have on paper.",
        ],
      },
      {
        heading: "Pets, children and the working day",
        paragraphs: [
          "A service is noisy, involves chemicals, and has the casing off a machine at head height. Pets are better in another room, and children are better out of the room entirely for the twenty minutes the unit is open.",
          "We work Monday to Saturday, 09:00 to 19:00. The last slot of the day and the first slot are the two that matter for a bedroom — one means the room is usable that night, the other means it is cool before the afternoon.",
          "If somebody needs to be home and cannot be, say so when booking. A service needs access to the unit and to a tap; it does not need a conversation, so an arrangement with a neighbour or a helper works fine.",
        ],
      },
      {
        heading: "What the visit covers, so nothing is a surprise",
        paragraphs: [
          "A basic service is a published row: RM 120 for a 1.0–1.5 HP wall unit, RM 140 for 2.0–2.5 HP, RM 170 for 3.0–3.5 HP. A chemical wash is RM 160, 210 and 250 by the same bands, and a chemical overhaul is RM 640, 780 and 890.",
          "A diagnosis, when the complaint is not a cleaning matter, is RM 120–180 depending on what it is. That is a separate job from a service, and it is the one that answers \"why\", rather than \"is it clean\".",
          "What is not included, and is quoted before any work: extra piping, extra wire at RM 12 per foot, brackets at RM 50 or RM 85, a drain pump at RM 400, and any part. A technician who finds one of those should stop and quote, not proceed.",
        ],
      },
    ],
    ms: [
      {
        heading: "Akses ialah perkara pertama yang memakan masa",
        paragraphs: [
          "Unit mesti boleh dicapai dari bawah dengan tangga, dan lantai di bawahnya mesti lapang. Katil ditolak ke dinding, almari di hadapan, meja peralatan di bawah unit — setiap satu menjadikan servis empat puluh minit menjadi sejam dan meletakkan perabot seseorang dalam risiko.",
          "Jika unit di atas katil, tanggalkan cadar dan lindungi tilam, atau beritahu kami lebih awal supaya kami bawa kain. Air dan cucian kimia mengalir ke bawah, dan lantainya biasanya katil itu.",
          "Siling tinggi, unit mezzanine dan unit di atas tangga wajar disebut semasa menempah, bukan ketika tiba. Itu perlukan tangga berbeza, dan kadangkala dua orang.",
        ],
      },
      {
        heading: "Air dan kuasa",
        paragraphs: [
          "Cucian kimia perlukan bekalan air dan tempat air kotor pergi. Paip bilik mandi dalam jarak hos ialah yang terbaik; sinki dapur di hujung flat yang lain bermakna hos lebih panjang dan kerja lebih perlahan. Jika tiada paip yang boleh dicapai, sebutkan semasa menempah.",
          "Titik kuasa dekat unit berguna untuk pam cucian dan untuk ujian. Jika satu-satunya soket di seberang bilik, sambungan menjimatkan masa — milik kami atau milik anda.",
          "Dan pengasing atau palam unit sendiri mesti boleh dicapai. Jika pengasing di belakang almari atau di dalam peparu tertutup, itu wajar diketahui sebelum lawatan dan bukan semasanya.",
        ],
        table: {
          head: ["Sediakan", "Mengapa penting", "Jika tiada"],
          rows: [
            ["Lantai lapang di bawah unit", "Servis dan cucian kedua-duanya berlaku dari bawah", "Masa dihabiskan mengalihkan perabot, dan barang terlanggar"],
            ["Paip bilik mandi dalam jarak hos", "Cucian kimia perlukan air masuk dan air keluar", "Hos lebih panjang, kerja lebih perlahan, kadangkala lawatan kedua"],
            ["Titik kuasa dekat unit", "Pam cucian dan ujian", "Sambungan, atau mencari satu"],
            ["Akses ke pengasing atau palam", "Memutuskan kuasa dengan selamat sebelum selongsong dibuka", "Seluruh unit perlu diasingkan di papan agihan"],
            ["Tempat letak kereta berdekatan, atau akses pelawat diatur", "Lawatan bermula apabila juruteknik tiba, bukan apabila dia meletak kereta", "Pas pelawat kondo dan akses lif mengambil masa"],
            ["Alat kawalan, di luar dan berfungsi", "Setiap fungsi diuji sebelum kami pergi", "Ciri dibiarkan tidak diuji, dan kerosakan terlepas"],
          ],
        },
      },
      {
        heading: "Catatan yang menjimatkan lawatan semula",
        paragraphs: [
          "Tulis apa yang unit lakukan, dengan perkataan biasa, dengan masa. \"Sejuk pada tengah malam, hangat menjelang 4 pagi.\" \"Menitis sepuluh minit pertama, kemudian berhenti.\" \"Hanya sejam pertama selepas dihidupkan.\" Ayat-ayat itu bernilai lebih daripada sejam meneka di lokasi.",
          "Catat bila ia bermula, sama ada ada yang berubah sekitar masa itu — ubah suai, almari baharu, dinding partisyen, perubahan tarif — dan apa yang sudah dicuba. Jika seseorang sudah menambah gas, itu penting: tambahan tanpa pembaikan kebocoran mengubah maksud kerosakan.",
          "Simpan invois terakhir jika ada. Ia memberitahu usia, jalur dan apa yang dibuat kali lepas, dan ia menghalang diagnosis berbayar daripada menetapkan semula fakta yang anda sudah ada di atas kertas.",
        ],
      },
      {
        heading: "Haiwan, kanak-kanak dan hari bekerja",
        paragraphs: [
          "Servis bising, melibatkan bahan kimia, dan membuka selongsong mesin pada ketinggian kepala. Haiwan lebih baik di bilik lain, dan kanak-kanak lebih baik keluar dari bilik sepenuhnya selama dua puluh minit unit dibuka.",
          "Kami bekerja Isnin hingga Sabtu, 09:00 hingga 19:00. Slot terakhir hari itu dan slot pertama ialah dua yang penting bagi bilik tidur — satu bermakna bilik boleh digunakan malam itu, satu lagi bermakna ia sejuk sebelum petang.",
          "Jika seseorang perlu berada di rumah dan tidak boleh, sebutkan semasa menempah. Servis perlukan akses ke unit dan ke paip; ia tidak perlukan perbualan, jadi pengaturan dengan jiran atau pembantu berfungsi.",
        ],
      },
      {
        heading: "Apa yang lawatan itu liputi, supaya tiada kejutan",
        paragraphs: [
          "Servis asas ialah baris terbitan: RM 120 untuk unit dinding 1.0–1.5 HP, RM 140 untuk 2.0–2.5 HP, RM 170 untuk 3.0–3.5 HP. Cucian kimia RM 160, 210 dan 250 mengikut jalur yang sama, dan baik pulih kimia RM 640, 780 dan 890.",
          "Diagnosis, apabila aduannya bukan hal pembersihan, ialah RM 120–180 bergantung apa. Itu kerja berasingan daripada servis, dan ia yang menjawab \"mengapa\", bukan \"adakah ia bersih\".",
          "Apa yang tidak termasuk, dan disebut sebelum apa-apa kerja: paip tambahan, wayar tambahan RM 12 per kaki, braket RM 50 atau RM 85, pam saliran RM 400, dan mana-mana bahagian. Juruteknik yang menjumpai salah satunya patut berhenti dan menyebut harga, bukan meneruskan.",
        ],
      },
    ],
    zh: [
      {
        heading: "第一件吃掉时间的事是「够不够得着」",
        paragraphs: [
          "机器得能从下方用梯子够到，机器下面的地面得空出来。床贴着墙、前面一个衣柜、机器下方一桌设备 —— 任何一样都能把四十分钟的保养变成一个钟头，还把别人的家具放在风险里。",
          "如果机器在床的上方，先把床品收掉、把床垫盖住，或者预约时说明，我们带布来。水和药水都是往下走的，而下面往往就是那张床。",
          "挑高天花、夹层机位、楼梯上方的机器，在预约时就要讲，不要等人到了才说。那些要另一种梯子，有时候要两个人。",
        ],
      },
      {
        heading: "水和电",
        paragraphs: [
          "化学清洗要进水、也要出水。水管够得着的卫生间龙头最理想；厨房水槽在屋子另一头，意味着更长的管子、更慢的活。如果没有任何够得着的水龙头，预约时说明。",
          "机器附近的插座对清洗泵和测试都有用。唯一的插座在房间另一头，一根延长线就省时间 —— 我们的或者您的。",
          "还有机器自己的隔离开关或者插头要够得着。隔离开关藏在衣柜后面、或者封在吊顶里，这种事在预约时知道比上门时知道好。",
        ],
        table: {
          head: ["先准备好", "为什么重要", "如果没有"],
          rows: [
            ["机器下方地面清空", "保养和清洗都是从下往上做", "时间都花在搬家具上，东西还会被碰倒"],
            ["水管够得着的卫生间龙头", "化学清洗要进水也要出水", "管子更长、活更慢，有时候要再来一次"],
            ["机器附近的插座", "清洗泵和测试", "拉延长线，或者到处找一根"],
            ["够得着隔离开关或者插头", "开壳之前安全断电", "整台机器得去总闸断电"],
            ["附近有车位，或者安排好访客通行", "上门从师傅到了开始算，不是从停好车开始", "公寓访客证和电梯通行很费时间"],
            ["遥控器在手边、能用", "走之前每个功能都要测", "有些功能没测到，故障就漏掉了"],
          ],
        },
      },
      {
        heading: "一张能省掉二次上门的记录",
        paragraphs: [
          "把机器最近的表现写下来，用大白话，带上时间。「半夜是冷的，四点变温。」「漏十分钟，然后就不漏了。」「只有刚开那一小时。」这些句子，比在现场猜一个小时更值钱。",
          "写下什么时候开始的、那阵子周围有没有变化 —— 装修、新衣柜、隔墙、电价调整 —— 以及已经试过什么。如果有人加过冷媒，这点很重要：不修漏就加气，会改变这个故障的含义。",
          "留一张上一次的发票（如果有）。年龄、档位、上次做了什么，都在上面；它也免得一次付费诊断去重新确认您纸上已经有的东西。",
        ],
      },
      {
        heading: "宠物、小孩，和工作日",
        paragraphs: [
          "保养有噪音、有药水，还要在头部高度把机壳拆开。宠物最好在另一个房间，小孩最好在那二十分钟里整个离开这个房间。",
          "我们周一到周六、09:00 到 19:00 上门。一天里的最后一档和第一档对卧室最要紧 —— 一个是当天晚上就能用，一个是下午之前就凉了。",
          "如果家里必须有人、而实在安排不了，预约时说。保养要的是够得着机器和水龙头，不需要一场对话，所以跟邻居或者帮佣安排好完全可以。",
        ],
      },
      {
        heading: "这次上门包含什么，别到时候才意外",
        paragraphs: [
          "基本保养是公布价：壁挂 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 140、3.0–3.5 匹 RM 170。化学清洗按同样档位 RM 160、210、250，化学大修 RM 640、780、890。",
          "当抱怨不是清洁问题的时候，一次排查是 RM 120–180，看是什么活。那跟保养是两件事，回答的是「为什么」，而不是「干不干净」。",
          "不包含、而且要在动手之前先报的：加长管路、加电线每英尺 RM 12、支架 RM 50 或 RM 85、排水泵 RM 400，以及任何零件。查到其中任何一样，师傅应该停下来报价，而不是直接做。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Do I need to move furniture before a service?",
        answer:
          "Clear the floor under the unit so a ladder can stand there, and move anything in front of it. If the unit is above a bed, strip the bedding or tell us when booking.",
      },
      {
        question: "Is there anything I should have ready?",
        answer:
          "A tap within hose distance, a power point near the unit, access to the isolator, and the remote. The last is what lets every function be tested before we leave.",
      },
      {
        question: "What should I tell you when booking?",
        answer:
          "What the unit has been doing and when, what changed around that time, and whether any gas has been added. A note like \"cold at midnight, warm by 4am\" is worth an hour on site.",
      },
      {
        question: "Can I leave the keys and not be home?",
        answer:
          "Yes, if we can reach the unit and a tap. A service needs access, not a conversation — an arrangement with a neighbour or a helper is fine.",
      },
      {
        question: "Will the visit cost more if you find a fault?",
        answer:
          "A repair or a fault-find is a separate job from a service: a diagnosis is RM 120–180, and any part or extra is quoted before work starts, not added afterwards.",
      },
    ],
    ms: [
      {
        question: "Perlukah saya alihkan perabot sebelum servis?",
        answer:
          "Kosongkan lantai di bawah unit supaya tangga boleh berdiri di situ, dan alihkan apa-apa di hadapannya. Jika unit di atas katil, tanggalkan cadar atau beritahu kami semasa menempah.",
      },
      {
        question: "Ada apa-apa yang patut saya sediakan?",
        answer:
          "Paip dalam jarak hos, titik kuasa dekat unit, akses ke pengasing, dan alat kawalan. Yang terakhir itulah yang membolehkan setiap fungsi diuji sebelum kami pergi.",
      },
      {
        question: "Apa yang patut saya beritahu semasa menempah?",
        answer:
          "Apa yang unit lakukan dan bila, apa yang berubah sekitar masa itu, dan sama ada gas telah ditambah. Catatan seperti \"sejuk tengah malam, hangat menjelang 4 pagi\" bernilai sejam di lokasi.",
      },
      {
        question: "Bolehkah saya tinggalkan kunci dan tidak berada di rumah?",
        answer:
          "Boleh, jika kami boleh mencapai unit dan paip. Servis perlukan akses, bukan perbualan — pengaturan dengan jiran atau pembantu tidak mengapa.",
      },
      {
        question: "Adakah lawatan lebih mahal jika anda jumpa kerosakan?",
        answer:
          "Pembaikan atau carian kerosakan ialah kerja berasingan daripada servis: diagnosis RM 120–180, dan mana-mana bahagian atau tambahan disebut sebelum kerja bermula, bukan ditambah kemudian.",
      },
    ],
    zh: [
      {
        question: "保养之前要搬家具吗？",
        answer:
          "把机器下面的地面空出来，让梯子能站；机器前面挡着的东西挪开。机器在床的上方，就把床品收掉，或者预约时说一声。",
      },
      {
        question: "有什么我该先准备的？",
        answer:
          "水管够得着的水龙头、机器附近的插座、够得着隔离开关，还有遥控器。最后一样是走之前能把每个功能都测一遍的关键。",
      },
      {
        question: "预约的时候该说什么？",
        answer:
          "机器最近怎么了、什么时候开始的、那阵子周围有什么变化、有没有加过冷媒。「半夜冷、四点变温」这样一句话，值现场一个钟头。",
      },
      {
        question: "我可以留钥匙、人不在吗？",
        answer:
          "可以，只要我们能到机器、能到水龙头。保养要的是通行，不是对话 —— 跟邻居或者帮佣安排好就行。",
      },
      {
        question: "如果查出故障，这次上门会更贵吗？",
        answer:
          "维修或者排查跟保养是两件事：一次诊断 RM 120–180，任何零件或者加项都在动手之前报价，不是事后加。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["notCooling", "waterLeaking", "badSmell"],
    posts: ["aircond-maintenance-checklist", "wall-mounted-aircond-service-walkthrough", "aircond-booking-options-guide"],
  },
};

export default post;
