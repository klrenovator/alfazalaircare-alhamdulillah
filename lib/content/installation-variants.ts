import type { Faq } from "@/lib/content/types";
import { services } from "@/lib/content";
import { href, routes } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { priceText, publicRows, unitGroups, unitTypeLabels } from "@/lib/pricing";

/**
 * Installation variants — the sixth Wave 1 family.
 *
 * The installation page answers "what does an install cost". These answer the
 * next question a customer actually asks: *my* install is not the standard one —
 * the pipe has to run twelve metres, the wall is four metres up, the unit is
 * second-hand, the old one has to come out first. Each variant page quotes the
 * approved rows that apply and nothing else.
 *
 * Price rule, unchanged: every figure below is an approved row rendered through
 * `priceText`. A variant that has no approved row (ducted work, which is quoted
 * after a survey) says so on the page instead of inventing one.
 *
 * URL: `<installation-route>/<variant-leaf>` — `/services/installation/long-pipe-run`,
 * `/ms/servis/pemasangan/second-hand-unit`.
 */

export type InstallationVariantKey =
  | "longPipeRun"
  | "highWall"
  | "condoLedge"
  | "shoplotCassette"
  | "ductedConcealed"
  | "secondHandUnit"
  | "replacementUpgrade"
  | "relocationReinstall";

export interface InstallationVariant {
  key: InstallationVariantKey;
  slug: string;
  /** Which approved New Installation rows the page quotes. */
  installRows: "wall" | "cassette" | "both" | "none";
  /** Extra-material rows worth naming on this variant, by `service` string. */
  extras: string[];
  /** A second table from another category, when the variant needs it. */
  extraCategory?: { title: Record<Locale, string>; category: string };
  name: Record<Locale, string>;
  lead: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
  /** What changes the quoted figure, in the customer's terms. */
  drivers: Record<Locale, string[]>;
  faqs: Record<Locale, Faq[]>;
}

export const installationVariants: InstallationVariant[] = [
  {
    key: "longPipeRun",
    slug: "long-pipe-run",
    installRows: "wall",
    extras: ["Copper pipe", "Extra insulation", "Extra drain pipe", "Small PVC casing"],
    name: {
      en: "Long pipe run installation",
      ms: "Pemasangan laluan paip panjang",
      zh: "长管路安装",
    },
    lead: {
      en: "A wall-mounted split installed well beyond the standard back-to-back run — priced per metre of copper on top of the published installation row, never as a lump sum.",
      ms: "Split dinding yang dipasang jauh melebihi laluan standard belakang-ke-belakang — dikira setiap kaki tembaga di atas baris pemasangan yang diterbitkan, bukan sebagai jumlah pukal.",
      zh: "壁挂机装得远超标准背靠背距离 —— 在公布的安装价之上按铜管长度加计，不打包成一个整数。",
    },
    paragraphs: {
      en: [
        "Most quotes go wrong here, because the length is decided after the price is agreed. We measure the route on site before quoting: the wall the pipe leaves, the corners it turns, the height it has to climb, and where the outdoor unit can actually sit without breathing its own hot air. What comes back is a number in feet, and the extra rows below are the price of that number.",
        "The reason length matters beyond money is pressure. Every extra metre costs capacity, and past the manufacturer's limit the unit still runs — it just never quite reaches the room. On a long run we check the limit for that capacity in the manual, and if the route needs more than it allows, the honest options are a different outdoor position or a bigger unit, not a longer pipe.",
        "A long run also means a long way for the water to travel, and that is where the second problem usually hides. Condensate has to fall all the way to the drain by gravity, so a route that climbs a wall needs either a pump or a different exit point — and a pump is a part that can fail, not a free extra. Insulation matters just as much: every metre of bare copper in a warm ceiling void sweats, and the stain appears on someone else's ceiling months later. On the day we pressure-test the joined line before the gas goes in, run the unit at full load, and check the temperature split at both ends, because a long run that reads correctly at the indoor unit can still be starving at the far one.",
        "If you are asking for a quotation before we visit, send three photographs: the indoor wall, the outdoor position, and the outside of the building between them. Nine times out of ten the route is obvious from those, and the tenth time is why we still walk it — a route that looks clean in a photo can turn out to pass through a beam or a neighbour's ceiling void. We would rather spend twenty minutes on site than quote eight feet and bill eighteen.",
      ],
      ms: [
        "Kebanyakan sebut harga tersilap di sini, kerana panjangnya ditentukan selepas harga dipersetujui. Kami mengukur laluan di tapak sebelum menyebut: dinding tempat paip keluar, selekoh yang dilalui, ketinggian yang perlu didaki, dan tempat unit luar boleh duduk tanpa menghirup udara panasnya sendiri. Hasilnya angka dalam kaki, dan baris tambahan di bawah ialah harga angka itu.",
        "Sebab panjang penting melebihi wang ialah tekanan. Setiap meter tambahan mengurangkan kapasiti, dan melebihi had pengeluar unit masih berjalan — cuma tidak pernah cukup sejuk sampai ke bilik. Pada laluan panjang kami semak had kapasiti itu dalam buku panduan, dan jika laluan memerlukan lebih daripada hadnya, pilihan jujurnya ialah kedudukan unit luar berbeza atau unit lebih besar, bukan paip lebih panjang.",
        "Laluan panjang juga bermakna air perlu bergerak jauh, dan di situlah masalah kedua biasanya bersembunyi. Kondensat mesti jatuh sepanjang jalan ke saliran secara graviti, jadi laluan yang mendaki dinding memerlukan pam atau titik keluar lain — dan pam ialah komponen yang boleh rosak, bukan tambahan percuma. Penebat sama pentingnya: setiap meter tembaga terdedah dalam siling panas akan berpeluh, dan kesannya muncul di siling orang lain berbulan kemudian. Pada hari kerja kami uji tekanan talian yang telah disambung sebelum gas dimasukkan, jalankan unit pada beban penuh, dan semak perbezaan suhu di kedua-dua hujung — kerana laluan panjang yang betul pada bacaan unit dalam boleh jadi kekurangan di hujung yang jauh.",
        "Jika anda minta sebut harga sebelum kami datang, hantar tiga gambar: dinding dalam, kedudukan luar, dan bahagian luar bangunan di antaranya. Sembilan daripada sepuluh kali laluan sudah jelas daripada gambar itu, dan kali kesepuluh itulah sebabnya kami tetap berjalan — laluan yang nampak bersih dalam gambar boleh jadi melalui rasuk atau ruang siling jiran. Kami lebih suka luang dua puluh minit di tapak daripada menyebut lapan kaki dan mengebil lapan belas.",
      ],
      zh: [
        "报价最容易在这里出错 —— 长度往往在价格谈定之后才定。我们在现场先量路线再报：管子从哪面墙出去、转几个弯、要爬多高，以及室外机到底能放在哪、不会吃自己排的热风。量出来是英尺数，下面那几行就是这段距离的价格。",
        "长度除了多花钱，还关乎压力：每多一米就少一点冷量，超过厂方上限机器照样转，只是永远差一点才够凉。长管路我们会翻说明书查该冷量的上限；路线超了，诚实的选项是换室外机位置或者上更大匹数，不是把管接得更长。",
        "管路一长，水也要走很远，第二个问题通常就藏在这里。冷凝水必须靠重力一路落到排水点，所以沿墙往上爬的路线要么装排水泵，要么换一个出水位置 —— 而泵是会坏的零件，不是免费赠品。保温同样要命：吊顶里每一米裸铜都会结露，几个月后水渍出现在别人的天花板上。施工当天，我们在灌冷媒之前先给接好的管路打压，再满负荷开机，两端各测一次温差 —— 长管路在室内机读数正常，远端照样可能供不上。",
      ],
    },
    drivers: {
      en: [
        "Metres of copper beyond the standard run, at the approved per-foot rate for the unit's capacity",
        "Insulation, drain pipe and casing for the same distance — quoted separately, not bundled",
        "Whether the pipe can be dropped straight down a service shaft or has to climb a wall",
      ],
      ms: [
        "Kaki tembaga melebihi laluan standard, pada kadar diterbitkan setiap kaki mengikut kapasiti unit",
        "Penebat, paip saliran dan selongsong untuk jarak yang sama — disebut berasing, bukan dibundel",
        "Sama ada paip boleh jatuh terus ke dalam lubang servis atau perlu mendaki dinding",
      ],
      zh: [
        "超出标准管长的铜管，按该冷量的公布每英尺价格计",
        "同距离的保温、排水管和套管 —— 分开报，不打包",
        "管子能直接落进管道井，还是必须沿墙往上爬",
      ],
    },
    faqs: {
      en: [
        {
          question: "How far can a wall-mounted split run before it becomes a problem?",
          answer:
            "Every range publishes a maximum pipe length and a maximum elevation, and they differ by capacity. Past the limit, capacity falls and oil return becomes unreliable — the compressor keeps running long after the room is comfortable. We check the figure for your model before the quote, not after the install.",
        },
        {
          question: "Is the extra copper priced per metre or as a package?",
          answer:
            "Per foot, from the approved table, at the rate for that capacity — and it is shown on the quotation as a quantity times a rate. A lump sum hides whether you are paying for eight feet or eighteen.",
        },
        {
          question: "Can the outdoor unit go somewhere else to shorten the run?",
          answer:
            "Often, yes, and it is usually the cheaper answer. The trade-off is that a different position has to satisfy clearance, drainage and, in a condo, the building's rules. We walk both positions on site before recommending one.",
        },
      ],
      ms: [
        {
          question: "Berapa jauh split dinding boleh berjalan sebelum menjadi masalah?",
          answer:
            "Setiap julat menerbitkan panjang paip maksimum dan ketinggian maksimum, dan ia berbeza mengikut kapasiti. Melebihi had, kapasiti menurun dan pulangan minyak tidak boleh diharap — kompresor terus berjalan lama selepas bilik selesa. Kami semak angka model anda sebelum sebut harga, bukan selepas pemasangan.",
        },
        {
          question: "Tembaga tambahan dikira setiap meter atau pakej?",
          answer:
            "Setiap kaki, daripada jadual yang diluluskan, pada kadar untuk kapasiti itu — dan ia dipaparkan dalam sebut harga sebagai kuantiti darab kadar. Jumlah pukal menyembunyikan sama ada anda membayar lapan kaki atau lapan belas.",
        },
        {
          question: "Bolehkah unit luar diletakkan di tempat lain untuk memendekkan laluan?",
          answer:
            "Kerap boleh, dan biasanya itulah jawapan yang lebih murah. Tukar gantinya, kedudukan lain mesti memenuhi jarak, saliran dan, di kondominium, peraturan bangunan. Kami nilai kedua-dua kedudukan di tapak sebelum mencadangkan satu.",
        },
      ],
      zh: [
        {
          question: "壁挂机管最长能拉多远才算有问题？",
          answer:
            "每个系列都公布最大管长和最大落差，且按冷量不同。超过上限，冷量会掉、回油也变得不可靠 —— 房间已经够凉了，压缩机还在长时间跑。这个数字我们在报价前就按你的机型查，不是装完才查。",
        },
        {
          question: "加长铜管是按米算还是打包？",
          answer:
            "按英尺、按批准价目表、按该冷量的费率算，而且报价单上写成“数量 × 单价”。打包价恰恰藏住了你是付八英尺还是十八英尺。",
        },
        {
          question: "能把室外机换个位置来缩短管长吗？",
          answer:
            "常常可以，而且通常更省钱。代价是新位置要满足散热间距、排水，组屋里还要过管理处的规矩。我们会在现场把两个位置都看一遍再建议。",
        },
      ],
    },
  },
  {
    key: "highWall",
    slug: "high-wall",
    installRows: "wall",
    extras: ["Heavy-duty outdoor bracket", "Metal trunking", "Extra electrical wire"],
    name: {
      en: "High-wall and high-level installation",
      ms: "Pemasangan dinding tinggi",
      zh: "高墙高位安装",
    },
    lead: {
      en: "Indoor unit mounted high on a double-volume wall or an outdoor unit on a high bracket — the part that costs money is access, and it is quoted as materials and as time, never as a surprise.",
      ms: "Unit dalaman dipasang tinggi pada dinding siling berganda atau unit luar pada braket tinggi — yang menelan kos ialah akses, dan ia disebut sebagai bahan serta masa, bukan kejutan.",
      zh: "室内机装在挑高墙上，或室外机挂在高位支架 —— 花钱的是够不着，报价单上写成材料和工时，不是到场才加的惊吓。",
    },
    paragraphs: {
      en: [
        "Height changes the method before it changes the price. On a double-volume wall the indoor unit has to be hung from staging, the flare has to be made at height, and the drain has to fall from a point high enough that it cannot be given fall by eye. That is why we bring a second pair of hands and a taller ladder rather than a longer price list.",
        "The outdoor side is where brackets earn their place: a standard bracket at ground level is a different item from a heavy-duty bracket carrying a 3.5 HP condenser four metres up a wall, and only the second one is rated for it. On high walls we also check what the bracket is fixed into — a hollow-brick wall needs spreaders, not four long screws.",
        "Height changes the job in three practical ways. The first is access: a unit two storeys up on a blank wall needs a ladder, a scaffold or a rope-access technician, and that is a separate arrangement, not a line item we can quietly absorb. The second is the drain, because a vertical drop of six metres needs a proper trap and enough fall at the bottom, or the unit gurgles and the wall stains. The third is the electrical side — a longer cable run has to be sized for the load rather than extended with whatever was on the van. Before the work starts we photograph the proposed position, confirm what the wall is actually made of, and check whether your building or local council wants notice for external work. If a safer position exists lower down with a shorter route, we will say so, even when the higher one would bill more.",
        "Before we quote a high wall we ask what the building will allow: whether a ladder can be footed safely, whether the management permits a mobile platform or rope access, and whether the wall is render over brick, precast panel or glazing. Each answer changes the equipment and the day. If you can send a photograph taken from ground level that shows the wall, the nearest window and the outdoor position, we can usually tell you within a message whether the job is routine or needs a site visit first.",
      ],
      ms: [
        "Ketinggian mengubah kaedah sebelum mengubah harga. Pada dinding siling berganda, unit dalaman mesti digantung dari perancah, flare dibuat pada ketinggian, dan saliran mesti menurun dari titik yang cukup tinggi sehingga tidak boleh diberi kecerunan dengan mata. Sebab itu kami bawa dua orang dan tangga lebih tinggi, bukan senarai harga lebih panjang.",
        "Bahagian luar ialah tempat braket membuktikan nilainya: braket standard di paras tanah berbeza daripada braket tugas berat yang membawa kondenser 3.5 HP empat meter di dinding, dan hanya yang kedua dinilai untuknya. Pada dinding tinggi kami juga periksa apa yang dipegang braket itu — dinding bata berongga perlukan penyebar, bukan empat skru panjang.",
        "Ketinggian mengubah kerja ini dalam tiga cara praktikal. Pertama akses: unit dua tingkat tinggi di dinding kosong memerlukan tangga, perancah atau juruteknik tali, dan itu urusan berasingan, bukan baris yang kami telan diam-diam. Kedua saliran, kerana jatuhan menegak enam meter memerlukan perangkap yang betul dan cerun cukup di bawah, jika tidak unit berbunyi dan dinding berbekas. Ketiga bahagian elektrik — kabel yang lebih panjang mesti bersaiz mengikut beban, bukan disambung dengan apa sahaja yang ada dalam van. Sebelum kerja bermula kami ambil gambar kedudukan cadangan, sahkan bahan dinding sebenar, dan semak sama ada bangunan atau majlis tempatan mahu notis untuk kerja luar. Jika ada kedudukan lebih selamat dan lebih rendah dengan laluan lebih pendek, kami akan katakan, walaupun yang tinggi itu memberi bil lebih besar.",
        "Sebelum menyebut dinding tinggi kami tanya apa yang dibenarkan bangunan: sama ada tangga boleh dipijak dengan selamat, sama ada pengurusan membenarkan platform mudah alih atau akses tali, dan sama ada dinding itu lepa atas bata, panel pratuang atau kaca. Setiap jawapan mengubah peralatan dan hari kerja. Jika anda boleh hantar gambar dari paras tanah yang menunjukkan dinding, tingkap terdekat dan kedudukan unit luar, biasanya kami boleh beritahu dalam satu mesej sama ada kerja ini rutin atau perlu tinjauan tapak dahulu.",
      ],
      zh: [
        "高度先改变做法，才改变价格。挑高墙上，室内机得从脚手架上挂、喇叭口得在高处做、排水得从足够高的点往下走，不能靠目测给坡。所以我们多带一双手和一把更高的梯子，而不是一张更长的价目表。",
        "室外这一侧正是支架值钱的地方：地面上的普通支架，和四米高处扛 3.5 匹冷凝器的重型支架，不是同一样东西，只有后者是按这个重量评级的。高墙上我们还会看支架固定在什么上 —— 空心砖墙要加垫板，不是四根长螺丝。",
        "高度会从三个实际层面改变工程。第一是进场条件：两三层高的空墙要装机组，得用梯子、脚手架或绳降技师，这属于另外的安排，不是我们能悄悄吞掉的成本。第二是排水：六米的垂直落差需要正确的存水弯和底部足够的坡度，否则机器会咕噜响，墙面会留水痕。第三是电气：加长的电缆要按负载重新选线，而不是拿车上剩的线接长了事。动工前我们会拍下拟定位置、确认墙体究竟是什么结构，并查清大楼管理处或地方政府对外墙施工是否需要报备。如果往下挪一点、路线更短也更安全，我们会直说 —— 哪怕高的那个能收更多钱。",
      ],
    },
    drivers: {
      en: [
        "Which bracket the load actually needs — standard or heavy-duty, both on the approved list",
        "Whether the pipe and drain can be cased in metal trunking on the way down",
        "Extra cable when the isolator is not where the outdoor unit ended up",
      ],
      ms: [
        "Braket mana yang benar-benar diperlukan beban — standard atau tugas berat, kedua-duanya dalam senarai diluluskan",
        "Sama ada paip dan saliran boleh diselongsongkan dalam trunking logam semasa turun",
        "Kabel tambahan apabila suis pemisah tidak berada di tempat unit luar akhirnya",
      ],
      zh: [
        "这个重量到底要哪种支架 —— 普通或重型，两种都在批准清单上",
        "管子与排水下来的那段能不能走金属线槽",
        "隔离开关不在室外机落点附近时，要加的电缆",
      ],
    },
    faqs: {
      en: [
        {
          question: "Does a higher indoor unit cost more to install?",
          answer:
            "The installation row is the same; what changes is time and materials. A unit at three metres needs staging, a longer drain run with a real fall, and often a longer cable. Those are quoted on the lines that describe them, so you can see what the height actually cost.",
        },
        {
          question: "Can the outdoor unit go high on a wall bracket?",
          answer:
            "Yes, with a heavy-duty bracket rated for that weight, fixed into something that can carry it, and with enough clearance to reject heat. What we will not do is hang a large condenser on a standard bracket because it is what is in the van.",
        },
        {
          question: "How do you service a unit that high afterwards?",
          answer:
            "From a ladder with the unit's own access panels, or by lowering it if the bracket allows. We tell you at install time which of those it will be — a unit that cannot be reached for a wash is a unit that gets washed less often.",
        },
      ],
      ms: [
        {
          question: "Adakah unit dalaman yang lebih tinggi lebih mahal dipasang?",
          answer:
            "Baris pemasangannya sama; yang berubah ialah masa dan bahan. Unit pada tiga meter perlukan perancah, laluan saliran lebih panjang dengan kecerunan sebenar, dan kerap kabel lebih panjang. Semua itu disebut pada baris yang menerangkannya, jadi anda nampak apa sebenarnya kos ketinggian itu.",
        },
        {
          question: "Bolehkah unit luar diletakkan tinggi pada braket dinding?",
          answer:
            "Boleh, dengan braket tugas berat yang dinilai untuk berat itu, dipasang pada sesuatu yang mampu menanggungnya, dan dengan jarak cukup untuk membuang haba. Apa yang kami tidak buat ialah menggantung kondenser besar pada braket standard semata-mata kerana itulah yang ada dalam van.",
        },
        {
          question: "Bagaimana unit setinggi itu diservis kemudian?",
          answer:
            "Dari tangga menggunakan panel akses unit itu sendiri, atau dengan menurunkannya jika braket membenarkan. Kami beritahu semasa pemasangan yang mana satu — unit yang tidak boleh dicapai untuk cucian ialah unit yang lebih jarang dicuci.",
        },
      ],
      zh: [
        {
          question: "室内机装高一点，安装会更贵吗？",
          answer:
            "安装那一行的价格不变；变的是工时和材料。三米高的机器要脚手架、要一段真有坡度的长排水，还常常要加长电缆。这些都写在对应的行上，你能看出高度到底花在哪。",
        },
        {
          question: "室外机能挂高在墙上的支架上吗？",
          answer:
            "能，但要用按那个重量评级的重型支架、固定在扛得住的地方、并留足散热间距。我们不会因为车里只有普通支架，就把大冷凝器挂上去。",
        },
        {
          question: "装那么高，以后怎么保养？",
          answer:
            "站在梯子上用机器自带的检修板，或者支架允许的话把它放下来。装的时候我们就告诉你将来是哪一种 —— 够不到去洗的机器，注定洗得更少。",
        },
      ],
    },
  },
  {
    key: "condoLedge",
    slug: "condo-ledge",
    installRows: "wall",
    extras: ["Standard outdoor bracket", "Extra drain pipe", "Copper pipe casing"],
    name: {
      en: "Condominium ledge installation",
      ms: "Pemasangan birai kondominium",
      zh: "公寓机位安装",
    },
    lead: {
      en: "The install that is decided by the building rather than the room: one ledge per unit, a management office with rules, and a condenser that has to be lifted into place.",
      ms: "Pemasangan yang ditentukan oleh bangunan dan bukan bilik: satu birai setiap unit, pejabat pengurusan dengan peraturan, dan kondenser yang perlu diangkat ke tempatnya.",
      zh: "由大楼而不是房间决定的安装：每户一个机位、管理处的规矩、以及必须吊装就位的冷凝器。",
    },
    paragraphs: {
      en: [
        "In a condo the interesting decisions happen before a drill is unpacked: whether the ledge is big enough for the condenser the room needs, whether the drain can reach a stack, and whether the management office requires a deposit, a work permit, or a nominated time window. We ask for those in writing before the date is fixed, because a van turned away at the guardhouse is a day lost.",
        "On the ledge itself, the practical constraints are clearance and access. A condenser squeezed against a wall recirculates its own heat and runs hot all afternoon; a unit that cannot be reached without leaning over a drop gets serviced rarely. Where the ledge allows, we set the bracket so the unit can be lifted out later without scaffolding.",
        "A ledge is somebody else's design decision, and it constrains everything. The width decides whether the unit sits fully on it or hangs over the edge; the brackets then have to go into the structural slab behind the cladding rather than into the decorative panel, or they will pull out within a season. Drainage is the usual fault: many ledges have no floor trap, so the condensate needs a pump, a proper fall to the nearest stack, or a discharge point that does not drip onto the unit below — which is the complaint that starts most condo disputes. We also read the building's renovation rules before quoting, because many require a deposit, a work permit for the lift lobby and a specific bracket type, and none of that is installation. Where the managing agent wants a licensed contractor's paperwork, we say so up front instead of discovering it on the morning of the job.",
        "Two things are worth checking before you book anything. Ask the managing agent whether the ledge position assigned to your unit is fixed, and whether they require a deposit or an approved contractor list — some buildings do, and the paperwork takes longer than the installation. Then look at where the unit above drains. If its condensate lands where yours will sit, that is a conversation with the agent rather than a problem the installer can solve, and it is cheaper to have it before the brackets are drilled.",
      ],
      ms: [
        "Di kondominium, keputusan penting berlaku sebelum gerudi dibuka: sama ada birai cukup besar untuk kondenser yang diperlukan bilik, sama ada saliran boleh sampai ke paip tegak, dan sama ada pejabat pengurusan memerlukan deposit, permit kerja, atau tetingkap masa tertentu. Kami minta semua itu secara bertulis sebelum tarikh ditetapkan, kerana van yang dihalau di pondok pengawal ialah sehari yang hilang.",
        "Di birai itu sendiri, kekangan praktikalnya ialah jarak dan akses. Kondenser yang dihimpit ke dinding mengitar semula habanya sendiri dan panas sepanjang petang; unit yang tidak boleh dicapai tanpa menjenguk ke bawah jarang diservis. Di mana birai membenarkan, kami tetapkan braket supaya unit boleh diangkat keluar kemudian tanpa perancah.",
        "Birai ialah keputusan reka bentuk orang lain, dan ia mengekang segala-galanya. Lebarnya menentukan sama ada unit duduk sepenuhnya di atasnya atau tergantung di tepi; pendakap pula mesti masuk ke dalam papak struktur di sebalik pelapisan, bukan ke panel hiasan, atau ia akan tercabut dalam satu musim. Saliran ialah kerosakan biasa: banyak birai tiada lantai berlubang, jadi kondensat perlukan pam, cerun betul ke paip buangan terdekat, atau titik buangan yang tidak menitis ke unit di bawah — aduan itulah yang memulakan kebanyakan pertikaian kondo. Kami juga membaca peraturan ubah suai bangunan sebelum menyebut, kerana banyak memerlukan deposit, permit kerja untuk lobi lif dan jenis pendakap tertentu, dan itu semua bukan pemasangan. Jika agen pengurusan mahukan dokumen kontraktor berlesen, kami beritahu awal, bukan menemuinya pada pagi kerja.",
        "Dua perkara wajar disemak sebelum anda menempah apa-apa. Tanya agen pengurusan sama ada kedudukan birai yang ditetapkan untuk unit anda tetap, dan sama ada mereka mahu deposit atau senarai kontraktor diluluskan — sesetengah bangunan begitu, dan kertas kerjanya lebih lama daripada pemasangan. Kemudian lihat ke mana unit di atas menyalirkan air. Jika kondensatnya jatuh ke tempat unit anda akan duduk, itu perbualan dengan agen dan bukan masalah yang boleh diselesaikan pemasang, dan lebih murah diketahui sebelum pendakap digerudi.",
      ],
      zh: [
        "公寓里真正要紧的决定，在拆电钻之前就做完了：机位够不够放房间需要的冷凝器、排水能不能接到立管、管理处要不要押金、施工许可或指定时段。这些我们在定日子之前就要到书面答复 —— 车在保安亭被挡回去，就是丢掉一天。",
        "机位本身，实际约束是间距和够不够得着。贴着墙的冷凝器会循环自己排的热、整个下午发烫；要探出身子才够到的机器，保养次数一定少。机位允许的话，我们把支架定成以后不用搭架就能把机器抬出来的位置。",
        "机位是大楼设计时决定的，它会限制所有做法。宽度决定机组能否整个坐上去，还是有一半悬在边缘；支架则必须打进铝板后面的结构楼板，而不是锁在装饰板上，否则一个季节就会松脱。排水是最常见的毛病：很多机位没有地漏，冷凝水只能靠排水泵、靠正确的坡度引到最近的立管，或者找一个不会滴到楼下机组的出口 —— 楼下投诉往往就是从这一滴开始的。报价前我们也会先读大楼的装修规定，因为不少管理处要押金、要货运电梯的施工许可、还指定支架型式，这些都不属于安装费。管理处若要持牌承包商的文件，我们一开始就说清楚，不留到开工当天才发现。",
      ],
    },
    drivers: {
      en: [
        "Whether the building needs a permit, deposit or nominated hours — free to ask, expensive to discover",
        "Lifting the condenser to the ledge, which is a two-person job on most towers",
        "Drain routing to the nearest stack, and whether it needs a pump",
      ],
      ms: [
        "Sama ada bangunan memerlukan permit, deposit atau waktu tertentu — percuma untuk bertanya, mahal untuk dijumpai kemudian",
        "Mengangkat kondenser ke birai, kerja dua orang pada kebanyakan menara",
        "Laluan saliran ke paip tegak terdekat, dan sama ada ia memerlukan pam",
      ],
      zh: [
        "大楼要不要许可、押金或指定时段 —— 问一句不花钱，事后发现很贵",
        "把冷凝器抬上机位，多数楼里是两个人的活",
        "排水接到最近的立管，以及是否需要加泵",
      ],
    },
    faqs: {
      en: [
        {
          question: "Do you handle the management office paperwork?",
          answer:
            "We do the part that is ours: the method statement, the insurance certificate and the technician names, so the office has what it asks for. The form itself is usually signed by the owner or tenant, and we tell you which documents to request at booking rather than on the morning.",
        },
        {
          question: "What if the ledge is too small for the unit the room needs?",
          answer:
            "Then the honest answer is a different unit or a different position, not a condenser hanging over the edge. Ledge size is one of the things we check before recommending a capacity — it is cheaper to change the plan than to argue with a JMB afterwards.",
        },
        {
          question: "Can the drain go into the balcony floor trap?",
          answer:
            "Sometimes, and only where the building allows it. A drain into a trap that blocks is a leak into the unit below, so where the route is long or shared we prefer a proper stack connection or a small pump with a float switch.",
        },
      ],
      ms: [
        {
          question: "Adakah anda menguruskan dokumen pejabat pengurusan?",
          answer:
            "Kami buat bahagian kami: penyataan kaedah, sijil insurans dan nama juruteknik, supaya pejabat mendapat apa yang diminta. Borangnya biasanya ditandatangani pemilik atau penyewa, dan kami beritahu dokumen mana perlu diminta semasa tempahan, bukan pada pagi itu.",
        },
        {
          question: "Bagaimana jika birai terlalu kecil untuk unit yang diperlukan bilik?",
          answer:
            "Maka jawapan jujurnya ialah unit lain atau kedudukan lain, bukan kondenser tergantung di tepi birai. Saiz birai ialah antara perkara yang kami semak sebelum mencadangkan kapasiti — lebih murah mengubah pelan daripada berbalah dengan JMB kemudian.",
        },
        {
          question: "Bolehkah saliran masuk ke lubang lantai balkoni?",
          answer:
            "Kadangkala, dan hanya di tempat bangunan membenarkannya. Saliran ke lubang yang tersumbat ialah kebocoran ke unit di bawah, jadi di mana laluannya panjang atau dikongsi kami lebih suka sambungan paip tegak yang betul atau pam kecil dengan suis pelampung.",
        },
      ],
      zh: [
        {
          question: "管理处的文件你们办吗？",
          answer:
            "属于我们的部分我们办：施工方案、保险证明、技师名单，管理处要什么就给什么。表格通常还是业主或租客签，但需要哪些文件，我们在预约时就告诉你，不是当天早上。",
        },
        {
          question: "机位放不下房间需要的机器怎么办？",
          answer:
            "那就诚实地说：换机型或换位置，而不是让冷凝器悬在机位边上。机位尺寸是我们在建议冷量之前就看的条件之一 —— 改方案比事后跟 JMB 争便宜。",
        },
        {
          question: "排水能接到阳台地漏吗？",
          answer:
            "有些可以，而且只在大楼允许的地方。接进会堵的地漏，就是漏到楼下那户；路线长或共用时，我们更愿意接正规立管，或者装一台带浮子开关的小泵。",
        },
      ],
    },
  },
  {
    key: "shoplotCassette",
    slug: "shoplot-cassette",
    installRows: "cassette",
    extras: ["Heavy-duty outdoor bracket", "Extra drain pipe", "Metal trunking"],
    name: {
      en: "Shoplot cassette installation",
      ms: "Pemasangan cassette kedai",
      zh: "店铺卡式机安装",
    },
    lead: {
      en: "A cassette into a shop-lot ceiling: the ceiling grid, the drain pump and the trading hours decide the job as much as the machine does.",
      ms: "Cassette ke siling kedai: grid siling, pam saliran dan waktu perniagaan menentukan kerja sama seperti mesinnya.",
      zh: "把卡式机装进店铺吊顶：天花网格、排水泵和营业时间，跟机器本身一样决定这趟活。",
    },
    paragraphs: {
      en: [
        "Shop-lot ceilings are rarely built for a cassette. The opening has to be square and large enough to lift the unit out for service; the void above has to carry the weight and leave room for the drain to fall; and the four-way louvre needs clearance so it is not blowing into a light box or a beam. We mark the opening before cutting, and we cut once.",
        "Because a shop-lot cannot close for a week, the work is sequenced around trading: the ceiling and the bracket go in first, the unit and the gas on a second visit, and the commissioning done with the shutters down. If the ceiling already has a pump serving another unit, we test it before adding to it — a shared drain that is nearly blocked fails on the busiest day.",
        "In a shop lot the ceiling is doing three jobs at once: it hides the services, it carries the lights, and now it has to hold a cassette that weighs more than the tiles were ever asked to. The unit hangs from threaded rods anchored into the slab, never from the grid, and the opening has to be cut square with enough clearance around the flare connections for a spanner. Layout decides comfort: a cassette placed against one wall blows straight down one aisle and leaves the counter warm, so we set the position from the seating or shelving plan rather than the middle of the room. Condensate is pumped, because a shop lot's ceiling void rarely gives a gravity fall, and the pump's discharge has to reach a legal point — not the five-foot way. Trading hours matter too, and we will work nights or before opening where the shutters cannot come down mid-service.",
        "What helps most before the visit is your ceiling plan, the shutter times, and an honest answer on whether the shop can trade during the work. A cassette install in an empty lot is a morning; in a lot with stock, staff and a queue at the counter it is a different job, done in stages with sheets down and the unit commissioned after closing. Tell us which one we are walking into and the quote will reflect it rather than discovering it at 11 a.m. on a Saturday.",
      ],
      ms: [
        "Siling kedai jarang dibina untuk cassette. Bukaan mesti segi empat dan cukup besar untuk mengangkat unit keluar bagi servis; ruang di atas mesti menanggung berat dan memberi ruang untuk saliran menurun; dan louvre empat hala perlu jarak supaya tidak meniup ke kotak lampu atau rasuk. Kami tandakan bukaan sebelum memotong, dan memotong sekali.",
        "Kerana kedai tidak boleh tutup seminggu, kerja disusun mengikut waktu perniagaan: siling dan braket masuk dahulu, unit dan gas pada lawatan kedua, dan pentauliahan dibuat semasa pintu ditutup. Jika siling sudah mempunyai pam yang melayani unit lain, kami uji dahulu sebelum menambah — saliran kongsi yang hampir tersumbat gagal pada hari paling sibuk.",
        "Di kedai, siling memikul tiga tugas serentak: menyembunyikan servis, membawa lampu, dan kini menampung kaset yang lebih berat daripada yang pernah diminta daripada papan siling. Unit digantung pada rod berulir yang ditambat ke papak, tidak pernah pada grid, dan bukaan mesti dipotong segi empat dengan ruang cukup di sekeliling sambungan fler untuk sepana. Susun atur menentukan keselesaan: kaset yang diletakkan rapat ke satu dinding meniup terus ke satu lorong dan meninggalkan kaunter panas, jadi kami tetapkan kedudukan daripada pelan tempat duduk atau rak, bukan tengah bilik. Kondensat dipam, kerana ruang siling kedai jarang memberi jatuhan graviti, dan buangan pam mesti sampai ke titik yang sah — bukan lima kaki. Waktu perniagaan juga penting, dan kami akan bekerja malam atau sebelum buka jika pengatup tidak boleh ditutup separuh servis.",
        "Yang paling membantu sebelum tinjauan ialah pelan siling anda, waktu pengatup, dan jawapan jujur sama ada kedai boleh beroperasi semasa kerja. Pemasangan kaset di lot kosong ialah kerja satu pagi; di lot yang penuh stok, pekerja dan barisan di kaunter ia kerja lain, dibuat peringkat dengan kain penutup dan unit dimulakan selepas tutup. Beritahu kami yang mana satu, dan sebut harga akan menurutinya, bukan menemuinya pada pukul sebelas pagi Sabtu.",
      ],
      zh: [
        "店铺天花板很少是按卡式机做的。开口要方、要大得能把机器整个抬出来保养；上面的空腔要能承重、还要留出排水的坡度空间；四向出风要留间距，别对着灯箱或横梁吹。我们划线在前、只切一次。",
        "店铺不可能停业一周，所以工期按营业时间排：天花和支架先进场，机器和雪种第二趟，调试在拉闸后做。如果天花上已经有泵在服务别的机器，我们先测再加 —— 一条快堵的共用排水，一定在最忙那天出问题。",
        "店铺的天花板同时在做三件事：藏管线、挂灯，现在还得多吊一台比石膏板原本设计更重的天花机。机组必须用螺纹杆吊在楼板上，绝不能吊在龙骨格栅上；开孔要方正，四边还要留出够扳手拧喇叭口接头的空间。布局决定舒适度：靠着一面墙装，风就直直吹一条走道，柜台那头始终是热的 —— 所以位置是从座位图或货架图推出来的，不是房间正中。店铺吊顶里几乎没有重力落差，冷凝水只能泵送，而泵的排水必须接到合法点位，不是五脚基。营业时间同样要算：卷门不能拉到一半做服务，我们就安排在夜间或开门前施工。",
      ],
    },
    drivers: {
      en: [
        "Ceiling work: opening, frame and any make-good around it",
        "The outdoor position and bracket, which on a shop-lot is often above a back lane",
        "Whether the condensate needs its own pump, and whether the existing one can take another unit",
      ],
      ms: [
        "Kerja siling: bukaan, rangka dan pemulihan di sekelilingnya",
        "Kedudukan dan braket unit luar, yang pada kedai kerap di atas lorong belakang",
        "Sama ada kondensat memerlukan pam sendiri, dan sama ada pam sedia ada mampu menerima unit lain",
      ],
      zh: [
        "天花工程：开口、框架，以及周边的收口修补",
        "室外机位置与支架 —— 店铺常在后面巷子上方",
        "冷凝水要不要单独加泵，现有那台还能不能再接一台",
      ],
    },
    faqs: {
      en: [
        {
          question: "Does a cassette always need a drain pump?",
          answer:
            "Not always — a cassette can drain by gravity if the ceiling void allows a continuous fall to a stack. In a shop-lot it often does not, which is why a pump with a float switch is standard here. We test the float before we hand the ceiling back.",
        },
        {
          question: "Can you install without closing the shop?",
          answer:
            "Yes, by sequencing: the noisy ceiling work happens before opening, the unit goes in on a second visit, and commissioning happens with the shutters down. What we cannot do quietly is core-drill a wall, so that gets its own slot.",
        },
        {
          question: "The ceiling grid is old — do you replace it?",
          answer:
            "We make good what the installation disturbs and no more, and we tell you beforehand if the grid will not carry the unit or the opening. Replacing a whole ceiling is a renovation, not an installation, and it is quoted by someone else.",
        },
      ],
      ms: [
        {
          question: "Adakah cassette sentiasa memerlukan pam saliran?",
          answer:
            "Tidak selalu — cassette boleh mengalir secara graviti jika ruang siling membenarkan kecerunan berterusan ke paip tegak. Di kedai, selalunya tidak, sebab itu pam dengan suis pelampung menjadi standard di sini. Kami uji pelampung sebelum menyerahkan siling.",
        },
        {
          question: "Bolehkah anda memasang tanpa menutup kedai?",
          answer:
            "Boleh, dengan penyusunan: kerja siling yang bising dibuat sebelum buka, unit masuk pada lawatan kedua, dan pentauliahan semasa pintu ditutup. Yang tidak boleh dibuat senyap ialah menggerudi teras dinding, jadi ia mendapat slot sendiri.",
        },
        {
          question: "Grid siling sudah lama — adakah anda menggantikannya?",
          answer:
            "Kami memulihkan apa yang terganggu oleh pemasangan dan tidak lebih, dan kami beritahu lebih awal jika grid tidak mampu menanggung unit atau bukaan. Mengganti seluruh siling ialah pengubahsuaian, bukan pemasangan, dan ia disebut oleh pihak lain.",
        },
      ],
      zh: [
        {
          question: "卡式机一定要装排水泵吗？",
          answer:
            "不一定 —— 天花空腔够高、能一路下坡接到立管，就可以重力排水。店铺里通常做不到，所以带浮子开关的泵在这里是标准做法。交回天花之前，我们会测一遍浮子。",
        },
        {
          question: "能不关店安装吗？",
          answer:
            "能，靠排期：吵的天花活开市前做，机器第二趟进，调试在拉闸后。安静不了的只有墙体开孔，那个单独排时段。",
        },
        {
          question: "旧天花网格你们会换掉吗？",
          answer:
            "我们只修复施工动到的部分，不多做；如果网格承不住机器或开口，我们会提前说。整片换天花属于装修，不是安装，那要另找人报价。",
        },
      ],
    },
  },
  {
    key: "ductedConcealed",
    slug: "ducted-concealed",
    installRows: "none",
    extras: ["Extra insulation", "Metal trunking", "Extra electrical wire"],
    name: {
      en: "Ducted and concealed installation",
      ms: "Pemasangan bersalur dan tersorok",
      zh: "风管机与暗装",
    },
    lead: {
      en: "Ducted and concealed work is surveyed and quoted per project — there is no approved per-unit row, and pretending otherwise would be the first number we had to correct.",
      ms: "Kerja bersalur dan tersorok disurvei dan disebut mengikut projek — tiada baris setiap unit yang diluluskan, dan berpura-pura sebaliknya ialah angka pertama yang terpaksa kami betulkan.",
      zh: "风管与暗装要做勘察、按项目报价 —— 价目表上没有按台的批准行，硬套一个数字，就是事后第一个要改的。",
    },
    paragraphs: {
      en: [
        "Concealed work is a design job: duct size and route, static pressure, return air path, access panels and the drain fall all have to be settled on paper before a ceiling is closed. We survey the void, measure the run, and quote against a drawing — which is why this page shows no per-unit figure and the other seven variants do.",
        "What we will commit to in writing is the parts that are standard: the insulation, the trunking, the cable, and the labour rate for the days on site. What cannot be fixed until the survey is the number of days, because that is decided by how many corners the duct has to turn and whether the ceiling comes down or goes back.",
        "A concealed system is designed rather than installed, which is why it is the one entry here with no published per-unit row. The void has to be deep enough for the unit and its drain, the return has to be large enough that the fan is not strangled, and the ducts have to be sized and routed before anyone cuts a hole — a duct that turns three times in a tight ceiling loses more pressure than a longer straight one. Access panels are part of the design, not an afterthought: every coil, drain trap and drain pump has to be reachable by hand, because the alternative is a ceiling that comes down for a routine chemical wash. On existing offices we usually find the void already full of cabling and sprinkler pipe, and then the honest conversation is about a partial ceiling removal and reinstatement, quoted as its own line.",
        "We do not quote a concealed system from a photograph, and any contractor who does is guessing. The survey measures the void depth at three points, the return opening, the distance to the nearest external wall, and where the drain can legally reach; we also look for the sprinkler and cabling runs that decide whether the route is possible at all. It takes about an hour for a small office, and it is the reason the quotation can say what will be opened and what will be made good.",
      ],
      ms: [
        "Kerja tersorok ialah kerja reka bentuk: saiz dan laluan salur, tekanan statik, laluan udara balik, panel akses dan kecerunan saliran semuanya mesti diselesaikan di atas kertas sebelum siling ditutup. Kami survei ruang, ukur laluan, dan menyebut berdasarkan lukisan — sebab itu halaman ini tidak menunjukkan angka setiap unit manakala tujuh varian lain menunjukkannya.",
        "Apa yang kami komit secara bertulis ialah bahagian standard: penebat, trunking, kabel, dan kadar buruh untuk hari di tapak. Yang tidak boleh ditetapkan sebelum survei ialah bilangan hari, kerana ia ditentukan oleh berapa banyak selekoh yang perlu dilalui salur dan sama ada siling perlu diturunkan atau dikembalikan.",
        "Sistem tersembunyi direka, bukan sekadar dipasang, dan itulah sebabnya ia satu-satunya di sini tanpa baris setiap unit yang diterbitkan. Ruang siling mesti cukup dalam untuk unit dan salirannya, laluan balik mesti cukup besar supaya kipas tidak tercekik, dan duct mesti bersaiz serta dihalakan sebelum sesiapa menebuk lubang — duct yang berbelok tiga kali dalam siling sempit lebih banyak kehilangan tekanan daripada duct lurus yang lebih panjang. Panel akses ialah sebahagian reka bentuk, bukan tambahan kemudian: setiap gegelung, perangkap saliran dan pam saliran mesti boleh dicapai dengan tangan, kerana alternatifnya ialah siling yang perlu dibuka untuk cuci kimia biasa. Di pejabat sedia ada kami biasanya dapati ruang itu sudah penuh kabel dan paip pemercik, dan perbualan jujurnya ialah tentang buka dan pulihkan sebahagian siling, disebut sebagai baris sendiri.",
        "Kami tidak menyebut sistem tersembunyi daripada gambar, dan mana-mana kontraktor yang berbuat begitu sedang meneka. Tinjauan mengukur kedalaman ruang siling pada tiga titik, bukaan balik, jarak ke dinding luar terdekat, dan ke mana saliran boleh sampai secara sah; kami juga mencari laluan pemercik dan kabel yang menentukan sama ada laluan itu boleh dibuat. Ia mengambil lebih kurang sejam untuk pejabat kecil, dan itulah sebabnya sebut harga boleh menyatakan apa yang akan dibuka dan apa yang akan dipulihkan.",
      ],
      zh: [
        "暗装是设计活：风管尺寸和走向、静压、回风路径、检修口、排水坡度，全都要在天花封上之前定在图纸上。我们会勘察空腔、量路线、照图报价 —— 这也是为什么这一页没有按台数字，而另外七个变体有。",
        "我们能书面承诺的是标准部分：保温、线槽、电缆，以及现场每天的工费。勘察之前定不下来的是天数，因为那取决于风管要转几个弯、天花要拆还是要复原。",
        "隐藏式系统是“设计”出来的，不是“装”出来的 —— 所以它是这里唯一没有按台公布价目的类型。吊顶要够深，容得下机组和排水；回风要够大，不然风机会被憋住；风管必须在开任何孔之前就定好尺寸和走向 —— 在狭窄吊顶里拐三次弯的风管，比一条更长但更直的风管损失还大。检修口属于设计的一部分，不是事后补的：每一个盘管、存水弯和排水泵都要伸手够得到，否则一次例行化学清洗就得把天花板拆下来。旧办公室里我们多半会发现吊顶已经被线管和消防管塞满，那时诚实的谈法就是局部拆顶再复原，并且单独列成一行报价。",
      ],
    },
    drivers: {
      en: [
        "The survey, which decides the number of days rather than a per-unit rate",
        "Duct length and the number of turns — static pressure is what the machine has to overcome",
        "Access panels: where they go decides whether the next service is a morning or a ceiling removal",
      ],
      ms: [
        "Survei, yang menentukan bilangan hari dan bukan kadar setiap unit",
        "Panjang salur dan bilangan selekoh — tekanan statik itulah yang perlu diatasi mesin",
        "Panel akses: tempatnya menentukan sama ada servis seterusnya satu pagi atau pembongkaran siling",
      ],
      zh: [
        "勘察决定的是天数，不是每台的费率",
        "风管长度和转弯数量 —— 机器要克服的正是静压",
        "检修口位置决定下一次保养是一个上午，还是拆一次天花",
      ],
    },
    faqs: {
      en: [
        {
          question: "Why is there no price on this page?",
          answer:
            "Because ducted work is designed per site: two rooms with the same floor area can need different duct lengths, different static pressure and a different number of access panels. We quote after a survey, in writing, with the duct route drawn — a per-unit figure here would be a number we would have to change.",
        },
        {
          question: "Can a concealed unit be serviced without opening the ceiling?",
          answer:
            "That is exactly what the access panels are for, and they are part of the design rather than an extra. A concealed installation without reachable panels is a ceiling that comes down every time the coil needs cleaning.",
        },
        {
          question: "Do you install into an existing ceiling?",
          answer:
            "Yes, where the void has room and the route can be run without cutting structural members. On older offices that usually means a partial ceiling removal and reinstatement, which is priced as its own line rather than folded into the installation.",
        },
      ],
      ms: [
        {
          question: "Kenapa tiada harga pada halaman ini?",
          answer:
            "Kerana kerja bersalur direka mengikut tapak: dua bilik dengan luas lantai sama boleh memerlukan panjang salur berbeza, tekanan statik berbeza dan bilangan panel akses berbeza. Kami menyebut selepas survei, secara bertulis, dengan laluan salur dilukis — angka setiap unit di sini ialah angka yang terpaksa kami ubah.",
        },
        {
          question: "Bolehkah unit tersorok diservis tanpa membuka siling?",
          answer:
            "Itulah tujuan panel akses, dan ia sebahagian daripada reka bentuk, bukan tambahan. Pemasangan tersorok tanpa panel yang boleh dicapai bermakna siling diturunkan setiap kali gegelung perlu dicuci.",
        },
        {
          question: "Adakah anda memasang ke siling sedia ada?",
          answer:
            "Ya, jika ruang mencukupi dan laluan boleh dijalankan tanpa memotong anggota struktur. Di pejabat lama, itu biasanya bermakna pembongkaran separa siling dan pemulihannya, yang disebut sebagai baris sendiri dan bukan dimasukkan ke dalam pemasangan.",
        },
      ],
      zh: [
        {
          question: "这一页为什么没有价格？",
          answer:
            "因为风管活是按现场设计的：两间面积相同的房间，可能需要不同长度的风管、不同的静压、不同数量的检修口。我们勘察之后书面报价，附上风管走向图 —— 这里硬写一个按台的数字，事后就得改。",
        },
        {
          question: "暗装机不拆天花能保养吗？",
          answer:
            "检修口就是为这个留的，它属于设计的一部分，不是附加项。暗装却没有够得到的检修口，等于每次洗盘管都要拆一次天花。",
        },
        {
          question: "能装进现有的天花里吗？",
          answer:
            "空腔够、路线不切结构件的话可以。老办公室里通常意味着局部拆天花再复原，这部分单独列一行，不折进安装价里。",
        },
      ],
    },
  },
  {
    key: "secondHandUnit",
    slug: "second-hand-unit",
    installRows: "both",
    extras: ["Extra insulation", "Extra drain pipe", "Standard outdoor bracket"],
    extraCategory: {
      title: {
        en: "Dismantling the unit you are replacing",
        ms: "Membongkar unit yang diganti",
        zh: "拆掉旧机",
      },
      category: "Dismantling",
    },
    name: {
      en: "Second-hand unit installation",
      ms: "Pemasangan unit terpakai",
      zh: "二手机安装",
    },
    lead: {
      en: "A unit bought second-hand or moved from another house still needs a proper install — and a pressure test first, because its history came with it.",
      ms: "Unit yang dibeli terpakai atau dipindahkan dari rumah lain tetap memerlukan pemasangan yang betul — dan ujian tekanan dahulu, kerana sejarahnya datang bersamanya.",
      zh: "二手买来、或从旧房子搬来的机器，一样要按规矩装 —— 而且要先打压，因为它带着自己的历史。",
    },
    paragraphs: {
      en: [
        "Second-hand units are common in the Klang Valley and they are not a bad buy: the hardware is usually fine, and what kills them is the move. A flare that was undone and remade without a torque wrench, a pipe cut short and joined with a coupling, a gas charge that was never weighed — three faults that all look like a bad compressor six months later.",
        "So our sequence is fixed: pressure-test the indoor and outdoor units before anything is hung, flush if the history is unknown, then install to the same standard as new — torque, vacuum held, drain with fall. We tell you before we start if the test fails, and we do not install a leaking unit to keep a booking.",
        "A used unit is not a cheaper installation; it is the same installation plus a set of unknowns. The first question is the refrigerant: an older R22 machine cannot share lines with an R32 or R410A system, and the two oils do not mix, so a reused pipe run can quietly destroy a compressor that was healthy when it left the previous flat. The second is the pipe itself, which is often the reason the unit was cheap — a line that has held pressure for ten years outdoors may not hold it after being cut and re-flared. So the honest sequence is a pressure test before anything is mounted, a flush if the old gas differs, and a new flare and torque at both ends. If the test fails, you are paying for new copper on top of a unit you already bought, and it is better to know that before the brackets go up.",
        "If you have not bought the unit yet, three questions will save you money: what refrigerant it uses, how old the compressor is, and whether it was still running when it came out. A machine that was working in the seller's flat is worth more than one that has been in a store room for two years, and a model whose gas is no longer sold in Malaysia is a future problem even when it is free today. Send us the model plate photograph and we will tell you what fitting it honestly involves.",
      ],
      ms: [
        "Unit terpakai biasa di Lembah Klang dan bukan pembelian yang buruk: perkakasannya biasanya elok, dan yang membunuhnya ialah perpindahan. Flare yang dibuka dan dibuat semula tanpa kunci tork, paip dipotong pendek dan disambung dengan gandingan, cas gas yang tidak pernah ditimbang — tiga kerosakan yang kelihatan seperti kompresor rosak enam bulan kemudian.",
        "Jadi urutan kami tetap: uji tekanan unit dalaman dan luaran sebelum apa-apa digantung, bilas jika sejarahnya tidak diketahui, kemudian pasang pada standard yang sama seperti baharu — tork, vakum ditahan, saliran berkecerunan. Kami beritahu sebelum bermula jika ujian gagal, dan kami tidak memasang unit yang bocor semata-mata untuk mengekalkan tempahan.",
        "Unit terpakai bukan pemasangan lebih murah; ia pemasangan yang sama ditambah satu set tanda tanya. Soalan pertama ialah bahan pendingin: mesin R22 lama tidak boleh berkongsi talian dengan sistem R32 atau R410A, dan kedua-dua minyak tidak bercampur, jadi talian paip yang diguna semula boleh merosakkan kompresor yang sihat semasa ia keluar dari rumah lama. Kedua ialah paip itu sendiri, yang kerap menjadi sebab unit dijual murah — talian yang menahan tekanan sepuluh tahun di luar mungkin tidak menahannya selepas dipotong dan difler semula. Jadi urutan jujurnya ialah ujian tekanan sebelum apa-apa digantung, pembilasan jika gas lama berbeza, dan fler serta tork baharu di kedua-dua hujung. Jika ujian gagal, anda membayar tembaga baharu di atas unit yang sudah dibeli, dan lebih baik tahu sebelum pendakap dipasang.",
        "Jika anda belum membeli unit itu, tiga soalan akan menjimatkan wang: bahan pendingin apa yang digunakan, berapa usia kompresornya, dan sama ada ia masih berjalan semasa ditanggalkan. Mesin yang berfungsi di rumah penjual lebih bernilai daripada yang tersimpan dua tahun di bilik stor, dan model yang gasnya tidak lagi dijual di Malaysia ialah masalah masa depan walaupun hari ini percuma. Hantar gambar plat model dan kami beritahu apa yang diperlukan untuk memasangnya dengan jujur.",
      ],
      zh: [
        "二手在巴生谷很常见，也不是坏买卖：硬件通常还好，要命的是搬这一趟。喇叭口拆开又装回去却没上扭矩、管子截短用接头接、雪种从没称过 —— 三个毛病，半年后看起来都像压缩机坏了。",
        "所以我们的顺序是固定的：挂上去之前先给室内机和室外机打压，来路不明的先冲洗，然后按新机的标准装 —— 上扭矩、守住真空、排水有坡。测试不过我们开工前就说，不会为了保住一单去装一台漏的机器。",
        "二手机不是“便宜的安装”，而是同样的安装加上一堆未知。第一个问题是冷媒：老 R22 机器不能跟 R32 或 R410A 系统共用管路，两种油也不相容 —— 沿用旧管，可能悄悄毁掉一台拆下来时还健康的压缩机。第二个是管子本身，往往正是它便宜的原因：在户外顶了十年压力的铜管，切开重新扩口之后未必还顶得住。所以诚实的顺序是：上墙之前先打压，冷媒不同就先冲洗，两头都换新喇叭口并按扭矩锁紧。要是打压不过，你就是在一台已经买下的机器上再付一套新铜管的钱 —— 这件事最好在支架打上去之前就知道。",
      ],
    },
    drivers: {
      en: [
        "The pressure test and flush, which are the difference between a bargain and a repeat visit",
        "Whether the old unit has to be dismantled and taken away first — its own approved row",
        "Pipe and bracket, because a moved unit rarely arrives with either in reusable condition",
      ],
      ms: [
        "Ujian tekanan dan bilasan, yang membezakan antara murah dan lawatan berulang",
        "Sama ada unit lama perlu dibongkar dan dibawa pergi dahulu — barisnya sendiri yang diluluskan",
        "Paip dan braket, kerana unit yang dipindahkan jarang tiba dengan kedua-duanya dalam keadaan boleh guna",
      ],
      zh: [
        "打压和冲洗 —— 便宜和回头再来的区别就在这里",
        "旧机要不要先拆走 —— 它有自己一行的批准价",
        "管和支架：搬过来的机器，这两样很少还能用",
      ],
    },
    faqs: {
      en: [
        {
          question: "Will you install a unit I bought from a neighbour?",
          answer:
            "Yes, with a pressure test first and a flush if the history is unknown. If the test fails we tell you before we hang it, and the honest options are a repair quote or not installing it — we would rather lose the job than install a leak.",
        },
        {
          question: "The gas was supposedly just topped up — does that matter?",
          answer:
            "It tells us to look for a leak rather than a shortage. A system that needed gas recently and is being moved is the one to pressure-test twice: once before the move, once after the pipework is remade.",
        },
        {
          question: "Is a second-hand install cheaper than a new one?",
          answer:
            "The installation row is the same — the machine does not change what the work costs. What differs is that a second-hand unit usually adds a pressure test and often a pipe replacement, so the total is not automatically the bargain the unit price suggested.",
        },
      ],
      ms: [
        {
          question: "Adakah anda memasang unit yang saya beli daripada jiran?",
          answer:
            "Ya, dengan ujian tekanan dahulu dan bilasan jika sejarahnya tidak diketahui. Jika ujian gagal kami beritahu sebelum menggantungnya, dan pilihan jujurnya ialah sebut harga pembaikan atau tidak memasangnya — kami lebih rela kehilangan kerja daripada memasang kebocoran.",
        },
        {
          question: "Gas kononnya baru ditambah — adakah itu penting?",
          answer:
            "Itu memberitahu kami untuk mencari kebocoran dan bukan kekurangan. Sistem yang baru memerlukan gas dan sedang dipindahkan ialah yang perlu diuji tekanan dua kali: sekali sebelum berpindah, sekali selepas paip dibuat semula.",
        },
        {
          question: "Adakah pemasangan terpakai lebih murah daripada baharu?",
          answer:
            "Baris pemasangannya sama — mesin tidak mengubah kos kerja. Yang berbeza ialah unit terpakai biasanya menambah ujian tekanan dan kerap penggantian paip, jadi jumlahnya tidak automatik menjadi murah seperti harga unitnya.",
        },
      ],
      zh: [
        {
          question: "跟邻居买的机器你们装吗？",
          answer:
            "装，但先打压，来路不明的先冲洗。测试不过，我们在挂上去之前就告诉你，诚实的选项是报修或者不装 —— 宁可丢这一单，也不装一台漏的。",
        },
        {
          question: "卖家说刚补过雪种，这有关系吗？",
          answer:
            "这意味着要找漏，而不是找“不够”。刚补过雪种又要搬的机器，要打两次压：搬之前一次，管路重做之后再一次。",
        },
        {
          question: "二手机安装会比新机便宜吗？",
          answer:
            "安装那一行是一样的 —— 机器不改变这活的成本。不同的是二手机通常多一次打压、常常还要换管，所以总价不一定像机器价看起来那么划算。",
        },
      ],
    },
  },
  {
    key: "replacementUpgrade",
    slug: "replacement-upgrade",
    installRows: "both",
    extras: ["Standard outdoor bracket", "Extra electrical wire", "Metal trunking"],
    extraCategory: {
      title: { en: "Dismantling the old unit", ms: "Membongkar unit lama", zh: "拆掉旧机" },
      category: "Dismantling",
    },
    name: {
      en: "Replacement and upgrade installation",
      ms: "Pemasangan gantian dan naik taraf",
      zh: "换机与升级安装",
    },
    lead: {
      en: "Out with the old unit, in with the new: the dismantle is its own approved row, and the upgrade question is whether the existing pipe can carry the bigger machine.",
      ms: "Unit lama keluar, yang baharu masuk: pembongkaran ialah baris diluluskan tersendiri, dan soalan naik tarafnya ialah sama ada paip sedia ada mampu membawa mesin lebih besar.",
      zh: "旧机拆走、新机上墙：拆机是单独一行的批准价 —— 而升级要问的是，原来那套管扛不扛得住更大的机器。",
    },
    paragraphs: {
      en: [
        "An upgrade is not just a swap. Moving from 1.0 HP to 1.5 HP changes the pipe size the manufacturer expects, the electrical load at the isolator, and sometimes the bracket. If the existing line is one size small, the new unit runs with a restriction it will never tell you about — until the compressor starts working harder than it should in year two.",
        "The dismantle is priced on its own row because it is its own job: gas recovery where the old unit still holds charge, disconnection, and removal. On a like-for-like replacement the existing pipe can often be reused after a flush and a pressure test; on a capacity jump we quote new pipe, and we say which of the two you are getting.",
        "Replacing a unit is two jobs on the same wall, and the quotation should show both. The dismantle row is separate from the installation row, because the old machine has to be pumped down or recovered, its gas disposed of properly, and the brackets and casing removed before anything new goes up — and that takes time the installation price does not include. Then there is the question of what can be reused. Pipe is reusable only if it matches the new refrigerant and passes a pressure test; the bracket only if the new outdoor unit's feet line up and the wall behind it is still sound; the electrical isolator only if it is rated for the new load. Where the old opening is bigger than the new indoor unit, patching the wall is plastering work, not air-conditioning, and we say which trade owns it. On a straight swap we aim to finish in a day.",
        "The old unit goes with us, but its disposal is a separate arrangement and we say so rather than bury it in the installation price. Where the new unit is a different capacity, the indoor opening, the bracket spacing and the isolator rating may all change, and that is why we ask for the old model number when you enquire — the answer decides whether this is a swap or a small rebuild. Nothing on the wall is opened before the replacement is on site and checked against the quotation.",
      ],
      ms: [
        "Naik taraf bukan sekadar tukar. Berpindah dari 1.0 HP ke 1.5 HP mengubah saiz paip yang dijangka pengeluar, beban elektrik pada suis pemisah, dan kadangkala braket. Jika talian sedia ada satu saiz lebih kecil, unit baharu berjalan dengan sekatan yang tidak pernah diberitahunya — sehingga kompresor mula bekerja lebih keras pada tahun kedua.",
        "Pembongkaran disebut pada barisnya sendiri kerana ia kerja sendiri: pemulihan gas di mana unit lama masih memegang cas, pemutusan, dan pengalihan keluar. Pada penggantian sama saiz, paip sedia ada kerap boleh digunakan semula selepas bilasan dan ujian tekanan; pada lonjakan kapasiti kami sebut harga paip baharu, dan kami nyatakan yang mana satu anda dapat.",
        "Mengganti unit ialah dua kerja di dinding yang sama, dan sebut harga mesti menunjukkan kedua-duanya. Baris tanggal berasingan daripada baris pasang, kerana mesin lama perlu dipam turun atau dipulihkan, gasnya dilupuskan dengan betul, dan pendakap serta selongsong dibuka sebelum apa-apa baharu naik — dan itu mengambil masa yang tidak termasuk dalam harga pemasangan. Kemudian persoalan apa yang boleh diguna semula. Paip boleh diguna semula hanya jika sepadan dengan bahan pendingin baharu dan lulus ujian tekanan; pendakap hanya jika kaki unit luar baharu sejajar dan dinding di belakangnya masih kukuh; pemutus elektrik hanya jika kadarnya cukup untuk beban baharu. Jika bukaan lama lebih besar daripada unit dalam baharu, menampal dinding ialah kerja plaster, bukan kerja aircond, dan kami nyatakan siapa yang buat. Untuk tukar terus, kami sasarkan siap dalam sehari.",
        "Unit lama dibawa pergi bersama kami, tetapi pelupusannya ialah urusan berasingan dan kami nyatakan begitu, bukan menyembunyikannya dalam harga pemasangan. Jika unit baharu berkapasiti berbeza, bukaan dalam, jarak pendakap dan kadar pemutus mungkin berubah, dan itulah sebabnya kami minta nombor model lama semasa anda bertanya — jawapannya menentukan sama ada ini tukar terus atau bina semula kecil. Tiada apa di dinding dibuka sebelum unit ganti ada di tapak dan disemak dengan sebut harga.",
      ],
      zh: [
        "升级不只是换个机器。1.0 匹换 1.5 匹，厂方要求的管径变了、隔离开关处的电负荷变了，有时支架也要换。原来那套管小一号，新机就带着一个永远不会告诉你的憋屈在跑 —— 直到第二年压缩机开始比该有的更费劲。",
        "拆机单独占一行价，因为它是单独的活：旧机还有雪种要先回收、断开、搬走。同匹数替换，原管冲洗加打压后常常还能用；冷量往上跳，我们就报新管，并且明说你是哪一种。",
        "换机是同一面墙上的两份工，报价就该把两份都写出来。拆机那一行和安装那一行是分开的：旧机要先抽空或回收冷媒、把冷媒合法处理，支架和套管也要拆掉，新机才能上去 —— 这段时间不含在安装价里。接着是什么能继续用。铜管只有在新冷媒相同、并且打压通过时才能沿用；支架只有当新室外机的脚位对得上、背后的墙还结实才能用；电源隔离开关只有当额定值够新负载才可以留。旧开孔比新室内机大，补墙是泥水工的活，不是空调的活，我们会直接说明归哪一行。标准换机，我们按一天完工来排。",
      ],
    },
    drivers: {
      en: [
        "The dismantle row, priced separately from the installation so both are visible",
        "Whether the existing pipe and cable can be reused — decided by a pressure test, not by eye",
        "A capacity jump, which usually means new pipe, a bigger isolator or a new circuit",
      ],
      ms: [
        "Baris pembongkaran, disebut berasing dari pemasangan supaya kedua-duanya kelihatan",
        "Sama ada paip dan kabel sedia ada boleh digunakan semula — ditentukan ujian tekanan, bukan mata",
        "Lonjakan kapasiti, yang biasanya bermakna paip baharu, suis pemisah lebih besar atau litar baharu",
      ],
      zh: [
        "拆机那一行与安装分开报，两边都看得见",
        "原管和电缆能不能再用 —— 打压说话，眼睛不算",
        "跳一档冷量，通常意味着新管、更大的隔离开关或新回路",
      ],
    },
    faqs: {
      en: [
        {
          question: "Can I keep the old pipe when I change the unit?",
          answer:
            "Sometimes. Same capacity, same pipe size, a clean pressure test and no moisture: then it can be flushed and reused. Different capacity, unknown history, or a line with a coupling in it: we quote new pipe, because a restriction inside a wall is not something anyone can fix later without opening the wall.",
        },
        {
          question: "Do you take the old unit away?",
          answer:
            "Yes — dismantling is an approved row and removal is part of it. Where the old unit still holds refrigerant we recover it rather than venting it, which is both the law and the reason the job takes a little longer than a lift-and-drop.",
        },
        {
          question: "Is it worth upgrading the capacity rather than replacing like for like?",
          answer:
            "Only if the room is genuinely undersized — a unit that runs flat out and never reaches the set point, or one that was sized for a smaller extension. If the old unit kept the room comfortable, a like-for-like replacement with the same pipework is usually the better spend.",
        },
      ],
      ms: [
        {
          question: "Bolehkah saya kekalkan paip lama apabila menukar unit?",
          answer:
            "Kadangkala. Kapasiti sama, saiz paip sama, ujian tekanan bersih dan tiada kelembapan: maka ia boleh dibilas dan digunakan semula. Kapasiti berbeza, sejarah tidak diketahui, atau talian dengan gandingan: kami sebut harga paip baharu, kerana sekatan di dalam dinding bukan sesuatu yang boleh dibaiki kemudian tanpa membuka dinding.",
        },
        {
          question: "Adakah anda membawa pergi unit lama?",
          answer:
            "Ya — pembongkaran ialah baris diluluskan dan pengalihan keluar termasuk di dalamnya. Di mana unit lama masih memegang bahan pendingin kami memulihkannya dan bukan melepaskannya, yang merupakan undang-undang dan sebab kerja itu mengambil masa lebih lama sedikit.",
        },
        {
          question: "Adakah berbaloi menaikkan kapasiti daripada mengganti sama saiz?",
          answer:
            "Hanya jika bilik itu benar-benar kurang kuasa — unit yang berjalan habis-habisan dan tidak pernah mencapai suhu sasaran, atau yang disaiz untuk sambungan lebih kecil. Jika unit lama menjadikan bilik selesa, penggantian sama saiz dengan paip yang sama biasanya perbelanjaan yang lebih baik.",
        },
      ],
      zh: [
        {
          question: "换机时旧管能留着吗？",
          answer:
            "有时候能。冷量相同、管径相符、打压干净、没有水分，那就可以冲洗后继续用。冷量不同、来路不明、管上有接头 —— 我们报新管，因为墙里的憋点，以后谁也修不了，除非砸墙。",
        },
        {
          question: "旧机会搬走吗？",
          answer:
            "会 —— 拆机是批准的一行，搬走包含在内。旧机还有雪种的，我们回收而不是放掉，这既是法规，也是这活比单纯搬上搬下多花一点时间的原因。",
        },
        {
          question: "升冷量比同匹数换更值得吗？",
          answer:
            "只有在房间确实偏小时才值得 —— 机器全天满负荷、永远到不了设定温度，或者当初是按更小的扩建面积配的。旧机本来就让房间舒服的，同匹数替换加沿用原管，通常是更划算的选择。",
        },
      ],
    },
  },
  {
    key: "relocationReinstall",
    slug: "relocation-reinstall",
    installRows: "both",
    extras: ["Copper pipe", "Extra drain pipe", "Standard outdoor bracket"],
    extraCategory: {
      title: { en: "Dismantling at the old address", ms: "Membongkar di alamat lama", zh: "在旧地址拆机" },
      category: "Dismantling",
    },
    name: {
      en: "Relocation and reinstallation",
      ms: "Pindah dan pasang semula",
      zh: "搬迁与重装",
    },
    lead: {
      en: "Moving a unit from one address to another: three approved rows — dismantle, relocate, install — and one decision, which is whether the pipe travels with it.",
      ms: "Memindahkan unit dari satu alamat ke alamat lain: tiga baris diluluskan — bongkar, pindah, pasang — dan satu keputusan, iaitu sama ada paip ikut berpindah.",
      zh: "把机器从一个地址搬到另一个：三行批准价 —— 拆、搬、装 —— 以及一个决定：管子跟不跟着走。",
    },
    paragraphs: {
      en: [
        "A relocation is three jobs on two sites, and the quote should show all three: dismantling at the old address with gas recovery, the move itself, and the installation at the new one. Bundling them into one figure is how a customer discovers on moving day that the second address needs twelve metres of copper the first did not.",
        "The pipe decision is the one that changes the total. Copper can be recovered if it is cut cleanly and the flares are remade, but a run that was cased into a wall rarely comes out intact. On most moves we quote new pipe at the destination and treat the old as recoverable only where it is exposed or in trunking.",
        "A move is three jobs on two sites, and each one fails differently. At the old address the priority is recovering the refrigerant rather than venting it, because a system that is pumped down properly arrives with its charge and without a compressor full of air. The transport is a fixed RM 50 for a standard unit, and it is the only part of the day that is predictable. At the new address the survey matters more than the installation: the pipe run will be different, the outdoor position may be a ledge rather than a yard, and the electrical point may not be where the old one was — so the second site can cost more than the first did, and pretending otherwise is how people get surprised on moving day. Deposits, lift bookings and building permits at either end are arranged by you, not by us.",
        "The day works when both sites are ready: the old unit is accessible, the new address has a confirmed outdoor position and a live electrical point, and both are within the Klang Valley. If the second site has not been surveyed, book the move and the survey together — installing into an unknown wall is how a one-day job becomes two, and the second visit is charged as a second visit. Lift bookings and deposits at either end are yours to arrange, and we will tell you what time we need the lift.",
      ],
      ms: [
        "Pemindahan ialah tiga kerja di dua tapak, dan sebut harga patut menunjukkan ketiga-tiganya: pembongkaran di alamat lama dengan pemulihan gas, perpindahan itu sendiri, dan pemasangan di alamat baharu. Menggabungkannya menjadi satu angka ialah cara pelanggan menemui pada hari berpindah bahawa alamat kedua memerlukan dua belas meter tembaga yang tidak diperlukan alamat pertama.",
        "Keputusan paip itulah yang mengubah jumlah. Tembaga boleh dipulihkan jika dipotong kemas dan flare dibuat semula, tetapi laluan yang diselongsongkan ke dalam dinding jarang keluar tanpa kerosakan. Pada kebanyakan pemindahan kami sebut harga paip baharu di destinasi dan menganggap paip lama boleh dipulihkan hanya jika ia terdedah atau dalam trunking.",
        "Pindah ialah tiga kerja di dua tapak, dan setiap satu gagal dengan cara berbeza. Di alamat lama keutamaannya memulihkan bahan pendingin dan bukan melepaskannya, kerana sistem yang dipam turun dengan betul tiba bersama casnya dan tanpa kompresor penuh udara. Pengangkutan RM 50 tetap untuk unit standard, dan itulah satu-satunya bahagian hari itu yang boleh dijangka. Di alamat baharu tinjauan lebih penting daripada pemasangan: laluan paip akan berbeza, kedudukan unit luar mungkin birai bukan laman, dan titik elektrik mungkin bukan di tempat lama — jadi tapak kedua boleh lebih mahal daripada yang pertama, dan berpura-pura sebaliknya ialah cara orang terkejut pada hari berpindah. Deposit, tempahan lif dan permit bangunan di kedua-dua hujung diurus oleh anda, bukan kami.",
        "Hari itu berjalan lancar apabila kedua-dua tapak sedia: unit lama boleh dicapai, alamat baharu ada kedudukan luar yang disahkan dan titik elektrik hidup, dan kedua-duanya dalam Lembah Klang. Jika tapak kedua belum ditinjau, tempah pindah dan tinjauan sekali — memasang pada dinding yang tidak diketahui ialah cara kerja sehari menjadi dua, dan lawatan kedua dibil sebagai lawatan kedua. Tempahan lif dan deposit di kedua-dua hujung ialah urusan anda, dan kami akan beritahu pukul berapa kami perlukan lif.",
      ],
      zh: [
        "搬迁是两个地址上的三件事，报价单上应该三样都列：旧地址的拆机（含回收雪种）、搬运本身、新地址的安装。把它们并成一个数字，就是让客户在搬家当天才发现：新地址要十二米铜管，旧地址不用。",
        "真正改变总价的是管子怎么处理。铜管切得干净、喇叭口重做，是可以回收的；但埋进墙里那段很少有完整的。多数搬迁我们在新地址报新管，旧管只在明装或走线槽的情况下算可回收。",
        "移机是两个场地的三份工，每一份出问题的方式都不一样。旧地址的重点是把冷媒回收而不是放掉 —— 抽得干净，机器到新家时冷媒还在，压缩机里也不会灌满空气。运输标准机组固定 RM 50，这是当天唯一能预先算准的部分。新地址看现场比安装本身更重要：管路的走法一定不同，室外机可能只能上机位而不是院子，电源点也未必在原位 —— 所以第二个场地可能比第一个更贵，装作不是这样，搬家当天就会有人被吓到。两边的押金、货梯预约和大楼施工许可，由您去办，不是我们。",
      ],
    },
    drivers: {
      en: [
        "Three rows, three prices: dismantle, relocate, install — visible separately",
        "Whether the copper travels, which depends on how it was fixed at the old place",
        "Lift, parking and permits at both addresses, which is time rather than material",
      ],
      ms: [
        "Tiga baris, tiga harga: bongkar, pindah, pasang — kelihatan berasingan",
        "Sama ada tembaga ikut berpindah, bergantung pada cara ia dipasang di tempat lama",
        "Lif, parkir dan permit di kedua-dua alamat, yang merupakan masa dan bukan bahan",
      ],
      zh: [
        "三行三个价：拆、搬、装 —— 分开看得见",
        "铜管跟不跟着走，取决于它在旧地址是怎么固定的",
        "两个地址的电梯、停车和许可 —— 那是时间，不是材料",
      ],
    },
    faqs: {
      en: [
        {
          question: "Do you move the unit or do I?",
          answer:
            "We do, because the unit has to be dismantled properly: gas recovered, flares capped, and the indoor unit carried flat rather than on its side. A unit moved in a car boot and installed the same afternoon is the reason relocation has a reputation.",
        },
        {
          question: "Can the same pipe be used at the new place?",
          answer:
            "Only if it comes out cleanly and the run happens to suit the new layout, which is rare. Pipe is priced per foot from the approved table, so it is usually cheaper to run new copper than to pay for the labour of recovering and remaking an old line.",
        },
        {
          question: "How long is the unit out of service?",
          answer:
            "Usually a day: dismantle in the morning at the old address, install in the afternoon at the new one, if both are within the Klang Valley and access is straightforward. A different refrigerant or a long new run adds a second visit.",
        },
      ],
      ms: [
        {
          question: "Adakah anda memindahkan unit atau saya?",
          answer:
            "Kami, kerana unit mesti dibongkar dengan betul: gas dipulihkan, flare ditutup, dan unit dalaman dibawa mendatar dan bukan mengiring. Unit yang dipindahkan dalam bonet kereta dan dipasang petang itu juga ialah sebab pemindahan ada reputasi.",
        },
        {
          question: "Bolehkah paip yang sama digunakan di tempat baharu?",
          answer:
            "Hanya jika ia keluar dengan bersih dan laluannya kebetulan sesuai dengan susun atur baharu, yang jarang berlaku. Paip disebut setiap kaki daripada jadual diluluskan, jadi biasanya lebih murah memasang tembaga baharu daripada membayar buruh memulihkan dan membuat semula talian lama.",
        },
        {
          question: "Berapa lama unit tidak berfungsi?",
          answer:
            "Biasanya sehari: bongkar pada pagi di alamat lama, pasang pada petang di alamat baharu, jika kedua-duanya dalam Lembah Klang dan aksesnya mudah. Bahan pendingin berbeza atau laluan baharu yang panjang menambah lawatan kedua.",
        },
      ],
      zh: [
        {
          question: "机器你们搬还是我搬？",
          answer:
            "我们搬，因为拆得对才行：回收雪种、封住喇叭口、室内机平放而不是侧放。塞进后车厢、当天下午就装回去的机器，正是“搬迁”名声不好的原因。",
        },
        {
          question: "旧管能在新地方用吗？",
          answer:
            "只有干净拆下来、而且走向刚好合新格局才行，这种很少。管是按批准表的每英尺计价，所以通常重拉新铜管比付工钱去回收翻新旧管更便宜。",
        },
        {
          question: "机器会停用多久？",
          answer:
            "通常一天：上午旧地址拆，下午新地址装 —— 前提是两个地址都在巴生谷、进场顺利。雪种不同或新管路很长，就要多跑一趟。",
        },
      ],
    },
  },
];

export function installationVariant(key: InstallationVariantKey): InstallationVariant | undefined {
  return installationVariants.find((entry) => entry.key === key);
}

export function installationVariantHref(locale: Locale, slug: string): string {
  return `${href(locale, "installation")}/${slug}`;
}

export function installationVariantByLeaf(leaf: string): InstallationVariant | undefined {
  return installationVariants.find((entry) => entry.slug === leaf);
}

/** Public rows for a category, in the same shape the other families render. */
function rowsFor(category: string, locale: Locale, only?: "wall" | "cassette" | "both") {
  return unitGroups(category)
    .filter((group) =>
      only === "both"
        ? group.unitType === "wall" || group.unitType === "cassette"
        : group.unitType === only,
    )
    .flatMap((group) =>
      group.rows.map((row) => ({
        label: `${unitTypeLabels[group.unitType][locale]} ${row.hp ?? ""}`.trim(),
        price: priceText(row, locale),
      })),
    );
}

function extrasRows(variant: InstallationVariant, locale: Locale) {
  const names = new Set(variant.extras);
  return publicRows
    .filter((row) => row.category === "Extra Materials" && names.has(row.service))
    .map((row) => ({
      label:
        locale === "zh"
          ? `${row.service} · ${row.hp ?? ""}`.trim()
          : locale === "ms"
            ? `${row.service} · ${row.hp ?? ""}`.trim()
            : `${row.service} · ${row.hp ?? ""}`.trim(),
      price: priceText(row, locale),
      unit: row.unit,
    }));
}

export interface InstallationVariantCopy {
  h1: string;
  lead: string;
  paragraphs: string[];
  drivers: string[];
  driversTitle: string;
  installTitle: string;
  installRows: { label: string; price: string }[];
  extrasTitle: string;
  extras: { label: string; price: string; unit: string }[];
  extraTitle?: string;
  extraRows?: { label: string; price: string }[];
  note: string;
  includedTitle: string;
  included: string[];
  excludedTitle: string;
  excluded: string[];
  faqTitle: string;
  faqs: Faq[];
  otherTitle: string;
  other: { href: string; label: string }[];
}

const SECTION = {
  en: {
    driversTitle: "What changes the figure",
    installTitle: "Installation, at the published rate",
    extrasTitle: "Materials beyond the standard scope",
    note: "Every figure above is an approved row. Anything not listed is quoted in writing after we have seen the site, and nothing is added on the day without a quotation first.",
    includedTitle: "Included",
    excludedTitle: "Never included",
    faqTitle: "Answered",
    otherTitle: "Other kinds of installation",
  },
  ms: {
    driversTitle: "Apa yang mengubah angka",
    installTitle: "Pemasangan, pada kadar diterbitkan",
    extrasTitle: "Bahan melebihi skop standard",
    note: "Setiap angka di atas ialah baris yang diluluskan. Apa-apa yang tidak disenaraikan disebut secara bertulis selepas kami melihat tapak, dan tiada tambahan pada hari itu tanpa sebut harga dahulu.",
    includedTitle: "Termasuk",
    excludedTitle: "Tidak pernah termasuk",
    faqTitle: "Dijawab",
    otherTitle: "Jenis pemasangan lain",
  },
  zh: {
    driversTitle: "什么会改变这个数字",
    installTitle: "安装，按公布价目表",
    extrasTitle: "超出标准范围的材料",
    note: "上面每个数字都是批准的一行。没有列出的，我们看完现场后书面报价；当天只按报价单走，不额外加。",
    includedTitle: "包含",
    excludedTitle: "从不包含",
    faqTitle: "答疑",
    otherTitle: "其他安装类型",
  },
} as const;

export function installationVariantCopy(
  variant: InstallationVariant,
  locale: Locale,
): InstallationVariantCopy {
  const section = SECTION[locale];
  const service = services.find((entry) => entry.route === "installation");

  const h1 =
    locale === "zh"
      ? `${variant.name.zh}`
      : variant.name[locale];

  const extras = extrasRows(variant, locale);

  return {
    h1,
    lead: variant.lead[locale],
    paragraphs: variant.paragraphs[locale],
    drivers: variant.drivers[locale],
    driversTitle: section.driversTitle,
    installTitle: section.installTitle,
    installRows:
      variant.installRows === "none" ? [] : rowsFor("New Installation", locale, variant.installRows),
    extrasTitle: section.extrasTitle,
    extras,
    extraTitle: variant.extraCategory?.title[locale],
    extraRows: variant.extraCategory
      ? rowsFor(variant.extraCategory.category, locale, "both")
      : undefined,
    note: section.note,
    includedTitle: section.includedTitle,
    included: service?.includes[locale] ?? [],
    excludedTitle: section.excludedTitle,
    excluded: service?.excludes[locale] ?? [],
    faqTitle: section.faqTitle,
    faqs: variant.faqs[locale],
    otherTitle: section.otherTitle,
    /* Every sibling, not a slice: with eight variants a five-link window
       leaves the last two reachable only from the parent page. */
    other: installationVariants
      .filter((entry) => entry.key !== variant.key)
      .map((entry) => ({
        href: installationVariantHref(locale, entry.slug),
        label: entry.name[locale],
      })),
  };
}

/** The route prefix these pages live under, per language. */
export function installationBase(locale: Locale): string {
  return routes.installation[locale];
}
