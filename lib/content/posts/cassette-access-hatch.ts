import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — the hatch above a cassette.
 *
 * Everything that fails on a cassette lives in the ceiling void, and whether
 * anybody can reach it was decided by the ceiling contractor.
 */
const post: BlogPost = {
  slug: "cassette-access-hatch",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "The hatch above the cassette: the cheapest thing you will ever add to a ceiling",
    ms: "Lubang akses di atas cassette: perkara termurah yang akan anda tambah pada siling",
    zh: "天花机上方的检修口：您往天花板里加过的最便宜的东西",
  },
  excerpt: {
    en: "A cassette's pump, drain pan, valves and board all live above the panel. Without a hatch, every repair starts with somebody working blind — or cutting your ceiling.",
    ms: "Pam, dulang saliran, injap dan papan cassette semuanya berada di atas panel. Tanpa lubang akses, setiap pembaikan bermula dengan seseorang bekerja buta — atau memotong siling anda.",
    zh: "天花机的泵、接水盘、阀门和板子都在面板上方。没有检修口，每一次维修都从「有人摸黑干」或者「把您天花板切个洞」开始。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/cassette-access-hatch.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A ceiling cassette air-conditioner with one corner of the plaster ceiling beside it opened as an access hatch, a technician's hand reaching up into the void",
      ms: "Penghawa dingin cassette siling dengan satu penjuru siling plaster di sebelahnya dibuka sebagai lubang akses, tangan juruteknik menjangkau ke dalam rongga",
      zh: "一台天花机，旁边石膏天花板的一角被打开成检修口，一只手伸进吊顶里",
    },
  },
  body: {
    en: [
      {
        heading: "What is actually above the panel",
        paragraphs: [
          "The part of a cassette you see is a panel and a grille. Everything that fails is behind it: the drain pan, the drain pump and its float switch, the flare connections on the pipework, the expansion valve, the control board, and the fan motor.",
          "A wall unit gives you all of that by lifting a flap and taking off a casing, standing on a ladder. A cassette gives you a 600 mm square opening in a ceiling, and how much of the void you can reach from it decides how a repair is done.",
          "That is why a hatch matters more for a cassette than for any other type. It is not a nicety — it is the difference between a pump replacement at RM 350–550 and a pump replacement plus a ceiling repair.",
        ],
      },
      {
        heading: "The sizes and the position",
        paragraphs: [
          "A hatch of about 45 × 45 cm beside the unit is the usual working size: big enough to get a hand and a torch through, and to pull a pump out. Larger is better if the ceiling allows it, and a hinged panel the size of a ceiling tile is the neatest version.",
          "Put it on the side where the pump and the drain leave the unit — usually marked on the panel and usually the corner nearest the drain route. A hatch on the opposite corner is a hatch that cannot reach the thing that fails most often.",
          "And put it somewhere a ladder can stand. A hatch above a bed, a counter, a staircase or a glass display is a hatch in name only; the technician will work from the cassette panel instead.",
        ],
        table: {
          head: ["Ceiling situation", "What a service involves", "What it costs you"],
          rows: [
            ["Hatch beside the pump corner", "The pump, pan and valves are all reachable", "The service price, nothing more"],
            ["No hatch, panel removable", "Work through the 600 mm opening, often blind", "Longer visits; some faults get a second visit"],
            ["No hatch, panel sealed to the ceiling", "The ceiling has to be opened", "Pump at RM 350–550 plus a ceiling repair by another trade"],
            ["Hatch in the wrong corner", "The pump cannot be lifted out", "Partial work now, and the same problem next time"],
            ["Hatch above a bed or a counter", "A ladder cannot be placed safely", "The unit gets serviced less thoroughly than it should"],
          ],
        },
      },
      {
        heading: "The pump is the reason",
        paragraphs: [
          "A cassette drains by pump, not by gravity — the pan sits below the drain outlet, so the water has to be lifted. The pump has a float switch, the float switch sticks, and when it sticks the pan overflows into the ceiling.",
          "That is the single most common cassette failure, and it is the one that a hatch turns from a disaster into a twenty-minute part swap. Pump replacement is RM 350–550, and a new pump installation where none existed is RM 400.",
          "Without access, the same job involves opening a ceiling, finding the leak that has already stained a bedroom below, and putting the ceiling back — usually by a different trade, on a different day, at your cost.",
        ],
      },
      {
        heading: "Who makes the hole",
        paragraphs: [
          "We do not do ceiling works: no plaster, no skim coat, no painting, and no cutting a hole in a finished ceiling unless it is part of an installation we are doing. That is the ceiling contractor's job, and it is the honest boundary.",
          "What we do is specify it: where the hatch goes, how big, and which corner. Tell your ceiling contractor before the boards go up, and the hatch becomes part of the job at almost no cost — a frame and a panel in a ceiling that is already open.",
          "On a renovation, that conversation happens once and saves money for the life of the building. On a finished ceiling, it is a small job with some mess, and still cheaper than the alternative the first time a pump sticks.",
        ],
      },
      {
        heading: "While the ceiling is open",
        paragraphs: [
          "Three things are worth checking in the same visit, because getting back in later is the expensive part: that the drain pipe has a continuous fall to its discharge, that the pipe insulation is intact where it passes through the void, and that the condensate cannot drip onto the ceiling board if a joint fails.",
          "A small drip tray or a sealed joint under the unit's connection is cheap insurance. So is a label inside the hatch with the unit's model and the date — the next person to open it will thank you, and it is the same record keeping that makes any repair faster.",
          "And photograph the void before the ceiling closes. It is the only plan of what is up there, and it is worth more than any drawing on the day something leaks.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang sebenarnya di atas panel",
        paragraphs: [
          "Bahagian cassette yang anda lihat ialah panel dan grill. Segala yang gagal berada di belakangnya: dulang saliran, pam saliran dan suis pelampungnya, sambungan flare pada paip, injap pengembangan, papan kawalan, dan motor kipas.",
          "Unit dinding memberi semua itu dengan mengangkat flap dan menanggalkan selongsong, berdiri di atas tangga. Cassette memberi bukaan 600 mm persegi dalam siling, dan berapa banyak rongga yang boleh dicapai daripadanya menentukan bagaimana pembaikan dilakukan.",
          "Sebab itulah lubang akses lebih penting bagi cassette berbanding jenis lain. Ia bukan kemewahan — ia perbezaan antara penggantian pam RM 350–550 dan penggantian pam ditambah pembaikan siling.",
        ],
      },
      {
        heading: "Saiz dan kedudukannya",
        paragraphs: [
          "Lubang akses sekitar 45 × 45 cm di sebelah unit ialah saiz kerja biasa: cukup besar untuk memasukkan tangan dan lampu suluh, dan untuk mengeluarkan pam. Lebih besar lebih baik jika siling membenarkan, dan panel berengsel sebesar jubin siling ialah versi paling kemas.",
          "Letakkannya di sisi tempat pam dan saliran keluar dari unit — biasanya ditanda pada panel dan biasanya penjuru terdekat laluan saliran. Lubang di penjuru bertentangan ialah lubang yang tidak boleh mencapai perkara yang paling kerap gagal.",
          "Dan letakkannya di tempat tangga boleh berdiri. Lubang di atas katil, kaunter, tangga atau pameran kaca ialah lubang pada nama sahaja; juruteknik akan bekerja dari panel cassette sebaliknya.",
        ],
        table: {
          head: ["Keadaan siling", "Apa yang servis melibatkan", "Apa kosnya kepada anda"],
          rows: [
            ["Lubang akses di penjuru pam", "Pam, dulang dan injap semuanya boleh dicapai", "Harga servis, tiada lebih"],
            ["Tiada lubang, panel boleh tanggal", "Kerja melalui bukaan 600 mm, sering buta", "Lawatan lebih lama; sesetengah kerosakan perlukan lawatan kedua"],
            ["Tiada lubang, panel dikedapkan ke siling", "Siling perlu dibuka", "Pam RM 350–550 ditambah pembaikan siling oleh bidang lain"],
            ["Lubang di penjuru salah", "Pam tidak boleh diangkat keluar", "Kerja separa sekarang, dan masalah sama lain kali"],
            ["Lubang di atas katil atau kaunter", "Tangga tidak boleh diletakkan dengan selamat", "Unit diservis kurang teliti daripada sepatutnya"],
          ],
        },
      },
      {
        heading: "Pam itu sebabnya",
        paragraphs: [
          "Cassette menyalir dengan pam, bukan graviti — dulang berada di bawah alur keluar saliran, jadi air mesti diangkat. Pam ada suis pelampung, suis pelampung tersangkut, dan apabila ia tersangkut dulang melimpah ke dalam siling.",
          "Itu kegagalan cassette paling biasa, dan ia satu-satunya yang ditukar oleh lubang akses daripada bencana kepada penukaran bahagian dua puluh minit. Penggantian pam RM 350–550, dan pemasangan pam baharu di tempat tiada ialah RM 400.",
          "Tanpa akses, kerja yang sama melibatkan membuka siling, mencari kebocoran yang sudah mengotorkan bilik di bawahnya, dan memasang semula siling — biasanya oleh bidang lain, pada hari lain, atas kos anda.",
        ],
      },
      {
        heading: "Siapa yang membuat lubangnya",
        paragraphs: [
          "Kami tidak membuat kerja siling: tiada plaster, tiada lapisan akhir, tiada pengecatan, dan tiada pemotongan lubang pada siling siap melainkan ia sebahagian daripada pemasangan yang kami lakukan. Itu kerja kontraktor siling, dan itulah sempadan yang jujur.",
          "Apa yang kami lakukan ialah menetapkannya: di mana lubang itu, berapa besar, dan penjuru mana. Beritahu kontraktor siling anda sebelum papan dipasang, dan lubang akses menjadi sebahagian daripada kerja itu pada kos hampir tiada — bingkai dan panel dalam siling yang sudah terbuka.",
          "Dalam ubah suai, perbualan itu berlaku sekali dan menjimatkan wang sepanjang hayat bangunan. Pada siling siap, ia kerja kecil dengan sedikit kekecohan, dan masih lebih murah daripada alternatifnya kali pertama pam tersangkut.",
        ],
      },
      {
        heading: "Semasa siling terbuka",
        paragraphs: [
          "Tiga perkara wajar diperiksa dalam lawatan yang sama, kerana masuk semula kemudian ialah bahagian mahal: bahawa paip saliran mempunyai kecondongan berterusan ke pelepasannya, bahawa penebat paip utuh di tempat ia melalui rongga, dan bahawa kondensat tidak boleh menitis ke papan siling jika sambungan gagal.",
          "Dulang titisan kecil atau sambungan dikedapkan di bawah sambungan unit ialah insurans murah. Begitu juga label di dalam lubang akses dengan model unit dan tarikh — orang seterusnya yang membukanya akan berterima kasih, dan ia rekod yang sama yang mempercepatkan mana-mana pembaikan.",
          "Dan gambar rongga itu sebelum siling ditutup. Ia satu-satunya pelan tentang apa yang ada di atas, dan ia lebih bernilai daripada mana-mana lukisan pada hari sesuatu bocor.",
        ],
      },
    ],
    zh: [
      {
        heading: "面板上方到底是什么",
        paragraphs: [
          "您看得见的那部分是一块面板和一个格栅。会坏的东西全在后面：接水盘、排水泵和它的浮子开关、管路的喇叭口接头、膨胀阀、控制板、风扇电机。",
          "壁挂机只要掀开面板、拆下机壳、站上梯子，上面那些全在手边。天花机给您的，是天花板上一个 600 mm 见方的口 —— 从那个口能摸到多少吊顶里的东西，决定了一次维修怎么做。",
          "这就是为什么检修口对天花机比对任何别的机型都重要。它不是讲究 —— 它是「RM 350–550 换泵」和「换泵加修天花板」之间的差别。",
        ],
      },
      {
        heading: "尺寸和位置",
        paragraphs: [
          "机器旁边大约 45 × 45 cm 是常用的施工尺寸：够伸一只手加一支手电进去，也够把泵抽出来。天花板允许的话大一点更好；做成一块天花板块大小的铰链翻板，是最整齐的版本。",
          "装在泵和排水管出去的那一侧 —— 一般面板上会有标记，一般也是最靠近排水路线的那个角。装在对面那个角的检修口，是一个够不到「最常坏的那个东西」的检修口。",
          "还要装在一个放得下梯子的地方。装着床、柜台、楼梯或者玻璃展柜上方的检修口，只是名义上的检修口；师傅会改从天花机面板做事。",
        ],
        table: {
          head: ["天花板情况", "一次保养要做什么", "您要付什么"],
          rows: [
            ["检修口在泵那个角", "泵、接水盘、阀门都够得着", "保养价，没有别的"],
            ["没有检修口，面板能拆", "通过 600 mm 的口干活，常常是摸黑", "上门更久；有些故障要第二次"],
            ["没有检修口，面板封在天花板上", "天花板得打开", "泵 RM 350–550 加另一个行当修天花板的钱"],
            ["检修口开错了角", "泵抽不出来", "这次做一半，下次同样的问题"],
            ["检修口在床或者柜台上方", "梯子放不稳", "机器比该有的保养做得马虎"],
          ],
        },
      },
      {
        heading: "泵就是理由",
        paragraphs: [
          "天花机靠泵排水，不靠重力 —— 接水盘在排水出口下面，水得被抬上去。泵上有个浮子开关，浮子开关会卡，卡住的时候接水盘就溢进天花板。",
          "这是天花机最常见的失效，也是检修口能把它从「一场灾难」变成「二十分钟换个件」的那一个。换泵 RM 350–550；原本没有泵、新装一台是 RM 400。",
          "没有通道的话，同样的活要打开天花板、找到那个已经把楼下的卧室染出印子的漏点、再把天花板装回去 —— 通常还是另一个行当、另一天、您出钱。",
        ],
      },
      {
        heading: "洞是谁开的",
        paragraphs: [
          "我们不做天花板工程：不批灰、不打磨、不油漆，也不会在已经做好的天花板上开洞 —— 除非那是我们正在做的安装的一部分。那是天花板承包商的事，这条界线要说清楚。",
          "我们做的是「指定」：检修口放哪儿、多大、哪个角。在板上去之前告诉您的天花板承包商，这个口几乎不花什么钱就成了工程的一部分 —— 在本来就开着的天花板里加一个框和一块板。",
          "装修的时候这场对话只发生一次，省的是整栋楼一辈子的钱。已经做好的天花板上，它是一个有点脏的小活，但仍然比第一次泵卡住时的替代方案便宜。",
        ],
      },
      {
        heading: "天花板开着的时候",
        paragraphs: [
          "趁同一次进去，有三件事值得一起查，因为以后再爬进去才是贵的那部分：排水管到出水点是不是连续下坡、穿吊顶那段保温是不是完整、以及万一接头漏了冷凝水会不会滴到天花板上。",
          "机器接口下面加一个小接水盘或者把接头封严，是很便宜的保险。在检修口里面贴一张写着型号和日期的标签，同样是 —— 下一个打开它的人会感谢您，而它就是让任何维修更快的同一种记录。",
          "还有：封天花板之前把吊顶拍下来。那是上面到底有什么的唯一一张图，漏水那天它比任何图纸都值钱。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Do I really need an access hatch for a cassette?",
        answer:
          "Yes, if you ever want the pump, pan or valves reached. Without one, a repair happens through the 600 mm panel opening or through the ceiling itself — and pump failures are the commonest cassette fault.",
      },
      {
        question: "How big should the hatch be?",
        answer:
          "About 45 × 45 cm beside the unit is the usual working size. Bigger is better if the ceiling allows, and a hinged panel the size of a ceiling tile is the neatest.",
      },
      {
        question: "Where should it go?",
        answer:
          "On the side where the pump and drain leave the unit — usually the corner nearest the drain route — and somewhere a ladder can stand. A hatch above a bed or a counter is not much use.",
      },
      {
        question: "Will you cut the ceiling for me?",
        answer:
          "No — plaster, skim and painting are the ceiling contractor's trade, and there is no row for them on our price list. We specify the opening; your contractor makes it before the boards go up.",
      },
      {
        question: "What does a pump replacement cost?",
        answer:
          "RM 350–550, or RM 400 for installing a pump where there was none. With a hatch that is the whole job; without one, add a ceiling repair by another trade.",
      },
    ],
    ms: [
      {
        question: "Adakah saya benar-benar perlukan lubang akses untuk cassette?",
        answer:
          "Ya, jika anda mahu pam, dulang atau injap boleh dicapai. Tanpanya, pembaikan berlaku melalui bukaan panel 600 mm atau melalui siling itu sendiri — dan kegagalan pam ialah kerosakan cassette paling biasa.",
      },
      {
        question: "Berapa besar lubang akses itu?",
        answer:
          "Sekitar 45 × 45 cm di sebelah unit ialah saiz kerja biasa. Lebih besar lebih baik jika siling membenarkan, dan panel berengsel sebesar jubin siling paling kemas.",
      },
      {
        question: "Di mana ia patut diletakkan?",
        answer:
          "Di sisi tempat pam dan saliran keluar dari unit — biasanya penjuru terdekat laluan saliran — dan di tempat tangga boleh berdiri. Lubang di atas katil atau kaunter tidak banyak gunanya.",
      },
      {
        question: "Adakah anda akan memotong siling untuk saya?",
        answer:
          "Tidak — plaster, lapisan akhir dan pengecatan ialah bidang kontraktor siling, dan tiada baris untuknya dalam senarai harga kami. Kami menetapkan bukaannya; kontraktor anda membuatnya sebelum papan dipasang.",
      },
      {
        question: "Berapa kos penggantian pam?",
        answer:
          "RM 350–550, atau RM 400 untuk memasang pam di tempat tiada. Dengan lubang akses, itu seluruh kerja; tanpanya, tambah pembaikan siling oleh bidang lain.",
      },
    ],
    zh: [
      {
        question: "天花机真的需要检修口吗？",
        answer:
          "要，如果您希望泵、接水盘、阀门够得着。没有它，维修要么通过 600 mm 的面板口、要么直接拆天花板 —— 而泵故障正是天花机最常见的故障。",
      },
      {
        question: "检修口要多大？",
        answer:
          "机器旁边约 45 × 45 cm 是常用的施工尺寸。天花板允许就做大一点；做成一块天花板块大小的铰链翻板最整齐。",
      },
      {
        question: "应该开在哪儿？",
        answer:
          "在泵和排水管出去的那一侧 —— 一般是最靠近排水路线的那个角 —— 而且要在一个放得下梯子的地方。床或者柜台上方的检修口没什么用。",
      },
      {
        question: "你们会帮我开天花板吗？",
        answer:
          "不会 —— 批灰、打磨、油漆是天花板承包商的活，价目上没有这一行。我们指定开口的位置和尺寸；在板上去之前由您的承包商来开。",
      },
      {
        question: "换一个排水泵多少钱？",
        answer:
          "RM 350–550；原本没有泵、新装一台 RM 400。有检修口，这就是全部的活；没有，还要加另一个行当修天花板的钱。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["waterLeaking", "badSmell"],
    posts: ["ceiling-cassette-servicing", "cassette-aircond-drain-pump-failure", "drain-pump-vs-gravity-drain"],
  },
};

export default post;
