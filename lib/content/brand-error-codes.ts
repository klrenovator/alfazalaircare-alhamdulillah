import type { Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";
import { brandBySlug, publishedBrands } from "@/lib/content/brands";
import { href } from "@/lib/i18n/routes";

/**
 * Brand × error codes.
 *
 * Every code below appears in public manufacturer or manufacturer-derived
 * documentation for that brand, and every row says what the *list* means — not
 * what has failed on your unit. The distinction is the point of the page: a
 * code tells a technician where to start looking, and the same code means
 * different things on different ranges.
 *
 * Sources are recorded in `docs/seo/brand-error-codes.md`. Where a brand uses
 * more than one scheme (Acson's wall inverter range and its older GS02 range
 * are not the same list), both are shown and labelled, rather than blended into
 * one table that would be wrong for half the units in the field.
 */

export type ErrorCodeLocale = Locale;

export interface ErrorCodeRow {
  code: string;
  /** What the manufacturer's list says the code is. */
  meaning: Record<Locale, string>;
  /** The first thing to check, in plain language. */
  check: Record<Locale, string>;
  /** True when the fix is never a homeowner job. */
  technicianOnly?: boolean;
}

export interface ErrorCodeScheme {
  label: Record<Locale, string>;
  note?: Record<Locale, string>;
  rows: ErrorCodeRow[];
}

export interface BrandErrorCodes {
  slug: string;
  /** How to make the unit show its code. */
  readTitle: Record<Locale, string>;
  readSteps: Record<Locale, string[]>;
  intro: Record<Locale, string[]>;
  schemes: ErrorCodeScheme[];
  faqs: Record<Locale, Faq[]>;
}

/** Localised leaf for the page. English and Chinese share the same word. */
export const errorCodeSlugs: Record<Locale, string> = {
  en: "error-codes",
  ms: "kod-ralat",
  zh: "error-codes",
};

export function brandErrorCodesHref(locale: Locale, brandSlug: string): string {
  return `${href(locale, "brands")}/${brandSlug}/${errorCodeSlugs[locale]}`;
}

export const brandErrorCodePages: BrandErrorCodes[] = [
  /* ── Daikin ─────────────────────────────────────────────────────────────── */
  {
    slug: "daikin",
    readTitle: {
      en: "How to make a Daikin show its code",
      ms: "Cara membuat Daikin menunjukkan kodnya",
      zh: "怎么让大金显示故障码",
    },
    readSteps: {
      en: [
        "Hold the CANCEL button on the remote for about five seconds until “00” flashes. On older remotes it is the timer-cancel button.",
        "Press it again, one code at a time. A short beep means that code is not stored; a long beep is the fault the unit is holding.",
        "Write the code down before you do anything else — switching the isolator off can clear the stored code on some indoor units.",
      ],
      ms: [
        "Tekan dan tahan butang CANCEL pada alat kawalan selama kira-kira lima saat sehingga “00” berkelip. Pada alat kawalan lama ia butang batal pemasa.",
        "Tekan sekali lagi, satu kod pada satu masa. Bunyi pendek bermakna kod itu tidak tersimpan; bunyi panjang ialah kerosakan yang dipegang unit.",
        "Tulis kod itu dahulu — mematikan suis pemisah boleh menghapuskan kod tersimpan pada sesetengah unit dalaman.",
      ],
      zh: [
        "按住遥控器上的 CANCEL 约五秒，直到显示 “00” 闪动。旧款遥控是定时取消键。",
        "再按一次，一次一个码。短音表示这个码没有存下来，长音就是机器记住的故障。",
        "先把码记下来 —— 在部分室内机上，关掉隔离开关会把存下的码清掉。",
      ],
    },
    intro: {
      en: [
        "Daikin splits report faults as a two-character code on the remote, and the code groups tell you what kind of problem it is before you read the digits: A and C codes are indoor unit, E and F are outdoor unit, H is a sensor or compressor feedback, U is refrigerant, voltage or communication, and UA is a mismatch between the indoor and outdoor units.",
        "The list below is from Daikin's own code tables for wall-mounted splits. A VRV or a ducted system uses the same letters with more codes, and a unit from before the inverter era may not report all of them — the sticker on the indoor unit names the model, and the manual for that model is the authority.",
      ],
      ms: [
        "Daikin split melaporkan kerosakan sebagai kod dua aksara pada alat kawalan, dan hurufnya sudah memberitahu jenis masalah sebelum anda baca angkanya: kod A dan C ialah unit dalaman, E dan F unit luaran, H sensor atau maklum balas kompresor, U gas, voltan atau komunikasi, dan UA ketidakpadanan antara unit dalaman dan luaran.",
        "Senarai di bawah diambil daripada jadual kod Daikin sendiri untuk split dinding. VRV atau sistem bersalur menggunakan huruf yang sama dengan lebih banyak kod, dan unit sebelum era inverter mungkin tidak melaporkan semuanya — pelekat pada unit dalaman menyatakan modelnya, dan buku panduan model itu adalah rujukan.",
      ],
      zh: [
        "大金分体机用遥控器显示两位字母数字码，光看字母就知道是哪一类问题：A 和 C 是室内机，E 和 F 是室外机，H 是传感器或压缩机反馈，U 是雪种、电压或通讯，UA 是室内机与室外机不匹配。",
        "下表来自大金自己的壁挂机故障码表。VRV 或风管机用同样的字母但码更多，变频之前的老机器不一定报得出全部码 —— 室内机上的铭牌写着型号，那一款的说明书才作准。",
      ],
    },
    schemes: [
      {
        label: { en: "Wall-mounted split, inverter era", ms: "Split dinding, era inverter", zh: "壁挂分体机（变频时代）" },
        rows: [
          {
            code: "A1",
            meaning: { en: "Indoor PCB fault", ms: "Kerosisan papan litar unit dalaman", zh: "室内机电路板故障" },
            check: { en: "Board, not sensor — a technician confirms before replacement", ms: "Papan, bukan sensor — juruteknik sahkan sebelum diganti", zh: "是板不是传感器，换之前要技师确认" },
            technicianOnly: true,
          },
          {
            code: "A5",
            meaning: { en: "Freeze-up or high-pressure protection", ms: "Perlindungan pembekuan atau tekanan tinggi", zh: "防冻结或高压保护动作" },
            check: { en: "Clean the filter and clear the airflow first — this is the code a dirty coil throws", ms: "Cuci penapis dan pastikan aliran udara dahulu — kod inilah yang dicetuskan gegelung kotor", zh: "先洗滤网、清出风 —— 盘管脏了就是报这个码" },
          },
          {
            code: "A6",
            meaning: { en: "Indoor fan motor fault", ms: "Kerosisan motor kipas unit dalaman", zh: "室内机风马达故障" },
            check: { en: "Check for a jammed wheel, then the motor and its wiring", ms: "Periksa roda tersekat, kemudian motor dan pendawaiannya", zh: "先看风轮是否卡住，再看马达与接线" },
          },
          {
            code: "C4",
            meaning: { en: "Indoor heat-exchanger thermistor fault", ms: "Kerosisan termistor penukar haba dalaman", zh: "室内换热器热敏电阻故障" },
            check: { en: "Thermistor or its connector — a reading fault, not a gas fault", ms: "Termistor atau penyambungnya — kerosakan bacaan, bukan gas", zh: "热敏电阻或其插头，是读数问题不是雪种问题" },
            technicianOnly: true,
          },
          {
            code: "C9",
            meaning: { en: "Room-air (suction) thermistor fault", ms: "Kerosisan termistor udara sedutan", zh: "回风（室温）热敏电阻故障" },
            check: { en: "The sensor that reads room temperature — the unit may run but never settle", ms: "Sensor suhu bilik — unit boleh berjalan tetapi tidak stabil", zh: "读室温的那个传感器，机器会转但温度不稳" },
            technicianOnly: true,
          },
          {
            code: "E1",
            meaning: { en: "Outdoor PCB fault", ms: "Kerosisan papan litar unit luaran", zh: "室外机电路板故障" },
            check: { en: "Outdoor board — check supply and insect damage before condemning it", ms: "Papan luar — periksa bekalan dan kerosakan serangga dahulu", zh: "室外板，先看供电与虫害再判死" },
            technicianOnly: true,
          },
          {
            code: "E5",
            meaning: { en: "Compressor overload protection", ms: "Perlindungan beban lampau kompresor", zh: "压缩机过载保护" },
            check: { en: "Usually heat rejection: dirty outdoor coil, blocked condenser or a failing fan", ms: "Biasanya pembuangan haba: gegelung luar kotor, kondenser tersumbat atau kipas lemah", zh: "多半是散热：外机脏、冷凝器堵、风机弱" },
          },
          {
            code: "E6",
            meaning: { en: "Compressor fails to start", ms: "Kompresor gagal dihidupkan", zh: "压缩机启动失败" },
            check: { en: "Check the stop valves are open before anything else", ms: "Periksa injap henti terbuka dahulu", zh: "先确认截止阀是开的" },
            technicianOnly: true,
          },
          {
            code: "E7",
            meaning: { en: "Outdoor DC fan motor fault", ms: "Kerosisan motor kipas DC luar", zh: "室外直流风机故障" },
            check: { en: "Fan blade free, then motor and board", ms: "Bilah kipas bebas, kemudian motor dan papan", zh: "先看扇叶能否转，再看马达与板" },
            technicianOnly: true,
          },
          {
            code: "H6",
            meaning: { en: "Compressor position sensor fault", ms: "Kerosisan sensor kedudukan kompresor", zh: "压缩机位置传感器故障" },
            check: { en: "Compressor cable contact, then the outdoor board", ms: "Sambungan kabel kompresor, kemudian papan luar", zh: "压缩机线接触，再看室外板" },
            technicianOnly: true,
          },
          {
            code: "U0",
            meaning: { en: "Refrigerant shortage", ms: "Kekurangan gas", zh: "雪种不足" },
            check: { en: "A leak, or a restriction — needs a pressure test, not a top-up", ms: "Kebocoran atau sekatan — perlu ujian tekanan, bukan tambah gas", zh: "漏或堵 —— 要做打压，不是直接加雪种" },
            technicianOnly: true,
          },
          {
            code: "U2",
            meaning: { en: "Supply voltage out of range", ms: "Voltan bekalan di luar julat", zh: "供电电压超出范围" },
            check: { en: "Voltage at the isolator, especially after a storm", ms: "Voltan di suis pemisah, terutama selepas ribut", zh: "量隔离开关处电压，雷雨之后尤其要看" },
            technicianOnly: true,
          },
          {
            code: "U4",
            meaning: { en: "Indoor–outdoor communication failure", ms: "Kegagalan komunikasi unit dalaman–luaran", zh: "室内机与室外机通讯失败" },
            check: { en: "The S1/S2 (F1/F2) interconnecting wire and the outdoor isolator", ms: "Wayar penyambung S1/S2 (F1/F2) dan suis pemisah luar", zh: "S1/S2（F1/F2）连接线与室外隔离开关" },
          },
        ],
      },
    ],
    faqs: {
      en: [
        {
          question: "My Daikin shows U4. Do I need a new board?",
          answer: "Not necessarily. U4 means the indoor and outdoor units have stopped talking, and the list starts with the interconnecting wire and the power to the outdoor unit — a tripped isolator, a chewed cable, a loose terminal. A board is what is left after those have been ruled out, not the first guess.",
        },
        {
          question: "What is the most common Daikin code in Kuala Lumpur?",
          answer: "A5, the freeze-up or high-pressure protection code, and it is almost always airflow: a filter that has not been washed in a year, a coil carrying film, or furniture pushed against the indoor unit. Cleaning is the first move, and it resolves more of these than any part does.",
        },
        {
          question: "Can I clear a Daikin code by switching the breaker off?",
          answer: "You can clear the display, and on many units you also clear the evidence. Read and write the code down first, then restart once. If the same code returns after a restart, it is a real fault rather than a glitch, and the code is what tells a technician where to start.",
        },
      ],
      ms: [
        {
          question: "Daikin saya tunjuk U4. Perlu papan baharu?",
          answer: "Belum tentu. U4 bermakna unit dalaman dan luaran berhenti berkomunikasi, dan senarai bermula dengan wayar penyambung serta bekalan ke unit luar — suis pemisah yang terpelantik, kabel digigit, terminal longgar. Papan ialah jawapan terakhir selepas itu disahkan, bukan tekaan pertama.",
        },
        {
          question: "Kod Daikin apa yang paling biasa di Kuala Lumpur?",
          answer: "A5, kod perlindungan pembekuan atau tekanan tinggi, dan hampir selalu aliran udara: penapis yang tidak dicuci setahun, gegelung berfilem, atau perabot menghalang unit dalaman. Cucian langkah pertama, dan ia menyelesaikan lebih banyak kes daripada mengganti alat.",
        },
        {
          question: "Bolehkah saya hapuskan kod Daikin dengan mematikan pemutus?",
          answer: "Paparan boleh dihapuskan, dan pada banyak unit buktinya juga hilang. Baca dan catat kod dahulu, kemudian hidupkan semula sekali. Jika kod sama kembali, itu kerosakan sebenar dan kod itulah yang memberitahu juruteknik di mana perlu mula.",
        },
      ],
      zh: [
        {
          question: "我的大金显示 U4，是不是要换电路板？",
          answer: "不一定。U4 是室内机与室外机不通讯，排查顺序第一步是连接线与室外机供电 —— 隔离开关跳了、线被咬断、端子松了。电路板是排除这些之后才谈的事，不是第一猜测。",
        },
        {
          question: "吉隆坡最常见的大金码是哪个？",
          answer: "A5，防冻结或高压保护，而且几乎都是风路问题：一年没洗的滤网、结了膜的盘管，或家具挡住了室内机。先洗，能解决的比例比换零件高得多。",
        },
        {
          question: "关掉总闸能把大金码清掉吗？",
          answer: "显示能清掉，很多机器连证据也一起清掉。先把码读下来记好，再重启一次。重启后同样的码回来，就是真故障，而那个码正是技师该从哪里查的线索。",
        },
      ],
    },
  },

  /* ── Panasonic ──────────────────────────────────────────────────────────── */
  {
    slug: "panasonic",
    readTitle: {
      en: "How to make a Panasonic show its code",
      ms: "Cara membuat Panasonic menunjukkan kodnya",
      zh: "怎么让松下显示故障码",
    },
    readSteps: {
      en: [
        "Point the remote at the indoor unit and hold CHECK for about five seconds until “- -” appears.",
        "Press the timer up or down button. H00 is shown first — keep pressing until the unit beeps for about four seconds and its power lamp lights. That is the stored code.",
        "Hold CHECK again for five seconds to leave the mode, or wait thirty seconds. Cutting the power first erases the stored code, so read before you switch off.",
      ],
      ms: [
        "Halakan alat kawalan ke unit dalaman dan tekan CHECK selama kira-kira lima saat sehingga “- -” muncul.",
        "Tekan butang pemasa atas atau bawah. H00 muncul dahulu — terus menekan sehingga unit berbunyi kira-kira empat saat dan lampu kuasa menyala. Itulah kod yang tersimpan.",
        "Tekan CHECK lima saat lagi untuk keluar, atau tunggu tiga puluh saat. Memotong bekalan dahulu menghapuskan kod tersimpan, jadi baca dahulu sebelum mematikan.",
      ],
      zh: [
        "遥控器对准室内机，按住 CHECK 约五秒，直到出现 “- -”。",
        "按定时上或下键。先出现 H00，继续按，直到机器响约四秒、电源灯亮起 —— 那就是存下的码。",
        "再按住 CHECK 五秒退出，或等三十秒。先断电会把存下的码清掉，所以先读再关。",
      ],
    },
    intro: {
      en: [
        "Panasonic splits report a three-character code: H codes are sensors, boards and fans, F codes are protection trips on the refrigeration or power side, and H00 means no fault is stored at all. The remote is the display — the indoor unit itself shows nothing but a blinking timer lamp.",
        "The table below follows Panasonic's service-manual listings for its wall-mounted inverter ranges. Panasonic states that some codes do not apply to every model, and its commercial PACi systems use a completely different list with the same letters, so the model number on the indoor unit decides which row is yours.",
      ],
      ms: [
        "Panasonic split melaporkan kod tiga aksara: kod H ialah sensor, papan dan kipas, kod F ialah pelantikan perlindungan pada bahagian penyejukan atau kuasa, dan H00 bermakna tiada kerosakan tersimpan. Alat kawalan ialah paparannya — unit dalaman hanya menunjukkan lampu pemasa berkelip.",
        "Jadual di bawah mengikut senarai buku panduan servis Panasonic untuk julat inverter dinding. Panasonic menyatakan sesetengah kod tidak terpakai pada setiap model, dan sistem komersial PACi menggunakan senarai berbeza dengan huruf yang sama, jadi nombor model pada unit dalaman menentukan baris mana milik anda.",
      ],
      zh: [
        "松下分体机报三位码：H 码是传感器、电路板与风机，F 码是制冷或电源侧的保护动作，H00 表示根本没有存下故障。显示屏就是遥控器 —— 室内机自己只会让定时灯闪。",
        "下表按松下壁挂变频机的维修手册列表整理。松下一再说明有些码并非每款机型都适用，商用 PACi 系统用同样的字母却是另一套表 —— 室内机上的型号决定你该看哪一行。",
      ],
    },
    schemes: [
      {
        label: { en: "Wall-mounted inverter (H and F codes)", ms: "Inverter dinding (kod H dan F)", zh: "壁挂变频机（H 与 F 码）" },
        rows: [
          {
            code: "H00",
            meaning: { en: "No fault stored", ms: "Tiada kerosakan tersimpan", zh: "没有存下故障" },
            check: { en: "Not a fault — the unit has not recorded one. Look at airflow, gas and thermostat instead", ms: "Bukan kerosakan — unit tidak merekodkannya. Periksa aliran udara, gas dan termostat", zh: "这不是故障码，机器没记录。改查风量、雪种与设定温度" },
          },
          {
            code: "H11",
            meaning: { en: "Indoor–outdoor communication fault", ms: "Kerosakan komunikasi unit dalaman–luaran", zh: "室内机与室外机通讯故障" },
            check: { en: "Interconnecting cable and terminals, then both boards", ms: "Kabel penyambung dan terminal, kemudian kedua-dua papan", zh: "连接线与端子，再看两块板" },
          },
          {
            code: "H12",
            meaning: { en: "Indoor capacity mismatch", ms: "Kapasiti unit dalaman tidak padan", zh: "室内机容量不匹配" },
            check: { en: "Multi-split combination — the indoor total is outside the outdoor unit's range", ms: "Gabungan multi-split — jumlah dalaman di luar julat unit luar", zh: "一拖多组合问题，室内机总量超出室外机范围" },
            technicianOnly: true,
          },
          {
            code: "H14",
            meaning: { en: "Indoor intake air sensor fault", ms: "Kerosisan sensor udara masuk dalaman", zh: "室内回风温度传感器故障" },
            check: { en: "Sensor, lead, connector", ms: "Sensor, wayar, penyambung", zh: "传感器、线、插头" },
            technicianOnly: true,
          },
          {
            code: "H15",
            meaning: { en: "Compressor temperature sensor fault", ms: "Kerosisan sensor suhu kompresor", zh: "压缩机温度传感器故障" },
            check: { en: "Outdoor sensor and its connector", ms: "Sensor luar dan penyambungnya", zh: "室外传感器及其插头" },
            technicianOnly: true,
          },
          {
            code: "H19",
            meaning: { en: "Indoor fan motor locked", ms: "Motor kipas dalaman tersekat", zh: "室内风机卡死" },
            check: { en: "Fan turns by hand? Then motor or board", ms: "Kipas boleh dipusing tangan? Jika ya, motor atau papan", zh: "手拨风轮能转吗？能转就查马达与板" },
          },
          {
            code: "H97",
            meaning: { en: "Outdoor fan motor locked", ms: "Motor kipas luar tersekat", zh: "室外风机卡死" },
            check: { en: "Leaves, debris or a seized bearing", ms: "Daun, serpihan atau galas jam", zh: "树叶、杂物或轴承咬死" },
          },
          {
            code: "H98",
            meaning: { en: "Indoor high-pressure protection", ms: "Perlindungan tekanan tinggi dalaman", zh: "室内高压保护" },
            check: { en: "Dirty filter or blocked airflow — the code a neglected unit throws in heating", ms: "Penapis kotor atau aliran tersekat — kod unit terabai semasa pemanasan", zh: "滤网脏或风路堵 —— 疏于保养的机器在制热时报这个" },
          },
          {
            code: "H99",
            meaning: { en: "Indoor coil anti-freeze protection", ms: "Perlindungan anti-beku gegelung dalaman", zh: "室内盘管防冻结保护" },
            check: { en: "Filter, airflow, or low refrigerant", ms: "Penapis, aliran udara, atau gas rendah", zh: "滤网、风路，或雪种不足" },
          },
          {
            code: "F11",
            meaning: { en: "Cooling/heating changeover fault", ms: "Kerosakan pertukaran sejuk/panas", zh: "冷热切换故障" },
            check: { en: "Four-way valve and its coil", ms: "Injap empat hala dan gegelungnya", zh: "四通阀与其线圈" },
            technicianOnly: true,
          },
          {
            code: "F90",
            meaning: { en: "Power factor correction circuit protection", ms: "Perlindungan litar pembetulan faktor kuasa", zh: "功率因数校正电路保护" },
            check: { en: "Supply voltage and the outdoor board", ms: "Voltan bekalan dan papan luar", zh: "供电电压与室外板" },
            technicianOnly: true,
          },
          {
            code: "F91",
            meaning: { en: "Refrigeration cycle fault", ms: "Kerosakan kitaran penyejukan", zh: "制冷循环故障" },
            check: { en: "Often no refrigerant — check the valves are open, then leak-test", ms: "Selalunya tiada gas — periksa injap terbuka, kemudian uji kebocoran", zh: "常见是没雪种 —— 先看阀门开着没，再打压查漏" },
            technicianOnly: true,
          },
          {
            code: "F97",
            meaning: { en: "Compressor overheating protection", ms: "Perlindungan kompresor terlalu panas", zh: "压缩机过热保护" },
            check: { en: "Low charge or restricted airflow over the condenser", ms: "Gas rendah atau aliran udara kondenser tersekat", zh: "雪种不足或冷凝器风路受阻" },
            technicianOnly: true,
          },
          {
            code: "F99",
            meaning: { en: "DC peak current detected", ms: "Arus puncak DC dikesan", zh: "检测到直流峰值电流" },
            check: { en: "Outdoor board, power module, compressor", ms: "Papan luar, modul kuasa, kompresor", zh: "室外板、功率模块、压缩机" },
            technicianOnly: true,
          },
        ],
      },
    ],
    faqs: {
      en: [
        {
          question: "My Panasonic remote will not enter check mode. What then?",
          answer: "Not every handset has CHECK, and the procedure differs between ranges. If the remote has no CHECK button, the code is still stored in the indoor unit — a technician reads it from the service port or the indoor board's LED. Do not force a generic button combination; note the model and read the manual for that handset.",
        },
        {
          question: "Does H11 mean the board is dead?",
          answer: "No. H11 is a communication fault, and Panasonic's own first check is the wiring and terminals between the two units, then the boards. In Malaysia a large share of H11 calls end at a chewed interconnecting cable or a loose terminal in the outdoor unit, not a board.",
        },
        {
          question: "Which Panasonic codes can a clean actually fix?",
          answer: "H98, H99 and often F97: all three are protection trips triggered by restricted airflow or a dirty coil. Cleaning the filter, the blower and the condenser is the first move, and it is the only one that costs the price of a service rather than a part.",
        },
      ],
      ms: [
        {
          question: "Alat kawalan Panasonic saya tidak masuk mod semak. Bagaimana?",
          answer: "Bukan setiap alat kawalan ada CHECK, dan prosedurnya berbeza antara julat. Jika tiada butang CHECK, kod masih tersimpan dalam unit dalaman — juruteknik membacanya dari port servis atau LED papan dalaman. Jangan paksa kombinasi butang generik; catat model dan rujuk panduan alat kawalan itu.",
        },
        {
          question: "Adakah H11 bermakna papan sudah mati?",
          answer: "Tidak. H11 ialah kerosakan komunikasi, dan pemeriksaan pertama Panasonic sendiri ialah pendawaian serta terminal antara dua unit, kemudian papan. Di Malaysia banyak panggilan H11 berakhir pada kabel penyambung digigit atau terminal longgar di unit luar, bukan papan.",
        },
        {
          question: "Kod Panasonic mana yang boleh diselesaikan dengan cucian?",
          answer: "H98, H99 dan kerap F97: ketiga-tiganya pelantikan perlindungan akibat aliran udara tersekat atau gegelung kotor. Mencuci penapis, blower dan kondenser ialah langkah pertama, dan satu-satunya yang berharga seperti servis, bukan alat ganti.",
        },
      ],
      zh: [
        {
          question: "我的松下遥控进不了检查模式怎么办？",
          answer: "不是每个遥控都有 CHECK，不同系列步骤也不同。没有 CHECK 键时，码仍然存在室内机里 —— 技师从检修口或室内板指示灯读出来。不要硬套通用的按键组合；记下型号，查那只遥控的说明书。",
        },
        {
          question: "H11 是不是板坏了？",
          answer: "不是。H11 是通讯故障，松下自己的第一步是查两台机之间的接线与端子，然后才是板。在马来西亚，很多 H11 最后停在被咬断的连接线或室外机松掉的端子上，不是板。",
        },
        {
          question: "松下的哪些码洗一洗就能解决？",
          answer: "H98、H99，很多时候还有 F97 —— 三个都是风路受阻或盘管脏引起的保护。洗滤网、风轮与冷凝器是第一步，也是唯一按保养价而不是零件价收钱的做法。",
        },
      ],
    },
  },

  /* ── Mitsubishi Electric ────────────────────────────────────────────────── */
  {
    slug: "mitsubishi",
    readTitle: {
      en: "How to make a Mitsubishi Electric show its code",
      ms: "Cara membuat Mitsubishi Electric menunjukkan kodnya",
      zh: "怎么让三菱电机显示故障码",
    },
    readSteps: {
      en: [
        "On a wired remote, press CHECK twice and the stored code appears on the display.",
        "On a handheld remote, press CHECK twice and point it at the indoor unit. The unit beeps and blinks its OPERATION lamp a number of times, pauses, and repeats — the count is the code.",
        "Write the code and the count down. The same fault shows as, for example, P8 on a wired controller and eight blinks on a wireless one.",
      ],
      ms: [
        "Pada alat kawalan berwayar, tekan CHECK dua kali dan kod tersimpan muncul pada paparan.",
        "Pada alat kawalan pegang tangan, tekan CHECK dua kali dan halakan ke unit dalaman. Unit berbunyi dan mengelipkan lampu OPERATION beberapa kali, berhenti, dan mengulanginya — bilangannya ialah kod.",
        "Catat kod dan bilangan kelip. Kerosakan yang sama muncul sebagai, contohnya, P8 pada pengawal berwayar dan lapan kelip pada pengawal tanpa wayar.",
      ],
      zh: [
        "有线遥控按两次 CHECK，面板上就出现存下的码。",
        "手持遥控按两次 CHECK 并对准室内机：机器会响、运转灯闪若干次、停顿、重复 —— 闪几下就是码。",
        "码和闪动次数都要记下来。同一个故障，有线面板显示 P8，无线遥控就是闪八下。",
      ],
    },
    intro: {
      en: [
        "Mitsubishi Electric groups its check codes by letter: E is the remote and the communication between units, P is sensors and protection trips on the indoor side, and U is the outdoor unit, its thermistors and its power module. The flash count on a wireless remote maps to the same letters, which is why two homes can report the same fault as “P8” and “eight blinks”.",
        "These are Mitsubishi Electric codes. Mitsubishi Heavy Industries is a separate company with a separate list, and the two are not interchangeable — if the sticker says Heavy Industries, this page does not apply. The range matters too: the flash counts below come from the manufacturer's indoor-unit service manuals, and another range can count differently.",
      ],
      ms: [
        "Mitsubishi Electric mengumpulkan kod semakan mengikut huruf: E ialah alat kawalan dan komunikasi antara unit, P ialah sensor dan pelantikan perlindungan di bahagian dalaman, dan U ialah unit luaran, termistor dan modul kuasanya. Bilangan kelip pada alat kawalan tanpa wayar memetakan kepada huruf yang sama, sebab itu dua rumah boleh melaporkan kerosakan sama sebagai “P8” dan “lapan kelip”.",
        "Ini kod Mitsubishi Electric. Mitsubishi Heavy Industries ialah syarikat berasingan dengan senarai berasingan, dan kedua-duanya tidak boleh ditukar ganti — jika pelekat menyatakan Heavy Industries, halaman ini tidak terpakai. Julat juga penting: bilangan kelip di bawah diambil daripada buku panduan servis unit dalaman pengeluar, dan julat lain boleh mengira berbeza.",
      ],
      zh: [
        "三菱电机的故障码按字母分组：E 是遥控与机组之间的通讯，P 是室内侧的传感器与保护动作，U 是室外机、它的热敏电阻与功率模块。无线遥控的闪动次数对应同一批字母 —— 所以两家人的机器，一个报「P8」，一个说「闪八下」，其实是同一件事。",
        "这些是三菱电机的码。三菱重工是另一家公司、另一套表，两者不能混用 —— 铭牌写 Heavy Industries 的，这一页不适用。系列也重要：下面的闪动次数来自厂方室内机维修手册，别的系列数法可能不同。",
      ],
    },
    schemes: [
      {
        label: {
          en: "Split and multi-split (E, P and U codes)",
          ms: "Split dan multi-split (kod E, P dan U)",
          zh: "分体与一拖多（E、P、U 码）",
        },
        rows: [
          {
            code: "E0 / E3",
            meaning: { en: "Remote controller transmission error", ms: "Kerosakan penghantaran alat kawalan", zh: "遥控传输故障" },
            check: { en: "Remote cable or handset, then the indoor board", ms: "Kabel atau alat kawalan, kemudian papan dalaman", zh: "遥控线或遥控器，再看室内板" },
          },
          {
            code: "E1 / E2",
            meaning: { en: "Remote controller board error", ms: "Kerosakan papan alat kawalan", zh: "遥控器电路板故障" },
            check: { en: "Power-cycle once; a returning code usually means the controller", ms: "Hidup semula sekali; kod berulang biasanya bermakna pengawal", zh: "重启一次；码再回来通常是遥控器本身" },
          },
          {
            code: "E6 / E7",
            meaning: { en: "Indoor–outdoor communication error", ms: "Kerosakan komunikasi dalaman–luaran", zh: "室内机与室外机通讯故障" },
            check: { en: "S1–S3 interconnecting wire and power at both units", ms: "Wayar penyambung S1–S3 dan bekalan pada kedua-dua unit", zh: "S1–S3 连接线与两台机的供电" },
          },
          {
            code: "P1",
            meaning: { en: "Intake (room air) sensor error", ms: "Kerosakan sensor udara masuk", zh: "回风（室温）传感器故障" },
            check: { en: "TH1 thermistor and its connector", ms: "Termistor TH1 dan penyambungnya", zh: "TH1 热敏电阻及其插头" },
            technicianOnly: true,
          },
          {
            code: "P2 / P9",
            meaning: { en: "Pipe (coil) sensor error", ms: "Kerosakan sensor paip (gegelung)", zh: "管路（盘管）传感器故障" },
            check: { en: "TH2 or TH5 thermistor, open or short", ms: "Termistor TH2 atau TH5, terbuka atau pintas", zh: "TH2 或 TH5 热敏电阻断路或短路" },
            technicianOnly: true,
          },
          {
            code: "P4",
            meaning: { en: "Drain sensor error / float connector open", ms: "Kerosakan sensor saliran / penyambung pelampung terbuka", zh: "排水传感器故障／浮子插头断开" },
            check: { en: "Water in the pan, blocked drain, float switch", ms: "Air dalam dulang, saliran tersumbat, suis pelampung", zh: "盘里有水、排水堵、浮子开关" },
          },
          {
            code: "P5",
            meaning: { en: "Drain pump error", ms: "Kerosakan pam saliran", zh: "排水泵故障" },
            check: { en: "Pump inlet and drain line before the pump itself", ms: "Masukan pam dan paip saliran sebelum pam itu", zh: "先查泵口与排水管，再谈换泵" },
          },
          {
            code: "P6",
            meaning: { en: "Freezing or overheating protection", ms: "Perlindungan pembekuan atau terlalu panas", zh: "防冻结或过热保护" },
            check: { en: "Filter and airflow first — this is the dirty-unit code", ms: "Penapis dan aliran udara dahulu — kod unit kotor", zh: "先滤网与风路 —— 这是机器脏了的码" },
          },
          {
            code: "P8",
            meaning: { en: "Pipe temperature error", ms: "Kerosakan suhu paip", zh: "管路温度异常" },
            check: { en: "No temperature change across the coil — often low refrigerant", ms: "Tiada perubahan suhu merentas gegelung — kerap gas rendah", zh: "盘管前后没有温差，常见是雪种不足" },
            technicianOnly: true,
          },
          {
            code: "U1 / Ud",
            meaning: { en: "High pressure or overheating protection", ms: "Perlindungan tekanan tinggi atau terlalu panas", zh: "高压或过热保护动作" },
            check: { en: "Outdoor coil blocked, fan weak, or indoor filter dirty in heating", ms: "Gegelung luar tersekat, kipas lemah, atau penapis dalaman kotor semasa pemanasan", zh: "外机盘管堵、风机弱，制热时室内滤网脏" },
          },
          {
            code: "U2",
            meaning: { en: "High discharge temperature / low refrigerant", ms: "Suhu pelepasan tinggi / gas rendah", zh: "排气温度过高／雪种不足" },
            check: { en: "Leak test and charge — needs gauges", ms: "Ujian kebocoran dan cas — perlu tolok", zh: "打压查漏与充填 —— 要上表" },
            technicianOnly: true,
          },
          {
            code: "U3 / U4",
            meaning: { en: "Outdoor thermistor open or short", ms: "Termistor luar terbuka atau pintas", zh: "室外热敏电阻断路或短路" },
            check: { en: "Outdoor sensor and connector, then the board", ms: "Sensor luar dan penyambung, kemudian papan", zh: "室外传感器与插头，再看板" },
            technicianOnly: true,
          },
          {
            code: "U5",
            meaning: { en: "Heat sink temperature abnormal", ms: "Suhu sink haba luar normal", zh: "散热片温度异常" },
            check: { en: "Outdoor board cooling and airflow around it", ms: "Penyejukan papan luar dan aliran udara sekitarnya", zh: "室外板的散热与周围风路" },
            technicianOnly: true,
          },
          {
            code: "U6 / UP / UF",
            meaning: { en: "Compressor overcurrent", ms: "Arus lampau kompresor", zh: "压缩机过流" },
            check: { en: "Supply voltage, then compressor windings", ms: "Voltan bekalan, kemudian belitan kompresor", zh: "先看供电电压，再查压缩机绕组" },
            technicianOnly: true,
          },
        ],
      },
    ],
    faqs: {
      en: [
        {
          question: "My unit flashes eight times. Is that P8?",
          answer: "On the ranges covered by Mitsubishi Electric's indoor-unit manuals, yes: eight flashes is the pipe temperature error. But the flash count is the one thing that differs between ranges, so check the count against the manual for your model rather than against a table from another unit.",
        },
        {
          question: "Is this the same as a Mitsubishi Heavy Industries code?",
          answer: "No. Mitsubishi Electric and Mitsubishi Heavy Industries are separate companies with separate service codes, and a Heavy Industries unit will not match this list. The model on the indoor unit's sticker says which one you have — MSZ, MSY and MLZ are Electric.",
        },
        {
          question: "U2 has come back twice after a gas top-up. What does that mean?",
          answer: "That the gas is leaving the system. U2 is a high discharge temperature, which is what a compressor does when it is short of refrigerant, and a top-up without a leak test buys weeks rather than a repair. The next step is a pressure test on the flares and the coil, not another top-up.",
        },
      ],
      ms: [
        {
          question: "Unit saya berkelip lapan kali. Itu P8?",
          answer: "Pada julat yang diliputi buku panduan unit dalaman Mitsubishi Electric, ya: lapan kelip ialah kerosakan suhu paip. Tetapi bilangan kelip ialah perkara yang berbeza antara julat, jadi bandingkan dengan panduan model anda, bukan dengan jadual unit lain.",
        },
        {
          question: "Adakah ini sama dengan kod Mitsubishi Heavy Industries?",
          answer: "Tidak. Mitsubishi Electric dan Mitsubishi Heavy Industries ialah syarikat berasingan dengan kod servis berasingan, dan unit Heavy Industries tidak akan sepadan dengan senarai ini. Model pada pelekat unit dalaman menentukan yang mana satu — MSZ, MSY dan MLZ ialah Electric.",
        },
        {
          question: "U2 kembali dua kali selepas tambah gas. Apa maksudnya?",
          answer: "Gas itu keluar dari sistem. U2 ialah suhu pelepasan tinggi, iaitu keadaan kompresor apabila kekurangan gas, dan menambah gas tanpa ujian kebocoran hanya membeli beberapa minggu. Langkah seterusnya ialah ujian tekanan pada flare dan gegelung, bukan tambah gas lagi.",
        },
      ],
      zh: [
        {
          question: "我的机器闪八下，就是 P8 吗？",
          answer: "在三菱电机室内机手册覆盖的系列里，是 —— 闪八下就是管路温度异常。但闪动次数正是各系列最不一样的地方，所以要对你自己机型的说明书，不要对着别的机器的表。",
        },
        {
          question: "这和 Mitsubishi Heavy Industries 的码一样吗？",
          answer: "不一样。三菱电机与三菱重工是两家公司、两套维修码，重工的机器对不上这张表。室内机铭牌上的型号决定你是哪一家 —— MSZ、MSY、MLZ 属于三菱电机。",
        },
        {
          question: "补过雪种，U2 又回来两次，说明什么？",
          answer: "说明雪种在往外跑。U2 是排气温度过高，也就是压缩机缺雪种时的表现；不查漏就补，只买到几个星期。下一步是给喇叭口和盘管打压查漏，而不是再补一次。",
        },
      ],
    },
  },

  /* ── Acson ──────────────────────────────────────────────────────────────── */
  {
    slug: "acson",
    readTitle: {
      en: "How to make an Acson show its code",
      ms: "Cara membuat Acson menunjukkan kodnya",
      zh: "怎么让 Acson 显示故障码",
    },
    readSteps: {
      en: [
        "On the wall-mounted inverter ranges, hold the ON TIMER CANCEL or OFF TIMER CANCEL button on the remote for about five seconds until a code appears in the temperature window.",
        "Press the same button repeatedly: the display steps through the codes and a long beep marks the stored one.",
        "On older GS02 and A-series units the diagnosis is done the same way with the timer-cancel button, but the code list is different — both are below.",
      ],
      ms: [
        "Pada julat inverter dinding, tekan dan tahan butang ON TIMER CANCEL atau OFF TIMER CANCEL pada alat kawalan selama kira-kira lima saat sehingga kod muncul di tetingkap suhu.",
        "Tekan butang yang sama berulang kali: paparan melangkah melalui kod dan bunyi panjang menandakan yang tersimpan.",
        "Pada unit GS02 dan siri A lama, diagnosis dilakukan cara yang sama dengan butang batal pemasa, tetapi senarai kodnya berbeza — kedua-duanya di bawah.",
      ],
      zh: [
        "壁挂变频系列：按住遥控上的 ON TIMER CANCEL 或 OFF TIMER CANCEL 约五秒，温度窗里会出现码。",
        "继续按同一个键：显示会一个个跳，长音那个就是存下的码。",
        "旧款 GS02 与 A 系列同样用定时取消键进诊断，但码表不一样 —— 两张表都在下面。",
      ],
    },
    intro: {
      en: [
        "Acson is the brand most often found as a cassette in a shop-lot or a small office, and its fault reporting is split by generation. The recent wall-mounted inverter ranges use a short E-series list where E1 is the room sensor and E5 is a gas leak; the older GS02 and A-series use an A/C/E list that looks like the Daikin scheme but is not the same list.",
        "That split is why this page shows two tables rather than one. Reading a GS02 code against the inverter table gives a plausible but wrong answer, which is worse than no answer. The model on the indoor unit — GS02, A5CM, ACM — decides which table applies, and for anything commercial the wired controller and the MDS range have their own lists again.",
      ],
      ms: [
        "Acson ialah jenama yang paling kerap dijumpai sebagai cassette di kedai atau pejabat kecil, dan pelaporan kerosakannya terbahagi mengikut generasi. Julat inverter dinding terkini menggunakan senarai E pendek di mana E1 ialah sensor bilik dan E5 kebocoran gas; GS02 dan siri A lama menggunakan senarai A/C/E yang menyerupai skema Daikin tetapi bukan senarai yang sama.",
        "Pecahan itulah sebab halaman ini menunjukkan dua jadual, bukan satu. Membaca kod GS02 dengan jadual inverter memberi jawapan yang nampak munasabah tetapi salah, dan itu lebih buruk daripada tiada jawapan. Model pada unit dalaman — GS02, A5CM, ACM — menentukan jadual mana yang terpakai, dan bagi unit komersial pengawal berwayar serta julat MDS mempunyai senarai tersendiri.",
      ],
      zh: [
        "Acson 最常见的形态是店铺或小办公室里的天花卡式机，它的故障码按世代分成两套。近年的壁挂变频系列用一套很短的 E 码：E1 是室温传感器、E5 是漏气；旧款 GS02 与 A 系列用 A/C/E 一套，看着像大金的表，其实不是同一张。",
        "所以这一页放两张表而不是一张。拿 GS02 的码去对变频表，会得到一个看起来合理但错误的答案 —— 那比没有答案更糟。是 GS02、A5CM 还是 ACM，看室内机铭牌；商用机和 MDS 系列又各有各的表，那些以有线控制器显示为准。",
      ],
    },
    schemes: [
      {
        label: {
          en: "Wall-mounted inverter (E-series, recent ranges)",
          ms: "Inverter dinding (siri E, julat terkini)",
          zh: "壁挂变频机（近年系列的 E 码）",
        },
        rows: [
          {
            code: "E1",
            meaning: { en: "Room air sensor loose or shorted", ms: "Sensor udara bilik longgar atau pintas", zh: "室温传感器松脱或短路" },
            check: { en: "Sensor connection, then the sensor", ms: "Sambungan sensor, kemudian sensornya", zh: "先看插头，再换传感器" },
          },
          {
            code: "E2",
            meaning: { en: "Indoor coil sensor open", ms: "Sensor gegelung dalaman terbuka", zh: "室内盘管传感器断路" },
            check: { en: "Coil thermistor and its plug", ms: "Termistor gegelung dan plagnya", zh: "盘管热敏电阻与插头" },
            technicianOnly: true,
          },
          {
            code: "E3",
            meaning: { en: "Outdoor coil sensor open", ms: "Sensor gegelung luar terbuka", zh: "室外盘管传感器断路" },
            check: { en: "Outdoor thermistor and lead", ms: "Termistor luar dan wayarnya", zh: "室外热敏电阻与其引线" },
            technicianOnly: true,
          },
          {
            code: "E4",
            meaning: { en: "Compressor overload, or a coil sensor shorted", ms: "Beban lampau kompresor, atau sensor gegelung pintas", zh: "压缩机过载，或盘管传感器短路" },
            check: { en: "Running current first — high current means the compressor, normal current means the sensor", ms: "Arus operasi dahulu — arus tinggi bermakna kompresor, arus normal bermakna sensor", zh: "先量运行电流：电流高是压缩机，正常则查传感器" },
            technicianOnly: true,
          },
          {
            code: "E5",
            meaning: { en: "Gas leak", ms: "Kebocoran gas", zh: "漏雪种" },
            check: { en: "Leak test on flares and coil before any top-up", ms: "Uji kebocoran pada flare dan gegelung sebelum tambah gas", zh: "补雪种之前先给喇叭口和盘管查漏" },
            technicianOnly: true,
          },
          {
            code: "E6",
            meaning: { en: "Drain pump fault", ms: "Kerosakan pam saliran", zh: "排水泵故障" },
            check: { en: "Drain line blockage first, then the pump", ms: "Saliran tersumbat dahulu, kemudian pam", zh: "先通排水管，再谈换泵" },
          },
          {
            code: "E8",
            meaning: { en: "Hardware error (touch switch pin)", ms: "Kerosakan perkakasan (pin suis sentuh)", zh: "硬件故障（触摸开关引脚）" },
            check: { en: "The button board — usually a board replacement", ms: "Papan butang — biasanya ganti papan", zh: "按键板，通常要换板" },
            technicianOnly: true,
          },
          {
            code: "E9",
            meaning: { en: "No feedback from the indoor fan", ms: "Tiada maklum balas daripada kipas dalaman", zh: "室内风机无反馈" },
            check: { en: "Fan turns freely, then motor and wiring", ms: "Kipas berpusing bebas, kemudian motor dan pendawaian", zh: "风轮能否转，再看马达与接线" },
            technicianOnly: true,
          },
        ],
      },
      {
        label: {
          en: "Older GS02 and A-series (A, C and E codes)",
          ms: "GS02 dan siri A lama (kod A, C dan E)",
          zh: "旧款 GS02 与 A 系列（A、C、E 码）",
        },
        note: {
          en: "Same letters as the newer table, different meanings. Read the model on the sticker before using either.",
          ms: "Huruf sama dengan jadual baharu, makna berbeza. Baca model pada pelekat sebelum guna mana-mana.",
          zh: "字母与新款表相同，含义不同。先看铭牌上的型号，再决定用哪张表。",
        },
        rows: [
          {
            code: "A1",
            meaning: { en: "Indoor PCB error", ms: "Kerosakan papan litar dalaman", zh: "室内电路板故障" },
            check: { en: "Indoor board", ms: "Papan dalaman", zh: "室内板" },
            technicianOnly: true,
          },
          {
            code: "A3",
            meaning: { en: "Drain pump abnormal", ms: "Pam saliran tidak normal", zh: "排水泵异常" },
            check: { en: "Blocked drain, then the pump", ms: "Saliran tersumbat, kemudian pam", zh: "先通排水，再查泵" },
          },
          {
            code: "A5",
            meaning: { en: "Anti-freeze (cooling) or coil overheat (heating)", ms: "Anti-beku (sejuk) atau gegelung terlalu panas (panas)", zh: "防冻结（制冷）或盘管过热（制热）" },
            check: { en: "Filter and airflow", ms: "Penapis dan aliran udara", zh: "滤网与风路" },
          },
          {
            code: "A6",
            meaning: { en: "Indoor fan motor abnormal", ms: "Motor kipas dalaman tidak normal", zh: "室内风机异常" },
            check: { en: "Fan free, then motor", ms: "Kipas bebas, kemudian motor", zh: "风轮是否卡住，再看马达" },
          },
          {
            code: "C4",
            meaning: { en: "Indoor heat exchanger thermistor short or open", ms: "Termistor penukar haba dalaman pintas atau terbuka", zh: "室内换热器热敏电阻短路或断路" },
            check: { en: "Thermistor and connector", ms: "Termistor dan penyambung", zh: "热敏电阻与插头" },
            technicianOnly: true,
          },
          {
            code: "C9",
            meaning: { en: "Indoor room thermistor short or open", ms: "Termistor bilik dalaman pintas atau terbuka", zh: "室内室温热敏电阻短路或断路" },
            check: { en: "Room sensor", ms: "Sensor bilik", zh: "室温传感器" },
            technicianOnly: true,
          },
          {
            code: "E1",
            meaning: { en: "Outdoor PCB error", ms: "Kerosakan papan litar luar", zh: "室外电路板故障" },
            check: { en: "Outdoor board, supply, insect damage", ms: "Papan luar, bekalan, kerosakan serangga", zh: "室外板、供电、虫害" },
            technicianOnly: true,
          },
          {
            code: "E3",
            meaning: { en: "High-pressure protection", ms: "Perlindungan tekanan tinggi", zh: "高压保护" },
            check: { en: "Condenser airflow and outdoor coil", ms: "Aliran udara kondenser dan gegelung luar", zh: "冷凝器风路与外机盘管" },
          },
          {
            code: "E4",
            meaning: { en: "Low-pressure protection", ms: "Perlindungan tekanan rendah", zh: "低压保护" },
            check: { en: "Refrigerant charge and restriction", ms: "Cas gas dan sekatan", zh: "雪种量与管路堵塞" },
            technicianOnly: true,
          },
          {
            code: "E5",
            meaning: { en: "Compressor motor lock or overload", ms: "Motor kompresor tersekat atau beban lampau", zh: "压缩机堵转或过载" },
            check: { en: "Supply voltage and starting current", ms: "Voltan bekalan dan arus permulaan", zh: "供电电压与启动电流" },
            technicianOnly: true,
          },
          {
            code: "E7",
            meaning: { en: "Outdoor DC fan motor lock", ms: "Motor kipas DC luar tersekat", zh: "室外直流风机堵转" },
            check: { en: "Fan obstruction, then motor", ms: "Halangan kipas, kemudian motor", zh: "先看扇叶受阻，再看马达" },
          },
        ],
      },
    ],
    faqs: {
      en: [
        {
          question: "My Acson shows E1. Which table do I use?",
          answer: "On the wall-mounted inverter ranges E1 is the room-air sensor; on the older GS02 and A-series E1 is the outdoor board. Check the model on the indoor unit's sticker first — reading the wrong table sends a technician to the wrong end of the system.",
        },
        {
          question: "The blinks are easier to count than the code. Can I use those?",
          answer: "It is a rough guide, not a key. On Acson splits the blink patterns are not published as consistently as the code list, and they differ between ranges. Count them if that is all the unit will give you, but hand the technician the model number as well.",
        },
        {
          question: "E5 means a gas leak — can it be topped up and left?",
          answer: "It can be topped up, and it will leak again at the same rate. E5 is the unit telling you the charge is gone, and the charge only goes somewhere: a flare, a coil joint or a valve. The cheap visit is the leak test.",
        },
      ],
      ms: [
        {
          question: "Acson saya tunjuk E1. Jadual mana yang saya guna?",
          answer: "Pada julat inverter dinding E1 ialah sensor udara bilik; pada GS02 dan siri A lama E1 ialah papan luar. Periksa model pada pelekat unit dalaman dahulu — membaca jadual yang salah menghantar juruteknik ke hujung sistem yang salah.",
        },
        {
          question: "Kelip lebih mudah dikira daripada kod. Boleh saya guna itu?",
          answer: "Ia panduan kasar, bukan kunci. Pada split Acson corak kelip tidak diterbitkan secara konsisten seperti senarai kod, dan ia berbeza antara julat. Kira jika itu sahaja yang unit beri, tetapi serahkan nombor model kepada juruteknik juga.",
        },
        {
          question: "E5 bermaksud kebocoran gas — boleh tambah dan biarkan?",
          answer: "Boleh ditambah, dan ia akan bocor semula pada kadar yang sama. E5 ialah unit memberitahu cas sudah hilang, dan cas hanya pergi ke suatu tempat: flare, sambungan gegelung atau injap. Lawatan yang murah ialah ujian kebocoran.",
        },
      ],
      zh: [
        {
          question: "我的 Acson 显示 E1，该用哪张表？",
          answer: "壁挂变频系列里 E1 是室温传感器；旧款 GS02 与 A 系列里 E1 是室外板。先看室内机铭牌上的型号 —— 对错了表，技师就会跑到系统的另一头去。",
        },
        {
          question: "数闪动比读码容易，能用闪动吗？",
          answer: "那只是粗略参考，不是钥匙。Acson 分体机的闪动规律不像码表那样稳定公布，各系列还不一样。机器只给得出闪动时可以先数，但型号也要一并交给技师。",
        },
        {
          question: "E5 是漏气，补一补放着行吗？",
          answer: "能补，但它会按同样的速度再漏。E5 是机器告诉你雪种没了，而雪种只会去一个地方：喇叭口、盘管接头或阀门。便宜的那一趟，是查漏。",
        },
      ],
    },
  },
];

export function brandErrorCodePage(slug: string): BrandErrorCodes | undefined {
  return brandErrorCodePages.find((page) => page.slug === slug);
}

export function isErrorCodeSlug(locale: Locale, value: string): boolean {
  return errorCodeSlugs[locale] === value;
}

/** Brands that have a page, in published order, with their display names. */
export function errorCodePairs(): { slug: string; name: Record<Locale, string> }[] {
  return publishedBrands
    .filter((brand) => Boolean(brandErrorCodePage(brand.slug)))
    .map((brand) => ({
      slug: brand.slug,
      name: { en: brand.name, ms: brand.name, zh: brand.name },
    }));
}

/** Guard for the route: a brand page exists only where a code list does. */
export function hasErrorCodes(slug: string): boolean {
  const brand = brandBySlug[slug];
  return Boolean(brand?.confirmed && brandErrorCodePage(slug));
}
