import type { BlogPost } from "@/lib/content/types";

/**
 * Guide — the room, not the machine.
 *
 * A split unit pulls at the top and blows at the bottom, and almost every
 * "my air-cond is weak" that is not a fault is one of those two paths being
 * obstructed. Cheap to check, free to fix.
 */
const post: BlogPost = {
  slug: "furniture-blocking-airflow",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Why the room is cold at the ceiling and warm at the bed",
    ms: "Mengapa bilik sejuk di siling dan panas di katil",
    zh: "为什么天花板那儿是凉的，床上却是热的",
  },
  excerpt: {
    en: "A split unit pulls air in at the top and blows it out at the bottom. Block either path — a wardrobe, a curtain, a ceiling fan pointed the wrong way — and the machine loses half its capacity to the room it is standing in.",
    ms: "Unit split menarik udara masuk di atas dan meniupnya keluar di bawah. Halang mana-mana laluan — almari, langsir, kipas siling yang menghala ke arah salah — dan mesin kehilangan separuh kapasitinya kepada bilik tempat ia berdiri.",
    zh: "分体机从上方吸风、从下方出风。堵住任何一条路径 —— 衣柜、窗帘、朝错方向的吊扇 —— 机器就把一半能力浪费在它自己所在的那个房间里。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/furniture-blocking-airflow.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A tall wardrobe standing close to the front of a wall-mounted air-conditioner in a Malaysian bedroom, with a curtain hanging beside the louvres",
      ms: "Almari tinggi berdiri dekat dengan bahagian depan penghawa dingin dinding di bilik tidur Malaysia, dengan langsir tergantung di sebelah louvre",
      zh: "马来西亚卧室里，一个高衣柜紧贴着壁挂空调的前方，出风口旁边垂着窗帘",
    },
  },
  body: {
    en: [
      {
        heading: "Two paths, and both can be blocked",
        paragraphs: [
          "An indoor unit is a box with a fan in it. Room air enters through the grille on top, passes across the coil and comes out of the louvres at the bottom front. Both of those paths are in the room, and both are routinely blocked by furniture that was placed after the air-cond was installed.",
          "Block the return and the unit cannot get enough air to give up its heat to — the coil runs cold, the airflow is weak, and in humid weather the coil starts to ice. Block the supply and the cold air lands on the back of a wardrobe instead of circulating, so the sensor in the return sees a room that never gets cool.",
          "Neither is a fault, and neither will be fixed by a service. Both are fixed by moving something, which is why they are worth checking before booking anybody.",
        ],
      },
      {
        heading: "The three classic obstructions",
        paragraphs: [
          "The wardrobe in front of the unit. A tall cabinet placed against the same wall, close to the louvres, catches the supply air and bounces it back into the return a few centimetres away. The machine behaves as though the room is already cold, because the air it is measuring is its own output.",
          "The curtain that hangs past the louvre. A full-length curtain drawn across the window beside the unit can sit directly in the supply path, and a light curtain will be pulled towards the grille by the return. The room gets a curtain full of cold air and a bed that stays warm.",
          "The ceiling fan turning the wrong way, or mounted too close. A fan blowing upwards pushes cold air along the ceiling and straight back into the return grille. The air-cond then thinks the room is at setpoint while the occupied zone below is two degrees warmer.",
        ],
      },
      {
        heading: "Louvre direction is not decoration",
        paragraphs: [
          "The louvres should send air along the ceiling or across the room, not straight down onto a bed or a sofa. Cold air that lands directly on a person feels cold to them and leaves the rest of the room stratified — which is why one person in the room is shivering and the thermometer says 27 °C.",
          "Pointed at a wall, the supply loses its throw and stalls: the air drops in front of the unit and returns to the grille without crossing the room. That is the short circuit described above, and it is the single most common cause of a bedroom that is cold near the machine and warm at the far corner.",
          "The correct setting is usually horizontal or slightly upward for cooling, with the swing left on so the air is distributed rather than parked in one place — unless the swing motor is noisy, in which case a fixed angle is the quieter choice.",
        ],
        table: {
          head: ["What is in the way", "What it does to the machine", "What to try first"],
          rows: [
            ["Wardrobe or cabinet facing the louvres", "Supply bounces straight back into the return", "Move it 30 cm clear, or turn the louvres away from it"],
            ["Curtain hanging into the supply path", "Cold air lands on fabric; the room gets none", "Shorten or tie back; a heavier curtain sags less"],
            ["Ceiling fan blowing upwards near the unit", "Cold air short-circuits back to the return", "Reverse the fan for the cool months, or slow it"],
            ["Shelf or partition above the unit", "Restricts the return; the coil starves and can ice", "Clear the space above the grille"],
            ["Sofa or bed directly under the louvres", "Cold air pools on one spot; the rest of the room stratifies", "Angle the louvres along the ceiling"],
            ["A door left open to a hot corridor", "The machine cools a corridor it was never sized for", "Close the door during the hottest hours"],
          ],
        },
      },
      {
        heading: "The two-minute test",
        paragraphs: [
          "Run the unit for twenty minutes with the room shut. Hold a tissue against the top grille: it should be pulled firmly against the mesh. If it flutters or falls away, the return is restricted — check the filter first, then whatever is standing above or in front of the unit.",
          "Then measure. Room air and supply air, with any thermometer: 8–10 °C of difference is a healthy machine. If the difference is right but the room is still warm at the far end, the problem is distribution, not capacity — the air is being delivered and then not circulating.",
          "And walk the room. Stratification is easy to feel: ankle height and chest height can differ by two or three degrees in a room with a short-circuited supply, and the fix is a louvre angle and a fan, not a bigger machine.",
        ],
      },
      {
        heading: "What this is worth in ringgit",
        paragraphs: [
          "Moving a wardrobe costs nothing. A service is RM 120–170 for a wall unit; a chemical wash is RM 160–250. If the airflow problem is caused by furniture and not by a matted coil, a wash buys you a clean coil and the same weak airflow.",
          "That is not an argument against servicing — a matted coil is a real cause and the wash is the right row for it. It is an argument for checking the room first, because the two failures feel identical from the bed and cost very different amounts to fix.",
          "The one case where the room cannot be fixed is a unit installed in the wrong place: behind a wardrobe that cannot move, in a corner where the supply has nowhere to throw, or above a door that is always open. That is an installation mistake, and the honest answer at replacement time is a different position, not a bigger unit.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua laluan, dan kedua-duanya boleh tersekat",
        paragraphs: [
          "Unit dalaman ialah kotak dengan kipas di dalamnya. Udara bilik masuk melalui jeriji di atas, melalui gegelung dan keluar dari louvre di bahagian bawah depan. Kedua-dua laluan itu berada di dalam bilik, dan kedua-duanya selalu disekat oleh perabot yang diletakkan selepas aircond dipasang.",
          "Sekat aliran kembali dan unit tidak dapat udara yang cukup untuk melepaskan habanya — gegelung berjalan sejuk, aliran udara lemah, dan dalam cuaca lembap gegelung mula berais. Sekat bekalan dan udara sejuk mendarat pada belakang almari dan bukan beredar, jadi sensor dalam aliran kembali melihat bilik yang tidak pernah sejuk.",
          "Kedua-duanya bukan kerosakan, dan kedua-duanya tidak akan dibaiki oleh servis. Kedua-duanya dibaiki dengan mengalihkan sesuatu, sebab itulah ia wajar diperiksa sebelum menempah sesiapa.",
        ],
      },
      {
        heading: "Tiga sekatan klasik",
        paragraphs: [
          "Almari di hadapan unit. Kabinet tinggi yang diletakkan pada dinding yang sama, dekat dengan louvre, menangkap udara bekalan dan memantulkannya kembali ke aliran kembali beberapa sentimeter jauhnya. Mesin berkelakuan seolah-olah bilik sudah sejuk, kerana udara yang diukurnya ialah outputnya sendiri.",
          "Langsir yang tergantung melepasi louvre. Langsir panjang yang ditarik merentasi tingkap di sebelah unit boleh duduk terus dalam laluan bekalan, dan langsir ringan akan ditarik ke arah jeriji oleh aliran kembali. Bilik mendapat langsir penuh udara sejuk dan katil yang kekal panas.",
          "Kipas siling berpusing arah salah, atau dipasang terlalu dekat. Kipas yang meniup ke atas menolak udara sejuk sepanjang siling dan terus kembali ke jeriji aliran kembali. Aircond kemudian menyangka bilik sudah pada titik set sedangkan zon di bawah dua darjah lebih panas.",
        ],
      },
      {
        heading: "Arah louvre bukan hiasan",
        paragraphs: [
          "Louvre sepatutnya menghantar udara sepanjang siling atau merentasi bilik, bukan terus ke bawah ke atas katil atau sofa. Udara sejuk yang mendarat terus pada seseorang terasa sejuk kepadanya dan membiarkan seluruh bilik berstrata — sebab itulah seorang dalam bilik menggigil sedangkan termometer menunjukkan 27 °C.",
          "Dihalakan pada dinding, bekalan kehilangan jangkauannya dan terhenti: udara jatuh di hadapan unit dan kembali ke jeriji tanpa merentasi bilik. Itulah litar pintas yang disebut di atas, dan ia punca paling biasa bilik tidur yang sejuk dekat mesin dan panas di sudut jauh.",
          "Tetapan yang betul biasanya mendatar atau sedikit ke atas untuk penyejukan, dengan ayunan dibiarkan hidup supaya udara diedarkan dan bukan diletakkan di satu tempat — kecuali motor ayunan bising, dan dalam kes itu sudut tetap ialah pilihan yang lebih senyap.",
        ],
        table: {
          head: ["Apa yang menghalang", "Apa ia lakukan pada mesin", "Apa yang patut dicuba dahulu"],
          rows: [
            ["Almari atau kabinet menghadap louvre", "Bekalan memantul terus ke aliran kembali", "Alihkan 30 cm lebih lapang, atau pusingkan louvre menjauhinya"],
            ["Langsir tergantung ke dalam laluan bekalan", "Udara sejuk mendarat pada kain; bilik tidak dapat apa-apa", "Pendekkan atau ikat; langsir lebih berat kurang melendut"],
            ["Kipas siling meniup ke atas dekat unit", "Udara sejuk memintas kembali ke aliran kembali", "Songsangkan kipas untuk bulan sejuk, atau perlahan kannya"],
            ["Rak atau sekatan di atas unit", "Menyekat aliran kembali; gegelung kelaparan dan boleh berais", "Kosongkan ruang di atas jeriji"],
            ["Sofa atau katil terus di bawah louvre", "Udara sejuk bertakung di satu tempat; bilik berstrata", "Halakan louvre sepanjang siling"],
            ["Pintu dibiarkan terbuka ke koridor panas", "Mesin menyejukkan koridor yang ia tidak direka untuknya", "Tutup pintu pada jam paling panas"],
          ],
        },
      },
      {
        heading: "Ujian dua minit",
        paragraphs: [
          "Jalankan unit dua puluh minit dengan bilik tertutup. Tekapkan tisu pada jeriji atas: ia sepatutnya ditarik kuat pada jaringan. Jika ia bergegar atau jatuh, aliran kembali tersekat — periksa penapis dahulu, kemudian apa sahaja yang berdiri di atas atau di hadapan unit.",
          "Kemudian ukur. Udara bilik dan udara bekalan, dengan termometer apa pun: perbezaan 8–10 °C ialah mesin sihat. Jika perbezaannya betul tetapi bilik masih panas di hujung jauh, masalahnya pengedaran, bukan kapasiti — udara dihantar dan kemudian tidak beredar.",
          "Dan berjalan keliling bilik. Stratifikasi mudah dirasa: paras buku lali dan paras dada boleh berbeza dua tiga darjah dalam bilik dengan bekalan litar pintas, dan pembetulannya ialah sudut louvre dan kipas, bukan mesin lebih besar.",
        ],
      },
      {
        heading: "Apa nilainya dalam ringgit",
        paragraphs: [
          "Mengalihkan almari tidak berharga apa-apa. Servis RM 120–170 untuk unit dinding; cucian kimia RM 160–250. Jika masalah aliran udara disebabkan perabot dan bukan gegelung berlapis, cucian membeli gegelung bersih dan aliran udara lemah yang sama.",
          "Itu bukan hujah menentang servis — gegelung berlapis ialah punca sebenar dan cucian ialah baris yang betul untuknya. Ia hujah untuk memeriksa bilik dahulu, kerana dua kegagalan itu terasa serupa dari atas katil dan kos membaikinya sangat berbeza.",
          "Satu-satunya kes di mana bilik tidak boleh dibaiki ialah unit yang dipasang di tempat salah: di belakang almari yang tidak boleh dialihkan, di sudut yang bekalan tidak ada tempat untuk dilemparkan, atau di atas pintu yang selalu terbuka. Itu kesilapan pemasangan, dan jawapan jujur semasa penggantian ialah kedudukan berbeza, bukan unit lebih besar.",
        ],
      },
    ],
    zh: [
      {
        heading: "两条路径，两条都可能被堵",
        paragraphs: [
          "室内机就是个装着风扇的盒子。房间空气从上方格栅进来，穿过盘管，从下方出风口出去。这两条路径都在房间里，而它们经常被装空调之后才搬进来的家具堵住。",
          "堵住回风，机器就拿不到足够的空气去放热 —— 盘管跑得很冷、风量很弱，潮湿天气里盘管开始结冰。堵住出风，冷气打在衣柜背上而不是循环出去，回风口的传感器看到的，就永远是一个不凉的房间。",
          "这两样都不是故障，也不会被一次保养修好。它们的解法是挪开点东西 —— 所以值得在约人之前先看一眼。",
        ],
      },
      {
        heading: "三种最典型的挡法",
        paragraphs: [
          "机器正前方的衣柜。一个高柜贴着同一面墙、靠近出风口，把送风挡住弹回去，几厘米之外就是回风口。机器以为房间已经凉了，因为它量到的是自己的出风。",
          "窗帘垂过出风口。机器旁边那扇窗的长窗帘，拉上时正好落在送风路径上；轻的窗帘还会被回风吸向格栅。结果是窗帘里全是冷气，床上还是热的。",
          "吊扇转错方向，或者装得太近。往上吹的吊扇把冷气沿天花板推回回风格栅，空调以为房间到位了，而人待的那一层还高两度。",
        ],
      },
      {
        heading: "出风方向不是装饰",
        paragraphs: [
          "出风口应该把风沿着天花板或横过房间送出去，而不是直直地吹到床上或沙发上。冷气直接打在人身上，他觉得冷，房间其余部分却分层 —— 所以才有一个人发抖、温度计写着 27 °C 的场面。",
          "对着墙吹，送风射程就没了：冷气在机器前面掉下来，没穿过房间就回到格栅。这就是上面说的短路，也是「机器附近凉、远角热」最常见的成因。",
          "正确的设定通常是制冷时保持水平或略微向上，摆风开着让空气铺开而不是停在一处 —— 除非摆风电机响，那时固定一个角度更安静。",
        ],
        table: {
          head: ["挡着的是什么", "对机器做了什么", "先试什么"],
          rows: [
            ["衣柜或柜子正对出风口", "送风直接弹回回风", "挪开留出 30 cm，或者把出风转向别处"],
            ["窗帘垂进送风路径", "冷气落在布上，房间一点没沾到", "剪短或绑起；厚一点的窗帘垂得没那么厉害"],
            ["机器附近往上吹的吊扇", "冷气短路回回风口", "凉季把吊扇反转，或者开小一档"],
            ["机器上方的架子或隔断", "限制回风，盘管饿风并可能结冰", "把格栅上方空出来"],
            ["沙发或床就在出风口下", "冷气只在一处堆积，房间分层", "把出风沿着天花板送"],
            ["门开着通向热走廊", "机器在给一条它从来没被设计过的走廊降温", "最热的几个小时关门"],
          ],
        },
      },
      {
        heading: "两分钟的测试",
        paragraphs: [
          "关好房间，开机二十分钟。把一张纸巾贴在上方格栅上：正常应该被牢牢吸住。飘动或者掉下来，回风就被限制了 —— 先看滤网，再看机器上方或前方站着什么。",
          "然后量。室温和出风温度，什么温度计都行：差 8–10 °C 是健康机器。差值正常、远端还是热，那是配送问题不是能力问题 —— 风送出来了，但没循环起来。",
          "再在房间里走一圈。分层很好感觉：送风短路时，脚踝高度和胸口高度能差两三度；解法是一个出风角度和一台风扇，不是一台更大的机器。",
        ],
      },
      {
        heading: "这值多少钱",
        paragraphs: [
          "挪一下衣柜，不花钱。保养壁挂机 RM 120–170，化学清洗 RM 160–250。如果风量问题是家具造成的而不是盘管结毡，洗一次买到的是一块干净的盘管，风量还是那么弱。",
          "这不是反对保养 —— 盘管结毡是真实成因，清洗就是它该有的那一行。这是主张先看房间：因为从床上感觉，两种故障一模一样，而修起来的价钱差得很远。",
          "唯一救不回来的房间，是机器装错了位置：藏在挪不动的衣柜后面、在角落出风无处可去、或者在一扇永远开着的门上方。那是安装错误，换机那天诚实的答案是换个位置，不是换大两匹。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How much space does an indoor unit need in front of it?",
        answer:
          "Enough for the supply air to leave the louvres and travel — a clear metre in front is comfortable, and 30 cm clear of a wardrobe is the minimum worth trying. The manual's clearances are minimums for the machine, not for comfort.",
      },
      {
        question: "Will a ceiling fan make the air-cond less effective?",
        answer:
          "A fan blowing upwards near the unit can push cold air back into the return and short-circuit the room. Reversed for the cool months, or run on a low speed, it improves comfort at a higher setpoint instead.",
      },
      {
        question: "Why is my room cold near the air-cond and warm on the other side?",
        answer:
          "Distribution, not capacity — usually louvres pointed at a wall or straight down, plus a supply that drops before it crosses the room. Angle the louvres along the ceiling, keep the swing on, and let a fan mix the air.",
      },
      {
        question: "Should I book a service to fix weak airflow?",
        answer:
          "Check the room first: filter, tissue on the grille, what is in front of the unit. If the coil is visibly matted, a chemical wash at RM 160–250 is the right row. If the coil is clean, a wash will not change the airflow.",
      },
      {
        question: "Can a unit be moved if it was installed in a bad position?",
        answer:
          "Yes — dismantling is RM 120–180 for a wall unit and relocation RM 530–690, which is a real cost. It is worth weighing against living with a room that will never distribute air properly, especially at replacement time.",
      },
    ],
    ms: [
      {
        question: "Berapa ruang yang diperlukan di hadapan unit dalaman?",
        answer:
          "Cukup untuk udara bekalan keluar dari louvre dan bergerak — satu meter lapang di hadapan adalah selesa, dan 30 cm lapang daripada almari ialah minimum yang wajar dicuba. Kelegaan dalam manual ialah minimum untuk mesin, bukan untuk keselesaan.",
      },
      {
        question: "Adakah kipas siling mengurangkan keberkesanan aircond?",
        answer:
          "Kipas yang meniup ke atas dekat unit boleh menolak udara sejuk kembali ke aliran kembali dan memintas bilik. Disongsangkan untuk bulan sejuk, atau dijalankan pada kelajuan rendah, ia menambah keselesaan pada titik set lebih tinggi.",
      },
      {
        question: "Mengapa bilik saya sejuk dekat aircond dan panas di sebelah sana?",
        answer:
          "Pengedaran, bukan kapasiti — biasanya louvre dihalakan pada dinding atau terus ke bawah, ditambah bekalan yang jatuh sebelum merentasi bilik. Halakan louvre sepanjang siling, biarkan ayunan hidup, dan biarkan kipas mencampur udara.",
      },
      {
        question: "Patutkah saya menempah servis untuk membaiki aliran udara lemah?",
        answer:
          "Periksa bilik dahulu: penapis, tisu pada jeriji, apa yang ada di hadapan unit. Jika gegelung kelihatan berlapis, cucian kimia RM 160–250 ialah baris yang betul. Jika gegelung bersih, cucian tidak akan mengubah aliran udara.",
      },
      {
        question: "Bolehkah unit dipindahkan jika ia dipasang di kedudukan buruk?",
        answer:
          "Boleh — membuka RM 120–180 untuk unit dinding dan pengalihan RM 530–690, iaitu kos sebenar. Wajar ditimbang dengan hidup dalam bilik yang tidak akan mengedar udara dengan betul, terutamanya pada masa penggantian.",
      },
    ],
    zh: [
      {
        question: "室内机前面需要留多少空间？",
        answer:
          "够送风出来、走得动 —— 前面留一米比较舒服，跟衣柜之间至少留 30 cm 是值得一试的下限。说明书上的净空是给机器的最低要求，不是给舒服的要求。",
      },
      {
        question: "吊扇会让空调效果变差吗？",
        answer:
          "机器附近往上吹的吊扇，会把冷气压回回风口、让房间短路。凉季反转方向，或者开低档，反而能在更高的设定温度下更舒服。",
      },
      {
        question: "为什么空调附近凉、另一边热？",
        answer:
          "是配送不是能力 —— 通常是出风对着墙或直吹向下，送风没穿过房间就掉下来了。把出风沿着天花板送，摆风开着，再让风扇把空气搅匀。",
      },
      {
        question: "风量弱要不要约保养？",
        answer:
          "先看房间：滤网、格栅上的纸巾测试、机器前面挡了什么。盘管明显结毡，RM 160–250 的化学清洗就是对的；盘管干净，洗了风量也不会变。",
      },
      {
        question: "装在坏位置的机器能挪吗？",
        answer:
          "能 —— 壁挂机拆机 RM 120–180，移机 RM 530–690，是真金白银的成本。值不值得，跟「一辈子住在一间永远配送不好的房间里」比一比，换机那年尤其值得算。",
      },
    ],
  },
  related: {
    services: ["servicing", "installation"],
    problems: ["weakAirflow", "notCooling", "highBill"],
    posts: ["how-an-aircond-works", "aircond-hp-room-size-guide", "aircond-not-cold-causes"],
  },
};

export default post;
