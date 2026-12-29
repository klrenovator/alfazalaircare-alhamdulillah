import type { Locale } from "@/lib/i18n/config";
import type { HpBandKey } from "@/lib/content/hp-pages";
import { href, type RouteKey } from "@/lib/i18n/routes";
import { priceText } from "@/lib/pricing";
import { rowsForBand, type HpSystem } from "@/lib/pricing/hp-bands";

/**
 * The three jobs a capacity page is asked about, answered inside that page.
 *
 * `docs/expansion/page-opportunity-matrix.csv` (row S4-09) settles the shape:
 * an HP × service long tail ("1.5 HP chemical wash", "2.0 HP installation") is
 * served by an **anchor section on the band page**, never by a second URL that
 * would compete with the band page for the same intent. This module holds that
 * on-page content, one block per band and job, with the price read from the
 * same approved row the table above already prints.
 */

export type HpServiceAnchorKey = "chemicalWash" | "chemicalOverhaul" | "installation";

interface AnchorCopy {
  heading: string;
  body: string;
  points: string[];
  never: string;
}

const BAND_META: Record<HpBandKey, { system: HpSystem; label: string }> = {
  wall15: { system: "wall", label: "1.0–1.5 HP" },
  wall25: { system: "wall", label: "2.0–2.5 HP" },
  wall35: { system: "wall", label: "3.0–3.5 HP" },
  cassette15: { system: "cassette", label: "1.0–1.5 HP" },
  cassette25: { system: "cassette", label: "2.0–2.5 HP" },
  cassette35: { system: "cassette", label: "3.0–3.5 HP" },
  cassette45: { system: "cassette", label: "4.0–4.5 HP" },
  cassette56: { system: "cassette", label: "5.0–6.0 HP" },
};

const ANCHOR_IDS: Record<HpServiceAnchorKey, string> = {
  chemicalWash: "chemical-wash",
  chemicalOverhaul: "chemical-overhaul",
  installation: "installation",
};

const ANCHOR_CATEGORY: Record<HpServiceAnchorKey, string> = {
  chemicalWash: "Chemical Wash",
  chemicalOverhaul: "Chemical Overhaul",
  installation: "New Installation",
};

const ANCHOR_ROUTE: Record<HpSystem, Record<HpServiceAnchorKey, RouteKey>> = {
  wall: {
    chemicalWash: "wallWash",
    chemicalOverhaul: "wallOverhaul",
    installation: "wallInstall",
  },
  cassette: {
    chemicalWash: "cassetteWash",
    chemicalOverhaul: "cassetteOverhaul",
    installation: "cassetteInstall",
  },
};

const COPY: Record<HpBandKey, Record<Locale, Record<HpServiceAnchorKey, AnchorCopy>>> = {
  wall15: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 1.0–1.5 HP wall unit",
        body: "A bedroom unit at this size is the one most often washed too late, because the breakdown is quiet: airflow falls away over a few months and nobody notices until the nights feel warm. The wash treats the indoor coil where it hangs, flushes the drain pan and proves the drain before the casing goes back. The unit stays on the wall, so there is no gas work and no re-installation — which is why the price sits where it does.",
        points: [
          "About 90 minutes, one visit, no dismantling of the wall unit",
          "Filters, coil, blower wheel face, drain pan and drain line",
        ],
        never: "It does not touch the outdoor coil or the refrigerant circuit beyond reading the pressure.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 1.0–1.5 HP wall unit",
        body: "Past roughly five years, a bedroom unit that has been washed on schedule still sometimes stops cooling properly, and the reason is usually behind the coil rather than on it. An overhaul takes the indoor unit off the wall, opens the casing, and cleans the parts a wash cannot reach — the blower wheel, the back of the coil, the drain pan's corners. Because the circuit is opened, gas is recovered, the system is vacuumed and the flare joints are made again.",
        points: [
          "Two to three hours, and the room is out of use for the day",
          "Gas recovery, pressure test and re-commissioning are part of it",
        ],
        never: "It is not a repair: a failed board, fan motor or compressor is quoted separately, before work starts.",
      },
      installation: {
        heading: "Installing a 1.0–1.5 HP wall unit",
        body: "This is the standard job the installation page describes: an indoor unit on the room wall, an outdoor unit on a bracket or a ledge, and a short back-to-back pipe run through one hole. What decides the final figure at this size is the run, not the machine — a bedroom on an inside wall can need eight or ten feet of copper where a room with an external wall needs three.",
        points: [
          "Per unit, including the standard bracket and the first pipe run",
          "Extra copper, casing, wire and trunking are priced per foot from the table",
        ],
        never: "Electrical work back to the distribution board, wall chasing and making good are not included.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk unit dinding 1.0–1.5 HP",
        body: "Unit bilik tidur saiz ini paling kerap dicuci terlambat, kerana kerosakannya senyap: aliran udara menurun selama beberapa bulan dan tiada siapa perasan sehingga malam terasa panas. Cuci kimia merawat gegelung dalam di tempatnya, membilas dulang saliran dan membuktikan saliran sebelum selongsong dipasang balik. Unit kekal di dinding, jadi tiada kerja gas dan tiada pemasangan semula — sebab itulah harganya begitu.",
        points: [
          "Lebih kurang 90 minit, satu lawatan, unit dinding tidak ditanggalkan",
          "Penapis, gegelung, muka roda blower, dulang dan paip saliran",
        ],
        never: "Ia tidak menyentuh gegelung luar atau litar pendingin selain membaca tekanan.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk unit dinding 1.0–1.5 HP",
        body: "Melepasi kira-kira lima tahun, unit bilik tidur yang dicuci mengikut jadual kadang-kadang masih tidak sejuk betul, dan puncanya biasanya di belakang gegelung. Baik pulih kimia menanggalkan unit dalam dari dinding, membuka selongsong, dan mencuci bahagian yang tidak tercapai oleh cuci kimia — roda blower, belakang gegelung, sudut dulang saliran. Kerana litar dibuka, gas dipulihkan, sistem divakum dan sambungan fler dibuat semula.",
        points: [
          "Dua hingga tiga jam, dan bilik tidak boleh digunakan sepanjang hari",
          "Pemulihan gas, ujian tekanan dan pentauliahan semula termasuk",
        ],
        never: "Ia bukan pembaikan: papan litar, motor kipas atau kompresor yang rosak disebut berasingan sebelum kerja bermula.",
      },
      installation: {
        heading: "Memasang unit dinding 1.0–1.5 HP",
        body: "Ini kerja standard yang diterangkan di halaman pemasangan: unit dalam di dinding bilik, unit luar pada pendakap atau birai, dan laluan paip pendek belakang-ke-belakang melalui satu lubang. Yang menentukan angka akhir pada saiz ini ialah laluan, bukan mesin — bilik tidur di dinding dalam boleh perlukan lapan atau sepuluh kaki tembaga sedangkan bilik berdinding luar hanya tiga.",
        points: [
          "Setiap unit, termasuk pendakap standard dan laluan paip pertama",
          "Tembaga, selongsong, wayar dan trunking tambahan dikira setiap kaki dari jadual",
        ],
        never: "Kerja elektrik ke papan agihan, menebuk dinding dan membaik pulihnya tidak termasuk.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "1.0–1.5 匹壁挂机的化学清洗",
        body: "这个匹数的卧室机最常被拖到很晚才洗，因为它是慢慢坏掉的：风量在几个月里一点点变小，没人察觉，直到晚上觉得不凉。化学清洗是在机器挂着的情况下处理室内盘管、冲洗接水盘，并把排水验通，再把外壳装回去。机器不拆下墙，所以不涉及冷媒作业和二次安装 —— 价格也就落在这里。",
        points: ["约 90 分钟，一次上门，壁挂机不拆下", "滤网、盘管、风轮面、接水盘与排水管"],
        never: "除了读一次压力，不碰室外盘管和冷媒回路。",
      },
      chemicalOverhaul: {
        heading: "1.0–1.5 匹壁挂机的大修",
        body: "过了大约五年，按计划清洗的卧室机有时还是不够冷，问题通常在盘管背后而不是表面。大修要把室内机从墙上拆下、打开外壳，清洗化学清洗够不到的地方 —— 风轮、盘管背面、接水盘的角落。因为回路被打开，冷媒要先回收，系统抽真空，喇叭口重新做。",
        points: ["两到三小时，房间当天不能使用", "含冷媒回收、打压测试与重新调试"],
        never: "这不是维修：主板、风扇马达或压缩机故障另行报价，且在开工前说清。",
      },
      installation: {
        heading: "安装 1.0–1.5 匹壁挂机",
        body: "这是安装页描述的标准工程：室内机挂房间墙，室外机在支架或机位上，一段短的背靠背管路穿过一个墙孔。这个匹数最终多少钱，取决于管路而不是机器 —— 内侧墙的卧室可能要八到十英尺铜管，有外墙的房间只要三英尺。",
        points: ["按台计，含标准支架和首段管路", "加长铜管、套管、电线与线槽按价目表每英尺计"],
        never: "到配电箱的电气工程、开槽与补墙不在范围内。",
      },
    },
  },
  wall25: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 2.0–2.5 HP wall unit",
        body: "A living-room unit at this size runs longer hours than a bedroom one and pulls in more of the room's air, which means more dust, more hair and more cooking vapour through the same coil. The wash is the same method as the smaller band — coil treated in place, drain proved — but the fan is working harder, so a dirty blower wheel shows up here first as weak airflow across a whole lounge rather than one warm corner.",
        points: [
          "About 90 minutes to two hours on the wall",
          "Coil, blower wheel face, drain pan, drain line, filters",
        ],
        never: "It does not remove the unit, so the coil's back face and the casing interior stay untouched.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 2.0–2.5 HP wall unit",
        body: "On this band the overhaul is usually a decision about noise as much as cooling: a lounge unit that has been washed twice a year can still growl, and the cause is the blower and the back of the coil rather than gas. Taking the unit down lets us clean both properly and check the flare joints that a wash leaves alone. Plan for the room to be out of use, and for the furniture under the unit to be covered.",
        points: [
          "Two to three hours including gas recovery and vacuum",
          "Blower wheel, coil front and back, pan, casing interior",
        ],
        never: "Parts found worn during the overhaul are quoted for approval, not fitted on the spot.",
      },
      installation: {
        heading: "Installing a 2.0–2.5 HP wall unit",
        body: "At this size the outdoor unit is heavier and the pipe is wider, so the bracket and the wall behind it matter more than they do on a bedroom job. A lounge that opens to a corridor usually needs the indoor unit high on the far wall, which lengthens the run; the copper is then priced per foot on top of the published installation row rather than folded into it.",
        points: [
          "Per unit, with the standard bracket and the first pipe run",
          "Heavy-duty bracket and extra copper are separate approved rows",
        ],
        never: "A crane, a hoist or work at height beyond a normal ladder is arranged and priced separately.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk unit dinding 2.0–2.5 HP",
        body: "Unit ruang tamu saiz ini berjalan lebih lama daripada unit bilik tidur dan menyedut lebih banyak udara bilik, jadi lebih banyak habuk, bulu dan wap masakan melalui gegelung yang sama. Kaedahnya sama seperti kelas lebih kecil — gegelung dirawat di tempat, saliran dibuktikan — tetapi kipasnya bekerja lebih kuat, jadi roda blower kotor muncul di sini dahulu sebagai aliran lemah di seluruh ruang tamu.",
        points: [
          "Lebih kurang 90 minit hingga dua jam di dinding",
          "Gegelung, muka roda blower, dulang, paip saliran, penapis",
        ],
        never: "Unit tidak ditanggalkan, jadi belakang gegelung dan dalam selongsong tidak disentuh.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk unit dinding 2.0–2.5 HP",
        body: "Pada kelas ini baik pulih kimia selalunya keputusan tentang bunyi sebesar tentang kesejukan: unit ruang tamu yang dicuci dua kali setahun masih boleh mengaum, dan puncanya blower serta belakang gegelung, bukan gas. Menanggalkan unit membolehkan kedua-duanya dicuci betul dan sambungan fler diperiksa. Rancang supaya ruang tidak digunakan, dan perabot di bawah unit ditutup.",
        points: [
          "Dua hingga tiga jam termasuk pemulihan gas dan vakum",
          "Roda blower, gegelung depan dan belakang, dulang, dalam selongsong",
        ],
        never: "Komponen yang didapati haus disebut untuk kelulusan, bukan terus ditukar.",
      },
      installation: {
        heading: "Memasang unit dinding 2.0–2.5 HP",
        body: "Pada saiz ini unit luar lebih berat dan paip lebih lebar, jadi pendakap dan dinding di belakangnya lebih penting berbanding kerja bilik tidur. Ruang tamu yang terbuka ke koridor biasanya memerlukan unit dalam tinggi di dinding jauh, dan itu memanjangkan laluan; tembaga kemudian dikira setiap kaki di atas baris pemasangan yang diterbitkan.",
        points: [
          "Setiap unit, dengan pendakap standard dan laluan paip pertama",
          "Pendakap tugas berat dan tembaga tambahan ialah baris berasingan",
        ],
        never: "Kren, hoist atau kerja tinggi melebihi tangga biasa diatur dan disebut berasingan.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "2.0–2.5 匹壁挂机的化学清洗",
        body: "这个匹数的客厅机开机时间比卧室机长，吸入的室内空气也更多，于是灰尘、毛发和油烟都从同一片盘管经过。方法与更小的匹数一样 —— 盘管原位处理、排水验通 —— 但风机负荷更重，所以风轮一脏，整间客厅先感觉到风弱，而不是某个角落不凉。",
        points: ["挂机状态下约 90 分钟到两小时", "盘管、风轮面、接水盘、排水管、滤网"],
        never: "机器不拆下，所以盘管背面和外壳内侧不处理。",
      },
      chemicalOverhaul: {
        heading: "2.0–2.5 匹壁挂机的大修",
        body: "在这个匹数，大修往往同时是噪音问题：一年洗两次的客厅机照样会发出低鸣，原因在风轮和盘管背面，不是冷媒。把机器拆下来，才能把这两处洗干净，并检查清洗碰不到的喇叭口。请预留当天不能使用这个房间，以及机器下方的家具要遮盖。",
        points: ["两到三小时，含冷媒回收与抽真空", "风轮、盘管正反面、接水盘、外壳内侧"],
        never: "大修中发现的磨损零件先报价等确认，不会现场直接换。",
      },
      installation: {
        heading: "安装 2.0–2.5 匹壁挂机",
        body: "这个匹数的室外机更重、管径更粗，支架和背后那面墙比卧室工程更关键。面向走廊的客厅通常要把室内机装在远端高墙上，管路因此变长；多出的铜管按每英尺加在公布的安装价之上，而不是并进那个数字。",
        points: ["按台计，含标准支架与首段管路", "重型支架与加长铜管属独立核准行"],
        never: "吊车、吊装设备或超过普通梯子的高空作业另行安排与报价。",
      },
    },
  },
  wall35: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 3.0–3.5 HP wall unit",
        body: "This band serves the largest single rooms we see in a house — an open living and dining floor, or a shop office — and it moves a lot of air. That airflow is exactly what a blocked coil costs you first: the unit keeps running, the room takes longer to come down, and the electricity bill rises before anyone thinks to book a wash. The wash itself is unchanged; what changes is that a dirty filter on this band is felt within a day.",
        points: [
          "About two hours in place, drain proved before reassembly",
          "The indoor coil carries the most load, so it is cleaned first",
        ],
        never: "It does not include the outdoor coil, which is quoted as its own job when it needs one.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 3.0–3.5 HP wall unit",
        body: "A unit this size is heavy enough that the overhaul is a two-person job and the wall fixings are checked as part of it — a bracket that has carried a big indoor unit for eight years is worth inspecting when the unit comes down anyway. The coil is removed from the casing, the blower is cleaned off the machine, and the drain pan is treated separately because at this airflow the pan collects a film that a rinse does not shift.",
        points: [
          "Three hours or more, with the circuit opened, recovered and vacuumed",
          "Wall fixings and bracket inspected while the unit is off",
        ],
        never: "It does not cover a replacement bracket or a wall repair, which are quoted separately if needed.",
      },
      installation: {
        heading: "Installing a 3.0–3.5 HP wall unit",
        body: "The big wall unit is where installation planning earns its keep. The indoor unit needs a solid wall, the outdoor unit needs clearance for a condenser that produces real heat, and the electrical circuit is usually a dedicated one rather than a spur. On a long run between an open living floor and a back yard, the copper is a genuine part of the cost and is priced per foot at this band's rate.",
        points: [
          "Per unit at the published row, standard bracket included",
          "Dedicated circuit and any board work are quoted by the electrician",
        ],
        never: "Structural opening, ceiling work and painting are not part of the installation.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk unit dinding 3.0–3.5 HP",
        body: "Kelas ini melayani bilik tunggal terbesar yang kami lihat di rumah — ruang tamu dan makan terbuka, atau pejabat kedai — dan ia menggerakkan banyak udara. Aliran itulah yang paling dahulu hilang bila gegelung tersumbat: unit terus berjalan, bilik lambat sejuk, dan bil elektrik naik sebelum sesiapa terfikir menempah cuci. Kaedahnya tidak berubah; bezanya, penapis kotor pada kelas ini terasa dalam sehari.",
        points: [
          "Lebih kurang dua jam di tempat, saliran dibuktikan sebelum dipasang balik",
          "Gegelung dalam menanggung beban paling besar, jadi dicuci dahulu",
        ],
        never: "Ia tidak termasuk gegelung luar, yang disebut sebagai kerja sendiri bila perlu.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk unit dinding 3.0–3.5 HP",
        body: "Unit sebesar ini cukup berat sehingga baik pulih kimia ialah kerja dua orang, dan pengikat dinding diperiksa sekali — pendakap yang menanggung unit dalam besar selama lapan tahun wajar diperiksa bila unit diturunkan. Gegelung dikeluarkan dari selongsong, blower dicuci di luar mesin, dan dulang saliran dirawat berasingan kerana pada aliran ini dulang mengumpul lapisan yang tidak hilang dengan bilasan.",
        points: [
          "Tiga jam atau lebih, litar dibuka, dipulihkan dan divakum",
          "Pengikat dinding dan pendakap diperiksa semasa unit ditanggalkan",
        ],
        never: "Ia tidak meliputi pendakap ganti atau pembaikan dinding, yang disebut berasingan jika perlu.",
      },
      installation: {
        heading: "Memasang unit dinding 3.0–3.5 HP",
        body: "Unit dinding besar ialah tempat perancangan pemasangan benar-benar berbaloi. Unit dalam perlukan dinding kukuh, unit luar perlukan ruang untuk kondenser yang benar-benar mengeluarkan haba, dan litar elektrik biasanya litar khusus, bukan cawangan. Pada laluan panjang antara ruang tamu terbuka dan laman belakang, tembaga ialah sebahagian besar kos dan dikira setiap kaki pada kadar kelas ini.",
        points: [
          "Setiap unit pada baris diterbitkan, pendakap standard termasuk",
          "Litar khusus dan kerja papan agihan disebut oleh juruelektrik",
        ],
        never: "Bukaan struktur, kerja siling dan pengecatan bukan sebahagian daripada pemasangan.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "3.0–3.5 匹壁挂机的化学清洗",
        body: "这个匹数服务的是我们见过的最大单间 —— 连通的客餐厅，或店铺办公室 —— 风量很大。盘管一堵，最先损失的就是这份风量：机器照转，房间却要更久才凉下来，电费先涨，才有人想到要洗。清洗方法没有变；变的是这个匹数上滤网一脏，一天之内就感觉得到。",
        points: ["挂机状态下约两小时，装回前先把排水验通", "室内盘管负荷最大，所以先洗它"],
        never: "不含室外盘管；需要时按独立工程报价。",
      },
      chemicalOverhaul: {
        heading: "3.0–3.5 匹壁挂机的大修",
        body: "这个匹数的机器重到需要两个人做，墙面固定件也要一并检查 —— 一付吊了八年大室内机的支架，既然机器都拆下来了，就该看看。盘管从外壳里取出，风轮拆到机外清洗，接水盘另外处理，因为在这种风量下盘管会积一层冲不掉的膜。",
        points: ["三小时以上，回路打开、回收冷媒、抽真空", "拆机时同时检查墙面固定件与支架"],
        never: "不含更换支架或修补墙体，需要时另行报价。",
      },
      installation: {
        heading: "安装 3.0–3.5 匹壁挂机",
        body: "大匹数壁挂机最能体现安装规划的价值。室内机要有结实的墙，室外机要留出给真正在发热的冷凝器的空间，电路通常得是专线而不是从插座分出来。客厅到后 yard 的长距离走管，铜管本身就是成本的大头，按这个匹数的费率每英尺计。",
        points: ["按台计价目表公布行，含标准支架", "专线与配电箱工程由电工另行报价"],
        never: "结构开孔、吊顶工程与油漆不属于安装范围。",
      },
    },
  },
  cassette15: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 1.0–1.5 HP cassette",
        body: "A small cassette is usually the only unit in a room with a grid ceiling — a small office, a clinic's front desk, a café corner — and the grille is what everyone sees, so a dusty one gets noticed quickly. The wash is done from below with the unit in the ceiling: the grille comes off, the coil is treated, the drain tray and pump are flushed, and the pump is proved by pouring water through rather than by listening.",
        points: [
          "About 90 minutes to two hours, no ceiling cut required",
          "Grille, filter, coil face, drain tray and drain pump proved",
        ],
        never: "It does not clean the ductwork or the fan casing above the coil.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 1.0–1.5 HP cassette",
        body: "The overhaul on a cassette is mostly about the parts you cannot see from the floor: the fan barrel, the second half of the coil, and the drain tray under it, which is where a small cassette's smell actually comes from. The unit is dropped from its rods, the ceiling opening is protected, and the tray is removed and cleaned rather than flushed in place.",
        points: [
          "Three hours, unit lowered, circuit recovered and vacuumed",
          "Fan barrel, coil both faces, tray removed and cleaned",
        ],
        never: "Ceiling repair, repainting or replacing damaged tiles is not included.",
      },
      installation: {
        heading: "Installing a 1.0–1.5 HP cassette",
        body: "Even the smallest cassette needs four threaded rods into the slab, an opening cut square in the ceiling, and a drain route — rarely a gravity one, so a pump is normally part of the job. In a small office the position is chosen from the desk layout: centred in a tiny room blows onto nobody useful, while a corner position over the walkway leaves the desks warm.",
        points: [
          "Per unit, standard ceiling opening and bracket set included",
          "Drain pump, extra copper and casing are approved rows of their own",
        ],
        never: "Ceiling grid modification, lighting relocation and making good are excluded.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk kaset 1.0–1.5 HP",
        body: "Kaset kecil biasanya satu-satunya unit dalam bilik bersiling grid — pejabat kecil, kaunter klinik, sudut kafe — dan grillenya yang dilihat semua orang, jadi yang berhabuk cepat perasan. Cuci dibuat dari bawah dengan unit di dalam siling: grille dibuka, gegelung dirawat, dulang dan pam saliran dibilas, dan pam dibuktikan dengan menuang air, bukan dengan mendengar.",
        points: [
          "Lebih kurang 90 minit hingga dua jam, siling tidak perlu dipotong",
          "Grille, penapis, muka gegelung, dulang dan pam saliran dibuktikan",
        ],
        never: "Ia tidak mencuci duct atau selongsong kipas di atas gegelung.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk kaset 1.0–1.5 HP",
        body: "Baik pulih kimia pada kaset kebanyakannya tentang bahagian yang tidak kelihatan dari lantai: tong kipas, separuh kedua gegelung, dan dulang saliran di bawahnya, tempat bau kaset kecil sebenarnya datang. Unit diturunkan dari rodnya, bukaan siling dilindungi, dan dulang ditanggalkan serta dicuci, bukan dibilas di tempat.",
        points: [
          "Tiga jam, unit diturunkan, litar dipulihkan dan divakum",
          "Tong kipas, kedua-dua muka gegelung, dulang ditanggalkan dan dicuci",
        ],
        never: "Pembaikan siling, pengecatan semula atau penggantian papan siling rosak tidak termasuk.",
      },
      installation: {
        heading: "Memasang kaset 1.0–1.5 HP",
        body: "Kaset terkecil pun perlukan empat rod berulir ke papak, bukaan segi empat di siling, dan laluan saliran — jarang graviti, jadi pam biasanya sebahagian daripada kerja. Di pejabat kecil kedudukan dipilih daripada susun atur meja: di tengah bilik kecil anginnya tidak kena sesiapa yang berguna, manakala kedudukan sudut di atas laluan meninggalkan meja panas.",
        points: [
          "Setiap unit, bukaan siling standard dan set pendakap termasuk",
          "Pam saliran, tembaga dan selongsong tambahan ialah baris berasingan",
        ],
        never: "Pengubahsuaian grid siling, pemindahan lampu dan kerja membaik pulih dikecualikan.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "1.0–1.5 匹天花机的化学清洗",
        body: "小匹数天花机通常是吊顶房间里唯一的一台 —— 小办公室、诊所前台、咖啡角 —— 而格栅是所有人都看得见的部分，一积灰很快就被发现。清洗从下方进行，机器留在吊顶里：拆格栅、处理盘管、冲洗接水盘和排水泵，而且是用倒水的方式验泵，不是靠听声音。",
        points: ["约 90 分钟到两小时，无需开吊顶", "格栅、滤网、盘管正面、接水盘与排水泵验通"],
        never: "不洗风管，也不洗盘管上方的风机壳。",
      },
      chemicalOverhaul: {
        heading: "1.0–1.5 匹天花机的大修",
        body: "天花机的大修，重点全在从地面看不到的地方：风筒、盘管的另一半，以及下面那块接水盘 —— 小天花机的异味其实就从那里来。机器从吊杆上放下，吊顶洞口先做保护，接水盘是拆下来洗，而不是原位冲一冲。",
        points: ["三小时，机器放下，回路回收冷媒并抽真空", "风筒、盘管两面、接水盘拆下清洗"],
        never: "不含吊顶修补、重新油漆或更换破损板。",
      },
      installation: {
        heading: "安装 1.0–1.5 匹天花机",
        body: "最小的天花机也要四根螺纹杆打进楼板、在吊顶开一个方正的洞，还要有排水路径 —— 几乎不可能靠重力，所以通常带排水泵。小办公室里的位置是从工位图推出来的：装在正中，风谁也吹不到；装在过道上方的角落，工位还是热的。",
        points: ["按台计，含标准吊顶开孔与吊架组", "排水泵、加长铜管与套管属独立核准行"],
        never: "吊顶龙骨改动、灯具移位与复原收口不包含。",
      },
    },
  },
  cassette25: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 2.0–2.5 HP cassette",
        body: "Shop-front cassettes at this size run all trading hours with the door opening and closing, so the coil loads up faster than a home unit ever will. The give-away is the corner of the room nearest the door staying warm while the middle is fine. The wash is done from below; the drain pump gets proved with water because a shop ceiling void hides a leaking tray until the plasterboard stains.",
        points: [
          "About two hours, ideally before opening or after closing",
          "Coil face, filter, grille, tray and pump, drain line cleared",
        ],
        never: "It does not address a pump that has already failed — that is a part, quoted before fitting.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 2.0–2.5 HP cassette",
        body: "In a shop, the overhaul is usually scheduled around the trading week rather than the calendar: the unit comes down, the ceiling is protected, and the work is done in one block so the shop reopens with everything back in place. The tray comes out, the fan barrel is cleaned off the machine, and the coil is cleaned from both sides — the side facing the shop is never the side that is actually blocked.",
        points: [
          "Three hours per unit, unit lowered from its rods",
          "Tray removed, fan barrel and both coil faces cleaned",
        ],
        never: "It does not include duct cleaning or replacing ceiling tiles that break on removal.",
      },
      installation: {
        heading: "Installing a 2.0–2.5 HP cassette",
        body: "A shop cassette needs the ceiling void measured before anything is ordered, because the unit plus drain fall plus insulation is deeper than most people expect. The drain is pumped to a legal discharge point, the rods go into the slab rather than the grid, and the indoor position is set from the shelving or seating plan so the air reaches the customers rather than the stock.",
        points: [
          "Per unit at the published row, standard opening included",
          "Pump, copper, casing and trunking quoted from approved rows",
        ],
        never: "Shop-lot renovation, electrical points and ceiling works belong to other trades.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk kaset 2.0–2.5 HP",
        body: "Kaset hadapan kedai saiz ini berjalan sepanjang waktu perniagaan dengan pintu dibuka dan ditutup, jadi gegelungnya lebih cepat kotor berbanding unit rumah. Tandanya ialah sudut terdekat pintu kekal panas sedangkan bahagian tengah elok. Cuci dibuat dari bawah; pam saliran dibuktikan dengan air kerana ruang siling kedai menyembunyikan dulang bocor sehingga papan siling berbekas.",
        points: [
          "Lebih kurang dua jam, sebaiknya sebelum buka atau selepas tutup",
          "Muka gegelung, penapis, grille, dulang dan pam, paip saliran dibersihkan",
        ],
        never: "Ia tidak membaiki pam yang sudah rosak — itu komponen, disebut sebelum diganti.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk kaset 2.0–2.5 HP",
        body: "Di kedai, baik pulih kimia biasanya dijadualkan mengikut minggu perniagaan, bukan kalendar: unit diturunkan, siling dilindungi, dan kerja disiapkan dalam satu blok supaya kedai boleh buka semula dengan semuanya kembali. Dulang ditanggalkan, tong kipas dicuci di luar mesin, dan gegelung dicuci dari kedua-dua belah — bahagian menghadap kedai bukan bahagian yang sebenarnya tersumbat.",
        points: [
          "Tiga jam setiap unit, unit diturunkan dari rod",
          "Dulang ditanggalkan, tong kipas dan kedua-dua muka gegelung dicuci",
        ],
        never: "Ia tidak termasuk mencuci duct atau mengganti papan siling yang pecah semasa dibuka.",
      },
      installation: {
        heading: "Memasang kaset 2.0–2.5 HP",
        body: "Kaset kedai memerlukan ruang siling diukur sebelum apa-apa ditempah, kerana unit ditambah jatuhan saliran ditambah penebat lebih dalam daripada jangkaan ramai. Saliran dipam ke titik buangan yang sah, rod masuk ke papak bukan ke grid, dan kedudukan dalam ditetapkan daripada pelan rak atau tempat duduk supaya udara sampai kepada pelanggan, bukan stok.",
        points: [
          "Setiap unit pada baris diterbitkan, bukaan standard termasuk",
          "Pam, tembaga, selongsong dan trunking disebut daripada baris diluluskan",
        ],
        never: "Ubah suai lot kedai, titik elektrik dan kerja siling milik tukang lain.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "2.0–2.5 匹天花机的化学清洗",
        body: "这个匹数的店面天花机在营业时间里一直开着，门不停开关，盘管积灰比家用机快得多。最先露出来的是靠门那一角始终不凉，而中间还好。清洗从下方进行；排水泵一定用水验证，因为店铺吊顶会把漏水的接水盘藏到石膏板出水渍为止。",
        points: ["约两小时，最好在开门前或打烊后", "盘管正面、滤网、格栅、接水盘与水泵、排水管疏通"],
        never: "不能修已经坏掉的泵 —— 那是零件，换之前先报价。",
      },
      chemicalOverhaul: {
        heading: "2.0–2.5 匹天花机的大修",
        body: "在店里，大修通常按营业周来排，而不是按日历：机器放下，吊顶做保护，一次做完一整块，让店铺当天能恢复营业。接水盘拆下，风筒拆到机外清洗，盘管两面都洗 —— 对着店内那一面从来不是真正堵住的一面。",
        points: ["每台三小时，机器从吊杆放下", "接水盘拆下，风筒与盘管两面清洗"],
        never: "不含风管清洗，也不负责拆装时破掉的吊顶板。",
      },
      installation: {
        heading: "安装 2.0–2.5 匹天花机",
        body: "店铺天花机在下单之前一定要量吊顶空腔，因为机器加排水落差再加保温，比大多数人想的更深。排水分泵送到合法排放点，吊杆打进楼板而不是龙骨，室内位置按货架或座位图来定，让风到顾客身上，而不是吹在货上。",
        points: ["按台计价目表公布行，含标准开孔", "水泵、铜管、套管与线槽按核准行报价"],
        never: "店铺装修、电源点位与吊顶工程属于其他工种。",
      },
    },
  },
  cassette35: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 3.0–3.5 HP cassette",
        body: "Clinics and larger shops run this band, and here the wash is a hygiene question as much as a cooling one: a wet coil and a tray with a film on it is what customers smell when they walk in. We treat the coil in place, remove and clean the tray where the design allows, and prove the drain with water. Work is scheduled outside consultation hours so the room is not dripping when the first patient arrives.",
        points: [
          "Two hours, before opening or between sessions",
          "Coil face, grille, filter, tray, pump and drain proved",
        ],
        never: "It does not sanitise ductwork or treat mould beyond the coil and tray.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 3.0–3.5 HP cassette",
        body: "At this size the unit is too heavy to drop with one person and the pump is often the part that has been quietly failing, so the overhaul is when it gets tested properly and replaced if needed. The tray is removed, cleaned and refitted, the barrel is cleaned off the machine, and the coil is treated from both sides. Expect a full day of access to that ceiling, arranged in advance.",
        points: [
          "Three hours per unit, more where the ceiling void is tight",
          "Pump tested under load, not just listened to",
        ],
        never: "A replacement pump is quoted with its part number before fitting, never assumed.",
      },
      installation: {
        heading: "Installing a 3.0–3.5 HP cassette",
        body: "A room this size needs the cassette positioned against the air path, not the middle of the ceiling: a clinic waiting area wants the throw along the seating, and a shop wants it towards the door where the load actually is. Clearance above the unit, rod spacing and the drain route decide whether an existing ceiling can take it at all, so the survey comes before the quotation.",
        points: [
          "Per unit at the published row, standard opening and rods",
          "Pump and materials from approved rows, priced separately",
        ],
        never: "Structural work, ceiling reinforcement and electrical installation are excluded.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk kaset 3.0–3.5 HP",
        body: "Klinik dan kedai lebih besar menggunakan kelas ini, dan di sini cuci kimia ialah soal kebersihan sebesar soal kesejukan: gegelung basah dan dulang berlapisan ialah yang pelanggan hidu ketika masuk. Kami merawat gegelung di tempat, menanggalkan dan mencuci dulang jika reka bentuk membenarkan, dan membuktikan saliran dengan air. Kerja dijadualkan di luar waktu konsultasi supaya bilik tidak menitis ketika pesakit pertama tiba.",
        points: [
          "Dua jam, sebelum buka atau antara sesi",
          "Muka gegelung, grille, penapis, dulang, pam dan saliran dibuktikan",
        ],
        never: "Ia tidak menyahkuman duct atau merawat kulat selain pada gegelung dan dulang.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk kaset 3.0–3.5 HP",
        body: "Pada saiz ini unit terlalu berat untuk diturunkan seorang diri dan pam selalunya komponen yang sedang gagal senyap, jadi baik pulih kimia ialah masa ia diuji betul dan diganti jika perlu. Dulang ditanggalkan, dicuci dan dipasang semula, tong dicuci di luar mesin, dan gegelung dirawat dari kedua-dua belah. Jangkakan akses sehari penuh ke siling itu, diatur lebih awal.",
        points: [
          "Tiga jam setiap unit, lebih jika ruang siling sempit",
          "Pam diuji di bawah beban, bukan sekadar didengar",
        ],
        never: "Pam ganti disebut dengan nombor bahagiannya sebelum dipasang, tidak diandaikan.",
      },
      installation: {
        heading: "Memasang kaset 3.0–3.5 HP",
        body: "Bilik sebesar ini memerlukan kaset diletakkan mengikut laluan udara, bukan di tengah siling: ruang menunggu klinik mahu hembusan sepanjang tempat duduk, dan kedai mahu ke arah pintu tempat beban sebenarnya. Ruang di atas unit, jarak rod dan laluan saliran menentukan sama ada siling sedia ada boleh menanggungnya, jadi tinjauan datang sebelum sebut harga.",
        points: [
          "Setiap unit pada baris diterbitkan, bukaan dan rod standard",
          "Pam dan bahan daripada baris diluluskan, disebut berasingan",
        ],
        never: "Kerja struktur, pengukuhan siling dan pemasangan elektrik dikecualikan.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "3.0–3.5 匹天花机的化学清洗",
        body: "诊所和较大的店铺用这个匹数，在这里清洗一半是卫生问题：湿的盘管和起膜的接水盘，就是顾客进门闻到的味道。盘管原位处理，设计允许时把接水盘拆下清洗，并用倒水的方式验排水。施工排在不看诊的时段，免得第一位病人到时房间还在滴水。",
        points: ["两小时，开门前或两个时段之间", "盘管正面、格栅、滤网、接水盘、水泵与排水验通"],
        never: "不消毒风管，也不处理盘管和接水盘以外的霉。",
      },
      chemicalOverhaul: {
        heading: "3.0–3.5 匹天花机的大修",
        body: "这个匹数一个人放不下来，而水泵往往正是那个一直在悄悄失效的零件，所以大修就是把它正经测一遍、该换就换的时候。接水盘拆下、洗净、装回，风筒拆到机外清洗，盘管两面处理。请预留一整天能进那处吊顶，并提前安排。",
        points: ["每台三小时，吊顶空腔窄时更久", "水泵在负载下实测，不是听一声就算"],
        never: "更换的水泵在装上之前会给出型号并报价，绝不先假设。",
      },
      installation: {
        heading: "安装 3.0–3.5 匹天花机",
        body: "这个面积的房间，天花机要顺着气流布置，而不是放在吊顶正中：诊所候诊区要让风沿座位吹，店铺要朝门口，因为负荷真的在那里。机器上方的净空、吊杆间距和排水路径，决定现有吊顶能不能装 —— 所以先看现场，再出报价。",
        points: ["按台计价目表公布行，含标准开孔与吊杆", "水泵与材料按核准行分开报价"],
        never: "结构工程、吊顶加固与电气安装不在范围内。",
      },
    },
  },
  cassette45: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 4.0–4.5 HP cassette",
        body: "This band is a hall, a restaurant floor or a showroom — a space where the cassette is one of several and the weakest one is what customers remember. Because the units are compared side by side, we wash the full set in one visit rather than the one that was complained about, and we record the airflow at each so the next visit has a baseline instead of an impression.",
        points: [
          "Two to two and a half hours per unit, all units in one booking",
          "Airflow and temperature split recorded per unit",
        ],
        never: "It does not rebalance ductwork or change fan speeds, which is a separate assessment.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 4.0–4.5 HP cassette",
        body: "For a hall or a restaurant, the overhaul is planned as a rolling job: units come down one at a time so the room never loses all its cooling at once, and each one is returned to service the same day. Trays are removed and cleaned, barrels are cleaned off the machine, coils are treated both sides, and the drain pumps are tested under load because a hall ceiling hides a failure for weeks.",
        points: [
          "Three to four hours per unit, staggered across the room",
          "Tray out, barrel out, pump load-tested, drain re-proved",
        ],
        never: "Ceiling access hatches, scaffolding and out-of-hours premiums are arranged separately.",
      },
      installation: {
        heading: "Installing a 4.0–4.5 HP cassette",
        body: "At this size the cassette is part of a system: several units share a floor, and each one needs its own drain route, its own rod set into the slab and clearance above for the fan. Where a hall is being fitted out, the ceiling plan should be settled before the cassettes are ordered — moving one afterwards is ceiling work, not air-conditioning work.",
        points: [
          "Per unit at the published row, standard opening included",
          "Drain runs, pumps and copper quoted from approved rows",
        ],
        never: "Ceiling grid, lighting and acoustic works are not part of the installation.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk kaset 4.0–4.5 HP",
        body: "Kelas ini ialah dewan, lantai restoran atau bilik pameran — ruang di mana kaset itu salah satu daripada beberapa, dan yang paling lemah itulah yang pelanggan ingat. Kerana unit dibandingkan sebelah-menyebelah, kami mencuci seluruh set dalam satu lawatan, bukan hanya unit yang diadukan, dan merekodkan aliran udara setiap satu supaya lawatan berikutnya ada garis dasar.",
        points: [
          "Dua hingga dua setengah jam setiap unit, semua dalam satu tempahan",
          "Aliran udara dan perbezaan suhu direkod setiap unit",
        ],
        never: "Ia tidak mengimbangi semula duct atau menukar kelajuan kipas — itu penilaian berasingan.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk kaset 4.0–4.5 HP",
        body: "Untuk dewan atau restoran, baik pulih kimia dirancang bergilir: unit diturunkan satu demi satu supaya ruang tidak kehilangan semua pendinginannya serentak, dan setiap satu dikembalikan ke perkhidmatan hari yang sama. Dulang ditanggalkan dan dicuci, tong dicuci di luar mesin, gegelung dirawat dua belah, dan pam saliran diuji di bawah beban kerana siling dewan menyembunyikan kegagalan berminggu-minggu.",
        points: [
          "Tiga hingga empat jam setiap unit, dijarakkan di seluruh ruang",
          "Dulang keluar, tong keluar, pam diuji beban, saliran dibuktikan semula",
        ],
        never: "Pintu akses siling, perancah dan caj luar waktu diatur berasingan.",
      },
      installation: {
        heading: "Memasang kaset 4.0–4.5 HP",
        body: "Pada saiz ini kaset ialah sebahagian daripada sistem: beberapa unit berkongsi satu lantai, dan setiap satu perlukan laluan salirannya, set rodnya ke papak dan ruang di atas untuk kipas. Bila dewan sedang disiapkan, pelan siling patut dimuktamadkan sebelum kaset ditempah — memindahkan satu kemudian ialah kerja siling, bukan kerja aircond.",
        points: [
          "Setiap unit pada baris diterbitkan, bukaan standard termasuk",
          "Laluan saliran, pam dan tembaga disebut daripada baris diluluskan",
        ],
        never: "Grid siling, lampu dan kerja akustik bukan sebahagian daripada pemasangan.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "4.0–4.5 匹天花机的化学清洗",
        body: "这个匹数对应的是大厅、餐厅楼层或展厅 —— 好几台并排，顾客记住的却是最弱的那台。因为机器会被并排比较，我们一次把整组洗掉，而不是只洗被投诉的那台，并逐台记录风量，下一次上门有基线，而不是凭感觉。",
        points: ["每台两到两个半小时，整组一起预约", "逐台记录风量与进出风温差"],
        never: "不重新平衡风管，也不改风机转速 —— 那要另外评估。",
      },
      chemicalOverhaul: {
        heading: "4.0–4.5 匹天花机的大修",
        body: "在大厅或餐厅，大修按轮换来做：机器一台一台放下，房间不会一次失去全部冷气，每台当天恢复使用。接水盘拆下清洗，风筒拆到机外清洗，盘管两面处理，排水泵在负载下实测 —— 大厅的吊顶会把故障藏好几周。",
        points: ["每台三到四小时，在整间里错开进行", "接水盘、风筒拆出，水泵负载实测，排水重新验通"],
        never: "吊顶检修口、脚手架与非营业时段附加费另行安排。",
      },
      installation: {
        heading: "安装 4.0–4.5 匹天花机",
        body: "到这个匹数，天花机属于一个系统：几台共用一个楼层，每台都要有自己的排水路径、打进楼板的吊杆组，以及上方给风机的净空。大厅在装修时，吊顶图应该在订机之前定下来 —— 之后再挪一台，那是吊顶工程，不是空调工程。",
        points: ["按台计价目表公布行，含标准开孔", "排水路径、水泵与铜管按核准行报价"],
        never: "吊顶龙骨、照明与声学工程不属于安装范围。",
      },
    },
  },
  cassette56: {
    en: {
      chemicalWash: {
        heading: "Chemical wash on a 5.0–6.0 HP cassette",
        body: "The largest cassette we install is usually one of a pair in a hall or a large showroom, and by the time one is noticeably weak the other is close behind. We wash the set, not the complaint, and we bring the airflow readings back to the manager in writing — a hall that is about to need an overhaul shows it in those numbers months before a customer says the room is warm.",
        points: [
          "Two and a half hours per unit at this size",
          "Readings recorded per unit and left with the site",
        ],
        never: "It does not include the outdoor condensers, which are assessed and quoted separately.",
      },
      chemicalOverhaul: {
        heading: "Chemical overhaul on a 5.0–6.0 HP cassette",
        body: "A unit this size needs two technicians, a safe way to lower it and somewhere to work on it, so the overhaul is planned with the venue rather than dropped on it. The barrel and tray come out, both coil faces are treated, the pump is load-tested and the drain is re-proved before the unit goes back into the ceiling. If the ceiling cannot give us that access, we say so before booking, not on the day.",
        points: [
          "Half a day per unit, staged so the venue keeps cooling",
          "Barrel and tray out, both coil faces, pump load-tested",
        ],
        never: "Hoists, scaffolding and making good the ceiling are arranged and priced separately.",
      },
      installation: {
        heading: "Installing a 5.0–6.0 HP cassette",
        body: "A cassette this size is a design decision before it is an installation: the rods go into the slab at a set spacing, the void has to take the body plus its drain, and the outdoor units need real clearance because they reject a lot of heat. We survey the ceiling and the outdoor position together, and the quotation names what will be opened, what will be made good and what the venue has to arrange.",
        points: [
          "Per unit at the published row, standard opening and rods",
          "Multiple-unit runs priced per foot from approved rows",
        ],
        never: "Structural openings, ceiling works and electrical supply are excluded.",
      },
    },
    ms: {
      chemicalWash: {
        heading: "Cuci kimia untuk kaset 5.0–6.0 HP",
        body: "Kaset terbesar yang kami pasang biasanya sepasang di dewan atau bilik pameran besar, dan bila satu jelas lemah, yang satu lagi hampir sama. Kami mencuci set itu, bukan hanya unit yang diadukan, dan menyerahkan bacaan aliran udara kepada pengurus secara bertulis — dewan yang hampir perlu baik pulih menunjukkannya dalam angka berbulan sebelum pelanggan mengadu panas.",
        points: [
          "Dua setengah jam setiap unit pada saiz ini",
          "Bacaan direkod setiap unit dan ditinggalkan di tapak",
        ],
        never: "Ia tidak termasuk kondenser luar, yang dinilai dan disebut berasingan.",
      },
      chemicalOverhaul: {
        heading: "Baik pulih kimia untuk kaset 5.0–6.0 HP",
        body: "Unit sebesar ini perlukan dua juruteknik, cara menurunkannya dengan selamat dan tempat bekerja, jadi baik pulih kimia dirancang bersama pihak venue, bukan dilemparkan kepadanya. Tong dan dulang keluar, kedua-dua muka gegelung dirawat, pam diuji beban dan saliran dibuktikan semula sebelum unit naik ke siling. Jika siling tidak memberi akses itu, kami beritahu sebelum tempahan, bukan pada hari kerja.",
        points: [
          "Setengah hari setiap unit, berperingkat supaya venue kekal sejuk",
          "Tong dan dulang keluar, dua muka gegelung, pam diuji beban",
        ],
        never: "Hoist, perancah dan membaik pulih siling diatur serta disebut berasingan.",
      },
      installation: {
        heading: "Memasang kaset 5.0–6.0 HP",
        body: "Kaset sebesar ini keputusan reka bentuk sebelum ia kerja pemasangan: rod masuk ke papak pada jarak tertentu, ruang siling mesti menampung badan unit serta salirannya, dan unit luar perlukan ruang sebenar kerana ia membuang banyak haba. Kami meninjau siling dan kedudukan luar sekali, dan sebut harga menyatakan apa yang akan dibuka, apa yang dipulihkan dan apa yang venue perlu atur.",
        points: [
          "Setiap unit pada baris diterbitkan, bukaan dan rod standard",
          "Laluan berbilang unit dikira setiap kaki daripada baris diluluskan",
        ],
        never: "Bukaan struktur, kerja siling dan bekalan elektrik dikecualikan.",
      },
    },
    zh: {
      chemicalWash: {
        heading: "5.0–6.0 匹天花机的化学清洗",
        body: "我们安装的最大天花机，通常成对出现在大厅或大展厅里，等一台明显变弱，另一台也差不多了。我们洗整组，而不是只洗被投诉的那台，并把风量读数字面交给负责人 —— 需要大修的大厅，在客户说热之前好几个月，数字就先说了。",
        points: ["这个匹数每台约两个半小时", "逐台记录读数并留在现场"],
        never: "不含室外冷凝器；那是单独评估、单独报价。",
      },
      chemicalOverhaul: {
        heading: "5.0–6.0 匹天花机的大修",
        body: "这个匹数要两名技师、要安全的放下方式，还要有能干活的地方，所以大修是和场地方一起排的，不是丢给他们的。风筒和接水盘取出，盘管两面处理，水泵负载实测，排水重新验通，机器才回到吊顶里。如果吊顶给不了这个检修条件，我们在预约前就说，而不是当天才说。",
        points: ["每台半天，分批进行让场地始终有冷气", "风筒与接水盘取出，盘管两面，水泵负载实测"],
        never: "吊装设备、脚手架与吊顶修复另行安排与报价。",
      },
      installation: {
        heading: "安装 5.0–6.0 匹天花机",
        body: "到这个匹数，天花机先是设计问题，才是施工问题：吊杆按固定间距打进楼板，吊顶空腔要容得下机身和排水，室外机要留出真正的散热间距，因为它们排的热很多。我们把吊顶和室外机位一起勘，报价单上写明哪里要开、哪里要复原、哪些由场地方自行安排。",
        points: ["按台计价目表公布行，含标准开孔与吊杆", "多台走管按核准行每英尺计算"],
        never: "结构开孔、吊顶工程与电源供应不包含。",
      },
    },
  },
};

export interface HpServiceAnchor {
  id: string;
  key: HpServiceAnchorKey;
  heading: string;
  body: string;
  points: string[];
  never: string;
  priceLabel: string;
  price: string;
  link: { href: string; label: string };
}

const UI = {
  en: {
    title: "Servicing, chemical wash and installation on this band",
    intro:
      "Same page, three different jobs — what each one actually is at this capacity, and the anchor links a search engine can send someone straight to.",
    never: "Never covers",
    jump: "Jump to",
    priceLabel: {
      chemicalWash: "Chemical wash",
      chemicalOverhaul: "Chemical overhaul",
      installation: "Installation",
    } as Record<HpServiceAnchorKey, string>,
    linkLabel: {
      chemicalWash: "Chemical wash, in detail",
      chemicalOverhaul: "Chemical overhaul, in detail",
      installation: "Installation, in detail",
    } as Record<HpServiceAnchorKey, string>,
  },
  ms: {
    title: "Servis, cuci kimia dan pemasangan pada kelas ini",
    intro:
      "Halaman sama, tiga kerja berbeza — apa sebenarnya setiap satu pada kapasiti ini, dan pautan sauh yang boleh dihantar terus oleh enjin carian.",
    never: "Tidak pernah termasuk",
    jump: "Lompat ke",
    priceLabel: {
      chemicalWash: "Cuci kimia",
      chemicalOverhaul: "Baik pulih kimia",
      installation: "Pemasangan",
    } as Record<HpServiceAnchorKey, string>,
    linkLabel: {
      chemicalWash: "Cuci kimia, terperinci",
      chemicalOverhaul: "Baik pulih kimia, terperinci",
      installation: "Pemasangan, terperinci",
    } as Record<HpServiceAnchorKey, string>,
  },
  zh: {
    title: "这个匹数的保养、化学清洗与安装",
    intro:
      "同一页，三份不同的工 —— 在这个冷量上各自到底是什么，以及搜索引擎可以直接送人过去的锚点链接。",
    never: "从不包含",
    jump: "跳到",
    priceLabel: {
      chemicalWash: "化学清洗",
      chemicalOverhaul: "化学大修",
      installation: "安装",
    } as Record<HpServiceAnchorKey, string>,
    linkLabel: {
      chemicalWash: "化学清洗详页",
      chemicalOverhaul: "化学大修详页",
      installation: "安装详页",
    } as Record<HpServiceAnchorKey, string>,
  },
} as const;

export const hpServiceAnchorKeys: HpServiceAnchorKey[] = [
  "chemicalWash",
  "chemicalOverhaul",
  "installation",
];

export function hpServiceAnchorUi(locale: Locale) {
  return UI[locale];
}

/** The three anchored job sections for a band, priced from that band's rows. */
/** The anchor id a unit × service page should deep-link to, if any. */
export function anchorIdForService(service: "basic" | "wash" | "overhaul" | "install"): string | null {
  switch (service) {
    case "wash":
      return ANCHOR_IDS.chemicalWash;
    case "overhaul":
      return ANCHOR_IDS.chemicalOverhaul;
    case "install":
      return ANCHOR_IDS.installation;
    default:
      return null;
  }
}

export function hpServiceAnchors(bandKey: HpBandKey, locale: Locale): HpServiceAnchor[] {
  const meta = BAND_META[bandKey];
  const rows = rowsForBand(meta.system, meta.label);
  const copy = COPY[bandKey][locale];

  return hpServiceAnchorKeys.flatMap((key) => {
    const row = rows.find((entry) => entry.category === ANCHOR_CATEGORY[key]);
    if (!row) return [];
    return [
      {
        id: ANCHOR_IDS[key],
        key,
        heading: copy[key].heading,
        body: copy[key].body,
        points: copy[key].points,
        never: copy[key].never,
        priceLabel: UI[locale].priceLabel[key],
        price: priceText(row, locale),
        link: {
          href: href(locale, ANCHOR_ROUTE[meta.system][key]),
          label: UI[locale].linkLabel[key],
        },
      },
    ];
  });
}
