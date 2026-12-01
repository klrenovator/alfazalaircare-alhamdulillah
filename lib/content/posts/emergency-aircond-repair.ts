import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "emergency-aircond-repair",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Emergency air-cond repair: what is a real emergency, and what can wait until morning",
    ms: "Pembaikan aircond kecemasan: apa yang benar-benar kecemasan, dan apa yang boleh tunggu pagi",
    zh: "冷气紧急维修：哪些情况真的急，哪些可以等到明天",
  },
  excerpt: {
    en: "Water through the ceiling at 11 pm is an emergency. A unit that is merely warm is not. This is how to triage the call, and what the after-hours visit should cost.",
    ms: "Air menembusi siling pada 11 malam ialah kecemasan. Unit yang hanya suam bukan. Ini cara menilai panggilan itu, dan berapa kos lawatan luar waktu.",
    zh: "晚上十一天花板灌水，是紧急；机器只是不够冷，不是。怎么判断要不要连夜叫人，以及夜间上门该收多少。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/emergency-aircond-repair.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A bucket catching drips under an air conditioner at night, with a torch and phone on the floor",
      ms: "Baldi menadah titisan di bawah aircond pada waktu malam, dengan lampu suluh dan telefon di lantai",
      zh: "夜里用桶接住冷气滴下的水，地上放着手电和手机",
    },
  },
  body: {
    en: [
      {
        heading: "The four genuine emergencies",
        paragraphs: [
          "Water pouring through a ceiling — not dripping, pouring. It soaks plaster, destroys wiring above and can bring the ceiling down. Switch the unit off at the breaker and get someone that night.",
          "A burning smell, smoke, or scorch marks around a socket, plug or indoor unit. That is an electrical fault, not a cooling fault. Isolate the circuit and do not run the unit again until it is inspected.",
          "Sparking, a tripped breaker that will not reset, or a unit that trips the whole house. Also electrical, also urgent.",
          "A refrigerant smell in a small, unventilated room — particularly with an R32 unit — plus no cooling in a room with a baby, an elderly person, or heat-sensitive equipment such as a server or a medicine fridge.",
        ],
      },
      {
        heading: "The first ten minutes, before anyone arrives",
        paragraphs: [
          "Switch off at the breaker, not just the remote. If water is running, put buckets down and move anything electrical away from the drip line. Do not stand on a wet floor to reach a switch.",
          "Do not keep resetting a tripped breaker. A breaker that trips again is protecting you from a fault that has not gone away, and repeated resets can turn a cheap repair into a fire.",
          "Photograph everything before you touch it — the drip, the socket, the error light, the breaker. Those photos are what a technician will ask for, and what an insurer will want later.",
        ],
      },
      {
        heading: "What can honestly wait until morning",
        paragraphs: [
          "Not cold, but running: almost never an emergency. Nothing gets worse overnight except your sleep, and a tired technician at midnight is more likely to misdiagnose than to fix it.",
          "A slow drip into a bucket, a noisy fan, a unit that smells musty, a remote that will not respond: all next-day work. So is a unit that will not turn on at all, unless there is heat-sensitive equipment in the room.",
          "If you are in a rented property, message the landlord and the management office that night anyway, so the record shows when the fault started.",
        ],
      },
      {
        heading: "What an after-hours visit should cost",
        paragraphs: [
          "Expect a call-out premium of RM80 to RM150 on top of the normal diagnostic fee, plus a higher hourly rate after 10 pm or on a public holiday. A diagnostic visit in normal hours is around RM88, and is usually waived if you proceed with the repair.",
          "Be wary of anyone quoting a single large figure before seeing the unit, or demanding a deposit to a personal account at midnight. Desperation pricing is a real thing, and the hours between 11 pm and 2 am are when it happens.",
          "Ask for the call-out charge, the diagnostic charge and the likely repair range in one message before they leave. If they will not put numbers in writing, call the next workshop.",
        ],
      },
      {
        heading: "The three faults behind most night calls",
        paragraphs: [
          "A blocked drain. The drain pan overflows and water comes through the unit or the ceiling. It is a 20-minute fix with a wet vacuum and a flush, and it is the most common late-night call by a wide margin.",
          "A failed capacitor or fan motor. The compressor hums and stops, or the indoor fan does not turn, and the unit shuts itself down. Cheap parts, quick diagnosis, but not something to attempt yourself.",
          "A tripped breaker caused by a wet connection, a degraded cable, or a failing compressor. This is the one that needs an electrician as well as an air-cond technician, and the one where a night visit is genuinely justified.",
        ],
      },
      {
        heading: "How to need fewer of these calls",
        paragraphs: [
          "Label the breakers so anyone in the house can isolate the right circuit in seconds. Keep a torch, two buckets and a stack of old towels where you can reach them in the dark.",
          "Have the drain flushed at every service, not just when it blocks. Most overflow emergencies are a year of biofilm that nobody looked at.",
          "Save the number of a workshop that answers at night, before you need it. The worst time to compare three companies is while water is running down a wall.",
        ],
      },
    ],
    ms: [
      {
        heading: "Empat kecemasan sebenar",
        paragraphs: [
          "Air mencurah melalui siling — bukan menitis, mencurah. Ia membasahi plaster, merosakkan pendawaian di atas dan boleh meruntuhkan siling. Matikan unit pada pemutus dan dapatkan bantuan malam itu.",
          "Bau terbakar, asap, atau kesan hangus di sekitar soket, palam atau unit dalaman. Itu kerosakan elektrik, bukan penyejukan. Asingkan litar dan jangan hidupkan unit semula sehingga diperiksa.",
          "Percikan api, pemutus yang tidak boleh direset, atau unit yang memutuskan bekalan seluruh rumah. Juga elektrik, juga mendesak.",
          "Bau refrigeran dalam bilik kecil tanpa pengudaraan — terutama dengan unit R32 — serta tiada penyejukan di bilik yang ada bayi, warga emas, atau peralatan sensitif haba seperti pelayan atau peti sejuk ubat.",
        ],
      },
      {
        heading: "Sepuluh minit pertama, sebelum sesiapa tiba",
        paragraphs: [
          "Matikan pada pemutus, bukan hanya alat kawalan. Jika air mengalir, letak baldi dan jauhkan barang elektrik dari laluan titisan. Jangan berdiri di lantai basah untuk mencapai suis.",
          "Jangan terus menekan pemutus yang trip. Pemutus yang trip semula sedang melindungi anda daripada kerosakan yang belum hilang, dan penekanan berulang boleh menukar pembaikan murah kepada kebakaran.",
          "Ambil gambar semuanya sebelum disentuh — titisan, soket, lampu ralat, pemutus. Gambar itu yang akan diminta juruteknik, dan yang akan diperlukan oleh insurans kemudian.",
        ],
      },
      {
        heading: "Apa yang jujurnya boleh tunggu pagi",
        paragraphs: [
          "Tidak sejuk tetapi berjalan: hampir tidak pernah kecemasan. Tiada apa yang menjadi lebih buruk semalaman kecuali tidur anda, dan juruteknik yang letih pada tengah malam lebih cenderung salah diagnosis daripada membaiki.",
          "Titisan perlahan ke dalam baldi, kipas bising, unit berbau hapak, alat kawalan tidak bertindak: semuanya kerja esok. Begitu juga unit yang tidak menyala langsung, kecuali ada peralatan sensitif haba di bilik itu.",
          "Jika anda menyewa, hantar mesej kepada tuan rumah dan pejabat pengurusan malam itu juga, supaya rekod menunjukkan bila kerosakan bermula.",
        ],
      },
      {
        heading: "Berapa kos lawatan luar waktu",
        paragraphs: [
          "Jangkakan premium panggilan RM80 hingga RM150 di atas caj diagnostik biasa, serta kadar sejam lebih tinggi selepas 10 malam atau pada cuti umum. Lawatan diagnostik dalam waktu biasa sekitar RM88, dan selalunya dikecualikan jika anda meneruskan pembaikan.",
          "Berhati-hati dengan sesiapa yang menyebut satu angka besar sebelum melihat unit, atau meminta deposit ke akaun peribadi pada tengah malam. Harga keputusasaan itu nyata, dan waktu antara 11 malam hingga 2 pagi ialah masanya.",
          "Minta caj panggilan, caj diagnostik dan julat pembaikan dalam satu mesej sebelum mereka bertolak. Jika mereka enggan meletakkan angka secara bertulis, hubungi bengkel seterusnya.",
        ],
      },
      {
        heading: "Tiga kerosakan di sebalik kebanyakan panggilan malam",
        paragraphs: [
          "Saliran tersumbat. Dulang melimpah dan air keluar melalui unit atau siling. Ia pembaikan 20 minit dengan pembersih basah dan siraman, dan ia panggilan lewat malam paling biasa.",
          "Kapasitor atau motor kipas yang gagal. Pemampat berdengung lalu berhenti, atau kipas dalaman tidak berpusing, dan unit mematikan diri. Alat ganti murah, diagnosis pantas, tetapi bukan untuk dicuba sendiri.",
          "Pemutus trip disebabkan sambungan basah, kabel merosot, atau pemampat yang gagal. Inilah yang memerlukan juruelektrik serta juruteknik aircond, dan yang benar-benar wajar dikunjungi malam.",
        ],
      },
      {
        heading: "Cara mengurangkan panggilan sebegini",
        paragraphs: [
          "Label pemutus supaya sesiapa di rumah boleh mengasingkan litar betul dalam beberapa detik. Simpan lampu suluh, dua baldi dan timbunan tuala lama di tempat yang mudah dicapai dalam gelap.",
          "Siram saliran pada setiap servis, bukan hanya apabila tersumbat. Kebanyakan kecemasan limpahan ialah setahun biofilm yang tiada siapa periksa.",
          "Simpan nombor bengkel yang menjawab pada waktu malam, sebelum anda memerlukannya. Masa paling teruk untuk membandingkan tiga syarikat ialah ketika air mengalir di dinding.",
        ],
      },
    ],
    zh: [
      {
        heading: "真正算紧急的四种情况",
        paragraphs: [
          "水从天花板灌下来 —— 是灌，不是滴。它会泡坏石膏、毁掉上面的电线，甚至让天花板塌下来。先在断路器关掉，当晚就要有人来看。",
          "有焦味、冒烟，或者插座、插头、室内机周围有烧焦痕迹。这是电气故障，不是制冷故障。断开回路，检查之前不要再用。",
          "打火、断路器跳了推不回去，或者一开冷气全屋断电。同样属于电气，同样急。",
          "小房间、不通风，闻到冷媒味（尤其是 R32 机），同时房间里有婴儿、老人，或者对温度敏感的设备，比如服务器、药品冰箱。",
        ],
      },
      {
        heading: "人还没到之前的十分钟",
        paragraphs: [
          "在断路器关，不是只按遥控器。水在流，就摆桶、把电器搬离滴水线。不要站在湿地上伸手去够开关。",
          "跳了的断路器不要反复推。它一跳再跳，是在替你挡一个还没消失的故障；反复推，可能把一次便宜的维修变成一场火灾。",
          "动手之前全部拍下来：滴水的位置、插座、故障灯、断路器。这些照片是技师会问你要的，也是日后保险会要的。",
        ],
      },
      {
        heading: "哪些可以老实地等到天亮",
        paragraphs: [
          "不冷但还在转：几乎永远不算紧急。过一夜，除了你睡不好，什么都不会更糟；而半夜里一个累了的技师，误判的概率比修好的概率高。",
          "慢慢滴进桶里、风扇吵、有霉味、遥控器没反应 —— 都是明天的事。完全开不了机也一样，除非房间里有怕热的设备。",
          "如果是租的房子，当晚照样发消息给房东和管理处，让记录显示故障是什么时候开始的。",
        ],
      },
      {
        heading: "夜间上门该收多少",
        paragraphs: [
          "正常诊断费之外，加收 RM80 到 RM150 的上门附加费；晚上十点后或公共假期，工时单价更高。正常时段的诊断约 RM88，如果你接着做维修，通常会折抵。",
          "还没看到机器就报一个很大的总价，或者半夜要你转订金到私人账户的，要小心。「趁急开价」是真事，最容易发生在晚上十一点到凌晨两点。",
          "让他出门前用一条消息写清：上门费、诊断费、可能的维修区间。不肯把数字写下来的，就打下一家。",
        ],
      },
      {
        heading: "半夜的电话，八成是这三个故障",
        paragraphs: [
          "排水堵了。接水盘溢出来，水从机器或天花板漏下。用吸水机和一次冲洗，二十分钟的事 —— 却是最常见的深夜来电，远远超过其他原因。",
          "电容或风扇马达坏了。压缩机嗡一声停，或者室内风轮不转，机器自我保护停机。零件便宜、诊断快，但不要自己动手。",
          "断路器跳闸，起因是接头进水、电缆老化，或者压缩机将坏。这一种既需要电工也需要冷气技师，也是夜间上门真正合理的场景。",
        ],
      },
      {
        heading: "怎样让这种电话变少",
        paragraphs: [
          "给断路器贴上标签，让家里任何人都能在几秒内关对那一条。手电、两个桶、一叠旧毛巾，放在黑灯瞎火也摸得到的地方。",
          "每次保养都通一次排水，而不是等它堵了才通。多数「水漫出来」的紧急情况，是一年没人看过的生物膜。",
          "在需要之前，先存一个夜里会接电话的工场号码。最不适合比较三家公司的时刻，就是水正顺着墙往下流的时候。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["waterLeaking", "tripping"],
  },
};

export default post;
