import type { BlogPost } from "@/lib/content/types";

/**
 * Energy advice drifts into numbers nobody can verify. This post ranks the
 * changes by how much they move a bill, and says plainly when a change is too
 * small to bother with.
 */
const post: BlogPost = {
  slug: "reduce-aircond-electricity-bill",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "电费" },
  title: {
    en: "Twelve changes that actually lower an air-cond electricity bill",
    ms: "Dua belas perubahan yang benar-benar menurunkan bil elektrik aircond",
    zh: "十二个真正能把冷气电费降下来的改变",
  },
  excerpt: {
    en: "Ranked by what moves a TNB bill and what is just habit. The first three cost nothing, and two of the popular tips do almost nothing at all.",
    ms: "Disusun mengikut apa yang menggerakkan bil TNB dan apa yang sekadar kebiasaan. Tiga yang pertama percuma, dan dua petua popular hampir tiada kesan.",
    zh: "按「真的能改变 TNB 账单」排序。前三个不花钱，而两个很流行的做法几乎没有作用。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/reduce-aircond-electricity-bill.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A TNB electricity bill on a table beside an air-cond remote and a smart plug",
      ms: "Bil elektrik TNB di atas meja di sebelah remote aircond dan plag pintar",
      zh: "桌上的 TNB 电费单，旁边是冷气遥控器与智能插座",
    },
  },
  body: {
    en: [
      {
        heading: "Where the money actually goes",
        paragraphs: [
          "In a Malaysian home, the air-cond is usually the largest single load — not because it is inefficient, but because it runs the longest. Eight hours a night, every night, is 240 hours a month on one machine.",
          "That means small changes in how long it runs and how hard it has to work matter more than the brand on the casing. A unit that reaches its setpoint in twenty minutes and then idles uses a fraction of what the same unit uses when it never gets there.",
        ],
      },
      {
        heading: "The three free ones",
        paragraphs: [
          "Set 24 °C, not 18 °C. Every degree you lower the setpoint keeps the compressor running longer; the unit does not cool faster by being told to try harder, it just never stops. 24 °C with a fan is comfortable in this climate and is the single biggest free saving.",
          "Use the timer. Cooling an empty room from 6 pm to 11 pm and then sleeping in a room that has been cold for five hours is paying for comfort nobody used. Start it an hour before bed instead.",
          "Close the room. A unit fighting an open door to a hot corridor is the most common waste we see, and the cheapest to fix — close the door, draw the curtain on the west-facing window.",
        ],
      },
      {
        heading: "The four that cost a little",
        paragraphs: [
          "Clean the filters every three to four weeks. A clogged filter cuts airflow, the coil ices or the room never reaches setpoint, and the compressor runs continuously. This is the highest-return five minutes in the whole list.",
          "Do a chemical wash once a year. A coil that is blocked on the fin side loses a measurable share of its capacity; you pay for it every night whether or not you notice.",
          "Service the outdoor unit at the same time. A dirty condenser raises the head pressure, and higher head pressure is more current for the same cooling.",
          "Shade the outdoor unit from direct afternoon sun if it is on a west-facing ledge — without boxing it in. A condenser starting from a cooler ambient rejects heat more easily.",
        ],
      },
      {
        heading: "The three that cost real money",
        paragraphs: [
          "Buy an inverter for the room you sleep in. An inverter's advantage is at part load: once the room is cold it slows down instead of switching on and off. For a bedroom running eight hours, that is where the saving lives. For a living room used two hours a day, the payback is slow.",
          "Fix the leak. A system that is low on refrigerant runs longer to reach the same temperature, and the compressor runs hotter. Topping up gas every few months is paying for the symptom.",
          "Replace a unit that is over ten years old and undersized for the room. Running a 1.0 HP machine flat out for eight hours costs more than a correctly sized 1.5 HP machine that reaches setpoint and idles.",
        ],
      },
      {
        heading: "The two popular tips that do almost nothing",
        paragraphs: [
          "\"Set it to 16 °C to cool the room faster.\" It does not. The compressor runs at the same capacity either way; the lower setpoint only means it keeps running after the room is already comfortable.",
          "\"Run the fan only at night.\" A fan moves air; it does not remove heat or humidity. It can make 28 °C feel like 26 °C, which is genuinely useful — but it is not the same as cooling, and in a humid room it does not dry the air.",
        ],
      },
      {
        heading: "What to measure before you spend anything",
        paragraphs: [
          "Read your meter at the same time on two consecutive days with normal habits, then change one thing and read it again a week later. Without that, every claiming tip is a guess — including the ones here.",
          "If the bill jumped in one month with no change in habits, the problem is usually a fault, not a habit: a compressor running continuously because of a low charge, a fan that has stopped outdoors, or a thermostat that is no longer reading the room. That is a diagnostic visit, not a new machine.",
        ],
      },
      {
        heading: "Every change, and what it actually moves",
        paragraphs: [
          "A bill is a product of hours, watts and a rate. Anything that does not change one of those three is a placebo, however popular it is. This table sorts the usual advice by which of the three it touches.",
        ],
        table: {
          head: ["Change", "What it moves", "Worth doing?"],
          rows: [
            ["Setpoint up by 1 degree", "Hours the compressor runs", "Yes, the cheapest change there is"],
            ["Coil and filter cleaned", "Watts drawn for the same cooling", "Yes, and it costs one wash a year"],
            ["Fan on medium with a higher setpoint", "Air movement at lower compressor load", "Yes, if the room is occupied"],
            ["West-facing glass shaded", "Heat gain, so runtime", "Yes, and it lasts for years"],
            ["Timer to switch off at 3am", "Hours, though the room warms by morning", "Yes, if nobody is awake to notice"],
            ["Old non-inverter replaced", "Watts, substantially", "Only when the unit is near the end anyway"],
            ["Covering the outdoor unit", "Nothing good — it traps heat", "No"],
            ["Switching off at the wall between uses", "Almost nothing; standby is small", "Not for the saving"],
          ],
        },
      },
      {
        heading: "Measure these three things for one month",
        paragraphs: [
          "Before spending on anything, get a baseline, or you will never know which change worked. A phone, a thermometer and your electricity bill are enough.",
        ],
        bullets: [
          "Nightly kWh from your meter or app, if you have one, for the same eight hours each night.",
          "The setpoint you actually use, written down rather than remembered.",
          "The vent temperature after twenty minutes, which tells you whether the unit is working efficiently or just working.",
        ],
      },
    ],
    ms: [
      {
        heading: "Ke mana sebenarnya wang itu pergi",
        paragraphs: [
          "Di rumah Malaysia, aircond biasanya beban tunggal terbesar — bukan kerana ia tidak cekap, tetapi kerana ia berjalan paling lama. Lapan jam semalam, setiap malam, ialah 240 jam sebulan pada satu mesin.",
          "Ini bermakna perubahan kecil pada berapa lama ia berjalan dan berapa kuat ia perlu bekerja lebih penting daripada jenama pada selongsong. Unit yang mencapai setpoint dalam dua puluh minit kemudian melahu menggunakan sebahagian kecil daripada yang digunakan unit sama apabila ia tidak pernah sampai.",
        ],
      },
      {
        heading: "Tiga yang percuma",
        paragraphs: [
          "Tetapkan 24 °C, bukan 18 °C. Setiap darjah yang anda turunkan memanjangkan masa kompressor berjalan; unit tidak menyejuk lebih cepat kerana disuruh berusaha lebih, ia cuma tidak pernah berhenti. 24 °C dengan kipas selesa dalam iklim ini dan ialah penjimatan percuma terbesar.",
          "Guna pemasa. Menyejukkan bilik kosong dari 6 petang hingga 11 malam kemudian tidur dalam bilik yang sudah sejuk lima jam ialah membayar untuk keselesaan yang tidak digunakan. Mulakan sejam sebelum tidur.",
          "Tutup bilik. Unit yang bergelut dengan pintu terbuka ke koridor panas ialah pembaziran paling biasa kami lihat, dan paling murah dibaiki — tutup pintu, tarik langsir pada tingkap menghadap barat.",
        ],
      },
      {
        heading: "Empat yang berharga sedikit",
        paragraphs: [
          "Cuci penapis setiap tiga hingga empat minggu. Penapis tersumbat memotong aliran udara, gegelung berais atau bilik tidak mencapai setpoint, dan kompressor berjalan berterusan. Inilah lima minit dengan pulangan tertinggi dalam senarai ini.",
          "Buat cucian kimia sekali setahun. Gegelung yang tersumbat di bahagian sirip kehilangan sebahagian kapasitinya; anda membayarnya setiap malam sama ada anda perasan atau tidak.",
          "Servis unit luar pada masa yang sama. Kondenser kotor menaikkan tekanan kepala, dan tekanan kepala lebih tinggi bermakna arus lebih untuk penyejukan yang sama.",
          "Lindungi unit luar daripada matahari petang terus jika ia di birai menghadap barat — tanpa mengurungnya. Kondenser yang bermula dari persekitaran lebih sejuk lebih mudah membuang haba.",
        ],
      },
      {
        heading: "Tiga yang memerlukan wang sebenar",
        paragraphs: [
          "Beli inverter untuk bilik tidur anda. Kelebihan inverter ialah pada beban separa: apabila bilik sejuk ia memperlahankan diri dan tidak hidup-mati. Untuk bilik tidur lapan jam, di situlah penjimatannya. Untuk ruang tamu dua jam sehari, pulangannya perlahan.",
          "Baiki kebocoran. Sistem yang kurang refrigeran berjalan lebih lama untuk mencapai suhu sama, dan kompressor lebih panas. Menambah gas setiap beberapa bulan ialah membayar untuk gejala.",
          "Ganti unit berusia lebih sepuluh tahun yang terlalu kecil untuk bilik. Menjalankan mesin 1.0 HP pada kadar penuh selama lapan jam lebih mahal daripada mesin 1.5 HP yang cukup saiz, mencapai setpoint dan melahu.",
        ],
      },
      {
        heading: "Dua petua popular yang hampir tiada kesan",
        paragraphs: [
          "\"Tetapkan 16 °C supaya bilik cepat sejuk.\" Tidak. Kompressor berjalan pada kapasiti sama; setpoint lebih rendah hanya bermakna ia terus berjalan selepas bilik sudah selesa.",
          "\"Jalankan kipas sahaja pada malam hari.\" Kipas menggerakkan udara; ia tidak membuang haba atau kelembapan. Ia boleh membuat 28 °C terasa seperti 26 °C, yang memang berguna — tetapi ia bukan penyejukan, dan dalam bilik lembap ia tidak mengeringkan udara.",
        ],
      },
      {
        heading: "Apa yang perlu diukur sebelum berbelanja",
        paragraphs: [
          "Baca meter anda pada waktu yang sama dua hari berturut-turut dengan tabiat biasa, kemudian ubah satu perkara dan baca semula seminggu kemudian. Tanpanya, setiap petua hanyalah tekaan — termasuk yang di sini.",
          "Jika bil melonjak dalam satu bulan tanpa perubahan tabiat, masalahnya biasanya kerosakan, bukan tabiat: kompressor berjalan berterusan kerana cas rendah, kipas luar berhenti, atau termostat tidak lagi membaca bilik. Itu lawatan diagnostik, bukan mesin baharu.",
        ],
      },
      {
        heading: "Setiap perubahan, dan apa yang sebenarnya ia gerakkan",
        paragraphs: [
          "Bil ialah hasil darab jam, watt dan kadar. Apa sahaja yang tidak mengubah salah satu daripada tiga itu ialah plasebo, walau sepopular mana pun. Jadual ini menyusun nasihat biasa mengikut yang mana satu ia sentuh.",
        ],
        table: {
          head: ["Perubahan", "Apa yang ia gerakkan", "Berbaloi?"],
          rows: [
            ["Naikkan suhu 1 darjah", "Jam kompressor berjalan", "Ya, perubahan paling murah yang ada"],
            ["Gegelung dan penapis dicuci", "Watt digunakan untuk penyejukan sama", "Ya, dan kosnya satu cucian setahun"],
            ["Kipas sederhana dengan suhu lebih tinggi", "Pergerakan udara pada beban kompressor lebih rendah", "Ya, jika bilik didiami"],
            ["Kaca menghadap barat dilindungi", "Haba masuk, jadi masa berjalan", "Ya, dan ia bertahan bertahun-tahun"],
            ["Pemasa mati pada 3 pagi", "Jam, walaupun bilik menjadi panas menjelang pagi", "Ya, jika tiada siapa terjaga untuk perasannya"],
            ["Ganti unit bukan inverter lama", "Watt, dengan banyak", "Hanya apabila unit hampir ke hujung hayat"],
            ["Menutup unit luaran", "Tiada yang baik — ia memerangkap haba", "Tidak"],
            ["Mematikan suis dinding antara penggunaan", "Hampir tiada; standby kecil", "Bukan untuk penjimatan"],
          ],
        },
      },
      {
        heading: "Ukur tiga perkara ini selama sebulan",
        paragraphs: [
          "Sebelum berbelanja apa-apa, dapatkan garis dasar, jika tidak anda tidak akan tahu perubahan mana yang berkesan. Telefon, termometer dan bil elektrik sudah cukup.",
        ],
        bullets: [
          "kWj malam daripada meter atau aplikasi anda, jika ada, untuk lapan jam yang sama setiap malam.",
          "Suhu yang anda benar-benar gunakan, ditulis dan bukan diingat.",
          "Suhu lubang angin selepas dua puluh minit, yang memberitahu sama ada unit bekerja dengan cekap atau sekadar bekerja.",
        ],
      },
    ],
    zh: [
      {
        heading: "钱到底花在哪里",
        paragraphs: [
          "在马来西亚住家，冷气通常是单一最大负荷 —— 不是因为它不省电，而是因为它跑得最久。每晚八小时，一个月就是 240 小时，全压在那一台上。",
          "所以「跑多久」和「要多用力」的细小改变，比外壳上印什么牌子更重要。二十分钟就到设定温度、之后闲着的机器，用电只是同一台机器永远到不了设定温度时的一小部分。",
        ],
      },
      {
        heading: "三个不花钱的",
        paragraphs: [
          "设 24 °C，不是 18 °C。每往下调一度，压缩机就得多跑一段；调低不会让房间凉得更快，只会让它一直不停。这个气候下 24 °C 加风扇就够舒服，也是最大的一笔免费节省。",
          "用定时。空房间从傍晚六点吹到十一点，然后睡进一个已经冷了五小时的房间 —— 付的是没人用过的舒适。改成睡前一小时开机。",
          "把房间关起来。对着敞开大门、门外是热走廊的机器，是我们见过最常见的浪费，也最好修 —— 关门，把朝西的窗帘拉上。",
        ],
      },
      {
        heading: "四个要花一点钱的",
        paragraphs: [
          "每三到四周洗一次滤网。滤网堵住就掉风量，盘管结霜或房间到不了设定温度，压缩机便一直跑。整张清单里，回报最高的就是这五分钟。",
          "一年做一次化学清洗。鳍片那一面堵住的盘管，会实实在在掉一部分能力；不管您有没有察觉，每晚都在付这笔钱。",
          "同时保养室外机。散热器脏了，高压就上升，而高压上升，同样的制冷量就要吃更多电流。",
          "朝西的檐上，下午那样的太阳要挡一挡 —— 但不要把它围死。散热器从更凉的环境起步，排热更轻松。",
        ],
      },
      {
        heading: "三个要花真钱的",
        paragraphs: [
          "睡房那台换成变频。变频的好处在于部分负载：房间凉了之后它降速，而不是开开关关。跑八小时的睡房，省下的就在那里。一天只用两小时的客厅，回本期很慢。",
          "把漏修好。冷媒不足的系统，要达到同样温度就得跑更久，压缩机也更烫。每隔几个月补一次气，付的是症状的钱。",
          "用了十年以上、匹数又不符房间的机器，换掉。1.0 匹全速硬撑八小时，比一台匹数合适的 1.5 匹到点就闲着的机器更贵。",
        ],
      },
      {
        heading: "两个很流行、却几乎没用的做法",
        paragraphs: [
          "「调到 16 °C 凉得快一点。」不会。压缩机出力一样，调更低只代表房间舒服了它还在跑。",
          "「晚上只开风扇。」风扇搬的是空气，不搬热也不除湿。它能让 28 °C 感觉像 26 °C，这确实有用 —— 但那不是制冷，潮的房间它也不会让空气变干。",
        ],
      },
      {
        heading: "花钱之前先量一量",
        paragraphs: [
          "连续两天在同一时间抄电表、习惯照旧，然后只改一件事，一周后再抄一次。没有这一步，每条建议都只是猜 —— 包括这里的。",
          "如果习惯没变、账单某个月突然跳上去，通常是故障不是习惯：冷媒不足让压缩机一直跑、室外风扇停了，或者感温头读不到房间温度。那是上门检查的事，不是换新机的事。",
        ],
      },
      {
        heading: "每一项改变，到底动了哪个数字",
        paragraphs: [
          "账单是「小时 × 瓦数 × 单价」的乘积。动不到这三样里任何一样的，都是安慰剂，不管它多流行。这张表按「它动的是哪一个」来分类。",
        ],
        table: {
          head: ["改变", "它动的数字", "值得做吗"],
          rows: [
            ["设定温度调高 1 度", "压缩机运转的小时数", "值得，最便宜的一项"],
            ["洗盘管和滤网", "同样冷量下的瓦数", "值得，成本就是一年一次清洗"],
            ["中速风 + 较高温度", "低压缩机负荷下的空气流动", "值得，如果房间有人在"],
            ["朝西的玻璃遮起来", "进热，也就是运转时间", "值得，而且一遮管好几年"],
            ["定时凌晨三点关机", "小时数，代价是早上房间偏暖", "值得，如果没人半夜醒来感觉得到"],
            ["换掉老的非变频机", "瓦数，降得不少", "只在机器本来就要到寿命时"],
            ["给室外机加罩", "没有任何好处 —— 它把热闷回去", "不值得"],
            ["不用时拉墙开关", "几乎为零，待机很小", "不是为了省钱"],
          ],
        },
      },
      {
        heading: "先量一个月这三样",
        paragraphs: [
          "花钱之前先要一条基线，否则您永远分不清哪项改变起了作用。手机、温度计和一张电费单就够了。",
        ],
        bullets: [
          "如果有电表或 App，每晚同样八小时的用电量（kWh）。",
          "您实际在用的那个温度 —— 写下来，不要凭记忆。",
          "开机二十分钟后的出风温度，它告诉您机器是「有效工作」还是「只是在工作」。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "installation"],
    problems: ["notCooling", "weakAirflow"],
  },
  faqs: {
    en: [
      {
        question: "Is 26 degrees with a fan really as comfortable as 23 without one?",
        answer: "For most people sitting still, yes, and the meter will confirm it. A fan moves air across the skin, which is what the body reads as cooling. The saving comes from the compressor running less, not from the fan, which uses a fraction of the power.",
      },
      {
        question: "Does switching the unit off at the wall every night save anything?",
        answer: "Almost nothing. The standby draw on a split unit is small, and cycling the power daily does not change what the compressor uses when it runs. Do it for safety when you are away, not for the bill.",
      },
      {
        question: "Will servicing alone reduce my bill noticeably?",
        answer: "On a unit with a blocked coil, yes — the compressor draws more current for the same cooling, and a wash restores both. On a clean unit, a wash changes very little, which is why the first step is to check whether the coil is actually blocked.",
      },
      {
        question: "Is 26°C really comfortable enough?",
        answer:
          "For most people in Malaysian humidity, yes, once the air is moving. The saving comes from the set point, not from suffering: each degree above 24°C is roughly 5 to 10 percent of the running cost.",
      },
      {
        question: "Do ceiling fans help the air-cond or just the bill?",
        answer:
          "Both, and cheaply. A fan lets you raise the set point by a degree or two and still feel cool, which lowers the compressor's work for a few watts of fan power.",
      },
    ],
    ms: [
      {
        question: "Adakah 26 darjah dengan kipas benar-benar selesa seperti 23 tanpa kipas?",
        answer: "Bagi kebanyakan orang yang duduk diam, ya, dan meter akan mengesahkannya. Kipas menggerakkan udara pada kulit, dan itulah yang dibaca badan sebagai penyejukan. Penjimatan datang daripada kompressor berjalan kurang, bukan daripada kipas, yang menggunakan sebahagian kecil kuasa.",
      },
      {
        question: "Adakah mematikan unit pada suis dinding setiap malam menjimatkan apa-apa?",
        answer: "Hampir tiada. Penggunaan standby pada unit split kecil, dan mengitar kuasa setiap hari tidak mengubah apa yang kompressor gunakan ketika ia berjalan. Buat untuk keselamatan apabila anda keluar rumah, bukan untuk bil.",
      },
      {
        question: "Adakah servis sahaja mengurangkan bil saya dengan ketara?",
        answer: "Pada unit dengan gegelung tersumbat, ya — kompressor menarik arus lebih untuk penyejukan sama, dan cucian memulihkan kedua-duanya. Pada unit yang bersih, cucian mengubah sedikit sahaja, sebab itulah langkah pertama ialah memeriksa sama ada gegelung benar-benar tersumbat.",
      },
      {
        question: "Adakah 26°C benar-benar cukup selesa?",
        answer:
          "Bagi kebanyakan orang dalam kelembapan Malaysia, ya, asalkan udara bergerak. Penjimatan datang dari titik set, bukan dari penderitaan: setiap darjah di atas 24°C kira-kira 5 hingga 10 peratus kos operasi.",
      },
      {
        question: "Adakah kipas siling membantu aircond atau hanya bil?",
        answer:
          "Kedua-duanya, dan murah. Kipas membolehkan anda menaikkan titik set satu atau dua darjah dan masih rasa sejuk, yang mengurangkan kerja kompresor dengan hanya beberapa watt kuasa kipas.",
      },
    ],
    zh: [
      {
        question: "26 度加风扇，真的跟 23 度不用风扇一样舒服吗？",
        answer: "对多数坐着不动的人来说，是；电表也会证实。风扇让空气流过皮肤，身体把这个读作「凉」。省下来的电来自压缩机少跑，不是来自风扇 —— 风扇只用很小一部分电。",
      },
      {
        question: "每晚在墙开关关机，能省电吗？",
        answer: "几乎没有。分体机的待机功耗很小，每天断一次电，也改变不了压缩机运转时的耗电。外出时为了安全可以关，不是为了账单。",
      },
      {
        question: "只做保养，账单会明显降吗？",
        answer: "盘管堵住的机器，会 —— 同样的冷量，压缩机要拉更多电流，洗一次两头都恢复。本来就干净的机器，洗了变化很小 —— 所以第一步是确认盘管到底有没有堵。",
      },
      {
        question: "26°C 真的够舒服吗？",
        answer:
          "在马来西亚的湿度里，只要空气在动，多数人是够的。省下来的来自设定温度，不是来自受罪：比 24°C 每高一度，运行费用大约省 5 到 10%。",
      },
      {
        question: "吊扇是帮空调，还是只帮电费？",
        answer:
          "两个都帮，而且便宜。有风时设定温度可以调高一到两度仍然觉得凉，压缩机少干活，只多花几瓦的风扇电。",
      },
    ],
  },
  };

export default post;
