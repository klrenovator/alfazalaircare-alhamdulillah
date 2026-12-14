import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "post-haze-aircond-cleaning",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "After the haze, and after a renovation: what the air-cond actually needs",
    ms: "Selepas jerebu, dan selepas renovasi: apa yang aircond sebenarnya perlukan",
    zh: "烟霾过后、装修过后：冷气真正需要什么",
  },
  excerpt: {
    en: "Two events load a coil faster than a whole year of ordinary dust. Neither is fixed by rinsing the filter, and one of them is abrasive.",
    ms: "Dua peristiwa memenuhi gegelung lebih cepat daripada setahun habuk biasa. Kedua-duanya tidak selesai dengan membilas penapis, dan salah satunya bersifat melelas.",
    zh: "有两件事，比一整年的普通灰尘更快把盘管填满。两件都不是「冲一下滤网」能解决的，其中一件还会磨损。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/post-haze-aircond-cleaning.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A hazy city skyline seen through a window with an air-cond unit in the foreground",
      ms: "Latar langit bandar berkabus dilihat melalui tingkap dengan unit aircond di hadapan",
      zh: "透过窗户看出去是烟霾中的城市天际线，前景是一台冷气机",
    },
  },
  body: {
    en: [
      {
        heading: "What haze does that ordinary dust does not",
        paragraphs: [
          "Haze is fine particulate — small enough to pass through a filter that would stop a visible dust fibre. It accumulates in the gaps between the coil fins, and in a humid room it binds with condensation into a film rather than sitting as loose dust.",
          "That film is far harder to shift than dust, and it does not rinse away. A unit that ran through a bad haze season often needs a chemical wash a few months earlier than its normal schedule.",
        ],
      },
      {
        heading: "The week the air clears",
        paragraphs: [
          "Clean the filters twice in that first week — the first clean removes what accumulated, the second catches what was drawn in while the machine ran to keep the room breathable.",
          "Then look at the coil through the grille. Light visible through the fins means it is still passable. A grey, felted surface means the particulate has already matted, and no filter rinse will reach it.",
        ],
      },
      {
        heading: "The outdoor unit gets hit too",
        paragraphs: [
          "Haze settles on the condenser as well, and that is the coil that dumps the heat. A dirty condenser raises the head pressure and the current draw, and the effect is worst in exactly the weather when the unit is working hardest.",
          "Hose the condenser down from the front, with the power off, at low pressure — not a jet that bends the fins. If it has not been cleaned in years, have it done while the technician is there for the indoor unit.",
        ],
      },
      {
        heading: "Renovation dust is a different animal",
        paragraphs: [
          "Cement and plaster dust is alkaline and abrasive. It settles on the coil, in the blower, and on the drain pan, and the fine fraction behaves like a sponge when the coil gets wet — it holds moisture against the aluminium and clogs the fins from the inside of the mat.",
          "It also gets into the drain line, mixes with condensate and sets. A unit that ran during hacking and skimming work commonly ends up with a blocked drain a few weeks later, and a repair call for a leak that is really a cleaning issue.",
        ],
      },
      {
        heading: "How to survive a renovation",
        paragraphs: [
          "Cover the indoor unit with a plastic sheet taped at the edges before any hacking starts — and switch it off while work is happening. Dust drawn through a running unit is dust you cannot reach afterwards.",
          "After the work finishes, do not simply run the unit to \"clear the air\". Vacuum the room first, then clean the filters, then run it. Otherwise you are pulling the last of the dust straight into the coil.",
        ],
      },
      {
        heading: "When it needs more than a filter clean",
        paragraphs: [
          "After a bad haze season, after any renovation that involved hacking, or after painting and sanding in the same room: book a chemical wash rather than a basic service. The basic service cleans the reachable surfaces; the dust in question is not on a reachable surface.",
          "If anyone in the house has asthma or allergies, treat this as routine rather than reactive — a matted coil and a mouldy blower are exactly the conditions that make a room uncomfortable for them.",
        ],
      },
      {
        heading: "A short checklist",
        paragraphs: [
          "Filters cleaned twice in the week the air clears. Coil checked through the grille with a torch. Outdoor condenser hosed at low pressure. Drain tested by pouring water in. Chemical wash booked if the coil is matted, if there was renovation work, or if it has been a year.",
          "None of it takes long. All of it is cheaper than the compressor repair that a blocked coil eventually causes.",
        ],
      },
      {
        heading: "Three kinds of dust, three different jobs",
        paragraphs: [
          "Haze, renovation dust and ordinary household dust all end up in the same filter, but they do different things to the coil. Treating them the same is why a unit cleaned after a renovation still smells, and why a unit cleaned after the haze still loses airflow.",
        ],
        table: {
          head: ["What got in", "What it does", "What clears it"],
          rows: [
            ["Haze particles, fine and sticky", "Coats the coil face and the blower, holds moisture", "A wash with the blower reached, then dry running"],
            ["Renovation dust, cement and plaster", "Sets hard on a damp coil, blocks the drain", "A wash, plus a drain flush under pressure"],
            ["Ordinary household dust", "Clogs the filter first, the coil slowly", "Filter rinse, wash once a year"],
            ["Cooking grease", "Sticks to the blower wheel and never dries", "A wash with degreaser, not water alone"],
            ["Pollen from garden or trees", "Fine, and feeds mould on a damp coil", "A wash plus a dry-running habit"],
          ],
        },
      },
      {
        heading: "The week the air clears",
        paragraphs: [
          "Most damage from haze happens after it ends, when the unit is run hard again on a coated coil. Five steps in that week, in this order, are what keeps the bill down.",
        ],
        bullets: [
          "Rinse the filters first — before any technician visit, and before running it for long.",
          "Run the fan only for an hour on a dry day, to move moisture out of the unit.",
          "Book a wash if the airflow is visibly weaker than last year, not only if it smells.",
          "Rinse the outdoor coil with a hose from the inside out, power off at the breaker.",
          "Replace the filter if it is torn or has stopped holding its shape; a baggy filter bypasses dust.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang jerebu buat dan habuk biasa tidak",
        paragraphs: [
          "Jerebu ialah zarah halus — cukup kecil untuk melepasi penapis yang akan menahan gentian habuk yang kelihatan. Ia terkumpul di celah sirip gegelung, dan dalam bilik lembap ia bergabung dengan kondensat menjadi filem, bukan tinggal sebagai habuk longgar.",
          "Filem itu jauh lebih sukar dialihkan daripada habuk, dan ia tidak hilang dengan bilasan. Unit yang berjalan sepanjang musim jerebu teruk selalunya memerlukan cucian kimia beberapa bulan lebih awal daripada jadual biasa.",
        ],
      },
      {
        heading: "Minggu udara kembali cerah",
        paragraphs: [
          "Cuci penapis dua kali pada minggu pertama itu — cucian pertama membuang apa yang terkumpul, yang kedua menangkap apa yang disedut semasa mesin berjalan untuk mengekalkan bilik boleh bernafas.",
          "Kemudian lihat gegelung melalui grill. Cahaya yang menembusi sirip bermakna ia masih boleh dilalui. Permukaan kelabu dan berbulu bermakna zarah itu sudah memadat, dan tiada bilasan penapis akan sampai ke situ.",
        ],
      },
      {
        heading: "Unit luar juga terkena",
        paragraphs: [
          "Jerebu turut mendap pada kondenser, dan itulah gegelung yang membuang haba. Kondenser kotor menaikkan tekanan kepala dan arus, dan kesannya paling buruk tepat pada cuaca ketika unit bekerja paling kuat.",
          "Siram kondenser dari hadapan, dengan kuasa dimatikan, pada tekanan rendah — bukan jet yang membengkokkan sirip. Jika ia tidak dicuci bertahun-tahun, buat sekali semasa juruteknik ada untuk unit dalaman.",
        ],
      },
      {
        heading: "Habuk renovasi ialah jenis lain",
        paragraphs: [
          "Habuk simen dan plaster bersifat alkali dan melelas. Ia mendap pada gegelung, dalam blower, dan pada dulang takungan, dan pecahan halusnya berkelakuan seperti span apabila gegelung basah — ia menyimpan kelembapan pada aluminium dan menyumbat sirip dari dalam lapisan itu.",
          "Ia juga masuk ke saluran saliran, bercampur dengan kondensat dan mengeras. Unit yang berjalan semasa kerja menebuk dan melepa selalunya berakhir dengan saliran tersumbat beberapa minggu kemudian, dan panggilan pembaikan untuk kebocoran yang sebenarnya isu cucian.",
        ],
      },
      {
        heading: "Cara melaluinya semasa renovasi",
        paragraphs: [
          "Tutup unit dalaman dengan kepingan plastik yang dilekatkan pada tepinya sebelum kerja menebuk bermula — dan matikannya semasa kerja berjalan. Habuk yang disedut melalui unit yang berjalan ialah habuk yang tidak dapat anda capai selepasnya.",
          "Selepas kerja selesai, jangan sekadar jalankan unit untuk \"membersihkan udara\". Vakum bilik dahulu, kemudian cuci penapis, kemudian jalankan. Jika tidak, anda menarik sisa habuk terus ke dalam gegelung.",
        ],
      },
      {
        heading: "Bila ia perlukan lebih daripada cucian penapis",
        paragraphs: [
          "Selepas musim jerebu teruk, selepas sebarang renovasi yang melibatkan kerja menebuk, atau selepas mengecat dan mengampelas dalam bilik yang sama: tempah cucian kimia, bukan servis asas. Servis asas mencuci permukaan yang boleh dicapai; habuk yang dimaksudkan bukan pada permukaan yang boleh dicapai.",
          "Jika ada penghuni yang menghidap asma atau alahan, anggap ini rutin dan bukan tindak balas — gegelung yang memadat dan blower berkulat ialah keadaan yang membuat bilik tidak selesa untuk mereka.",
        ],
      },
      {
        heading: "Senarai semak ringkas",
        paragraphs: [
          "Penapis dicuci dua kali pada minggu udara cerah. Gegelung diperiksa melalui grill dengan lampu suluh. Kondenser luar disiram pada tekanan rendah. Saliran diuji dengan menuang air. Cucian kimia ditempah jika gegelung memadat, jika ada kerja renovasi, atau jika sudah setahun.",
          "Tiada satu pun mengambil masa lama. Semuanya lebih murah daripada pembaikan kompressor yang akhirnya disebabkan oleh gegelung tersumbat.",
        ],
      },
      {
        heading: "Tiga jenis habuk, tiga kerja berbeza",
        paragraphs: [
          "Jerebu, habuk renovasi dan habuk rumah biasa semuanya berakhir dalam penapis yang sama, tetapi ia melakukan perkara berbeza pada gegelung. Melayan semuanya sama ialah sebab unit yang dicuci selepas renovasi masih berbau, dan unit yang dicuci selepas jerebu masih kehilangan aliran udara.",
        ],
        table: {
          head: ["Apa yang masuk", "Apa yang ia lakukan", "Apa yang membersihkannya"],
          rows: [
            ["Zarah jerebu, halus dan melekit", "Menyalut muka gegelung dan blower, menahan kelembapan", "Cucian yang sampai ke blower, kemudian berjalan kering"],
            ["Habuk renovasi, simen dan lepa", "Mengeras pada gegelung lembap, menyumbat saliran", "Cucian, ditambah kumbahan saliran bertekanan"],
            ["Habuk rumah biasa", "Menyumbat penapis dahulu, gegelung perlahan-lahan", "Bilas penapis, cuci sekali setahun"],
            ["Gris masak", "Melekat pada roda blower dan tidak pernah kering", "Cucian dengan penyahgris, bukan air sahaja"],
            ["Debunga dari taman atau pokok", "Halus, dan menyuburkan kulat pada gegelung lembap", "Cucian ditambah tabiat berjalan kering"],
          ],
        },
      },
      {
        heading: "Minggu udara kembali cerah",
        paragraphs: [
          "Kebanyakan kerosakan daripada jerebu berlaku selepas ia berakhir, ketika unit dijalankan keras semula pada gegelung yang bersalut. Lima langkah pada minggu itu, mengikut urutan ini, ialah apa yang menahan bil daripada naik.",
        ],
        bullets: [
          "Bilas penapis dahulu — sebelum mana-mana lawatan juruteknik, dan sebelum ia dijalankan lama.",
          "Jalankan kipas sahaja selama sejam pada hari kering, untuk mengeluarkan kelembapan dari unit.",
          "Tempah cucian jika aliran udara jelas lebih lemah daripada tahun lepas, bukan hanya jika berbau.",
          "Bilas gegelung luaran dengan hos dari dalam ke luar, kuasa dimatikan pada pemutus.",
          "Ganti penapis jika ia koyak atau tidak lagi mengekalkan bentuknya; penapis longgar membiarkan habuk lalu.",
        ],
      },
    ],
    zh: [
      {
        heading: "烟霾做的事，普通灰尘做不到",
        paragraphs: [
          "烟霾是很细的颗粒 —— 细到能穿过会拦下一根看得见灰尘的滤网。它积在盘管铝片的缝里，而在潮湿的房间里，它会和冷凝水结成一层面，而不是像灰尘那样松散地待着。",
          "那层面比灰难清得多，也冲不掉。熬过一季严重烟霾的机器，往往比正常节奏早几个月就要做化学清洗。",
        ],
      },
      {
        heading: "空气转好的那一周",
        paragraphs: [
          "那一周洗两次滤网 —— 第一次清掉积下的，第二次接住机器为了维持室内可呼吸而吸进来的。",
          "然后隔着格栅看盘管。能从铝片缝看见光，说明还通得过；表面发灰、起毛 —— 颗粒已经结成毡，冲滤网永远到不了那里。",
        ],
      },
      {
        heading: "室外机也中招",
        paragraphs: [
          "烟霾同样落在散热器上，而那是负责排热的盘管。散热器脏了，高压和电流都上升，而影响最严重的时候，正是机器最吃力的那种天气。",
          "断电、从正面低压冲洗 —— 不要用会把铝片打弯的高压水柱。几年没洗的，趁师傅在的时候一起做。",
        ],
      },
      {
        heading: "装修的灰是另一种东西",
        paragraphs: [
          "水泥和石膏灰是碱性的、有磨蚀性的。它落在盘管、风轮和接水盘上；盘管一湿，那层细灰就像海绵 —— 把水按在铝片上，并从毡的内部把缝隙堵死。",
          "它还会跑进排水管，和冷凝水混在一起、结住。装修期间开着的机器，常在几周后排水堵住，然后接到一通「漏水」的报修 —— 那其实是清洗问题。",
        ],
      },
      {
        heading: "装修期间怎么保住机器",
        paragraphs: [
          "开工打墙之前，先用塑料布把室内机盖起来、四周贴好 —— 施工期间关机。从运转中的机器吸进去的灰，之后您再也够不着。",
          "完工后，别只是「开冷气把空气清一清」。先吸尘，再洗滤网，然后才开机。不然，您是把最后那点灰直接送进盘管。",
        ],
      },
      {
        heading: "什么时候需要的不只是洗滤网",
        paragraphs: [
          "严重烟霾季过后、任何有打墙的装修过后、或在同一个房间里油漆打磨过后：约化学清洗，不是基本保养。基本保养清的是够得着的表面，而这些灰不在那里。",
          "家里有人哮喘或过敏的，把这件事当成日常，不要等到出问题 —— 结毡的盘管和发霉的风轮，正是让他们难受的那种环境。",
        ],
      },
      {
        heading: "一份短清单",
        paragraphs: [
          "空气转好那周洗两次滤网。拿手电隔着格栅看盘管。室外散热器低压冲洗。倒水试排水。盘管结毡、做过装修、或者已经一年 —— 约化学清洗。",
          "每一样都不花多久。全部加起来，也比一块堵死的盘管最后造成的压缩机维修便宜。",
        ],
      },
      {
        heading: "三种灰，三种不同的活",
        paragraphs: [
          "烟霾、装修灰和家里的普通灰尘，最后都进同一张滤网，但它们对盘管做的事不一样。把它们当成同一种，就是「装修后洗过还臭」和「烟霾后洗过还是不冷」的原因。",
        ],
        table: {
          head: ["进来的是什么", "它做了什么", "什么才清得掉"],
          rows: [
            ["烟霾颗粒，细而黏", "糊在盘管正面和风轮上，留得住水", "洗到风轮的清洗，然后开送风吹干"],
            ["装修灰、水泥和灰泥", "在潮湿的盘管上结硬，堵住排水", "清洗，外加高压疏通排水"],
            ["普通家用灰尘", "先堵滤网，再慢慢堵盘管", "冲滤网，一年洗机一次"],
            ["厨房油污", "粘在风轮上，永远不干", "用去油剂洗，光用水不行"],
            ["花园或树木的花粉", "很细，在潮湿的盘管上养霉", "清洗，加上开送风吹干的习惯"],
          ],
        },
      },
      {
        heading: "空气转好那一周",
        paragraphs: [
          "烟霾造成的损坏，大多发生在它结束之后 —— 机器又满负荷开起来，盘管却还糊着一层。那一周按这个顺序做五步，帐单才不会跳。",
        ],
        bullets: [
          "先冲滤网 —— 在叫技师之前，也在长时间开机之前。",
          "挑一个干燥的日子，只开送风一小时，把机器里的水汽带走。",
          "风量明显比去年弱就预约洗机，不要等到有味道才做。",
          "室外盘管用水管由内向外冲，先在电闸断电。",
          "滤网破了、或已经定不住形状就换掉；松垮的滤网等于让灰尘绕过去。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["weakAirflow", "badSmell"],
  },
  faqs: {
    en: [
      {
        question: "Is it safe to run the air-cond during the haze?",
        answer: "Closed windows and a running unit is what most households do, and the filter catches the coarse part. What it does not catch is the fine fraction, and the unit is not a purifier. Run it, rinse the filters more often while the haze lasts, and do not treat the room as filtered air.",
      },
      {
        question: "Does an air purifier make air-cond cleaning unnecessary?",
        answer: "No, and the two do different jobs. A purifier filters the room; the air-cond filters itself, badly, and then grows mould on the parts it keeps damp. A purifier helps the room and does nothing for the coil, the blower or the drain.",
      },
      {
        question: "Does the outdoor unit need cleaning after haze?",
        answer: "It needs a rinse if the coil face is visibly dull, because a coated outdoor coil rejects heat more slowly and the compressor runs longer for the same cooling. Power off at the breaker, hose from the inside out, and never with a pressure jet.",
      },
      {
        question: "Does a wash straight after the haze help or is it wasted?",
        answer:
          "It helps, but timing matters: the week the air settles is the right moment, because the fine particles have finished arriving. Washing during the worst days means the coil is dirty again within a fortnight.",
      },
      {
        question: "The indoor unit smells after renovation. Is that different from haze?",
        answer:
          "Yes. Renovation dust is coarse and settles on the blower and the pan; it also carries paint and adhesive vapour that coat the coil. That job needs the blower cleaned and the coil washed, not a filter rinse.",
      },
    ],
    ms: [
      {
        question: "Adakah selamat menggunakan aircond semasa jerebu?",
        answer: "Tingkap tertutup dan unit berjalan ialah apa yang kebanyakan rumah lakukan, dan penapis menangkap bahagian kasar. Yang tidak ditangkap ialah pecahan halus, dan unit itu bukan penulen. Jalankan, bilas penapis lebih kerap sepanjang jerebu, dan jangan anggap bilik itu udara bertapis.",
      },
      {
        question: "Adakah penulen udara menjadikan cucian aircond tidak perlu?",
        answer: "Tidak, dan kedua-duanya melakukan kerja berbeza. Penulen menapis bilik; aircond menapis dirinya sendiri, dengan tidak sempurna, dan kemudian menumbuhkan kulat pada bahagian yang dibiarkannya lembap. Penulen membantu bilik dan tidak melakukan apa-apa untuk gegelung, blower atau saliran.",
      },
      {
        question: "Adakah unit luaran perlu dicuci selepas jerebu?",
        answer: "Ia perlu dibilas jika muka gegelung kelihatan kusam, kerana gegelung luaran bersalut menolak haba lebih perlahan dan kompressor berjalan lebih lama untuk penyejukan yang sama. Kuasa dimatikan pada pemutus, hos dari dalam ke luar, dan jangan sekali-kali dengan jet tekanan.",
      },
      {
        question: "Adakah cucian sejurus selepas jerebu membantu atau sia-sia?",
        answer:
          "Ia membantu, tetapi masanya penting: minggu udara reda ialah saat yang tepat, kerana zarah halus sudah berhenti tiba. Mencuci ketika hari paling teruk bermakna gegelung kotor semula dalam dua minggu.",
      },
      {
        question: "Unit dalam berbau selepas renovasi. Adakah ia berbeza daripada jerebu?",
        answer:
          "Ya. Habuk renovasi kasar dan mendap pada blower dan dulang; ia juga membawa wap cat dan pelekat yang menyaluti gegelung. Kerja itu memerlukan blower dicuci dan gegelung dibasuh, bukan penapis dibilas.",
      },
    ],
    zh: [
      {
        question: "烟霾期间开冷气安全吗？",
        answer: "关窗开冷气，是大多数家庭的做法，滤网确实拦下了粗的那部分。拦不住的是细颗粒，而机器本身不是净化器。可以开，烟霾期间更勤地冲滤网，但不要把房间当成「过滤过的空气」。",
      },
      {
        question: "有空气净化器，还需要洗冷气吗？",
        answer: "需要，两者干的不是一件事。净化器过滤的是房间；冷气过滤的是它自己，而且过滤得很差，然后把留在潮湿处的部位养成霉。净化器帮房间，对盘管、风轮、排水一点忙都帮不上。",
      },
      {
        question: "烟霾过后室外机要洗吗？",
        answer: "盘管正面明显发暗就该冲一下：外面糊了一层，排热就慢，同样的冷量压缩机要跑更久。做法是电闸断电、由内向外用水管冲，绝不能用高压水枪。",
      },
      {
        question: "雾霾过后马上洗有用，还是白洗？",
        answer:
          "有用，但时机重要：空气落定的那一周才是对的时候，因为细颗粒已经不再来了。最糟的那几天洗，两周后翅片又脏了。",
      },
      {
        question: "装修后室内机有味道，和雾霾一样吗？",
        answer:
          "不一样。装修灰粗，会沉在风轮和接水盘上；它还带着油漆和胶的挥发物糊在翅片上。这种活要洗风轮、洗翅片，不是冲一下滤网。",
      },
    ],
  },
  };

export default post;
