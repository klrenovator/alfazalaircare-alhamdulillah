import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-troubleshooting-guide",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "Ten air-cond problems, and the order to check them in",
    ms: "Sepuluh masalah aircond, dan urutan untuk menyemaknya",
    zh: "十种冷气毛病，以及该按什么顺序查",
  },
  excerpt: {
    en: "A triage list: what to try before you call, what to stop doing immediately, and which symptoms are worth paying for a diagnostic visit.",
    ms: "Senarai triaj: apa yang perlu dicuba sebelum menelefon, apa yang perlu dihentikan segera, dan gejala mana yang wajar dibayar untuk lawatan diagnostik.",
    zh: "一张分诊表：打电话之前该试什么、什么要立刻停、哪些症状值得付上门检查费。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-troubleshooting-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician with a multimeter and a notebook checking an air-cond outdoor unit, taking a reading",
      ms: "Juruteknik dengan multimeter dan buku nota memeriksa unit aircond luaran sambil mengambil bacaan",
      zh: "技师拿着万用表和笔记本检查冷气室外机，正在读数",
    },
  },
  body: {
    en: [
      {
        heading: "Two things to stop doing right now",
        paragraphs: [
          "If you smell burning, see scorch marks, or the breaker trips as soon as you switch the unit on: stop. Switch off at the breaker, not just the remote, and call someone. Electrical faults do not improve with another attempt.",
          "If the indoor coil is iced over, switch off and let it thaw with the fan only — do not keep running it in cooling. Ice on the coil usually means restricted airflow or low refrigerant, and running it iced is how a compressor gets destroyed.",
        ],
      },
      {
        heading: "1–3: the checks that cost nothing",
        paragraphs: [
          "No power at all: check the breaker, then the remote's batteries, then whether the receiver beeps. A unit that is dead but has power is a different problem from one that is dead because nothing is reaching it.",
          "Not cold enough: measure the air coming out. Roughly 8–11 °C below room temperature is healthy. If it is 2 °C below, the machine is not refrigerating and the cause is in the system, not the room.",
          "Weak airflow: clean the filters first, then look at the coil through the grille. If the filters were clean and the airflow is still weak, the blower or the coil is matted and no home cleaning will reach it.",
        ],
      },
      {
        heading: "4–6: the ones you can see",
        paragraphs: [
          "Water dripping from the indoor unit: the drain is blocked or the unit is not level. Switch off, because water and electrics share that casing. A blocked drain is a service, not a repair.",
          "Smell that appears at startup and fades: growth on the coil or blower. Smell that is constant: the drain pan or something outside the unit entirely.",
          "Noise: press lightly on the casing while it runs. If it quietens, it is a panel or a fixing. If it is a grinding or scraping, stop and call.",
        ],
      },
      {
        heading: "7–9: the ones that need a technician",
        paragraphs: [
          "Blinking light or an error code: write the code down before calling — the number of blinks and the pattern matter, and it saves diagnostic time. Do not reset repeatedly to see if it clears.",
          "Tripping the breaker: an electrical fault, possibly the compressor, the fan motor or the wiring. This is a diagnostic visit, and continuing to reset it is how a small fault becomes a fire.",
          "Ice on the coil or the outdoor pipe: low refrigerant or restricted airflow. Running it iced damages the compressor; switch off and book a visit with a leak check included.",
        ],
      },
      {
        heading: "10: the one everybody misreads",
        paragraphs: [
          "Cools for a while, then stops, then starts again. Sometimes that is the unit reaching its setpoint — normal. Sometimes it is the compressor dropping out on overload, or the float switch cutting it because the pan is full.",
          "The tell is whether the room is actually at the setpoint when it stops. If it stops at 27 °C with the remote set to 24, something is protecting itself.",
        ],
      },
      {
        heading: "How to describe it so the first visit is the only visit",
        paragraphs: [
          "When you call, have four facts ready: how old the unit is, which gas or model it is, what the vent temperature is against the room temperature, and when the problem started. Add a photo of the unit and the error code if there is one.",
          "A technician who arrives with those facts can bring the right parts. Without them, the first visit is often just a diagnosis — and you pay for the second one too.",
        ],
      },
      {
        heading: "The five readings that end the guessing",
        paragraphs: [
          "A diagnosis is a set of measurements, not a story. These are the numbers a technician should be writing down, and the fault each one rules out — which is also why a visit with no instruments at all is really a visit that ends in a guess.",
        ],
        table: {
          head: ["Reading", "What it rules out", "If it is wrong"],
          rows: [
            ["Suction pressure at the service port", "Undercharge, blockage, a compressor that is not pumping", "Points to gas or compressor, not to the board"],
            ["Vent temperature minus room temperature", "A unit that is only moving air", "Below 8 degrees means the cooling circuit, not the settings"],
            ["Compressor current draw", "A seized or shorted compressor", "Out of range means the compressor or its capacitor"],
            ["Insulation resistance on the motor windings", "A short that trips the breaker when it rains", "Low readings mean the motor, and a part, not a wash"],
            ["Coil temperature difference, in and out", "A blocked coil that looks clean from outside", "A wide split means the coil needs a wash, not gas"],
          ],
        },
      },
      {
        heading: "Five things to hand over at the door",
        paragraphs: [
          "Half of a wasted first visit is information the customer had and did not mention. None of these take a phone call to find.",
        ],
        bullets: [
          "The error code, photographed while it is on screen — codes clear when the power is cut.",
          "When it happens: always, only at night, only after rain, only when the room is full.",
          "The last service date, and what was done — a wash, a gas top-up, a part.",
          "The age of the unit and whether the pipe run was ever extended.",
          "The model number from the nameplate, not from the shop receipt.",
          "Whether anything was done recently — a wash, a gas top-up, a part, a move to another wall.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua perkara untuk dihentikan sekarang",
        paragraphs: [
          "Jika anda terhidu bau terbakar, nampak kesan terbakar, atau pemutus melantik sebaik sahaja unit dihidupkan: berhenti. Matikan pada pemutus, bukan hanya pada remote, dan hubungi seseorang. Kerosakan elektrik tidak menjadi baik dengan percubaan lain.",
          "Jika gegelung dalaman berais, matikan dan biarkan ia mencair dengan kipas sahaja — jangan terus menjalankannya dalam mod penyejukan. Ais pada gegelung biasanya bermakna aliran udara terhad atau refrigeran rendah, dan menjalankannya berais ialah cara kompressor dimusnahkan.",
        ],
      },
      {
        heading: "1–3: semakan yang tidak berbayar",
        paragraphs: [
          "Tiada kuasa langsung: periksa pemutus, kemudian bateri remote, kemudian sama ada penerima berbunyi bip. Unit yang mati tetapi mempunyai kuasa ialah masalah berbeza daripada unit yang mati kerana tiada apa sampai kepadanya.",
          "Tidak cukup sejuk: ukur udara yang keluar. Kira-kira 8–11 °C di bawah suhu bilik adalah sihat. Jika hanya 2 °C di bawah, mesin tidak menyejukkan dan puncanya dalam sistem, bukan pada bilik.",
          "Aliran udara lemah: cuci penapis dahulu, kemudian lihat gegelung melalui grill. Jika penapis bersih dan aliran masih lemah, blower atau gegelung sudah memadat dan tiada cucian rumah akan sampai ke situ.",
        ],
      },
      {
        heading: "4–6: yang anda boleh lihat",
        paragraphs: [
          "Air menitis dari unit dalaman: saliran tersumbat atau unit tidak rata. Matikan, kerana air dan elektrik berkongsi selongsong itu. Saliran tersumbat ialah servis, bukan pembaikan.",
          "Bau yang muncul semasa mula dan hilang: pertumbuhan pada gegelung atau blower. Bau yang berterusan: dulang takungan atau sesuatu di luar unit sepenuhnya.",
          "Bunyi: tekan perlahan selongsong semasa ia berjalan. Jika ia senyap, itu panel atau pengikat. Jika ia menggeser atau menggerinda, berhenti dan telefon.",
        ],
      },
      {
        heading: "7–9: yang memerlukan juruteknik",
        paragraphs: [
          "Lampu berkelip atau kod kerosakan: catat kod sebelum menelefon — bilangan kelipan dan coraknya penting, dan ia menjimatkan masa diagnostik. Jangan reset berulang kali untuk melihat sama ada ia hilang.",
          "Pemutus melantik: kerosakan elektrik, mungkin kompressor, motor kipas atau pendawaian. Ini lawatan diagnostik, dan terus menekan reset ialah cara kerosakan kecil menjadi kebakaran.",
          "Ais pada gegelung atau paip luar: refrigeran rendah atau aliran udara terhad. Menjalankannya berais merosakkan kompressor; matikan dan tempah lawatan dengan ujian kebocoran disertakan.",
        ],
      },
      {
        heading: "10: yang semua orang salah faham",
        paragraphs: [
          "Sejuk seketika, kemudian berhenti, kemudian bermula lagi. Kadangkala itu unit mencapai setpoint — normal. Kadangkala itu kompressor terhenti kerana beban lebih, atau suis pelampung memutusnya kerana dulang penuh.",
          "Petunjuknya ialah sama ada bilik benar-benar pada setpoint apabila ia berhenti. Jika ia berhenti pada 27 °C sedangkan remote ditetapkan 24, sesuatu sedang melindungi diri.",
        ],
      },
      {
        heading: "Cara menerangkannya supaya lawatan pertama ialah satu-satunya",
        paragraphs: [
          "Apabila menelefon, sediakan empat fakta: berapa usia unit, gas atau model apa, suhu lubang angin berbanding suhu bilik, dan bila masalah bermula. Tambah gambar unit dan kod kerosakan jika ada.",
          "Juruteknik yang tiba dengan fakta itu boleh membawa alat ganti yang betul. Tanpanya, lawatan pertama selalunya hanya diagnosis — dan anda membayar untuk yang kedua juga.",
        ],
      },
      {
        heading: "Lima bacaan yang menamatkan tekaan",
        paragraphs: [
          "Diagnosis ialah satu set ukuran, bukan cerita. Ini angka yang patut dicatat juruteknik, dan kerosakan yang disingkirkan oleh setiap satu — itulah juga sebab lawatan tanpa sebarang alat sebenarnya lawatan yang berakhir dengan tekaan.",
        ],
        table: {
          head: ["Bacaan", "Apa yang disingkirkan", "Jika ia salah"],
          rows: [
            ["Tekanan sedutan di port servis", "Kurang cas, penyekatan, kompressor yang tidak mengepam", "Menunjuk kepada gas atau kompressor, bukan papan"],
            ["Suhu lubang angin tolak suhu bilik", "Unit yang hanya menggerakkan udara", "Bawah 8 darjah bermakna litar penyejukan, bukan tetapan"],
            ["Arus kompressor", "Kompressor yang tersekat atau terpintas", "Di luar julat bermakna kompressor atau kapasitornya"],
            ["Rintangan penebat pada belitan motor", "Pintasan yang melantik pemutus ketika hujan", "Bacaan rendah bermakna motor dan alat, bukan cucian"],
            ["Perbezaan suhu gegelung, masuk dan keluar", "Gegelung tersumbat yang kelihatan bersih dari luar", "Beza besar bermakna gegelung perlu dicuci, bukan gas"],
          ],
        },
      },
      {
        heading: "Lima perkara untuk diserahkan di pintu",
        paragraphs: [
          "Separuh lawatan pertama yang terbuang ialah maklumat yang pelanggan ada tetapi tidak disebut. Tiada satu pun memerlukan panggilan telefon untuk dicari.",
        ],
        bullets: [
          "Kod ralat, digambar semasa ia di skrin — kod hilang apabila kuasa dipotong.",
          "Bila ia berlaku: selalu, hanya malam, hanya selepas hujan, hanya bila bilik penuh.",
          "Tarikh servis terakhir, dan apa yang dilakukan — cucian, tambah gas, alat ganti.",
          "Usia unit dan sama ada laluan paip pernah dipanjangkan.",
          "Nombor model dari pelekat, bukan dari resit kedai.",
          "Sama ada apa-apa dibuat baru-baru ini — cucian, tambah gas, alat ganti, pindah ke dinding lain.",
        ],
      },
    ],
    zh: [
      {
        heading: "现在就该停的两件事",
        paragraphs: [
          "闻到烧焦味、看到焦痕、或者一开就跳闸：停。关断路器，不是只按遥控器，然后找人。电气故障不会因为「再试一次」变好。",
          "室内盘管结霜了：关机，只开送风让它化霜 —— 不要继续在制冷模式里跑。盘管结霜通常代表风量不足或冷媒不足，结着霜硬跑，就是压缩机被毁的方式。",
        ],
      },
      {
        heading: "一至三：不用花钱的检查",
        paragraphs: [
          "完全没电：先看断路器，再看遥控器电池，再听接收窗有没有「哔」。有电却毫无反应的机器，和根本没送电的机器，是两个问题。",
          "不够冷：量出风温度。比室温低 8–11 °C 是健康；只低 2 °C，那是机器没在制冷，问题在系统里，不在房间里。",
          "风小：先洗滤网，再隔着格栅看盘管。滤网干净、风还是小，那是风轮或盘管糊住了，家里怎么洗都到不了。",
        ],
      },
      {
        heading: "四至六：看得见的那几个",
        paragraphs: [
          "室内机滴水：排水堵了，或者机器没装平。先关机 —— 水和电共用那个壳。排水堵塞属于保养，不属于维修。",
          "开机有味道、几分钟就散：盘管或风轮上长东西。一直有味道：接水盘，或者根本不在机器里。",
          "噪音：机器转着时轻按外壳。按了就安静 —— 那是面板或固定件。摩擦声、研碎声 —— 停，打电话。",
        ],
      },
      {
        heading: "七至九：需要技师的那几个",
        paragraphs: [
          "闪灯或故障码：打电话前先把码记下来 —— 闪几下、什么节奏，这些能省诊断时间。别反复复位看它会不会自己好。",
          "跳闸：电气故障，可能是压缩机、风机马达或线路。这是要上门检查的事，一直复位是把小故障变成火灾的方式。",
          "盘管或室外管结冰：冷媒不足或风量受限。结着冰跑会伤压缩机；关机，约一次包含检漏的上门。",
        ],
      },
      {
        heading: "十：所有人都看错的那个",
        paragraphs: [
          "冷一会儿、停、再启动。有时候是机器到了设定温度 —— 正常。有时候是压缩机过载掉下来，或者浮子开关因为水盘满了把它切断。",
          "判断的关键是：它停的时候，房间到底到没到设定温度。遥控器设 24、它在 27 就停了 —— 那是有什么东西在自我保护。",
        ],
      },
      {
        heading: "怎么描述，才能「第一次上门就解决」",
        paragraphs: [
          "打电话时准备四个事实：机器几年了、用什么冷媒/什么型号、出风口温度和室温差、什么时候开始出问题。有故障码就拍张照。",
          "带着这些信息来的师傅，能带对零件。没有这些，第一次上门往往只是诊断 —— 然后第二次的钱您也要付。",
        ],
      },
      {
        heading: "五个读数，让猜测结束",
        paragraphs: [
          "诊断是一组测量，不是一个故事。下面是技师该写下来的数字，以及每个数字能排除什么 —— 这也解释了为什么不带仪器的上门，最后只能给一个猜测。",
        ],
        table: {
          head: ["读数", "排除了什么", "如果不对"],
          rows: [
            ["检修口的吸气压力", "冷媒不足、堵塞、不打压的压缩机", "指向冷媒或压缩机，不是电板"],
            ["出风温度减室温", "只是「在吹风」的机器", "低于 8 度，问题在制冷回路，不在设定"],
            ["压缩机电流", "卡死或短路的压缩机", "超出范围就是压缩机或它的电容"],
            ["马达绕组的绝缘电阻", "一下雨就跳闸的那种短路", "读数偏低是马达、是零件，不是洗一洗"],
            ["盘管进出口温差", "外面看着干净、其实堵住的盘管", "温差过大，盘管要洗，不是要加气"],
          ],
        },
      },
      {
        heading: "开门时该递过去的五样东西",
        paragraphs: [
          "浪费掉的第一趟上门，有一半是客户手上就有、却没说出来的信息。这五样，没有一样需要打电话去查。",
        ],
        bullets: [
          "故障码，趁它还在屏幕上时拍下来 —— 一断电码就没了。",
          "什么时候发生：每次、只在晚上、只在雨后、只在房间满人的时候。",
          "上次保养的日期，以及做了什么 —— 洗机、加气、换零件。",
          "机器的年龄，管路有没有延长过。",
          "铭牌上的型号，不是店里的收据型号。",
          "最近有没有动过 —— 洗过机、加过气、换过零件、移到另一面墙。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["notCooling", "tripping", "waterLeaking"],
  },
  faqs: {
    en: [
      {
        question: "The remote shows an error code. Does that tell me the fault?",
        answer: "It tells you which circuit the board is unhappy about, which is narrower than it sounds. A code for a sensor does not say whether the sensor, its plug or the board is at fault — that still needs a meter. Photograph it before power is cut, because the code clears.",
      },
      {
        question: "Can I clear a fault by switching off the breaker?",
        answer: "You can clear the display, and on some faults the unit will run again for a while. If the same code returns within days, nothing was fixed, and each restart on a fault like a low-pressure trip is a chance to damage the compressor.",
      },
      {
        question: "How long should a proper diagnosis take?",
        answer: "Twenty to forty minutes on a straightforward split: pressures, temperatures, current, then the parts that match. A technician who quotes a repair in three minutes without connecting a gauge is quoting from experience with a different unit.",
      },
      {
        question: "How long should I try fixes myself before calling?",
        answer:
          "One evening. Check the remote, the breaker, the filter and the outdoor unit's airflow, and write down what changed. If it is still wrong the next morning, stop: repeating a reset hides the fault from the technician.",
      },
      {
        question: "The unit works again after a power cycle. Is the problem gone?",
        answer:
          "No. A reset clears the symptom, not the cause: a pressure switch, a sensor or a board that dropped out will do it again, usually on the hottest day. Note the date and what it was doing at the time.",
      },
    ],
    ms: [
      {
        question: "Remote menunjukkan kod ralat. Adakah itu memberitahu kerosakannya?",
        answer: "Ia memberitahu litar mana yang tidak disenangi papan, yang lebih sempit daripada bunyinya. Kod untuk sensor tidak menyatakan sama ada sensor, plagnya atau papan yang rosak — itu masih memerlukan meter. Gambar sebelum kuasa dipotong, kerana kod itu hilang.",
      },
      {
        question: "Bolehkah saya hapuskan kerosakan dengan mematikan pemutus?",
        answer: "Anda boleh hapuskan paparan, dan pada sesetengah kerosakan unit akan berjalan semula seketika. Jika kod sama kembali dalam beberapa hari, tiada apa diperbaiki, dan setiap permulaan semula pada kerosakan seperti trip tekanan rendah ialah peluang merosakkan kompressor.",
      },
      {
        question: "Berapa lama diagnosis yang wajar?",
        answer: "Dua puluh hingga empat puluh minit pada split yang mudah: tekanan, suhu, arus, kemudian alat yang sepadan. Juruteknik yang menyebut pembaikan dalam tiga minit tanpa menyambung gauge sedang menyebut berdasarkan pengalaman dengan unit lain.",
      },
      {
        question: "Berapa lama patut saya cuba sendiri sebelum memanggil?",
        answer:
          "Satu petang. Periksa alat kawalan, pemutus, penapis dan aliran udara unit luar, dan catat apa yang berubah. Jika masih salah keesokan paginya, berhenti: mengulang set semula menyembunyikan kerosakan daripada juruteknik.",
      },
      {
        question: "Unit berfungsi semula selepas kuasa dikitar semula. Masalah sudah hilang?",
        answer:
          "Tidak. Set semula menghapuskan gejala, bukan puncanya: suis tekanan, sensor atau papan yang terputus akan berulang, biasanya pada hari paling panas. Catat tarikh dan apa yang berlaku ketika itu.",
      },
    ],
    zh: [
      {
        question: "遥控上出现故障码，就等于知道坏在哪吗？",
        answer: "它只说明电板对哪个回路不满意，范围比听起来小得多。传感器报码，并不能说明是传感器、插头还是电板 —— 那还是得用表量。断电前先拍照，码会消失。",
      },
      {
        question: "拉闸断电能把故障「清掉」吗？",
        answer: "能把显示清掉，有些故障下机器还会再跑一阵。如果同一个码几天内又回来，那什么都没修好；而在低压保护这类故障上反复重启，每一次都在赌压缩机。",
      },
      {
        question: "一次像样的诊断要多久？",
        answer: "普通分体机二十到四十分钟：压力、温度、电流，再对照相应零件。三分钟没接表就报出维修方案的，是在按另一台机器的经验报价。",
      },
      {
        question: "自己试多久才该叫人？",
        answer:
          "一个晚上。看遥控、开关、滤网和室外机的通风，把变化记下来。第二天早上还是不对就停手：反复复位只会把故障藏起来，让技师更难判断。",
      },
      {
        question: "断电重开就正常了，问题算解决了吗？",
        answer:
          "没有。复位清掉的是症状，不是原因：压力开关、传感器或主板掉线还会再来，而且通常在最热的那天。记下日期和当时机器在做什么。",
      },
    ],
  },
  };

export default post;
