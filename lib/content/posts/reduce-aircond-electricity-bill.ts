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
  readingMinutes: 8,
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
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "installation"],
    problems: ["notCooling", "weakAirflow"],
  },
};

export default post;
