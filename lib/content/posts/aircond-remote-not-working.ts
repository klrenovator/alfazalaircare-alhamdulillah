import type { BlogPost } from "@/lib/content/types";

/**
 * Troubleshooting — the remote, which is the cheapest thing to test and the
 * most common reason a working unit looks dead.
 */
const post: BlogPost = {
  slug: "aircond-remote-not-working",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian Masalah", zh: "故障排查" },
  title: {
    en: "Air-cond remote not working? The camera test first, before you call anyone",
    ms: "Alat kawalan aircond tidak berfungsi? Uji dengan kamera dahulu, sebelum menghubungi sesiapa",
    zh: "空调遥控器没反应？先做摄像头测试，再决定要不要找人",
  },
  excerpt: {
    en: "A phone camera shows whether the remote is transmitting at all — the cheapest diagnostic in the whole machine. Then batteries, then the receiver, then the board.",
    ms: "Kamera telefon menunjukkan sama ada alat kawalan memancar langsung — diagnosis termurah dalam seluruh mesin. Kemudian bateri, kemudian penerima, kemudian papan.",
    zh: "手机摄像头能看出遥控器到底有没有在发射 —— 整台机器里最便宜的一次诊断。然后是电池、然后接收头、才轮到板子。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-remote-not-working.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An air-conditioner remote held in front of a smartphone camera in a dim room, checking the infrared emitter on the front of the remote",
      ms: "Alat kawalan penghawa dingin dipegang di hadapan kamera telefon dalam bilik malap, memeriksa pemancar inframerah di bahagian depan alat kawalan",
      zh: "昏暗房间里把空调遥控器对着手机摄像头，检查遥控器前方的红外发射头",
    },
  },
  body: {
    en: [
      {
        heading: "The phone camera test",
        paragraphs: [
          "Every air-cond remote sends infrared, which the human eye cannot see and a phone camera can. Point the remote's emitter at the phone's rear camera, open the camera app, and press a button while watching the screen.",
          "If a small purple or white light flashes at the remote's front, the remote is transmitting and the fault is at the unit — or the batteries are weak but not dead. If nothing flashes at all, the remote is not sending, and no amount of pressing buttons will help.",
          "This one check separates a dead remote from a dead unit in ten seconds, and it is the first thing to do before booking a visit. A large share of \"my air-cond is not responding\" calls end with a remote that was left on a hot window ledge or dropped in water.",
        ],
      },
      {
        heading: "Then the obvious, in order",
        paragraphs: [
          "Batteries. A remote with a dim display or a display that only appears when a button is held is running on nearly nothing, and infrared needs current. Replace both cells, not one.",
          "The remote's mode. If the unit is set to fan-only, it will blow air without cooling and the compressor will never start — which reads as \"not working\" even though the remote is fine. Check that the mode icon is a snowflake, not a fan or a water drop.",
          "Child lock and the temperature lock. Many remotes have a combination that locks the buttons, and the display then ignores presses with no error. It is worth checking the manual for the two-button combination, which is usually a long press of two keys.",
          "The receiver window. Dust, condensation or a sticker over the small dark window on the indoor unit will stop the signal arriving. Wipe it and try again from two metres, straight on, with the remote pointed at the unit rather than at the wall.",
        ],
        table: {
          head: ["What happens", "What it usually means", "What to do"],
          rows: [
            ["No flash from the emitter, display blank", "Batteries flat", "Replace both cells — a shop purchase, not a service call"],
            ["No flash from the emitter, display normal", "Remote failed, or a lock combination", "Check the lock combination in the manual; otherwise a replacement remote"],
            ["Flash, but the unit does not beep", "Receiver or board on the unit", "Wipe the receiver window; then a diagnosis at RM 120–180"],
            ["Flash, unit beeps, no cooling", "Mode set to fan or dry", "Change the mode to cool; nothing is broken"],
            ["Works only from very close", "Weak batteries or a failing receiver", "Batteries first; if it persists, the receiver"],
            ["Works, then the unit ignores it after a power cut", "Board needs a reset", "Switch off at the isolator for a minute, then back on"],
          ],
        },
      },
      {
        heading: "When the unit is the one not listening",
        paragraphs: [
          "If the remote is visibly transmitting and the unit is silent, the fault is in the receiver circuit or the board. That is a diagnosis visit at RM 120–180, and the part, if it is the board, is RM 250–450 for a minor board repair or RM 350–550 universal and up for a replacement.",
          "Before that, try the unit's own button. Most wall units have a small button behind the front flap, usually labelled auto, which runs the unit without the remote. If that button works, the compressor and the controls are fine and the problem is confined to the receiving side.",
          "Also try switching off at the isolator for a minute. Boards occasionally latch after a power dip, and a clean reset costs nothing — it is the first thing a technician will do anyway.",
        ],
      },
      {
        heading: "The remote you lost, and the one that does not match",
        paragraphs: [
          "A replacement remote is a shop purchase, not an air-cond service, and we do not price it. What matters is the code: universal remotes carry a list of codes, and the wrong code will switch the unit on and off while leaving the swing, the timer or the temperature range behaving oddly.",
          "If the unit is old and the original remote is gone, a universal remote may not expose every function — follow-me sensing and some timers usually disappear first. That is worth knowing before you conclude the machine has lost a feature.",
          "The one thing not to do is to buy a remote for a different brand and assume it will work. Some codes overlap, most do not, and a remote that half-works is harder to diagnose than one that does nothing.",
        ],
      },
      {
        heading: "What it costs, and what it should not",
        paragraphs: [
          "A remote problem should cost the price of batteries or a shop-bought remote. It becomes an air-cond job only when the unit is not receiving, and then it is a diagnosis at RM 120–180 before any part is discussed.",
          "We will not quote a board before the camera test and the unit's own button have been tried. Both take five minutes, both are free, and either one can end the conversation.",
          "And if a technician arrives and replaces a board without testing the remote in front of you, ask for the test. It is the cheapest check in the machine and it takes less time than writing the invoice.",
        ],
      },
    ],
    ms: [
      {
        heading: "Ujian kamera telefon",
        paragraphs: [
          "Setiap alat kawalan aircond menghantar inframerah, yang mata manusia tidak nampak dan kamera telefon boleh nampak. Halakan pemancar alat kawalan ke kamera belakang telefon, buka aplikasi kamera, dan tekan butang sambil memerhati skrin.",
          "Jika cahaya ungu atau putih kecil berkelip di hadapan alat kawalan, alat kawalan itu memancar dan kerosakannya pada unit — atau baterinya lemah tetapi belum mati. Jika tiada apa berkelip, alat kawalan tidak menghantar, dan menekan butang tidak akan membantu.",
          "Satu pemeriksaan ini memisahkan alat kawalan mati daripada unit mati dalam sepuluh saat, dan ia perkara pertama sebelum menempah lawatan. Sebahagian besar panggilan \"aircond saya tidak menyahut\" berakhir dengan alat kawalan yang ditinggalkan di birai tingkap panas atau terjatuh dalam air.",
        ],
      },
      {
        heading: "Kemudian yang jelas, mengikut urutan",
        paragraphs: [
          "Bateri. Alat kawalan dengan paparan malap atau paparan yang hanya muncul apabila butang ditekan berjalan dengan hampir tiada tenaga, dan inframerah perlukan arus. Ganti kedua-dua sel, bukan satu.",
          "Mod alat kawalan. Jika unit ditetapkan kepada kipas sahaja, ia akan bertiup tanpa menyejukkan dan kompressor tidak akan bermula — yang terbaca sebagai \"tidak berfungsi\" walaupun alat kawalan elok. Periksa ikon mod ialah kepingan salji, bukan kipas atau titisan air.",
          "Kunci kanak-kanak dan kunci suhu. Banyak alat kawalan ada kombinasi yang mengunci butang, dan paparan kemudian mengabaikan tekanan tanpa ralat. Wajar diperiksa dalam manual untuk kombinasi dua butang, yang biasanya tekan lama dua kekunci.",
          "Tingkap penerima. Habuk, kondensasi atau pelekat pada tingkap gelap kecil pada unit dalaman akan menghalang isyarat tiba. Lap dan cuba lagi dari dua meter, betul-betul di hadapan, dengan alat kawalan dihalakan ke unit dan bukan ke dinding.",
        ],
        table: {
          head: ["Apa yang berlaku", "Biasanya bermaksud", "Apa perlu dibuat"],
          rows: [
            ["Tiada kilauan dari pemancar, paparan kosong", "Bateri habis", "Ganti kedua-dua sel — pembelian kedai, bukan panggilan servis"],
            ["Tiada kilauan, paparan normal", "Alat kawalan gagal, atau kombinasi kunci", "Periksa kombinasi kunci dalam manual; jika tidak, alat kawalan ganti"],
            ["Berkilau, tetapi unit tidak berbunyi", "Penerima atau papan pada unit", "Lap tingkap penerima; kemudian diagnosis RM 120–180"],
            ["Berkilau, unit berbunyi, tiada penyejukan", "Mod ditetapkan kipas atau kering", "Tukar mod ke sejuk; tiada yang rosak"],
            ["Berfungsi hanya dari jarak sangat dekat", "Bateri lemah atau penerima gagal", "Bateri dahulu; jika berterusan, penerima"],
            ["Berfungsi, kemudian unit mengabaikannya selepas bekalan terputus", "Papan perlu set semula", "Matikan pada pengasing seminit, kemudian hidupkan"],
          ],
        },
      },
      {
        heading: "Bila unit yang tidak mendengar",
        paragraphs: [
          "Jika alat kawalan jelas memancar dan unit senyap, kerosakannya dalam litar penerima atau papan. Itu lawatan diagnosis RM 120–180, dan bahagiannya, jika papan, RM 250–450 untuk pembaikan papan kecil atau RM 350–550 universal ke atas untuk penggantian.",
          "Sebelum itu, cuba butang unit sendiri. Kebanyakan unit dinding ada butang kecil di belakang flap depan, biasanya berlabel auto, yang menjalankan unit tanpa alat kawalan. Jika butang itu berfungsi, kompressor dan kawalan elok dan masalahnya terbatas pada bahagian penerima.",
          "Cuba juga mematikan pada pengasing selama seminit. Papan kadangkala terkunci selepas bekalan menurun, dan set semula bersih tidak berbelanja apa-apa — ia perkara pertama yang akan dibuat juruteknik juga.",
        ],
      },
      {
        heading: "Alat kawalan yang hilang, dan yang tidak sepadan",
        paragraphs: [
          "Alat kawalan ganti ialah pembelian kedai, bukan servis aircond, dan kami tidak meletakkan harganya. Yang penting ialah kodnya: alat kawalan universal membawa senarai kod, dan kod yang salah akan menghidupkan dan mematikan unit sambil membuat swing, pemasa atau julat suhu berkelakuan aneh.",
          "Jika unit lama dan alat kawalan asal hilang, alat kawalan universal mungkin tidak mendedahkan setiap fungsi — penderiaan follow-me dan sesetengah pemasa biasanya hilang dahulu. Itu wajar diketahui sebelum anda menyimpulkan mesin kehilangan ciri.",
          "Satu perkara yang tidak patut dibuat ialah membeli alat kawalan untuk jenama lain dan menganggap ia akan berfungsi. Sesetengah kod bertindih, kebanyakannya tidak, dan alat kawalan yang separuh berfungsi lebih sukar didiagnosis daripada yang tidak berbuat apa-apa.",
        ],
      },
      {
        heading: "Berapa kosnya, dan berapa yang tidak sepatutnya",
        paragraphs: [
          "Masalah alat kawalan sepatutnya berharga sebanyak harga bateri atau alat kawalan kedai. Ia menjadi kerja aircond hanya apabila unit tidak menerima, dan kemudian ia diagnosis RM 120–180 sebelum apa-apa bahagian dibincangkan.",
          "Kami tidak akan menyebut harga papan sebelum ujian kamera dan butang unit sendiri dicuba. Kedua-duanya mengambil lima minit, kedua-duanya percuma, dan salah satu daripadanya boleh menamatkan perbualan.",
          "Dan jika juruteknik tiba dan mengganti papan tanpa menguji alat kawalan di hadapan anda, minta ujian itu. Ia pemeriksaan termurah dalam mesin dan ia mengambil masa kurang daripada menulis invois.",
        ],
      },
    ],
    zh: [
      {
        heading: "摄像头测试",
        paragraphs: [
          "每个空调遥控器都在发红外，人眼看不见，手机摄像头看得见。把遥控器发射头对着手机后置摄像头，打开相机 App，一边按键一边看屏幕。",
          "如果遥控器前方有一个小的紫色或者白色光点在闪，遥控器在发射，问题在机器那头 —— 或者电池弱但还没死。如果什么都不闪，遥控器没在发，按多少下都没用。",
          "这一项检查十秒钟就能把「遥控器坏了」和「机器坏了」分开，也是预约上门之前该做的第一件事。很大一部分「空调没反应」的电话，最后是一台被丢在晒得着的窗台上、或者掉进水里的遥控器。",
        ],
      },
      {
        heading: "然后按顺序排明显的",
        paragraphs: [
          "电池。显示屏发暗、或者按住键才显示的遥控器，几乎没电了，而红外需要电流。两节一起换，别只换一节。",
          "遥控器的模式。如果机器被设成只送风，它会吹风但不制冷、压缩机永远不启动 —— 读起来就像「坏了」，其实遥控器好好的。看一眼模式图标是不是雪花，不是风扇、不是水滴。",
          "童锁和温度锁。很多遥控器有组合键锁，锁上之后显示屏对按键毫无反应、也不报错。翻一下说明书里的双键组合，通常是两个键长按。",
          "接收窗。室内机上那个小小的深色窗口被灰、冷凝水或者贴纸盖住，信号就到不了。擦干净，退到两米，正对着机器而不是对着墙再试。",
        ],
        table: {
          head: ["现象", "通常意味着", "该怎么做"],
          rows: [
            ["发射头不闪、屏幕空", "电池没电", "两节一起换 —— 五金店的货，不是叫维修"],
            ["发射头不闪、屏幕正常", "遥控器坏了，或者被组合键锁了", "查说明书里的锁定组合；不行就换遥控器"],
            ["闪、但机器不响", "机器的接收头或者板子", "擦接收窗；然后 RM 120–180 的排查"],
            ["闪、机器响、不制冷", "模式在送风或者除湿", "把模式调回制冷；没有东西坏"],
            ["要贴得很近才有反应", "电池弱，或者接收头将坏", "先换电池；一直这样就查接收头"],
            ["能用，但断电之后机器不理它", "板子要复位", "在隔离开关关一分钟，再开"],
          ],
        },
      },
      {
        heading: "当不听的那一方是机器",
        paragraphs: [
          "遥控器明显在发射、机器却是哑的，故障就在接收电路或者板子上。那是一次 RM 120–180 的诊断上门；如果真的是板子，小修 RM 250–450，换通用板 RM 350–550 起。",
          "在那之前，先按机器自己的按钮。多数壁挂机在前面板后面有一个小按钮，一般标着 auto，不用遥控器就能开。如果那个按钮能用，压缩机和控制系统都是好的，问题就锁在接收这一侧。",
          "也可以把隔离开关关一分钟再开。板子偶尔会在电压跌落之后锁住，一次干净的复位不要钱 —— 反正师傅第一件事也是这个。",
        ],
      },
      {
        heading: "丢了的遥控器，和对不上的遥控器",
        paragraphs: [
          "换遥控器是五金店的买卖，不是空调服务，我们也不标价。要紧的是码：万能遥控器带着一列码，码选错了，机器能开关，但摆风、定时或者温度范围会怪怪的。",
          "机器老了、原装遥控器没了，万能遥控器可能拿不出全部功能 —— 跟随感温和部分定时通常最先消失。在得出「机器少了功能」之前，这一点值得知道。",
          "唯一不要做的，是买一个别家品牌的遥控器然后指望它管用。有些码会重叠，多数不会；半好使的遥控器比完全没反应的更难查。",
        ],
      },
      {
        heading: "该花多少钱，什么不该花",
        paragraphs: [
          "遥控器的问题，应该只花一副电池或者一个五金店遥控器的钱。只有当机器收不到信号时，它才变成空调的活；那时是一次 RM 120–180 的诊断，然后才谈零件。",
          "在摄像头测试和机身按钮都试过之前，我们不会报板子的价。两个都只要五分钟、都不要钱，而且其中任何一个都可能直接结束这场对话。",
          "如果师傅上门、没当着您测遥控器就换板子，请您要求做那个测试。那是整台机器里最便宜的检查，比开票还快。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How can I tell if my remote is transmitting?",
        answer:
          "Point its emitter at a phone camera and press a button. A small purple or white flash on the screen means it is sending; nothing means the remote, not the unit, is the problem.",
      },
      {
        question: "The remote flashes but the unit ignores it. What now?",
        answer:
          "Wipe the receiver window on the indoor unit, try the unit's own auto button, and switch off at the isolator for a minute. If none of that works, it is a receiver or board diagnosis at RM 120–180.",
      },
      {
        question: "Can I use any universal remote?",
        answer:
          "Only with the right code. A wrong code will switch the unit on and off while swing, timer or temperature range behave oddly — and some functions disappear entirely on older units.",
      },
      {
        question: "The unit beeps but does not cool — is the remote broken?",
        answer:
          "No. A beep means the signal arrived. Check the mode: fan-only and dry look like a broken air-cond, and no part needs replacing.",
      },
      {
        question: "Do you supply replacement remotes?",
        answer:
          "A replacement remote is a shop purchase and there is no row for it on our price list. We come out only when the unit is not receiving, and then it starts with a diagnosis at RM 120–180.",
      },
    ],
    ms: [
      {
        question: "Bagaimana saya tahu alat kawalan saya memancar?",
        answer:
          "Halakan pemancarnya ke kamera telefon dan tekan butang. Kilauan ungu atau putih kecil pada skrin bermakna ia menghantar; tiada apa-apa bermakna alat kawalan, bukan unit, masalahnya.",
      },
      {
        question: "Alat kawalan berkelip tetapi unit mengabaikannya. Sekarang?",
        answer:
          "Lap tingkap penerima pada unit dalaman, cuba butang auto unit sendiri, dan matikan pada pengasing seminit. Jika tiada yang berkesan, ia diagnosis penerima atau papan pada RM 120–180.",
      },
      {
        question: "Bolehkah saya guna mana-mana alat kawalan universal?",
        answer:
          "Hanya dengan kod yang betul. Kod salah akan menghidupkan dan mematikan unit sambil swing, pemasa atau julat suhu berkelakuan aneh — dan sesetengah fungsi hilang sepenuhnya pada unit lama.",
      },
      {
        question: "Unit berbunyi tetapi tidak menyejuk — adakah alat kawalan rosak?",
        answer:
          "Tidak. Bunyi bermakna isyarat tiba. Periksa mod: kipas sahaja dan kering kelihatan seperti aircond rosak, dan tiada bahagian perlu diganti.",
      },
      {
        question: "Adakah anda membekalkan alat kawalan ganti?",
        answer:
          "Alat kawalan ganti ialah pembelian kedai dan tiada baris untuknya dalam senarai harga kami. Kami datang hanya apabila unit tidak menerima, dan kemudian ia bermula dengan diagnosis RM 120–180.",
      },
    ],
    zh: [
      {
        question: "怎么知道遥控器有没有在发射？",
        answer:
          "把发射头对着手机摄像头按一下。屏幕上出现小小的紫色或者白色闪光，就是在发；什么都没有，问题在遥控器，不在机器。",
      },
      {
        question: "遥控器闪，机器却不理它，怎么办？",
        answer:
          "擦一下室内机的接收窗、试机器自带的 auto 按钮、把隔离开关关一分钟。都不行，就是接收头或者板子的排查，RM 120–180。",
      },
      {
        question: "随便一个万能遥控器都能用吗？",
        answer:
          "要有对的码。码错了，机器能开关，但摆风、定时或者温度范围会怪怪的 —— 老机器上有些功能还会直接消失。",
      },
      {
        question: "机器响一声但不制冷，是遥控器坏了吗？",
        answer:
          "不是。响一声说明信号到了。看一下模式：送风和除湿看起来就像空调坏了，一个零件都不用换。",
      },
      {
        question: "你们卖替换遥控器吗？",
        answer:
          "替换遥控器是五金店的买卖，价目上没有这一行。我们只在机器收不到信号时上门，那时从 RM 120–180 的诊断开始。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["notCooling", "pcb", "blinkingLight"],
    posts: ["aircond-remote-guide", "aircond-blinking-light-error-codes", "pcb-repair-vs-replace"],
  },
};

export default post;
