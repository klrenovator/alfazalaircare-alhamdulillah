import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-installation-checklist",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "The 15-point checklist to run before, during and after an air-cond installation",
    ms: "Senarai semak 15 perkara sebelum, semasa dan selepas pemasangan aircond",
    zh: "装冷气前、中、后要对的 15 项清单",
  },
  excerpt: {
    en: "Most installation faults are visible on the day and only felt in year three. This is the list to tick off, plus the renovation and rainy-season questions owners keep asking.",
    ms: "Kebanyakan kecacatan pemasangan kelihatan pada hari itu dan hanya dirasai pada tahun ketiga. Inilah senarai untuk ditanda, serta persoalan ubah suai dan musim hujan yang selalu ditanya.",
    zh: "大部分安装缺陷当天就看得到，要到第三年才感觉得到。这份清单逐项核对，顺带回答装修与雨季那些老问题。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-installation-checklist.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A clipboard checklist on a workbench beside copper pipes, a torque wrench and a vacuum gauge during an air-cond installation",
      ms: "Papan klip senarai semak di atas bangku kerja di sebelah paip tembaga, kunci tork dan tolok vakum semasa pemasangan aircond",
      zh: "安装现场工作台上夹着核对清单，旁边是铜管、扭力扳手和真空表",
    },
  },
  body: {
    en: [
      {
        heading: "Before the day: the five decisions",
        paragraphs: [
          "One: capacity. Get the HP right for the room and its glazing, not for the price. Two: position — indoor unit where the air reaches the whole room, outdoor unit where it can breathe and be heard by nobody.",
          "Three: pipe route. The shortest sensible run, decided before anyone drills, because moving a pipe after the ceiling is closed is a second job.",
          "Four: power. A dedicated point with the right breaker, and a socket or isolator within reach. Five: the date — ideally before furniture and flooring go in, but after the dustiest renovation work.",
        ],
      },
      {
        heading: "On arrival: the box and the unit",
        paragraphs: [
          "The model on the box must match the model on your quotation, and the serial number on the box must match the one on the unit. Photograph both before installation; it is your warranty evidence.",
          "Check the outdoor unit is the matching pair, not a different series. Mixed pairs are legal and sometimes sold, but they are not what you paid for if the quote named a specific set.",
          "Look at the copper: for a standard split, 1/4 inch liquid and 3/8 inch gas line. Thin-walled pipe is where leaks and kinks begin, and it is invisible once the insulation is on.",
        ],
      },
      {
        heading: "Positioning: indoor and outdoor",
        paragraphs: [
          "Indoor: 15 cm clearance above, 12 cm at the sides, nothing blocking the return grille, and the drain outlet must be lower than the unit body. A unit installed with a drain that runs uphill will drip within months.",
          "Outdoor: space for air to enter the back and leave the front, not boxed into a corner, not under a leaking gutter, and not where the hot discharge blows back onto itself. On a wall bracket, it must be lagged into structure, not plasterboard.",
          "Check the bracket is stainless or properly coated. In coastal and high-rainfall areas, cheap brackets rust through in three to five years, and a falling condenser is a serious hazard, not an inconvenience.",
        ],
      },
      {
        heading: "The work itself: the four things that decide the outcome",
        paragraphs: [
          "Vacuum. The system must be evacuated with a pump to below 500 microns and held, not purged with refrigerant for thirty seconds. Ask the technician to show you the gauge reading; a good one will offer.",
          "Flare and torque. Connections tightened to spec with a torque wrench, not by feel, and a drop of refrigerant oil on the flare face. Overtightening cracks the flare; undertightening leaks.",
          "Insulation and support. Every pipe lagged, joints taped, and the run supported every metre or so. Unsupported pipe rubs through on a wall or a beam — that is where slow leaks come from.",
          "Drainage. A continuous fall, a trap where needed, and a test: pour water into the drain pan and watch it leave. If the technician does not test the drain, test it yourself before they pack up.",
        ],
      },
      {
        heading: "Handover: what to check before you pay",
        paragraphs: [
          "Run the unit in cooling for at least fifteen minutes and measure the difference between air going in and air coming out at the indoor grille — a healthy split delivers roughly 8 to 12 °C. A smaller gap on day one is a fault, not a slow start.",
          "Test every remote function: swing, fan speeds, timer, dry mode. Test the outdoor unit for vibration and unusual noise, and check there is no water appearing anywhere it should not.",
          "Ask for the warranty card filled in, the invoice, and the installer's contact. Then ask one final question: what is covered if the unit leaks at a flare in six months? The answer tells you whether the installation warranty is real.",
        ],
      },
      {
        heading: "Before or after renovation, and rain",
        paragraphs: [
          "After renovation, but before the final clean and before furniture. Air-cond rough-in happens before the ceiling closes; the unit itself is best installed when sanding and tiling are done, so dust does not settle into a new coil.",
          "Rainy season is fine for indoor work and risky for outdoor. Do not let a crew braze or open a system in the rain — moisture enters the pipe. If the outdoor unit must go up, choose a dry morning.",
        ],
      },
      {
        heading: "What a good install looks like from three metres away",
        paragraphs: [
          "You do not need to watch every minute, and standing over a crew helps nobody. Walk past the finished work from across the room and look for six things, all of which are visible without opening a panel.",
        ],
        table: {
          head: ["What you see", "What it tells you", "What it means if it is not there"],
          rows: [
            ["Pipe trunking level, joints taped evenly", "Care taken with the visible half", "The invisible half was probably rushed too"],
            ["Insulation covering the whole run, unbroken", "Condensation will not drip inside a wall", "Stained plaster in a year"],
            ["Drain leaving the unit with a fall", "Water can reach the outlet", "Water in the pan, then on the wall"],
            ["Bracket level, bolts tight, no shims of wood", "The outdoor unit will not walk itself loose", "Rattle, then a bracket replacement"],
            ["Cable clipped and entering the unit cleanly", "No strain on the terminal block", "Intermittent faults that are hard to find"],
            ["Wall patched, floor and furniture clean", "The crew finished rather than left", "You are still finding dust next month"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Sebelum hari itu: lima keputusan",
        paragraphs: [
          "Satu: kapasiti. Dapatkan HP yang betul untuk bilik dan kacanya, bukan untuk harga. Dua: kedudukan — unit dalaman di tempat udara sampai ke seluruh bilik, unit luaran di tempat ia boleh bernafas dan tidak didengar sesiapa.",
          "Tiga: laluan paip. Larian munasabah terpendek, diputuskan sebelum sesiapa menggerudi, kerana memindahkan paip selepas siling ditutup ialah kerja kedua.",
          "Empat: kuasa. Titik khusus dengan pemutus yang betul, dan soket atau pengasing dalam jangkauan. Lima: tarikh — sebaiknya sebelum perabot dan lantai masuk, tetapi selepas kerja ubah suai paling berdebu.",
        ],
      },
      {
        heading: "Semasa tiba: kotak dan unit",
        paragraphs: [
          "Model pada kotak mesti sepadan model pada sebut harga anda, dan nombor siri pada kotak mesti sepadan yang pada unit. Fotograf kedua-duanya sebelum pemasangan; ia bukti jaminan anda.",
          "Pastikan unit luaran ialah pasangan yang sepadan, bukan siri berbeza. Pasangan bercampur sah dan kadangkala dijual, tetapi ia bukan apa yang anda bayar jika sebut harga menyebut set tertentu.",
          "Perhatikan tembaga: untuk split standard, 1/4 inci cecair dan 3/8 inci gas. Paip berdinding nipis ialah tempat kebocoran dan lipatan bermula, dan ia tidak kelihatan selepas penebat dipasang.",
        ],
      },
      {
        heading: "Kedudukan: dalaman dan luaran",
        paragraphs: [
          "Dalaman: ruang 15 cm di atas, 12 cm di sisi, tiada apa menghalang gril sedutan, dan alur keluar saliran mesti lebih rendah daripada badan unit. Unit yang salirannya menaik akan menitis dalam beberapa bulan.",
          "Luaran: ruang untuk udara masuk di belakang dan keluar di hadapan, tidak tersepit di sudut, tidak di bawah talang bocor, dan tidak di tempat buangan panas meniup balik ke dirinya. Pada pendakap dinding, ia mesti dilag ke struktur, bukan papan plaster.",
          "Pastikan pendakap ialah keluli tahan karat atau bersalut betul. Di kawasan pesisir dan hujan lebat, pendakap murah berkarat habis dalam tiga hingga lima tahun, dan kondensor yang jatuh ialah bahaya serius, bukan gangguan.",
        ],
      },
      {
        heading: "Kerja itu sendiri: empat perkara penentu",
        paragraphs: [
          "Vakum. Sistem mesti dikosongkan dengan pam ke bawah 500 mikron dan ditahan, bukan dibilas dengan refrigeran selama tiga puluh saat. Minta juruteknik menunjukkan bacaan tolok; yang baik akan menawarkannya.",
          "Flare dan tork. Sambungan diketatkan mengikut spesifikasi dengan kunci tork, bukan ikut rasa, dan setitik minyak refrigeran pada muka flare. Terlalu ketat meretakkan flare; terlalu longgar bocor.",
          "Penebat dan sokongan. Setiap paip ditebat, sambungan dipita, dan larian disokong kira-kira setiap meter. Paip tanpa sokongan bergesel pada dinding atau rasuk — di situlah kebocoran perlahan bermula.",
          "Saliran. Kecerunan berterusan, perangkap di tempat perlu, dan ujian: tuang air ke dalam dulang saliran dan lihat ia keluar. Jika juruteknik tidak menguji saliran, ujilah sendiri sebelum mereka berkemas.",
        ],
      },
      {
        heading: "Serah tugas: apa yang perlu diperiksa sebelum membayar",
        paragraphs: [
          "Jalankan unit dalam mod sejuk sekurang-kurangnya lima belas minit dan ukur perbezaan antara udara masuk dan udara keluar di gril dalaman — split yang sihat memberi kira-kira 8 hingga 12 °C. Jurang lebih kecil pada hari pertama ialah kerosakan, bukan permulaan perlahan.",
          "Uji setiap fungsi alat kawalan: ayunan, kelajuan kipas, pemasa, mod kering. Uji unit luaran untuk getaran dan bunyi luar biasa, dan periksa tiada air muncul di tempat yang tidak sepatutnya.",
          "Minta kad jaminan diisi, invois, dan kontak pemasang. Kemudian tanya satu soalan akhir: apa yang dilindungi jika unit bocor di flare dalam enam bulan? Jawapannya memberitahu anda sama ada jaminan pemasangan itu benar.",
        ],
      },
      {
        heading: "Sebelum atau selepas ubah suai, dan hujan",
        paragraphs: [
          "Selepas ubah suai, tetapi sebelum pembersihan akhir dan sebelum perabot. Kerja kasar aircond berlaku sebelum siling ditutup; unit itu sendiri paling baik dipasang apabila pengamplasan dan jubin selesai, supaya habuk tidak mendap dalam gegelung baharu.",
          "Musim hujan baik untuk kerja dalaman dan berisiko untuk luaran. Jangan biarkan krew memateri atau membuka sistem dalam hujan — kelembapan masuk ke paip. Jika unit luaran mesti dinaikkan, pilih pagi kering.",
        ],
      },
      {
        heading: "Pemasangan baik kelihatan seperti apa dari tiga meter",
        paragraphs: [
          "Anda tidak perlu memerhati setiap minit, dan berdiri di atas krew tidak membantu sesiapa. Lalu di hadapan kerja siap dari seberang bilik dan lihat enam perkara, semuanya kelihatan tanpa membuka panel.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Apa yang ia beritahu", "Apa maksudnya jika tiada"],
          rows: [
            ["Trunking paip rata, sambungan ditampal sekata", "Penjagaan pada separuh yang kelihatan", "Separuh yang tidak kelihatan mungkin juga tergesa-gesa"],
            ["Penebat menutup seluruh laluan, tidak putus", "Kondensat tidak akan menitis dalam dinding", "Lepa berkesan dalam setahun"],
            ["Saliran keluar dari unit dengan cerun", "Air boleh sampai ke alur keluar", "Air dalam dulang, kemudian pada dinding"],
            ["Braket rata, bolt ketat, tiada kayu sebagai penyangga", "Unit luaran tidak akan longgar sendiri", "Bergetar, kemudian penggantian braket"],
            ["Kabel diklip dan masuk ke unit dengan kemas", "Tiada tekanan pada blok terminal", "Kerosakan berselang yang sukar dicari"],
            ["Dinding ditampal, lantai dan perabot bersih", "Krew menyelesaikan kerja bukan meninggalkannya", "Anda masih menemui habuk bulan depan"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "装之前：五个决定",
        paragraphs: [
          "一：匹数。按房间和玻璃算，不按价钱算。二：位置 —— 室内机放在风能吹遍全屋的地方，室外机放在能呼吸、又吵不到人的地方。",
          "三：管路走向。走最短的合理路线，动钻之前就定好，因为封了天花板之后再改管，是另一单工。",
          "四：电源。独立回路、对得上号的断路器，插座或隔离开关要够得着。五：日期 —— 最好在家具和地板进场之前，但在最脏的装修工序之后。",
        ],
      },
      {
        heading: "到场：验箱、验机",
        paragraphs: [
          "箱子上的型号要和报价单一致，箱子上的机身编号要和机器上的一致。装之前两张都拍下来 —— 那是你的保用证据。",
          "确认室外机是配套的一对，不是别的系列。混搭合法、也有人在卖，但如果报价写的是某个套装，你付的就不是混搭的钱。",
          "看铜管：标准挂机是 1/4 吋液管、3/8 吋气管。薄壁管就是漏和折的起点，而包上保温棉之后就看不出来了。",
        ],
      },
      {
        heading: "定位：室内机与室外机",
        paragraphs: [
          "室内机：上方留 15 公分、两侧 12 公分，回风口不能被挡，排水出口必须低于机身。排水往上走的机器，几个月内一定滴水。",
          "室外机：背后进风、前面出风都要有空间，不要塞进死角，不要装在会漏水的檐沟下面，更不要让热风对着自己吹回来。装墙架，必须打进结构，不能固定在石膏板上。",
          "支架要是不锈钢或做过正规防腐。沿海和多雨地区，便宜支架三到五年就锈穿，而掉下来的冷凝器是严重事故，不是小麻烦。",
        ],
      },
      {
        heading: "施工：决定成败的四件事",
        paragraphs: [
          "抽真空。必须用泵抽到 500 微米以下并保压，不是用冷媒冲三十秒。请技师把表读数给你看；好的技师会主动给。",
          "喇叭口与扭力。接头用扭力扳手按规格上紧，不凭手感，喇叭口面点一滴冷冻油。上太紧会裂，上不够会漏。",
          "保温与固定。每段管都要包、接缝要缠胶带、每一米左右要有管码。没固定的管子会在墙上或梁上磨穿 —— 慢漏就是这样来的。",
          "排水。连续坡度、该做存水弯就做，然后做测试：把水倒进接水盘，看它走不走。技师不测排水，你就自己在收工前测一次。",
        ],
      },
      {
        heading: "交接：付钱前要验的",
        paragraphs: [
          "开制冷至少十五分钟，量室内机回风和出风的温差 —— 健康的挂机大约 8 到 12 °C。第一天就差得少，是故障，不是「还没冷下来」。",
          "遥控器每个功能都试：摆风、风速、定时、除湿。听室外机的震动和异响，检查不该有水的地方有没有水。",
          "要回填好的保用卡、发票、安装技师的联系方式。最后再问一句：半年后喇叭口漏了，算谁的？这个答案，决定这份安装保用是真的还是客套话。",
        ],
      },
      {
        heading: "装修前还是后、下雨",
        paragraphs: [
          "装修后，但在开荒清洁和家具进场之前。冷气粗装在天花封板前完成；机器本身最好等打磨和铺砖结束再装，免得灰尘落进新盘管。",
          "雨季做室内没事，做室外有风险。别让队伍在雨里烧焊或打开系统 —— 水气会进管。室外机要吊装，挑一个干燥的早上。",
        ],
      },
      {
        heading: "装得好不好，三米外就看得出来",
        paragraphs: [
          "不需要全程盯着，站在旁边看对谁都没好处。站在房间另一头走一遍完工的样子，找这六样，全都不用打开面板就看得见。",
        ],
        table: {
          head: ["你看到的", "它告诉你什么", "没有它意味着"],
          rows: [
            ["管槽是平的，接头胶带贴得齐", "看得见的那一半用了心", "看不见的那一半大概也赶了"],
            ["保温包满整段，没有断口", "冷凝水不会在墙里滴", "一年后墙皮出现水痕"],
            ["排水带坡度离开机器", "水能流到出口", "水先积在盘里，然后上墙"],
            ["支架水平、螺栓紧、没有垫木片", "室外机不会自己走松", "先响，然后换支架"],
            ["电线固定好，进机器的地方干净", "端子排上不受力", "那种查不出来的间歇故障"],
            ["墙面补好，地面家具清干净", "班组是做完了才走的", "下个月您还在扫灰"],
          ],
        },
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["waterLeaking", "notCooling"],
  },
  faqs: {
    en: [
      {
        question: "Do I have to be at home for the whole installation?",
        answer: "For a single wall unit, the useful times to be there are the first fifteen minutes and the last fifteen. The first is when the position gets fixed, and the last is when the unit is tested and the remote explained. Being present for the middle four hours mostly means standing in a way.",
      },
      {
        question: "What if I spot something wrong after the crew has left?",
        answer: "Photograph it the same day and send it that evening. Most crews are back in the area within days, and a photograph taken on the day is a much easier conversation than one taken three weeks later when the plaster has dried over the problem.",
      },
      {
        question: "Does the checklist change for a cassette or a ceiling-suspended unit?",
        answer: "The visible signs are similar, but the handover is longer: you should see the drain pump tested, the ceiling tiles put back the same way, and a note of which remote or wall controller serves which zone.",
      },
      {
        question: "What is the one check people skip that costs the most?",
        answer:
          "The vacuum. Ten minutes with a pump and a gauge is the difference between a system that lasts and one that fails in two years. If the installer does not connect a pump, the rest of the checklist does not matter.",
      },
      {
        question: "Should I pay the balance before the unit is tested?",
        answer:
          "No. Run it for at least twenty minutes, check both ends for noise and water, and confirm the drain actually drains. Payment is the last step, not the middle one.",
      },
    ],
    ms: [
      {
        question: "Perlukah saya berada di rumah sepanjang pemasangan?",
        answer: "Untuk satu unit dinding, masa berguna untuk hadir ialah lima belas minit pertama dan lima belas minit terakhir. Yang pertama ialah ketika kedudukan ditetapkan, dan yang terakhir ketika unit diuji dan remote dijelaskan. Hadir sepanjang empat jam di tengah kebanyakannya bermakna berdiri dengan cara yang menyusahkan.",
      },
      {
        question: "Bagaimana jika saya nampak sesuatu salah selepas krew beredar?",
        answer: "Gambar hari yang sama dan hantar pada malam itu. Kebanyakan krew kembali ke kawasan itu dalam beberapa hari, dan gambar yang diambil pada hari itu ialah perbualan yang jauh lebih mudah daripada yang diambil tiga minggu kemudian apabila lepa sudah mengering menutup masalah.",
      },
      {
        question: "Adakah senarai semak berubah untuk unit kaset atau gantung siling?",
        answer: "Tanda yang kelihatan serupa, tetapi serah terima lebih panjang: anda patut melihat pam saliran diuji, jubin siling dipasang semula seperti asal, dan catatan remote atau pengawal dinding mana menyajikan zon mana.",
      },
      {
        question: "Apakah pemeriksaan yang paling kerap dilangkau dan paling mahal akibatnya?",
        answer:
          "Vakum. Sepuluh minit dengan pam dan tolok ialah beza antara sistem yang tahan dan yang rosak dalam dua tahun. Jika pemasang tidak menyambung pam, seluruh senarai semak tidak bermakna.",
      },
      {
        question: "Patutkah saya bayar baki sebelum unit diuji?",
        answer:
          "Tidak. Jalankan sekurang-kurangnya dua puluh minit, periksa kedua-dua hujung untuk bunyi dan air, dan pastikan saliran benar-benar mengalir. Bayaran ialah langkah terakhir, bukan pertengahan.",
      },
    ],
    zh: [
      {
        question: "安装的时候，我需要全程在家吗？",
        answer: "单台挂壁机，值得在场的是头十五分钟和最后十五分钟。头一次是定位置，最后一次是试机和讲遥控。中间那四个小时在场，多半只是站在一个碍事的位置。",
      },
      {
        question: "人走了以后才发现问题怎么办？",
        answer: "当天拍照，当晚就发过去。多数班组几天内还会回到那一区；当天拍的照片，比三周后补拍、墙皮已经干在问题上面，要好谈得多。",
      },
      {
        question: "天花机或吊顶机的清单不一样吗？",
        answer: "看得见的标志类似，但交机更长：您应该看到排水泵被测试、天花板块按原样装回，以及一张写明哪个遥控或墙控管哪个区的记录。",
      },
      {
        question: "最常被跳过、代价最大的一步是什么？",
        answer:
          "抽真空。抽气泵加压力表十分钟，决定这套系统能用十年还是两年就出问题。技师没接泵，清单上其他项都不必看了。",
      },
      {
        question: "机器还没测试就该付尾款吗？",
        answer:
          "不该。至少跑二十分钟，两头都听声音、看水，确认排水真的在排。付款是最后一步，不是中间那一步。",
      },
    ],
  },
  };

export default post;
