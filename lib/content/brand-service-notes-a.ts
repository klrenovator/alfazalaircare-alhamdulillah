import type { Locale } from "@/lib/i18n/config";
import type { BrandServiceKey } from "@/lib/content/brand-services";

/**
 * Pair notes for the tier-2 and tier-3 brands, part one.
 *
 * Same job as the four notes in `brand-services.ts`: one paragraph per
 * brand × service that says what this specific machine makes this specific job
 * harder or easier. Everything here is drawn from the brand's own page — its
 * failure list, its parts reality and what its installation has to get right —
 * so no claim on a service page is stronger than the claim on the brand page.
 */
export type PairNotes = Record<string, Record<BrandServiceKey, Record<Locale, string>>>;

export const NOTES_A: PairNotes = {
  midea: {
    chemicalWash: {
      en: "Midea's inverter board lives on the outdoor unit and it is what we replace most on this brand — a coil that stays loaded makes it work harder every afternoon. So on a Midea the wash covers the outdoor coil as deliberately as the indoor one.",
      ms: "Papan inverter Midea terletak pada unit luar dan itulah yang paling kerap kami ganti pada jenama ini — gegelung yang kekal sarat membuatnya bekerja lebih kuat setiap petang. Jadi pada Midea, cucian meliputi gegelung luar sama seperti gegelung dalaman.",
      zh: "美的的变频板在室外机，也是这个品牌我们换得最多的件 —— 盘管一直带灰，它每天下午都要多干一份活。所以美的的清洗，室外盘管跟室内盘管一样要认真做。",
    },
    servicing: {
      en: "The service that pays on a Midea is the cheap one — capacitor, blower bearing, gelled drain. The outdoor board is the expensive failure, and a unit cleaned and checked every year is the only thing that reliably delays it.",
      ms: "Servis yang berbaloi pada Midea ialah yang murah — kapasitor, galas blower, saliran bergel. Papan luar ialah kerosakan mahal, dan unit yang dicuci serta diperiksa setiap tahun ialah satu-satunya yang benar-benar melengahkannya.",
      zh: "美的的保养，值钱的是便宜的那部分 —— 电容、风轮轴承、凝胶化的排水。室外板才是大钱，而每年洗一次、查一次，是唯一真正能推迟它的办法。",
    },
    installation: {
      en: "Midea inverters are the units we most often see ruined by a short vacuum: moisture shows up months later as poor cooling and a compressor that runs hot. We hold the vacuum, and we level the bracket, because a tilted one puts the compressor on a slant.",
      ms: "Inverter Midea ialah unit yang paling kerap kami lihat rosak akibat vakum yang singkat: kelembapan muncul berbulan kemudian sebagai penyejukan lemah dan kompresor yang panas. Kami tahan vakum, dan ratakan braket, kerana braket senget meletakkan kompresor pada cerun.",
      zh: "被抽真空偷时间毁掉的机器，美的见得最多：水分几个月后才现形 —— 不冷、压缩机发烫。我们会守住抽空时间，也会把挂架校平，因为挂架一歪，压缩机就是斜着放的。",
    },
  },
  haier: {
    chemicalWash: {
      en: "Haier's weak point is the indoor display board, and it sits exactly where a spray bottle reaches. On this brand the board and its connectors are bagged before any cleaner is opened, and the wash starts from the drain pan side.",
      ms: "Kelemahan Haier ialah papan paparan dalaman, dan ia berada tepat di tempat botol semburan sampai. Pada jenama ini papan dan penyambungnya dibalut sebelum pencuci dibuka, dan cucian bermula dari sebelah dulang saliran.",
      zh: "海尔的软肋是室内显示板，位置正好是喷壶够得到的地方。这个品牌要先给显示板和插头套上袋子再开清洁剂，而且从水盘那一侧开始洗。",
    },
    servicing: {
      en: "Two Haier jobs come up again and again: a shallow pan that lets water past the seal, and a blower that turns noisy in its third year. Both are found in a service, and both are cheaper before the noise and the stain start.",
      ms: "Dua kerja Haier berulang kali muncul: dulang cetek yang membiarkan air melepasi kedap, dan blower yang mula bising pada tahun ketiga. Kedua-duanya ditemui dalam servis, dan kedua-duanya lebih murah sebelum bunyi dan kesan air bermula.",
      zh: "海尔的两件事反反复复：水盘浅，水从密封处漏过去；风轮第三年开始吵。这两样保养时都查得到，而且都在墙上有水痕、耳朵开始受罪之前处理更便宜。",
    },
    installation: {
      en: "So many Haier units were hung by whoever the shop sent that the first visit is usually corrective: cracked flare nuts, a section of drain climbing inside the trunking, an outdoor unit on a bare bracket. We check all three before anything is charged.",
      ms: "Begitu banyak unit Haier digantung oleh sesiapa yang dihantar kedai sehingga lawatan pertama biasanya bersifat pembetulan: nat flare retak, bahagian saliran menaik di dalam trunking, unit luar pada braket kosong. Kami periksa ketiga-tiganya sebelum apa-apa dicas.",
      zh: "太多海尔的机器是店里随便派个人挂上去的，所以第一次上门基本是纠错：喇叭口螺母有裂纹、中段排水在管槽里往上走、室外机架在光秃秃的挂架上。三样都查过，才谈充填。",
    },
  },
  hisense: {
    chemicalWash: {
      en: "Before a Hisense is washed, the nameplate decides the method: these arrived through several channels, and the refrigerant and voltage on the sticker are not always what the buyer was told. We read it first, then choose the cleaner.",
      ms: "Sebelum Hisense dicuci, pelekat nama menentukan kaedahnya: unit ini masuk melalui beberapa saluran, dan gas serta voltan pada pelekat tidak selalunya seperti yang diberitahu pembeli. Kami baca dahulu, kemudian pilih pencuci.",
      zh: "海尔的机器（Hisense）洗之前，先由铭牌决定方法：这批货走的渠道不一，贴纸上的雪种和电压不一定跟买家听到的一样。先读铭牌，再选清洁剂。",
    },
    servicing: {
      en: "Hisense parts come through specialist suppliers rather than a deep local network, so the service is where we establish what is actually wrong before anyone orders a part — sensor drift is not a board, and a blocked drain is not a fan.",
      ms: "Alat ganti Hisense datang melalui pembekal khusus dan bukan rangkaian tempatan yang luas, jadi servis ialah tempat kami pastikan apa yang sebenarnya rosak sebelum sesiapa memesan — hanyutan sensor bukan papan, dan saliran tersumbat bukan kipas.",
      zh: "Hisense 的件要走专门供应商，本地网络不深，所以保养就是先把“到底哪坏了”定下来再谈下单 —— 传感器漂移不是电路板，排水堵也不是风机。",
    },
    installation: {
      en: "The first question on a Hisense is whether the unit is Malaysian specification, and it is answered from the nameplate before work starts. Voltage, refrigerant and flare size are confirmed, then the usual discipline: pressure test, vacuum, torque.",
      ms: "Soalan pertama pada Hisense ialah sama ada unit itu spesifikasi Malaysia, dan ia dijawab daripada pelekat nama sebelum kerja bermula. Voltan, gas dan saiz flare disahkan, kemudian disiplin biasa: ujian tekanan, vakum, tork.",
      zh: "装 Hisense 的第一个问题是这台机是不是马来西亚规格，开工前从铭牌上回答。电压、雪种、喇叭口尺寸确认过，再走常规：打压、抽空、扭矩。",
    },
  },
  lg: {
    chemicalWash: {
      en: "LG's indoor coil on older ranges weeps at the drain lip, and a high-pressure rinse makes that worse — the wash here is low pressure, with the weep channel cleared by hand. The indoor board is bagged before the first spray.",
      ms: "Gegelung dalaman LG pada julat lama meresap di bibir saliran, dan bilasan tekanan tinggi memburukkannya — cucian di sini bertekanan rendah, dengan saluran resapan dibersihkan dengan tangan. Papan dalaman dibalut sebelum semburan pertama.",
      zh: "LG 旧系列的室内盘管会在排水唇边渗水，高压冲反而更糟 —— 这里一律低压洗，渗水槽用手清。第一次喷之前先把室内板套起来。",
    },
    servicing: {
      en: "LG publishes fault codes, so the service begins by reading them rather than by opening the unit: the code narrows the job before a screwdriver comes out. Then the ordinary work — filters, blower, drain, pressures, terminal heat.",
      ms: "LG menerbitkan kod kerosakan, jadi servis bermula dengan membacanya dan bukan dengan membuka unit: kod itu menyempitkan kerja sebelum pemutar skru keluar. Kemudian kerja biasa — penapis, blower, saliran, tekanan, haba terminal.",
      zh: "LG 有公开故障码，所以保养从读码开始而不是先拆机：码会把范围收窄，然后才动螺丝刀。接着是常规活 —— 滤网、风轮、排水、压力、端子发热。",
    },
    installation: {
      en: "LG punishes a lazy vacuum more visibly than most, and the interconnecting cable gets its own earth rather than a shared one. No twist-and-tape joints inside the trunking: that is the fault the next electrician inherits from this one.",
      ms: "LG menghukum vakum yang cuai lebih jelas daripada kebanyakan jenama, dan kabel penyambung mendapat pembumian sendiri, bukan dikongsi. Tiada sambungan pulas-dan-pita di dalam trunking: itulah kerosakan yang diwarisi juruelektrik seterusnya.",
      zh: "抽真空偷工，LG 的反应比多数品牌明显；连接线要独立接地，不能共用。管槽里绝不出现“拧一拧缠胶布”的接头 —— 那是留给下一个电工的故障。",
    },
  },
  samsung: {
    chemicalWash: {
      en: "On a WindFree unit the diffuser is hundreds of small holes in a foam-backed panel, and wiping it does nothing — it is washed in place with foam and rinsed through, and the panel comes off when the film has set.",
      ms: "Pada unit WindFree, penyebar itu ialah beratus lubang kecil pada panel berbantalkan busa, dan mengelapnya tidak memberi kesan — ia dicuci di tempat dengan busa dan dibilas, dan panel ditanggalkan apabila filem sudah mengeras.",
      zh: "WindFree 的出风面是几百个小孔加一层泡棉背板，擦是没用的 —— 要原位打发泡再冲透；油膜已经结住的话，面板得拆下来。",
    },
    servicing: {
      en: "Frost on a Samsung coil within minutes of start-up is a charge or restriction finding, not a cleaning one, and we say so instead of selling a wash. The service itself is filters, diffuser, drain and a pressure reading.",
      ms: "Fros pada gegelung Samsung dalam beberapa minit selepas dihidupkan ialah penemuan cas atau sekatan, bukan penemuan cucian, dan kami kata begitu daripada menjual cucian. Servisnya ialah penapis, penyebar, saliran dan bacaan tekanan.",
      zh: "三星盘管开机几分钟就结霜，那是雪种量或堵塞的结论，不是脏的结论 —— 我们会直接说，不会拿清洗来凑。保养本身是滤网、出风面、排水和一次压力读数。",
    },
    installation: {
      en: "Samsung's efficiency figures assume the pipe run and charge match the manual, so we measure the actual run and adjust the charge rather than hoping. A drain fall of at least one in fifty, and clearance behind the outdoor unit.",
      ms: "Angka kecekapan Samsung menganggap panjang paip dan cas sepadan dengan buku panduan, jadi kami ukur panjang sebenar dan laraskan cas, bukan berharap. Kecerunan saliran sekurang-kurangnya satu dalam lima puluh, dan ruang di belakang unit luar.",
      zh: "三星的能效数字建立在“管长和充填符合说明书”之上，所以我们量实际管长再调充填，不靠猜。排水坡度至少 1:50，室外机背后要留出距离。",
    },
  },
  sharp: {
    chemicalWash: {
      en: "Sharp's ion module and its sensor both suffer in greasy or steamy air, so the wash starts by masking them, and the advice afterwards is to keep the unit out of a kitchen's firing line. The coil itself is straightforward.",
      ms: "Modul ion Sharp dan sensornya kedua-duanya menderita dalam udara berminyak atau berwap, jadi cucian bermula dengan menutupnya, dan nasihat selepasnya ialah jauhkan unit daripada laluan dapur. Gegelungnya sendiri mudah.",
      zh: "夏普的离子模块和传感器都怕油怕蒸汽，所以清洗第一步是把它们遮住，洗完还要提醒别让机器对着厨房。盘管本身不难洗。",
    },
    servicing: {
      en: "The two Sharp failures we meet are an ion generator that clicks or goes dead, and an indoor board that has lost its fan output. A service that checks the ion module every year is cheaper than discovering it dead along with the board.",
      ms: "Dua kerosakan Sharp yang kami temui ialah penjana ion yang berbunyi klik atau mati, dan papan dalaman yang kehilangan keluaran kipas. Servis yang memeriksa modul ion setiap tahun lebih murah daripada menjumpainya mati bersama papan.",
      zh: "夏普常见两样：离子发生器咔咔响或者彻底不工作，室内板丢了风机输出。每年保养时查一下离子模块，比等到它和板一起坏掉便宜。",
    },
    installation: {
      en: "Sharp installs are ordinary; the brand-specific part is placement — away from a kitchen or bathroom door for the ion module's sake, and with room under the unit for the pan to come out, because on older wall units that pan cracks.",
      ms: "Pemasangan Sharp biasa; bahagian khusus jenama ialah kedudukan — jauh dari pintu dapur atau bilik air demi modul ion, dan ada ruang di bawah unit untuk dulang keluar, kerana pada unit dinding lama dulang itu merekah.",
      zh: "夏普的安装本身很普通，品牌特有的一步是位置 —— 为了离子模块，远离厨房门和浴室门；机下要留空间好把水盘抽出来，因为老壁挂机的水盘会裂。",
    },
  },
  toshiba: {
    chemicalWash: {
      en: "On a Toshiba the wash is mostly about the pan and spout: sludge sets in the spout and the water backs up long before the coil is the problem. The pan comes out on most wall ranges, which is part of why these units last.",
      ms: "Pada Toshiba, cucian kebanyakannya tentang dulang dan muncung: kelodak mengeras dalam muncung dan air bertakung jauh sebelum gegelung menjadi masalah. Dulang boleh ditanggalkan pada kebanyakan julat dinding, dan itulah sebahagian sebab unit ini tahan.",
      zh: "东芝的清洗，重点在水盘和出水嘴：泥垢先堵死出水嘴，水倒灌回来，盘管往往还不是问题。多数壁挂系列水盘能拆下来，这也是它耐用的一部分。",
    },
    servicing: {
      en: "The classic Toshiba call is a unit that hums and trips — a start capacitor, not a compressor. The service tests it in a minute, and the same visit finds the receiver that has stopped answering the remote.",
      ms: "Panggilan klasik Toshiba ialah unit yang berdengung dan terpelantik — kapasitor mula, bukan kompresor. Servis mengujinya dalam satu minit, dan lawatan yang sama menemui penerima yang berhenti menjawab alat kawalan.",
      zh: "东芝最典型的报修是“嗡嗡响然后跳闸” —— 是启动电容，不是压缩机。一分钟就能测出来，同一趟也能查出接收器不响应遥控的问题。",
    },
    installation: {
      en: "Toshiba units are forgiving to install, which is why so many old ones still run. The two things that shorten their life here are a bracket that parks the outdoor unit in its own hot air, and a drain climbing at the last metre to reach a downpipe.",
      ms: "Unit Toshiba mudah dipasang, sebab itu banyak yang lama masih berjalan. Dua perkara yang memendekkan hayatnya di sini ialah braket yang meletakkan unit luar dalam udara panasnya sendiri, dan saliran menaik pada meter terakhir untuk sampai ke paip turun.",
      zh: "东芝好装，所以老机器还在跑的一大把。缩短它寿命的两件事是：挂架把室外机顶在自己排出的热风里；排水最后一段为了够到落水管反而往上爬。",
    },
  },
  hitachi: {
    chemicalWash: {
      en: "A Hitachi in a shophouse is usually an R22 unit running all day, and the loading is grease on the outdoor coil as much as dust indoors. The wash covers both coils, and the contactor gets inspected while the panels are off.",
      ms: "Hitachi di kedai biasanya unit R22 yang berjalan sepanjang hari, dan bebannya minyak pada gegelung luar sama seperti habuk di dalam. Cucian meliputi kedua-dua gegelung, dan kontaktor diperiksa semasa panel dibuka.",
      zh: "店铺里的日立多半是全天开着的 R22 机，室外盘管积的是油，室内积的是灰。清洗两个盘管都做，面板打开时顺手看接触器。",
    },
    servicing: {
      en: "Hitachi's compressor is the strongest part of the machine and the electrics are the weakest — contactor pitting, capacitors, a corroded outdoor board. The service checks them with a meter rather than by replacement.",
      ms: "Kompresor Hitachi ialah bahagian paling kuat pada mesin ini dan bahagian elektrik paling lemah — kontaktor berlekuk, kapasitor, papan luar berkarat. Servis memeriksanya dengan meter, bukan dengan mengganti.",
      zh: "日立的压缩机是整台机器最结实的地方，最弱的是电气 —— 接触器烧坑、电容、室外板腐蚀。保养是用表测，不是直接换。",
    },
    installation: {
      en: "Where the outdoor unit lives decides a Hitachi's life: under a gutter, in a stairwell with no airflow, or on a west wall in the afternoon sun, even a strong one short-cycles. We say that before drilling, and fit an isolator you can reach.",
      ms: "Tempat unit luar diletakkan menentukan hayat Hitachi: di bawah talang, di ruang tangga tanpa aliran udara, atau di dinding barat pada panas petang, walaupun yang kuat akan berbasikal pendek. Kami beritahu sebelum menggerudi, dan pasang suis pemisah yang boleh dicapai.",
      zh: "室外机放在哪，决定日立能活多久：排水沟下、没风的楼梯间、晒下午西晒的墙，再结实的机器也会频繁启停。钻孔之前我们就说清楚，并且装一个够得到的隔离开关。",
    },
  },
  york: {
    chemicalWash: {
      en: "A York cassette's first failure is the pan, not the coil — it rusts through from standing water. So the wash includes scraping and treating the pan, and if the metal has gone we quote the pan in the same visit rather than after.",
      ms: "Kerosakan pertama cassette York ialah dulang, bukan gegelung — ia berkarat sampai berlubang akibat air bertakung. Jadi cucian termasuk mengikis dan merawat dulang, dan jika logamnya sudah habis kami sebut harga dulang dalam lawatan yang sama.",
      zh: "约克卡式机先坏的是水盘，不是盘管 —— 积水把它锈穿。所以清洗包含刮洗和养护水盘；要是金属已经不行，同一趟就报水盘的价，不留到下次。",
    },
    servicing: {
      en: "York is the brand where repair usually wins: parts are cheap and standard, and a twelve-year-old unit is often good for another five years. The service looks at contactor, capacitor, pump float and the underside of the pan.",
      ms: "York ialah jenama di mana pembaikan biasanya menang: alat gantinya murah dan standard, dan unit dua belas tahun kerap mampu lima tahun lagi. Servis memeriksa kontaktor, kapasitor, pelampung pam dan bahagian bawah dulang.",
      zh: "约克是修比换划算的品牌：零件便宜又通用，十二年的机器往往还能再干五年。保养看接触器、电容、泵浮子和水盘底面。",
    },
    installation: {
      en: "On a cassette the ceiling is the whole job — a square opening the unit can be lifted out of, a drain that falls or a pump with its float wired in, and return air not blocked by a light fitting two inches away.",
      ms: "Pada cassette, siling ialah keseluruhan kerjanya — bukaan segi empat yang membolehkan unit diangkat keluar, saliran berkecerunan atau pam dengan pelampung berwayar, dan udara masuk tidak dihalang lampu yang hanya dua inci jauhnya.",
      zh: "装卡式机，天花板就是整件事：开口要方、要能把机器整个抬出来；排水要么有坡、要么装泵并把浮子接进机器；回风不能被两寸外的灯具挡住。",
    },
  },
};
