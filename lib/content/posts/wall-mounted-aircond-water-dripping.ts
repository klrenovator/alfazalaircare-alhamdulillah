import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "wall-mounted-aircond-water-dripping",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Air-cond water dripping: the four causes",
    ms: "Aircond menitis: empat punca utama",
    zh: "空调室内机滴水：四个原因",
  },
  excerpt: {
    en: "Water on the floor is not one fault. It is four different faults that look identical from below — and the test that separates them takes ten minutes and no tools.",
    ms: "Air di lantai bukan satu kerosakan. Ia empat kerosakan berbeza yang kelihatan sama dari bawah — dan ujian yang memisahkannya mengambil sepuluh minit tanpa alat.",
    zh: "地上有水，不是一个故障，而是四种从下面看一模一样的故障。分开它们只要十分钟，而且不用工具。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/wall-mounted-aircond-water-dripping.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Water beading at the lower corner of a wall-mounted unit with a folded towel on the tiled floor beneath it",
      ms: "Air bertakung pada penjuru bawah unit dinding dengan tuala terlipat di lantai berjubin di bawahnya",
      zh: "壁挂机下角挂着水滴，地砖上铺着一条折叠的毛巾",
    },
  },
  body: {
    en: [
      {
        heading: "Where the water actually comes from",
        paragraphs: [
          "An air-cond does not make water. It takes moisture out of the air onto a cold coil, and that condensate has to leave through a drain. Every drip you can see is a drop that failed to reach the drain, or a drop that never entered the drain in the first place.",
          "That is why the diagnosis starts with a question about the water, not about the machine. Is it coming from the indoor unit, from a pipe on the wall, or from the outdoor unit? Is it constant, or only in the first twenty minutes of running? Is it clear water, or does it have a smell?",
          "The four causes below account for almost everything. They are ordered by how often they occur and how little they cost to fix — because a customer who has been quoted an overhaul for a blocked drain is a customer who tells everyone.",
        ],
      },
      {
        heading: "1. A blocked drain, or a pan full of sludge",
        paragraphs: [
          "The drain pan sits under the coil and collects condensate, which is not clean water: it carries dust, lint and a little biological growth. Over eighteen months the pan gathers a film, the outlet starts to close, and the water finds the lowest edge of the casing instead of the pipe.",
          "The test: pull the filter, look up at the pan with a torch. Standing water, a brown tideline, or slime at the outlet confirms it. The fix is a flush of the pan and a blow-through of the line, which is part of any normal service and should never be sold as a repair.",
          "A drain that is clear but slow is the same fault earlier. It drains in the dry season and stains the ceiling in the wet one, because the pan only overflows when the air is heavy with moisture.",
        ],
      },
      {
        heading: "2. The unit is not level, or the pipe has a belly",
        paragraphs: [
          "A drain line relies on gravity the whole way. A sag between two clips, a pipe pushed uphill to clear a beam, or a unit hung half a degree the wrong way will hold water until it spills at the joint.",
          "This is common after a re-hang, a ceiling repair or an installation done in a hurry, and it is why the drip often appears months after the work rather than on the day. Look for water at the wall end of the casing, and for a pipe that dips in the middle.",
          "The fix here is mechanical, not chemical: re-level the indoor unit, re-clip the pipe to a continuous fall, and prove it by pouring a bottle of water into the pan and watching where it goes.",
        ],
      },
      {
        heading: "3. Ice on the coil, melting later",
        paragraphs: [
          "If the drip starts after the unit has run for a while and stops when it is switched off, the coil was probably frozen. Ice builds on a starved or air-starved coil, then melts all at once when the compressor stops, and the pan cannot take the volume.",
          "Two things cause it: not enough airflow (blocked filter, furry blower, closed return) or not enough refrigerant (a leak). The first is a service; the second is a leak test and a repair, and topping up gas without finding the leak is money spent twice.",
          "The tell is behaviour, not water: the unit blows weakly, the pipe outside is white with frost, and the room never quite reaches temperature. That is a different article on this site, and it is worth reading before you accept a gas top-up.",
        ],
      },
      {
        heading: "4. Condensation on the pipes, not the unit",
        paragraphs: [
          "Sometimes the indoor unit is innocent. The insulated copper pair running along the wall sweats where the insulation has split, gone brittle or was never fitted, and the water appears on the wall or in the trunking rather than at the casing.",
          "Run a hand along the pipe while the unit is working: cold pipe, damp insulation, drops at the same spot every time. Re-insulating a section is a small job; the mistake is to sell a chemical wash for it, which changes nothing.",
          "The same applies outdoors: a dripping outdoor unit is usually condensate from the condenser in humid weather, and is normal. Water pooling under it and running back towards the wall is not.",
        ],
        table: {
          head: ["What you see", "Most likely cause", "The test", "What fixes it"],
          rows: [
            ["Steady drip at the casing, worse on humid days", "Blocked drain or sludge in the pan", "Torch into the pan; standing water or slime", "Flush and prove the drain"],
            ["Water at the wall end, appears weeks after other work", "Unit not level or pipe with a sag", "Trace the pipe; look for a dip", "Re-level, re-clip, prove with water"],
            ["Starts after 20 minutes, stops when switched off", "Frozen coil melting", "Pipe outside frosted; weak airflow", "Find the cause — airflow or charge"],
            ["Damp patch on the wall, dry casing", "Insulation split on the pipe run", "Feel the pipe for a cold wet section", "Re-insulate the run"],
          ],
        },
      },
      {
        heading: "What to do before anyone arrives",
        paragraphs: [
          "Switch the unit off at the remote and, if water is anywhere near a socket or the ceiling board, at the isolator. Put a towel or bucket down rather than a bowl on a shelf. Do not open the casing, and do not chip ice off a coil with anything metal.",
          "Then write down three things: when the drip starts, whether it happens with the fan on high, and whether the room has been cooling properly. Those three answers decide which of the four causes above the technician tests first, and they save a visit.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dari mana air itu sebenarnya datang",
        paragraphs: [
          "Aircond tidak menghasilkan air. Ia mengeluarkan lembapan daripada udara ke atas gegelung sejuk, dan kondensat itu mesti keluar melalui saliran. Setiap titisan yang anda lihat ialah titisan yang gagal sampai ke saliran, atau titisan yang tidak pernah masuk ke saliran sejak awal.",
          "Sebab itu diagnosis bermula dengan soalan tentang air, bukan tentang mesin. Adakah ia datang dari unit dalam, dari paip di dinding, atau dari unit luar? Adakah ia berterusan, atau hanya pada dua puluh minit pertama operasi? Adakah ia air jernih, atau berbau?",
          "Empat punca di bawah merangkumi hampir segala-galanya. Ia disusun mengikut kekerapan dan kos pembaikan yang paling rendah — kerana pelanggan yang disebut harga overhaul untuk saliran tersumbat ialah pelanggan yang memberitahu semua orang.",
        ],
      },
      {
        heading: "1. Saliran tersumbat, atau dulang penuh lumpur",
        paragraphs: [
          "Dulang takungan terletak di bawah gegelung dan mengumpul kondensat, yang bukan air bersih: ia membawa habuk, bulu kain dan sedikit pertumbuhan biologi. Dalam tempoh lapan belas bulan dulang mengumpul lapisan, alur keluar mula tertutup, dan air mencari tepi selongsong yang paling rendah dan bukan paip.",
          "Ujiannya: tanggalkan penapis, sorot lampu ke dalam dulang. Air bertakung, garis mendapan coklat, atau lendir pada alur keluar mengesahkannya. Penyelesaiannya ialah bilas dulang dan hembus saluran, yang merupakan sebahagian daripada servis biasa dan tidak sepatutnya dijual sebagai pembaikan.",
          "Saliran yang jelas tetapi lambat ialah kerosakan yang sama pada peringkat awal. Ia mengalir pada musim kering dan meninggalkan kesan pada siling pada musim hujan, kerana dulang hanya melimpah apabila udara sarat lembapan.",
        ],
      },
      {
        heading: "2. Unit tidak rata, atau paip melengkung",
        paragraphs: [
          "Saluran saliran bergantung pada graviti sepanjang jalan. Lengkungan antara dua pengapit, paip yang dinaikkan untuk mengelak rasuk, atau unit yang digantung setengah darjah ke arah salah akan menahan air sehingga ia melimpah pada sambungan.",
          "Ini biasa selepas penggantungan semula, pembaikan siling atau pemasangan yang tergesa-gesa, dan sebabnya titisan sering muncul berbulan-bulan selepas kerja itu, bukan pada harinya. Perhatikan air di hujung dinding selongsong, dan paip yang menjunam di tengah.",
          "Penyelesaiannya mekanikal, bukan kimia: ratakan unit dalam, kapit semula paip supaya cerun berterusan, dan buktikan dengan menuang sebotol air ke dalam dulang dan melihat ke mana ia pergi.",
        ],
      },
      {
        heading: "3. Ais pada gegelung, mencair kemudian",
        paragraphs: [
          "Jika titisan bermula selepas unit beroperasi beberapa lama dan berhenti apabila ia dimatikan, kemungkinan besar gegelung telah berais. Ais terbentuk pada gegelung yang kekurangan aliran udara atau kekurangan bahan pendingin, kemudian mencair serentak apabila kompressor berhenti, dan dulang tidak dapat menampung isipadunya.",
          "Dua perkara menyebabkannya: aliran udara tidak cukup (penapis tersumbat, blower berbulu, laluan balik tertutup) atau bahan pendingin tidak cukup (kebocoran). Yang pertama ialah servis; yang kedua ialah ujian kebocoran dan pembaikan, dan menambah gas tanpa mencari kebocoran ialah wang yang dibelanjakan dua kali.",
          "Petandanya ialah tingkah laku, bukan air: unit meniup lemah, paip di luar putih dengan fros, dan bilik tidak pernah benar-benar mencapai suhu. Itu artikel lain di laman ini, dan elok dibaca sebelum anda menerima tambah gas.",
        ],
      },
      {
        heading: "4. Kondensasi pada paip, bukan pada unit",
        paragraphs: [
          "Kadang-kadang unit dalam tidak bersalah. Pasangan tembaga bertebat yang berjalan di dinding berpeluh di tempat penebatnya terbelah, menjadi rapuh atau tidak pernah dipasang, dan air muncul di dinding atau dalam trunking, bukan pada selongsong.",
          "Jalankan tangan di sepanjang paip semasa unit beroperasi: paip sejuk, penebat lembap, titisan pada titik yang sama setiap kali. Menebat semula satu bahagian ialah kerja kecil; kesilapannya ialah menjual cuci kimia untuknya, yang tidak mengubah apa-apa.",
          "Perkara sama berlaku di luar: unit luar yang menitis biasanya kondensat daripada kondenser dalam cuaca lembap, dan itu normal. Air bertakung di bawahnya dan mengalir balik ke arah dinding bukan normal.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Punca paling mungkin", "Ujiannya", "Apa yang membetulkannya"],
          rows: [
            ["Titisan tetap pada selongsong, lebih teruk pada hari lembap", "Saliran tersumbat atau lumpur dalam dulang", "Sorot lampu ke dulang; air bertakung atau lendir", "Bilas dan buktikan saliran"],
            ["Air di hujung dinding, muncul beberapa minggu selepas kerja lain", "Unit tidak rata atau paip melengkung", "Jejaki paip; cari lekuk", "Ratakankan, kapit semula, buktikan dengan air"],
            ["Bermula selepas 20 minit, berhenti apabila dimatikan", "Gegelung berais mencair", "Paip di luar berfros; aliran udara lemah", "Cari puncanya — aliran udara atau cas"],
            ["Kesan lembap di dinding, selongsong kering", "Penebat paip terbelah", "Raba paip untuk bahagian sejuk dan basah", "Tebat semula bahagian itu"],
          ],
        },
      },
      {
        heading: "Apa yang perlu dibuat sebelum sesiapa tiba",
        paragraphs: [
          "Matikan unit dengan alat kawalan dan, jika air berhampiran soket atau papan siling, pada pengasing. Letakkan tuala atau baldi, bukan mangkuk di atas rak. Jangan buka selongsong, dan jangan ketuk ais pada gegelung dengan apa-apa logam.",
          "Kemudian catat tiga perkara: bila titisan bermula, sama ada ia berlaku dengan kipas pada kelajuan tinggi, dan sama ada bilik menjadi sejuk dengan betul. Tiga jawapan itu menentukan punca mana yang diuji dahulu, dan ia menjimatkan satu lawatan.",
        ],
      },
    ],
    zh: [
      {
        heading: "水到底从哪里来",
        paragraphs: [
          "空调不造水。它把空气里的水汽凝结到冷盘管上，这些冷凝水必须从排水管走掉。你看到的每一滴水，都是没走到排水口的水 —— 或者从一开始就没进排水口的水。",
          "所以判断要从「水」问起，而不是从机器问起。水是从室内机来的、从墙上的管子来的，还是从室外机来的？是连续滴，还是刚开机的头二十分钟才滴？是清水，还是有味道？",
          "下面四类原因几乎覆盖了全部情况，按出现频率和修理成本从低到高排 —— 因为被为了一个堵住的排水口报价大修的客户，会把这件事告诉所有人。",
        ],
      },
      {
        heading: "一、排水堵了，或者接水盘积了泥",
        paragraphs: [
          "接水盘在盘管下面接冷凝水，而那不是干净的水：带着灰、棉絮和一点生物膜。十八个月下来，盘里积一层膜，出水口开始收窄，水就去找外壳最低的那条边，而不是走管子。",
          "验证：拆下滤网，用手电照进接水盘。有存水、有褐色水痕、出水口有黏液，就是它。处理是冲盘、吹通管路 —— 这本来就属于常规保养，不该当成「维修」另收一笔。",
          "「通但不快」是同一种故障的早期。旱季它还流得动，雨季就成了天花板上的水渍，因为只有空气里水汽重的时候盘才会满出来。",
        ],
      },
      {
        heading: "二、机器没装平，或者管子中间塌了",
        paragraphs: [
          "排水靠的是一路的重力。两个管卡之间下坠、为了躲梁被推高、或者机器挂歪了半度，水就会积在那里，直到从接头溢出来。",
          "这种情况常在重新挂机、修天花板或者赶工的安装之后出现，也正因为如此，滴水往往在完工几个月后才来，而不是当天。看外壳靠墙那一端有没有水，看管子中间有没有下坠。",
          "解决办法是机械的，不是化学的：把室内机调平、按连续下坡重新打卡子，然后往盘里倒一瓶水，看它究竟往哪儿走。",
        ],
      },
      {
        heading: "三、盘管结冰，之后化水",
        paragraphs: [
          "如果水是开机一段时间后才开始滴、关机就停，那多半是盘管结过冰。缺风或者缺冷媒的盘管会结冰，压缩机一停，冰一次化开，接水盘接不住这个量。",
          "原因只有两类：风不够（滤网堵、风轮毛了、回风被挡）或者冷媒不够（漏）。前一种是保养；后一种是查漏再修 —— 不查漏只加气，是同一个钱花两次。",
          "线索不在水，而在行为：出风弱、室外管结白霜、房间永远差一点点。这一页网站上有专门一篇讲它，在接受「加气」之前值得先读。",
        ],
      },
      {
        heading: "四、是管子出汗，不是机器漏水",
        paragraphs: [
          "有时候室内机是无辜的。沿墙走的那对铜管，在保温层裂开、老化变脆或者当初就没包好的地方会出汗，水出现在墙面或线槽里，而不是外壳上。",
          "机器运行时用手摸一遍管子：管子是冷的、保温层是湿的、每次都在同一个点滴水。补一段保温是小活；错的是为它卖一次化学清洗 —— 那什么都不会改变。",
          "室外也一样：潮湿天气下室外机滴水，通常是冷凝器的冷凝水，正常。但如果水在机下积起来、又往墙那边流，就不正常了。",
        ],
        table: {
          head: ["你看到的现象", "最可能的原因", "怎么验证", "怎么解决"],
          rows: [
            ["外壳持续滴水，潮湿天更严重", "排水堵了或盘里积泥", "手电照接水盘，看存水或黏液", "冲盘并验证排水"],
            ["水在靠墙那端，其他工程后几周才出现", "机器不平或管子下坠", "顺着管子找塌陷处", "调平、重新打卡、倒水验证"],
            ["开机二十多分钟后开始，关机即停", "结冰融化", "室外管结霜、出风弱", "找出原因：风量或冷媒"],
            ["墙上有湿痕，外壳是干的", "管路保温层破裂", "摸管子找又冷又湿的一段", "重新包好那一段"],
          ],
        },
      },
      {
        heading: "等技师上门之前该做什么",
        paragraphs: [
          "先用遥控器关机；如果水靠近插座或天花板，就在隔离开关处断电。地上铺毛巾或放桶，别把碗放在架子上。不要自己拆外壳，更不要拿任何金属去敲盘管上的冰。",
          "然后记下三件事：什么时候开始滴、开大风时会不会滴、房间这段时间冷不冷。这三个答案决定了先测哪一类原因，也能省掉一次上门。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is a dripping unit an emergency?",
        answer:
          "Usually not, but it becomes one when the water is above a ceiling board, near a socket or running into a wall. Switch it off at the isolator in those cases and stop using the unit until it has been looked at.",
      },
      {
        question: "Can I keep using it with a towel under it?",
        answer:
          "For a day or two, if the water is landing on a floor you can dry. Not for a week: a pan that is overflowing is also a pan growing things, and running a frozen coil damages the compressor over time.",
      },
      {
        question: "Why did it only start after the last service?",
        answer:
          "Two common reasons: the drain was not proved with water after the flush, or the unit was moved slightly while the casing was off. Both are installation-side mistakes, and both are the company's job to put right, not a new fault to be quoted.",
      },
      {
        question: "The drip stops by itself after a while. Should I still book a visit?",
        answer:
          "Yes, but not urgently. A drain that clears itself is a drain that is nearly blocked, and it will wet the wall again on the next humid week. Ask for the drain to be flushed and the pan cleaned, not just the filter.",
      },
      {
        question: "Water is coming from the outdoor unit, is that normal?",
        answer:
          "Condensate from the outdoor coil is normal on a humid day, in small amounts. A steady stream, or water from the indoor unit's casing, points to a drain or a frozen coil and needs a visit.",
      },
    ],
    ms: [
      {
        question: "Adakah unit yang menitis satu kecemasan?",
        answer:
          "Biasanya tidak, tetapi ia menjadi kecemasan apabila air berada di atas papan siling, berhampiran soket atau mengalir ke dalam dinding. Dalam kes itu matikan pada pengasing dan berhenti menggunakan unit sehingga ia diperiksa.",
      },
      {
        question: "Bolehkah saya terus menggunakannya dengan tuala di bawahnya?",
        answer:
          "Untuk sehari dua, jika air jatuh ke lantai yang boleh dikeringkan. Jangan seminggu: dulang yang melimpah juga dulang yang menumbuhkan sesuatu, dan gegelung yang berais merosakkan kompressor lama-kelamaan.",
      },
      {
        question: "Kenapa ia mula menitis hanya selepas servis terakhir?",
        answer:
          "Dua sebab biasa: saliran tidak dibuktikan dengan air selepas dibilas, atau unit tersentuh sedikit semasa selongsong dibuka. Kedua-duanya kesilapan pihak pemasangan, dan kedua-duanya tanggungjawab syarikat untuk membetulkan, bukan kerosakan baharu untuk disebut harga.",
      },
      {
        question: "Titisan berhenti sendiri selepas beberapa ketika. Perlu saya tetap tempah lawatan?",
        answer:
          "Ya, tetapi tidak mendesak. Saliran yang membersihkan sendiri ialah saliran yang hampir tersumbat, dan ia akan membasahi dinding semula pada minggu lembap berikutnya. Minta saliran dibilas dan dulang dicuci, bukan hanya penapis.",
      },
      {
        question: "Air keluar dari unit luar, adakah itu normal?",
        answer:
          "Kondensat dari gegelung luar normal pada hari lembap, dalam jumlah kecil. Aliran berterusan, atau air dari selongsong unit dalam, menunjuk kepada saliran atau gegelung beku dan memerlukan lawatan.",
      },
    ],
    zh: [
      {
        question: "滴水算紧急情况吗？",
        answer:
          "通常不算。但如果水在天花板上面、靠近插座、或者渗进墙里，就算。那种情况先在隔离开关断电，等检查过再用。",
      },
      {
        question: "垫条毛巾继续用可以吗？",
        answer:
          "水落在地板上、能擦干的话，用一两天可以。用一周不行：溢水的接水盘同时也是在长东西的盘，而结冰的盘管久了会伤压缩机。",
      },
      {
        question: "为什么上次保养之后才开始滴？",
        answer:
          "两个常见原因：冲完排水没有倒水验证，或者拆外壳时机器被碰歪了一点。两者都是施工方的失误，属于该由公司修好的范围，不是可以拿来报价的新故障。",
      },
      {
        question: "滴水过一阵子自己停了，还需要约人吗？",
        answer:
          "要，但不急。会自己停的排水就是快堵住的排水，下个潮湿的星期还会再弄湿墙面。要求冲洗排水管、清洗接水盘，而不是只洗滤网。",
      },
      {
        question: "室外机在滴水，正常吗？",
        answer:
          "潮湿天室外翅片有少量冷凝水是正常的。持续的水流，或水从室内机外壳出来，说明排水有问题或翅片结冰，需要上门。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["waterLeaking", "freezing", "weakAirflow"],
    posts: ["wall-mounted-aircond-freezing-up", "wall-mounted-aircond-service-walkthrough", "wall-mounted-aircond-monthly-check"],
  },
};

export default post;
