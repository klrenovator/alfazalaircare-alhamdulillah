import type { PairNotes } from "@/lib/content/brand-service-notes-a";

/**
 * Pair notes for the tier-2 and tier-3 brands, part two.
 *
 * The commercial and budget brands on this site fail for different reasons from
 * the four flagship brands — pumps and pans rather than boards, availability
 * rather than diagnosis — and the notes below say that in each brand's own terms.
 */
export const NOTES_B: PairNotes = {
  carrier: {
    chemicalWash: {
      en: "Carrier's commercial cassettes fail at the pump and the pan long before the coil, so a wash on this brand includes the pump well, the float, and a check that the drain can be rodded from its access point.",
      ms: "Cassette komersial Carrier gagal pada pam dan dulang jauh sebelum gegelung, jadi cucian pada jenama ini termasuk telaga pam, pelampung, dan pemeriksaan bahawa saliran boleh dirod dari titik aksesnya.",
      zh: "开利的商用卡式机，泵和水盘远比盘管先坏，所以这个品牌的清洗包含泵槽、浮子，以及确认排水能从检修口通条。",
    },
    servicing: {
      en: "The Carrier service is a small electrical inspection: contactor chatter, capacitor decline, pump float, and on ducted units the filter and the duct's insulation. These are the failures that stop a shop-lot working on a Monday.",
      ms: "Servis Carrier ialah pemeriksaan elektrik yang kecil: kontaktor berdesir, kapasitor menurun, pelampung pam, dan pada unit bersalur penapis serta penebat salurannya. Inilah kerosakan yang menghentikan kedai pada hari Isnin.",
      zh: "开利的保养是一份小型电气检查单：接触器抖响、电容衰减、泵浮子；风管机还要看滤网和保温。这些就是让店铺周一开不了门的故障。",
    },
    installation: {
      en: "Commercial work is a design job before it is a fitting job — the cassette is sized against people, lighting and west-facing glass, because an undersized Carrier runs flat out and leaks from a pan that never dries.",
      ms: "Kerja komersial ialah kerja reka bentuk sebelum kerja pemasangan — cassette diukur mengikut bilangan orang, lampu dan kaca menghadap barat, kerana Carrier yang kurang kuasa berjalan habis-habisan dan bocor dari dulang yang tidak pernah kering.",
      zh: "商用工程先是设计活，然后才是安装活 —— 卡式机要按人数、灯光和西晒玻璃算，选小了就是全天满负荷，水盘永远干不了，接着就漏水。",
    },
  },
  gree: {
    chemicalWash: {
      en: "Gree's coil is thin-finned, so the wash is done at low pressure and the fins are straightened afterwards — a high-pressure rinse folds them over and the unit loses airflow for good, which no amount of cleaning brings back.",
      ms: "Gegelung Gree berduri nipis, jadi cucian dibuat pada tekanan rendah dan durinya diluruskan selepas itu — bilasan tekanan tinggi melipatnya dan unit kehilangan aliran udara secara kekal, yang tidak dapat dipulihkan dengan cucian.",
      zh: "格力的翅片薄，清洗必须低压，洗完再把倒伏的翅片理顺 —— 高压一冲翅片就倒，风量永久性掉了，再怎么洗也回不来。",
    },
    servicing: {
      en: "The Gree failure list is short and predictable: the outdoor inverter board, a fan motor bearing on units run at low speed, and vibration through a light wall. A service checks the last two before the first one is blamed.",
      ms: "Senarai kerosakan Gree pendek dan boleh dijangka: papan inverter luar, galas motor kipas pada unit yang berjalan pada kelajuan rendah, dan getaran melalui dinding ringan. Servis memeriksa dua yang terakhir sebelum menyalahkan yang pertama.",
      zh: "格力的故障清单短又可预测：室外变频板、长期低速运行的风机轴承、轻质墙体传振。保养会先把后两个查掉，再谈换板。",
    },
    installation: {
      en: "The brand's lightness is an advantage on a wall and a disadvantage on vibration: rubber isolation on the bracket, a supported pipe run, and the manual's rear clearance on the outdoor unit. Flare and vacuum are the same as any inverter.",
      ms: "Ringannya jenama ini menjadi kelebihan di dinding dan kelemahan pada getaran: pengasing getah pada braket, laluan paip yang disokong, dan ruang belakang mengikut buku panduan. Flare dan vakum sama seperti inverter lain.",
      zh: "机身轻，挂墙上省力，振动上吃亏：挂架要加橡胶垫、走管要支撑、室外机背后按说明书留距离。喇叭口和抽真空跟任何变频机一样。",
    },
  },
  aux: {
    chemicalWash: {
      en: "Most AUX units we open have never been washed, so the coil is matted and the drain is blocked by the time anyone calls. We photograph the coil before and after, because on this brand the next question is usually about the board rather than the coil.",
      ms: "Kebanyakan unit AUX yang kami buka belum pernah dicuci, jadi gegelungnya padat dan salirannya tersumbat apabila seseorang menelefon. Kami ambil gambar gegelung sebelum dan selepas, kerana pada jenama ini soalan seterusnya biasanya tentang papan, bukan gegelung.",
      zh: "我们拆开的 AUX 多半从没洗过 —— 打来的时候盘管已经糊死、排水已经堵了。洗前洗后都拍照，因为这个品牌接下来要谈的通常是电路板，不是盘管。",
    },
    servicing: {
      en: "On AUX the honest answer is sometimes that the part does not exist here. So the service doubles as an availability check — flares re-made, drain cleared, pressures read, and a straight statement about what can and cannot be sourced.",
      ms: "Pada AUX, jawapan jujur kadangkala ialah alat ganti itu tidak wujud di sini. Jadi servis berfungsi sekali sebagai semakan ketersediaan — flare dibuat semula, saliran dibersihkan, tekanan dibaca, dan kenyataan terus tentang apa yang boleh dan tidak boleh diperoleh.",
      zh: "AUX 有时候诚实的答案是：这个件本地根本没有。所以保养顺带做一次可购性核查 —— 重做喇叭口、通排水、读压力，然后直说哪些能弄到、哪些弄不到。",
    },
    installation: {
      en: "AUX installation work is mostly corrective: re-flaring every reachable joint, pressure-testing before charging, and a measured drain fall. We also check the supply, because some online-sold units come with a plug and flex not rated for the starting current.",
      ms: "Kerja pemasangan AUX kebanyakannya pembetulan: membuat semula setiap flare yang boleh dicapai, ujian tekanan sebelum mengecas, dan kecerunan saliran yang diukur. Kami juga periksa bekalan, kerana sesetengah unit jualan dalam talian datang dengan plag dan wayar yang tidak berkadar dengan arus permulaan.",
      zh: "AUX 的安装工作基本是纠错：够得到的喇叭口全部重做、充填前打压、排水坡度量着做。还要查供电 —— 有些网购机配的插头和电线撑不住启动电流。",
    },
  },
  tcl: {
    chemicalWash: {
      en: "TCL units in tenanted flats arrive with a matted coil and a blocked drain, and the wash is the only thing that resets the clock. The room thermistor is masked first, because on this brand it is the sensor that fails.",
      ms: "Unit TCL di flat sewa tiba dengan gegelung padat dan saliran tersumbat, dan cucian ialah satu-satunya yang menetapkan semula jamnya. Termistor bilik ditutup dahulu, kerana pada jenama ini sensor itulah yang rosak.",
      zh: "出租房里的 TCL 送来时盘管糊死、排水堵死，清洗是唯一能把时钟拨回去的办法。先遮住室温热敏电阻 —— 这个品牌先坏的就是它。",
    },
    servicing: {
      en: "The TCL call we get most is a unit that runs but never settles — a room thermistor, not a gas problem. The service reads it, then checks the board, because on this brand the two often fail together after a voltage dip.",
      ms: "Panggilan TCL yang paling kerap ialah unit yang berjalan tetapi tidak pernah stabil — termistor bilik, bukan masalah gas. Servis membacanya, kemudian memeriksa papan, kerana pada jenama ini kedua-duanya kerap rosak bersama selepas voltan menjunam.",
      zh: "TCL 最常见的报修是机器在转但温度永远稳不住 —— 是室温热敏电阻，不是雪种。读完传感器再看板，这个品牌电压一跌，两样常一起坏。",
    },
    installation: {
      en: "Many TCL units came bundled with a new apartment and were fitted by the handover crew. We check what they left: a reachable isolator, an outdoor unit clear of the wall, and a drain that goes downhill the whole way.",
      ms: "Banyak unit TCL disertakan bersama apartmen baharu dan dipasang oleh krew penyerahan. Kami periksa apa yang mereka tinggalkan: suis pemisah yang boleh dicapai, unit luar yang lapang dari dinding, dan saliran yang menurun sepanjang jalan.",
      zh: "很多 TCL 是新房交付时打包装好的，装的人是交楼队伍。我们查他们留下了什么：隔离开关够不够得着、室外机离墙够不够、排水是不是全程下坡。",
    },
  },
  "fujitsu-general": {
    chemicalWash: {
      en: "A Fujitsu General that has never had a chemical wash usually has a coil that looks clean and passes almost no air. The wash here is about the coil's depth rather than its surface, and the blower wheel is the second half of it.",
      ms: "Fujitsu General yang belum pernah dicuci kimia biasanya mempunyai gegelung yang kelihatan bersih tetapi hampir tiada aliran udara. Cucian di sini tentang kedalaman gegelung, bukan permukaannya, dan roda blower ialah separuh lagi kerja itu.",
      zh: "从没做过化学清洗的富士通将军，盘管看着干净，风却几乎过不去。这里洗的是盘管的深度，不是表面，风轮是另一半活。",
    },
    servicing: {
      en: "Two Fujitsu jobs: a drain smell nobody can place, and a board that died in a lightning season. The service clears the drain and its trap, and reads the board's history before anyone prices a replacement.",
      ms: "Dua kerja Fujitsu: bau saliran yang tiada siapa dapat kenal pasti, dan papan yang mati pada musim petir. Servis membersihkan saliran dan perangkapnya, dan membaca sejarah papan sebelum sesiapa menyebut harga pengganti.",
      zh: "富士通两件事：排水那股说不清来源的味道，还有雷雨季死掉的板。保养会把排水和存水弯清掉，并且先读板的历史再谈报价。",
    },
    installation: {
      en: "Fujitsu General publishes a minimum pipe length as well as a maximum, and a very short run makes a small unit noisy and hard to control. We measure the run before choosing where the outdoor unit goes, and leave the service valves reachable.",
      ms: "Fujitsu General menerbitkan panjang paip minimum serta maksimum, dan laluan yang sangat pendek membuat unit kecil bising dan sukar dikawal. Kami ukur laluan sebelum memilih tempat unit luar, dan tinggalkan injap servis boleh dicapai.",
      zh: "富士通将军连最短管长也写进说明书，管太短小机器会吵、还不好控。先量管长再定室外机位置，检修阀要留得着人够得到。",
    },
  },
  fujiaire: {
    chemicalWash: {
      en: "Fujiaire's pan is shallow and its spout narrow, so the wash finishes by flushing the spout and looking at the pan under the coil — the water usually leaves through a hole nobody has inspected in years.",
      ms: "Dulang Fujiaire cetek dan muncungnya sempit, jadi cucian diakhiri dengan membilas muncung dan memeriksa dulang di bawah gegelung — air biasanya keluar melalui lubang yang tidak diperiksa bertahun-tahun.",
      zh: "Fujiaire 水盘浅、出水嘴窄，所以清洗最后一步是冲出水嘴、看盘管下面的那段水盘 —— 水通常是从一个几年没人看过的孔走的。",
    },
    servicing: {
      en: "The Fujiaire failure we meet most is a run capacitor that has probably been changed once already. The service tests it under load rather than on a meter alone, and checks the fan motor's bearing while the cover is off.",
      ms: "Kerosakan Fujiaire yang paling kerap kami temui ialah kapasitor jalan yang mungkin sudah pernah diganti. Servis mengujinya di bawah beban dan bukan hanya dengan meter, serta memeriksa galas motor kipas semasa penutup dibuka.",
      zh: "Fujiaire 最常见的是运行电容，很可能已经换过一次。保养是在负载下测，不能只靠万用表；盖子打开时顺手查风机轴承。",
    },
    installation: {
      en: "In a budget renovation the corners are cut at the installation, so on a Fujiaire we check the basics deliberately: flare joints re-made rather than tightened, a measured drain fall rather than an eyeballed one, and a bracket with pads rather than a strap.",
      ms: "Dalam pengubahsuaian bajet, penjuru dipotong pada pemasangan, jadi pada Fujiaire kami periksa asasnya dengan sengaja: sambungan flare dibuat semula dan bukan diketatkan, kecerunan saliran diukur dan bukan diagak, dan braket dengan pad dan bukan tali.",
      zh: "预算装修，省的地方就在安装上，所以 Fujiaire 我们刻意把基本项重查一遍：喇叭口重做而不是拧紧一点、排水坡度要量不要目测、挂架要有胶垫而不是一条铁带。",
    },
  },
  isonic: {
    chemicalWash: {
      en: "Isonic's drain spout blocks with biofilm before the coil loads, so the wash ends with the spout rodded and the pan's low point dried out. On flats the same visit checks the bracket, because a hollow-brick wall is not forgiving.",
      ms: "Muncung saliran Isonic tersumbat biofilm sebelum gegelung sarat, jadi cucian diakhiri dengan muncung dirod dan titik terendah dulang dikeringkan. Di flat, lawatan yang sama memeriksa braket, kerana dinding bata berongga tidak memaafkan.",
      zh: "Isonic 是出水嘴先生生物膜，盘管还没积满。所以清洗最后一步是通嘴、把水盘最低点弄干。组屋里同一趟还要看挂架 —— 空心砖墙不留情。",
    },
    servicing: {
      en: "On an older Isonic the question is not what is broken but whether the unit is worth another repair. Capacitors and contactors are cheap, so the answer is usually yes — and when it is no, we say so and quote a replacement instead.",
      ms: "Pada Isonic lama, soalannya bukan apa yang rosak tetapi sama ada unit itu berbaloi dibaiki lagi. Kapasitor dan kontaktor murah, jadi jawapannya biasanya ya — dan apabila tidak, kami kata begitu dan sebut harga pengganti.",
      zh: "老 Isonic 的问题不是哪坏了，而是还值不值得修。电容和接触器很便宜，答案通常是值得；不值得的时候我们直说，改报换机。",
    },
    installation: {
      en: "The installation decides almost everything on a unit like this: joints re-flared to torque, a drain that falls for its whole length, and an outdoor unit that is not recirculating its own hot air against a wall.",
      ms: "Pemasangan menentukan hampir segala-galanya pada unit seperti ini: sambungan dibuat semula mengikut tork, saliran menurun sepanjang panjangnya, dan unit luar yang tidak mengitar semula udara panasnya sendiri pada dinding.",
      zh: "这类机器几乎全看安装：喇叭口按扭矩重做、排水全程下坡、室外机不要贴着墙吃自己排的热风。",
    },
  },
  "dunham-bush": {
    chemicalWash: {
      en: "Dunham-Bush equipment is heavy and runs all day, so a cassette wash includes the underside of the pan, the pump and the filter frame. Rust starts where nobody looks, and a pan that has gone through ends up on the ceiling below.",
      ms: "Peralatan Dunham-Bush berat dan berjalan sepanjang hari, jadi cucian cassette termasuk bahagian bawah dulang, pam dan rangka penapis. Karat bermula di tempat tiada siapa melihat, dan dulang yang berlubang berakhir di siling bawah.",
      zh: "Dunham-Bush 机身重、整天在跑，所以卡式机清洗包含水盘底面、泵和滤网框。锈是从没人看的地方开始的，而锈穿的水盘最后会出现在楼下天花板上。",
    },
    servicing: {
      en: "The service is electrical and mechanical: contactor pitting on a machine that never stops, pump and float, motor bearings, and a belt-driven blower where fitted. These are the failures that stop a hall working, and all of them are predictable.",
      ms: "Servisnya elektrik dan mekanikal: kontaktor berlekuk pada mesin yang tidak pernah berhenti, pam dan pelampung, galas motor, dan blower berperingkat tali sawat jika ada. Inilah kerosakan yang menghentikan dewan, dan semuanya boleh dijangka.",
      zh: "保养是电气加机械：从不停机的接触器烧坑、泵与浮子、马达轴承、皮带驱动的风轮。这些正是让大厅停摆的故障，而且全都可以提前看出来。",
    },
    installation: {
      en: "Commercial install here is hanger spacing and rodding access — the filter has to come out, and the drain has to be clearable from an access point rather than by opening a ceiling a year later.",
      ms: "Pemasangan komersial di sini ialah jarak penyangkut dan akses merod — penapis mesti boleh keluar, dan saliran mesti boleh dibersihkan dari titik akses, bukan dengan membuka siling setahun kemudian.",
      zh: "这里的商用安装是吊杆间距和通条通道 —— 滤网必须抽得出来，排水必须能从检修口通，而不是一年后拆天花板。",
    },
  },
};
