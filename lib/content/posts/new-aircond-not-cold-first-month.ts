import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "new-aircond-not-cold-first-month",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "A new air-cond that does not feel cold: what to check before you blame the brand",
    ms: "Aircond baharu yang tidak terasa sejuk: apa yang perlu disemak sebelum menyalahkan jenama",
    zh: "新装的冷气不觉得冷：怪牌子之前，先查这些",
  },
  excerpt: {
    en: "In the first month, almost every \"not cold\" complaint is an installation or sizing issue — not a faulty machine. Here is how to prove which one it is.",
    ms: "Pada bulan pertama, hampir setiap aduan \"tidak sejuk\" ialah isu pemasangan atau saiz — bukan mesin rosak. Ini cara membuktikan yang mana satu.",
    zh: "头一个月里，几乎每一宗「不冷」投诉都是安装或匹数问题 —— 不是机器坏。这是分辨的方法。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/new-aircond-not-cold-first-month.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A newly installed white air-cond unit in a freshly painted room with its cover still protected by film",
      ms: "Unit aircond putih yang baru dipasang dalam bilik yang baru dicat dengan penutupnya masih dilindungi filem",
      zh: "刚刷好漆的房间里，新装的白色冷气机外壳还覆着保护膜",
    },
  },
  body: {
    en: [
      {
        heading: "Month one is the best time to complain",
        paragraphs: [
          "If something is wrong, it is almost certainly an installation fault, and the installer's warranty covers it now. Six months later, the same fault is a repair you pay for — or an argument about who caused it.",
          "So do not wait to see if it \"settles down\". Measure, document, and call while the install is fresh in everybody's memory.",
        ],
      },
      {
        heading: "First, measure the thing you think you feel",
        paragraphs: [
          "Set 24 °C, fan on high, run it fifteen minutes, and put a thermometer in the airflow — about 15 cm from the louvre. Healthy is roughly 8–11 °C below room temperature.",
          "If you get that but the room still feels warm, the machine is working and the problem is sizing, heat gain or airflow direction. If the air is only 2–3 °C below room temperature, the machine is not refrigerating and the fault is in the install.",
        ],
      },
      {
        heading: "Installation faults that show up immediately",
        paragraphs: [
          "No vacuum, or not enough of it: moisture left in the line set, which shows as poor cooling and, later, as a failed compressor.",
          "Undercharge or overcharge for the actual pipe length: the unit cools, but never properly, and the outdoor unit runs unusually hot or unusually quiet.",
          "A kinked or crushed pipe behind the unit, or a flare joint that is seeping slowly. All three are the installer's work and should be found and fixed free in the first weeks.",
        ],
      },
      {
        heading: "Sizing and placement, which are not the machine's fault",
        paragraphs: [
          "A 1.0 HP unit in a 250 sq ft living room open to a corridor will never make the room cold, no matter how long it runs. That is not a warranty claim; it is a sizing decision that should have been made before the purchase.",
          "Also check the obvious: is the room actually closed, is the afternoon sun coming straight through a west window, is the outdoor unit boxed into a corner where it cannot reject heat, and is the indoor unit blowing into a wardrobe rather than into the room?",
        ],
      },
      {
        heading: "Expectation, which is real too",
        paragraphs: [
          "A newly installed unit cools the air faster than it removes humidity, so the first day can feel cold and clammy at once. Give it two or three days of normal use before judging comfort.",
          "And if the room has just been painted or renovated, dust in the air will load the filter within days. Clean the filters in the first week — most \"the new unit is weak\" complaints are a filter full of renovation dust.",
        ],
      },
      {
        heading: "What to say when you call",
        paragraphs: [
          "Give the installer the numbers: room temperature, vent temperature, the setpoint, how long it has run, and the room's dimensions. Then ask them to check the vacuum, the charge for the pipe length, and the flare joints.",
          "A company that sold the unit and did the installation should want to come back in the first month. If they do not, that tells you more than the brochure did.",
        ],
      },
    ],
    ms: [
      {
        heading: "Bulan pertama ialah masa terbaik untuk mengadu",
        paragraphs: [
          "Jika ada sesuatu yang tidak kena, ia hampir pasti kesilapan pemasangan, dan jaminan pemasang melindunginya sekarang. Enam bulan kemudian, kerosakan yang sama ialah pembaikan yang anda bayar — atau pertengkaran tentang siapa puncanya.",
          "Jadi jangan tunggu untuk melihat sama ada ia \"menjadi baik\". Ukur, dokumenkan, dan telefon semasa pemasangan masih segar dalam ingatan semua orang.",
        ],
      },
      {
        heading: "Pertama, ukur perkara yang anda rasa",
        paragraphs: [
          "Tetapkan 24 °C, kipas tinggi, jalankan lima belas minit, dan letakkan termometer di aliran udara — kira-kira 15 sm dari louvre. Sihat ialah kira-kira 8–11 °C di bawah suhu bilik.",
          "Jika anda dapat itu tetapi bilik masih terasa hangat, mesin berfungsi dan masalahnya saiz, perolehan haba atau arah aliran udara. Jika udara hanya 2–3 °C di bawah suhu bilik, mesin tidak menyejukkan dan kesilapan ada pada pemasangan.",
        ],
      },
      {
        heading: "Kesilapan pemasangan yang muncul serta-merta",
        paragraphs: [
          "Tiada vakum, atau tidak cukup: kelembapan tertinggal dalam set paip, yang muncul sebagai penyejukan lemah dan, kemudian, kompressor rosak.",
          "Cas kurang atau berlebihan untuk panjang paip sebenar: unit menyejukkan, tetapi tidak pernah betul-betul, dan unit luar berjalan luar biasa panas atau luar biasa senyap.",
          "Paip tersepit atau remuk di belakang unit, atau sambungan flare yang meresap perlahan. Ketiga-tiganya kerja pemasang dan wajar ditemui serta dibaiki percuma dalam minggu-minggu pertama.",
        ],
      },
      {
        heading: "Saiz dan kedudukan, yang bukan salah mesin",
        paragraphs: [
          "Unit 1.0 HP di ruang tamu 250 kaki persegi yang terbuka ke koridor tidak akan menjadikan bilik sejuk, tidak kira berapa lama ia berjalan. Itu bukan tuntutan jaminan; itu keputusan saiz yang sepatutnya dibuat sebelum pembelian.",
          "Periksa juga yang jelas: bilik benar-benar tertutup ke tidak, matahari petang masuk terus melalui tingkap barat ke tidak, unit luar terkurung di sudut yang tidak boleh membuang haba ke tidak, dan unit dalaman menghembus ke almari dan bukan ke bilik ke tidak.",
        ],
      },
      {
        heading: "Jangkaan, yang juga nyata",
        paragraphs: [
          "Unit yang baru dipasang menyejukkan udara lebih cepat daripada ia membuang kelembapan, jadi hari pertama boleh terasa sejuk dan melekit serentak. Beri dua atau tiga hari penggunaan normal sebelum menilai keselesaan.",
          "Dan jika bilik baru dicat atau diubah suai, habuk dalam udara akan memenuhi penapis dalam beberapa hari. Cuci penapis pada minggu pertama — kebanyakan aduan \"unit baharu lemah\" ialah penapis penuh habuk renovasi.",
        ],
      },
      {
        heading: "Apa yang perlu dikatakan apabila menelefon",
        paragraphs: [
          "Berikan pemasang angka itu: suhu bilik, suhu lubang angin, setpoint, berapa lama ia berjalan, dan dimensi bilik. Kemudian minta mereka memeriksa vakum, cas untuk panjang paip, dan sambungan flare.",
          "Syarikat yang menjual unit dan membuat pemasangan sepatutnya mahu kembali pada bulan pertama. Jika tidak, itu memberitahu anda lebih daripada brosur.",
        ],
      },
    ],
    zh: [
      {
        heading: "第一个月，是投诉的最好时机",
        paragraphs: [
          "真有问题，几乎一定是安装的问题，而安装保固现在正好覆盖它。六个月后，同一个问题就变成您自己付钱的维修 —— 或者一场「谁弄坏的」争论。",
          "所以别等它「自己稳定下来」。量数字、留记录，趁大家都还记得这次安装的时候打电话。",
        ],
      },
      {
        heading: "先量您以为自己感觉到的东西",
        paragraphs: [
          "设 24 °C、风速最大，跑十五分钟，把温度计放在出风口前约 15 公分。健康状态是比室温低 8–11 °C。",
          "量到这个数、房间还是觉得热 —— 机器没问题，问题在匹数、得热或风向。出风只比室温低 2–3 °C —— 机器没在制冷，问题在安装。",
        ],
      },
      {
        heading: "会马上现形的安装问题",
        paragraphs: [
          "没抽真空、或抽得不够：管路里留下水气 —— 表现为制冷差，之后表现为压缩机坏死。",
          "没按实际管长调整充填量：冷是冷，但永远差一点；室外机异常烫、或异常安静。",
          "机器背后的管子被压扁、或者接头慢慢渗漏。这三样都是安装的工作，头几周内应该免费查出来、免费修好。",
        ],
      },
      {
        heading: "匹数与位置 —— 不是机器的错",
        paragraphs: [
          "1.0 匹装在 250 平方英尺、还连着走廊的客厅，跑多久都不会冷。那不是保固索赔，那是买之前就该做对的决定。",
          "也看看显眼的地方：门真的关上了吗？西晒的窗是不是直射进来？室外机是不是被塞在排不了热的角落？室内机是不是对着衣柜吹，而不是对着房间吹？",
        ],
      },
      {
        heading: "「期待」也是真实因素",
        paragraphs: [
          "新机器降温比除湿快，所以第一天可能又冷又黏。给它两三天正常使用，再判断舒不舒服。",
          "如果房间刚刷漆或刚装修，空气里的灰几天就能把滤网喂饱。第一周就洗滤网 —— 多数「新机很弱」的投诉，都是滤网里塞满了装修灰。",
        ],
      },
      {
        heading: "打电话时该说什么",
        paragraphs: [
          "把数字给安装方：室温、出风温度、设定温度、跑了多久、房间多大。然后请他们检查真空、按管长的充填量、以及各个接头。",
          "卖机器又装机的那家公司，第一个月应该愿意回来。如果他们不愿意 —— 那比宣传册更能说明问题。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["notCooling", "weakAirflow"],
  },
};

export default post;
