import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "cassette-aircond-rattling-after-service",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Rattling after a cassette service",
    ms: "Berbunyi selepas servis cassette",
    zh: "卡式机保养后开始响",
  },
  excerpt: {
    en: "A cassette that was quiet before the wash and rattles after it is not bad luck. Six things the job can leave behind, and what each one sounds like.",
    ms: "Cassette yang senyap sebelum cucian dan berbunyi selepasnya bukan nasib buruk. Enam perkara yang boleh ditinggalkan kerja itu, dan bunyi setiap satu.",
    zh: "洗之前是安静的、洗完开始响，这不是运气问题。六样是这次活可能留下的，各自什么声音，以及为什么返工是公司的事。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/cassette-aircond-rattling-after-service.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician tightening a panel screw on an open ceiling cassette with a short screwdriver",
      ms: "Juruteknik mengetatkan skru panel pada cassette siling terbuka dengan pemutar skru pendek",
      zh: "技师用短螺丝刀拧紧打开的卡式机面板螺丝",
    },
  },
  body: {
    en: [
      {
        heading: "Timing is the whole diagnosis",
        paragraphs: [
          "A cassette is a box of moving parts held together by four screws and a panel. If it rattled before the service and still rattles after, the wash was not the cause. If it was quiet before and rattles now, the service is the cause, and almost always one of six things.",
          "Write down when it starts: immediately at switch-on, only at certain fan speeds, when the louvre swings, or when the drain pump kicks in. Each of those points at a different part, and it saves the return visit a diagnosis.",
          "This matters more on a cassette than on a wall unit because the panel is heavy, screwed to the ceiling grid, and carries the louvre motors. Refitting it is a skill, and half of the noises people complain about after a wash come from that refit rather than from anything inside the machine.",
        ],
      },
      {
        heading: "The six things a wash can leave behind",
        paragraphs: [
          "A panel screw that was tightened in the wrong order, or one left loose. The panel then sits fractionally off its clips and taps against the ceiling grid every time the fan changes speed.",
          "A filter refitted the wrong way round or with a corner not seated. The airflow pulls it against the grille and it buzzes — usually at low fan speed, which is why people hear it at night.",
          "Debris left in the blower housing: a piece of dried sludge, a cable tie offcut, a fragment of the old insulation. It hits a blade once per revolution and makes a clicking sound that scales with fan speed.",
          "A balance clip or a small weight lost from the blower wheel during cleaning. The wheel is balanced at the factory; lose the clip and it becomes a vibration you can feel through the ceiling.",
          "A drain pump or its line left touching the casing after being tested. It runs for a few seconds at a time, and the buzz is intermittent and hard to place.",
          "A pipe or cable now touching the casing or the ceiling grid, because it was moved to get the bag in and put back a centimetre off.",
        ],
        table: {
          head: ["What you hear", "Most likely cause", "Test", "Who fixes it"],
          rows: [
            ["Tapping that starts with any fan change", "Panel screw or clip not seated", "Press the panel; if it stops, that is it", "The company that did the wash"],
            ["Buzz at low fan speed", "Filter not seated in its channel", "Slide the filter; listen for a change", "Anyone — but check it first"],
            ["Click that speeds up with the fan", "Debris in the blower housing", "Listen at the return grille", "The company that did the wash"],
            ["Vibration felt through the ceiling", "Lost balance clip on the blower", "Feel the casing edges", "The company that did the wash"],
            ["Intermittent buzz every few minutes", "Pump or line against the casing", "Listen when the pump runs", "The company that did the wash"],
            ["Rattle in wind", "Pipe or cable against casing or grid", "Look behind the panel", "The company that did the wash"],
          ],
        },
      },
      {
        heading: "What to check yourself first, in two minutes",
        paragraphs: [
          "With the unit off, press gently on each corner of the panel and listen for movement. Open the front flap and check that both filters are fully home, with no corner standing proud. Look along the gap between the panel and the ceiling: it should be even all the way round.",
          "Do not take the panel off. It is heavier than it looks, it carries wiring for the louvre motors, and a panel that comes down on a person is the worst outcome of an article like this.",
          "If those two checks find nothing, the noise is inside the casing, and it belongs to the people who were last inside it.",
        ],
      },
      {
        heading: "The return visit is part of the service",
        paragraphs: [
          "A noise that was not there before the work started is a workmanship issue, not a new fault. It should be attended within days, not quoted as a new job, and not answered with a suggestion to wait and see whether it settles.",
          "The exception is a noise that existed before and was not mentioned. A cassette that has rattled for a year because its panel was fitted badly by someone else is a repair, and it is fair to charge for putting it right — but say so before the visit, not after.",
          "On a building with several cassettes, note which units were done on which date. A pattern — three units from one visit all rattling — tells the company something about that technician's refitting, and it is the fastest way to get all three fixed.",
        ],
      },
      {
        heading: "Why the refit is where the care goes",
        paragraphs: [
          "Fitting a cassette panel properly means the screws go in finger-tight, then in a diagonal sequence, then to their final torque — the same logic as a car wheel. Done in order round the edge, one side sits proud, the clips carry uneven load, and the panel vibrates.",
          "A good crew checks for rattle before it leaves: fan on high, then low, then louvre sweep, standing under the unit. It takes a minute and it is the difference between a satisfied customer and a return visit.",
          "If you are choosing a company for ceramic-tile ceilings and older cassettes, ask whether they test for noise before leaving. It is a small question that filters out the ones who do not.",
        ],
      },
    ],
    ms: [
      {
        heading: "Masa ialah keseluruhan diagnosis",
        paragraphs: [
          "Cassette ialah kotak bahagian bergerak yang dipegang oleh empat skru dan satu panel. Jika ia berbunyi sebelum servis dan masih berbunyi selepasnya, cucian bukan puncanya. Jika ia senyap sebelum dan berbunyi sekarang, servis itulah puncanya, dan hampir selalu salah satu daripada enam perkara.",
          "Catat bila ia bermula: serta-merta apabila dihidupkan, hanya pada kelajuan kipas tertentu, apabila louvre berayun, atau apabila pam saliran bermula. Setiap satu menunjuk kepada bahagian berbeza, dan ia menjimatkan diagnosis pada lawatan semula.",
          "Ini lebih penting pada cassette daripada unit dinding kerana panelnya berat, diskru pada grid siling, dan membawa motor louvre. Memasangnya semula ialah kemahiran, dan separuh bunyi yang diadukan selepas cucian datang daripada pemasangan semula itu, bukan dari dalam mesin.",
        ],
      },
      {
        heading: "Enam perkara yang boleh ditinggalkan oleh cucian",
        paragraphs: [
          "Skru panel yang diketatkan mengikut urutan salah, atau satu dibiarkan longgar. Panel kemudian duduk sedikit keluar dari klipnya dan berketuk pada grid siling setiap kali kelajuan kipas berubah.",
          "Penapis dipasang terbalik atau satu penjuru tidak duduk. Aliran udara menariknya pada gril dan ia berdengung — biasanya pada kelajuan rendah, sebab itulah orang mendengarnya pada waktu malam.",
          "Serpihan tertinggal dalam perumah blower: kepingan lumpur kering, hujung tali kabel, serpihan penebat lama. Ia menghentam bilah sekali setiap pusingan dan menghasilkan bunyi klik yang meningkat dengan kelajuan kipas.",
          "Klip pengimbang atau pemberat kecil hilang dari roda blower semasa pencucian. Roda diimbangi di kilang; hilang klip itu dan ia menjadi getaran yang boleh dirasa melalui siling.",
          "Pam saliran atau salurannya tertinggal menyentuh selongsong selepas diuji. Ia berjalan beberapa saat sekali, dan dengungnya berselang-seli dan sukar ditentukan tempatnya.",
          "Paip atau kabel kini menyentuh selongsong atau grid siling, kerana ia dialihkan untuk memasukkan beg dan dipasang semula satu sentimeter tersasar.",
        ],
        table: {
          head: ["Apa yang anda dengar", "Punca paling mungkin", "Ujian", "Siapa membetulkan"],
          rows: [
            ["Ketukan yang bermula dengan apa-apa perubahan kipas", "Skru atau klip panel tidak duduk", "Tekan panel; jika berhenti, itulah puncanya", "Syarikat yang membuat cucian"],
            ["Dengung pada kelajuan kipas rendah", "Penapis tidak duduk dalam alurnya", "Gelongsorkan penapis; dengar perubahan", "Sesiapa — tetapi periksa dahulu"],
            ["Klik yang jadi laju dengan kipas", "Serpihan dalam perumah blower", "Dengar pada gril laluan balik", "Syarikat yang membuat cucian"],
            ["Getaran dirasa melalui siling", "Klip pengimbang hilang pada blower", "Rasa tepi selongsong", "Syarikat yang membuat cucian"],
            ["Dengung berselang setiap beberapa minit", "Pam atau saluran menyentuh selongsong", "Dengar ketika pam berjalan", "Syarikat yang membuat cucian"],
            ["Bergetar ditiup angin", "Paip atau kabel menyentuh selongsong atau grid", "Lihat di belakang panel", "Syarikat yang membuat cucian"],
          ],
        },
      },
      {
        heading: "Apa yang boleh anda periksa sendiri dahulu, dalam dua minit",
        paragraphs: [
          "Dengan unit dimatikan, tekan perlahan pada setiap penjuru panel dan dengar pergerakannya. Buka flap depan dan pastikan kedua-dua penapis duduk sepenuhnya, tanpa penjuru menonjol. Lihat ruang antara panel dan siling: ia sepatutnya sekata sepanjang keliling.",
          "Jangan tanggalkan panel. Ia lebih berat daripada yang ia kelihatan, ia membawa pendawaian motor louvre, dan panel yang jatuh ke atas orang ialah hasil terburuk artikel seperti ini.",
          "Jika dua pemeriksaan itu tidak menemui apa-apa, bunyi itu ada di dalam selongsong, dan ia milik orang yang terakhir berada di dalamnya.",
        ],
      },
      {
        heading: "Lawatan semula ialah sebahagian daripada servis",
        paragraphs: [
          "Bunyi yang tidak ada sebelum kerja bermula ialah isu mutu kerja, bukan kerosakan baharu. Ia perlu ditangani dalam beberapa hari, bukan disebut harga sebagai kerja baharu, dan bukan dijawab dengan cadangan menunggu sama ada ia reda.",
          "Pengecualiannya ialah bunyi yang sudah ada sebelum ini dan tidak diberitahu. Cassette yang berbunyi setahun kerana panelnya dipasang teruk oleh orang lain ialah pembaikan, dan wajar dikenakan bayaran untuk membetulkannya — tetapi nyatakan sebelum lawatan, bukan selepasnya.",
          "Pada bangunan dengan beberapa cassette, catat unit mana yang dibuat pada tarikh mana. Corak — tiga unit dari satu lawatan semuanya berbunyi — memberitahu syarikat sesuatu tentang pemasangan semula juruteknik itu, dan itulah cara terpantas untuk membetulkan ketiga-tiganya.",
        ],
      },
      {
        heading: "Kenapa pemasangan semula ialah tempat penjagaan",
        paragraphs: [
          "Memasang panel cassette dengan betul bermakna skru dimasukkan separuh ketat dahulu, kemudian mengikut urutan menyerong, kemudian ke tork akhir — logik yang sama seperti tayar kereta. Dilakukan mengelilingi tepi, satu sisi duduk menonjol, klip menanggung beban tidak sekata, dan panel bergetar.",
          "Krew yang baik memeriksa bunyi sebelum beredar: kipas tinggi, kemudian rendah, kemudian ayunan louvre, berdiri di bawah unit. Ia mengambil satu minit dan itulah perbezaan antara pelanggan yang puas hati dan lawatan semula.",
          "Jika anda memilih syarikat untuk siling jubin seramik dan cassette lama, tanya sama ada mereka menguji bunyi sebelum beredar. Soalan kecil yang menapis keluar yang tidak melakukannya.",
        ],
      },
    ],
    zh: [
      {
        heading: "时间点就是整个诊断",
        paragraphs: [
          "卡式机是一个由四颗螺丝和一块面板固定住的、装着活动件的小箱子。洗之前就响、洗之后还响，那这次洗不是原因。洗之前安静、现在响了，那这次就是原因，而且几乎总是下面六样之一。",
          "记下它什么时候开始：一开机就响、只在某个风速响、导风摆动时响、还是排水泵启动时响。每一条指向不同的零件，也能让返工那趟省掉一次判断。",
          "卡式机比壁挂机更吃这个：面板重、打在天花网格上、还带着导风电机。把它装回去是一门手艺，而洗完被投诉的噪音，一半来自这次装回面板，不是机器里面。",
        ],
      },
      {
        heading: "一次清洗可能留下的六样东西",
        paragraphs: [
          "面板螺丝按错的顺序拧紧，或者有一颗没拧。面板就浮在卡扣上一点点，风速一变就敲天花网格。",
          "滤网装反了，或者有一个角没坐进槽里。气流把它吸在格栅上嗡嗡响 —— 常在低风速，所以人是在夜里听见的。",
          "风机壳里留了东西：一块干泥、一截扎带、旧保温棉的碎片。它每一转打一次叶片，声音是咔嗒、随风速变快。",
          "清洗时掉了一颗风轮的平衡卡扣。风轮是出厂平衡好的；卡扣没了，就变成一种隔着天花板都能摸到的震动。",
          "测完排水泵或者软管没有归位、贴着机壳。它一次只转几秒，那种嗡嗡是断断续续、很难定位的。",
          "管子或电缆被挪开塞清洗袋、回去时差了一厘米，现在贴着机壳或网格。",
        ],
        table: {
          head: ["你听到的", "最可能的原因", "怎么测", "谁修"],
          rows: [
            ["风速一变就开始的敲击", "面板螺丝或卡扣没坐好", "按一下面板，停了就是它", "做这次清洗的公司"],
            ["低风速时的嗡嗡", "滤网没坐进槽", "推一推滤网，听声音有没有变", "谁都能看，但先查这一条"],
            ["随风速变快的咔嗒", "风机壳里有杂物", "在回风口听", "做这次清洗的公司"],
            ["隔着天花板能摸到的震动", "风轮平衡卡扣掉了", "摸机壳边缘", "做这次清洗的公司"],
            ["每隔几分钟一次的嗡嗡", "泵或软管贴住机壳", "等泵启动时听", "做这次清洗的公司"],
            ["有风时的抖动声", "管子或线贴着外壳或网格", "看面板后面", "做这次清洗的公司"],
          ],
        },
      },
      {
        heading: "自己先查两分钟",
        paragraphs: [
          "关机，轻轻按面板的每个角，听有没有松动。打开前面板，确认两片滤网都完全到位、没有一个角翘出来。看面板和天花之间的缝：应该一圈都是均匀的。",
          "不要自己把面板拆下来。它比看上去重，上面带着导风电机的线，一块掉下来的面板砸到人，是这类文章最坏的结果。",
          "这两项看不出问题，声音就在机壳里面了 —— 那是上一次进去的人的活。",
        ],
      },
      {
        heading: "返工属于保养的一部分",
        paragraphs: [
          "干活之前没有的响声，是施工质量问题，不是新故障。应该在几天内上门，而不是重新报价，更不是让你「再观察观察会不会自己好」。",
          "例外是本来就有、只是没说过的声音。一台响了一年的卡式机，因为别人当年面板没装好，那是维修，收钱修是合理的 —— 但要在上门前说清楚，不是修完再说。",
          "一栋楼好几台卡式机时，记下哪台是哪天做的。如果一次上门的三台都在响，这个规律告诉公司那位技师的装配有问题，也是同时修好三台最快的办法。",
        ],
      },
      {
        heading: "为什么功夫都在「装回去」上",
        paragraphs: [
          "把卡式机面板装好，是螺丝先手拧到位、再对角顺序、然后到最终扭矩 —— 和装车轮一样的逻辑。沿着边一圈拧，一侧就会翘起，卡扣受力不均，面板就震。",
          "好的班组离开前会试噪音：高风、低风、再让导风扫一遍，人站在机器下面听。一分钟的事，却是「客户满意」和「二次上门」的差别。",
          "矿棉板天花、老卡式机的场合要找公司，就问一句：走之前会不会试噪音。这个小问题能筛掉不做的人。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "The noise started the same day. Should I wait a week?",
        answer:
          "No. Report it the same day, in writing, with the time and the fan speed. Waiting a week makes it harder to prove the service caused it, and it gives anyone the chance to call it a new fault.",
      },
      {
        question: "Can a rattle damage the unit?",
        answer:
          "A loose panel or a debris click, no. A lost balance clip or a blower that has been left unbalanced, yes — vibration wears bearings and loosens the very screws that are rattling.",
      },
      {
        question: "What if the company says it was already like that?",
        answer:
          "Then the service report should have recorded it. A report that says nothing about a noise that a customer can hear from the floor is an incomplete report, and that is the point to make.",
      },
      {
        question: "The rattle started the same day as the wash. Is that a coincidence?",
        answer:
          "Almost never. Panel clips not seated, a filter frame not fully home, or a screw left loose will rattle at the first vibration. Call the operator back within the week, while the job is still their responsibility.",
      },
      {
        question: "Can I reseat the panel myself?",
        answer:
          "You can check it: press each corner and see whether the rattle stops. Clips that need force, or a panel that has to come down, are the technician's job — the drain and the wiring sit right behind it.",
      },
    ],
    ms: [
      {
        question: "Bunyi bermula pada hari yang sama. Patutkah saya tunggu seminggu?",
        answer:
          "Tidak. Laporkan pada hari yang sama, secara bertulis, dengan masa dan kelajuan kipas. Menunggu seminggu menyukarkan pembuktian bahawa servis menyebabkannya, dan memberi peluang kepada sesiapa untuk memanggilnya kerosakan baharu.",
      },
      {
        question: "Bolehkah bunyi bergetar merosakkan unit?",
        answer:
          "Panel longgar atau klik serpihan, tidak. Klip pengimbang hilang atau blower yang tidak seimbang, ya — getaran menghauskan galas dan melonggarkan skru yang berbunyi itu sendiri.",
      },
      {
        question: "Bagaimana jika syarikat berkata ia memang begitu sejak dahulu?",
        answer:
          "Maka laporan servis sepatutnya merekodkannya. Laporan yang tidak menyebut bunyi yang boleh didengar pelanggan dari lantai ialah laporan tidak lengkap, dan itulah perkara yang perlu dinyatakan.",
      },
      {
        question: "Detaran bermula pada hari cucian. Kebetulan?",
        answer:
          "Hampir tidak pernah. Klip panel tidak duduk, bingkai penapis tidak masuk sepenuhnya, atau skru tertinggal longgar akan berdetar pada getaran pertama. Panggil operator semula dalam minggu itu, selagi kerja masih tanggungjawab mereka.",
      },
      {
        question: "Bolehkah saya dudukkan panel semula sendiri?",
        answer:
          "Anda boleh periksa: tekan setiap penjuru dan lihat sama ada detaran berhenti. Klip yang perlu daya, atau panel yang perlu diturunkan, ialah kerja juruteknik — saliran dan pendawaian berada tepat di belakangnya.",
      },
    ],
    zh: [
      {
        question: "当天就响了，要不要等一周看看？",
        answer:
          "不要。当天就书面报，写清时间和风速。等一周，既更难证明是这次保养造成的，也给了别人把它说成「新故障」的机会。",
      },
      {
        question: "响一响会不会把机器弄坏？",
        answer:
          "面板松、杂物咔嗒，不会。平衡卡扣掉了、风轮失衡，会 —— 震动会磨损轴承，还会把那几颗正在响的螺丝越震越松。",
      },
      {
        question: "公司说「本来就这样」怎么办？",
        answer:
          "那报告里就该记着。一份对客户站在地上都能听见的噪音只字不提的报告，是不完整的报告 —— 这就是要说的点。",
      },
      {
        question: "异响就是清洗那天开始的，是巧合吗？",
        answer:
          "几乎不是。面板卡扣没卡到位、滤网框没完全归位、或螺丝没锁紧，第一次震动就会响。趁这活还是他们的责任，一周内叫回来。",
      },
      {
        question: "我可以自己把面板按回去吗？",
        answer:
          "可以检查：逐角按压，看异响是否停。需要出力的卡扣，或要整块拆下来的面板，是技师的活 —— 排水和电线就在它后面。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["noisy", "waterLeaking", "weakAirflow"],
    posts: ["cassette-aircond-drain-pump-failure", "ceiling-cassette-servicing", "ceiling-cassette-1-way-2-way-4-way"],
  },
};

export default post;
