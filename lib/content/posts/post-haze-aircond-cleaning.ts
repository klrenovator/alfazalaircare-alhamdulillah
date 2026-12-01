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
  readingMinutes: 6,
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
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["weakAirflow", "badSmell"],
  },
};

export default post;
