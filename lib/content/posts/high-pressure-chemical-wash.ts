import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "high-pressure-chemical-wash",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Why a proper pressure flush fixes a leaking air-cond — and when it does not",
    ms: "Kenapa kumbahan tekanan yang betul menyelesaikan aircond yang menitis — dan bila ia tidak",
    zh: "为什么正规的压力冲洗能治好漏水的冷气 —— 以及什么时候治不好",
  },
  excerpt: {
    en: "Most dripping units are not broken. They are draining badly. Here is what the flush actually clears, and the four causes it cannot fix.",
    ms: "Kebanyakan unit yang menitis tidak rosak. Ia mengalir dengan buruk. Ini apa yang kumbahan itu sebenarnya buang, dan empat punca yang ia tidak dapat baiki.",
    zh: "多数滴水的机器没有坏，只是排不好。这是冲洗真正清掉的东西，以及它修不好的四个原因。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/high-pressure-chemical-wash.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician flushing an air-cond drain line with a pressure pump while cleaning solution foams on the coil",
      ms: "Juruteknik mengumbah saluran saliran aircond dengan pam tekanan sementara larutan cucian berbuih pada gegelung",
      zh: "技师用压力泵冲洗冷气排水管，同时盘管上是起泡的清洗液",
    },
  },
  body: {
    en: [
      {
        heading: "What actually makes water come out of a wall unit",
        paragraphs: [
          "Condensate collects in a shallow pan under the coil and drains by gravity through a small pipe. When that pipe narrows — slime, dust, biofilm — the pan fills faster than it empties, until it overflows and water comes out of the casing.",
          "In that situation nothing is broken. The machine is working exactly as designed and the drain is not. A pressure flush and a proper pan clean restores the whole thing in one visit.",
        ],
      },
      {
        heading: "What a pressure flush does that a bottle of water does not",
        paragraphs: [
          "Pouring water down the end of the drain tests whether it flows; it does not remove the biofilm lining the pipe. A pump delivers a volume of water at enough pressure to push the slime out of the tube rather than around it.",
          "Done properly, the flush is followed by a pan clean — because the pan is where the biofilm grew in the first place — and by a test where the technician pours water into the pan and watches it leave at the discharge point, not at the indoor unit.",
        ],
      },
      {
        heading: "The coil matters too, and that is where pressure gets risky",
        paragraphs: [
          "A blocked coil causes a different leak: the coil ices, the ice melts, and the meltwater overwhelms the pan. Cleaning the coil restores normal condensate flow and stops the overflow.",
          "But the coil's fins are thin aluminium, and a high-pressure jet can flatten them permanently. The correct order is chemical first, then a gentle flush — attacking the material that holds the dust, not the metal it sits on.",
        ],
      },
      {
        heading: "Four leaks a wash cannot fix",
        paragraphs: [
          "A cracked or corroded drain pan. The water appears after a wash because the wash was thorough enough to show the crack.",
          "A unit that is not level, so water collects at one corner instead of the outlet.",
          "A drain pipe with a low point or an upward section, where water sits and slime regenerates within weeks.",
          "Ice from low refrigerant. If the coil ices because the system is short of gas, drying the drain will not stop the meltwater — the leak is really a refrigerant problem.",
        ],
      },
      {
        heading: "The signs you are about to get a repeat visit",
        paragraphs: [
          "Water starts dripping again within two weeks of a wash. That means the cause was not addressed — a low point in the pipe, a pan that should be replaced, a unit that needs levelling, or a coil still icing.",
          "A technician who tests the drain with actual water before leaving, and shows you the flow at the outside end, is a technician who has removed the cause rather than the symptom.",
        ],
      },
      {
        heading: "What to ask for",
        paragraphs: [
          "Ask for the drain to be flushed under pressure, the pan to be cleaned, and the flow tested at the discharge. Ask whether the coil was chemically washed or just hosed, and whether the unit is level.",
          "If the drip returns, the same technician should come back inside the service warranty. That is the test of whether the first visit was done properly.",
        ],
      },
      {
        heading: "Where pressure helps, and where it does damage",
        paragraphs: [
          "Pressure is not a setting you turn up when a unit is very dirty. It is a tool with a correct use and three wrong ones, and the wrong ones are all invisible until the following year — which is why the damage is so often blamed on the machine.",
        ],
        table: {
          head: ["What is being cleaned", "Is pressure right?", "Why"],
          rows: [
            ["Drain line, flushed from the pan end", "Yes, low pressure", "It clears slime plugs that a wire cannot reach"],
            ["Coil front face, from 30 cm", "Yes, with a fan pattern", "Fins bend at close range with a straight jet"],
            ["Coil from the back, without removing it", "No", "The dirt goes into the fins and stays there"],
            ["Blower wheel while still fitted", "No", "Water and debris go into the housing and the motor"],
            ["Electrical box, sensors, PCB area", "Never", "A single direct jet writes off the board"],
          ],
        },
      },
      {
        heading: "What a safe pressure wash requires",
        paragraphs: [
          "If a technician is going to use pressure at all, four conditions separate a flush from a flood. You do not need to watch the whole job, but these four are visible from the doorway.",
        ],
        bullets: [
          "The power is isolated at the breaker, not just switched off on the remote.",
          "The area around the unit is sheeted — a wet ceiling and a wet sofa are the usual collateral damage.",
          "The drain is tested with a bucket at the outlet before the wash starts, so the pan cannot overflow unnoticed.",
          "The electronics are covered, and the technician puts the covers back before testing the unit.",
        ],
      },
      {
        heading: "When we will not use pressure at all",
        paragraphs: [
          "There are units where the correct tools are a pump sprayer, a soft brush and patience. Using pressure on them is not faster, it is just more expensive later.",
        ],
        bullets: [
          "A coil whose fins have already been bent by a previous wash — clean it gently or replace it.",
          "A unit in a ceiling void with no room to sheet properly, where water damage is guaranteed.",
          "A cassette above a counter or a bed that cannot be moved, where a fan-pattern spray from distance is the only safe option.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang sebenarnya menyebabkan air keluar dari unit dinding",
        paragraphs: [
          "Kondensat terkumpul dalam dulang cetek di bawah gegelung dan mengalir secara graviti melalui paip kecil. Apabila paip itu menyempit — lendir, habuk, biofilm — dulang penuh lebih cepat daripada ia kosong, sehingga melimpah dan air keluar dari selongsong.",
          "Dalam keadaan itu tiada apa yang rosak. Mesin berfungsi tepat seperti direka dan salirannya yang tidak. Kumbahan tekanan dan cucian dulang yang betul memulihkan keseluruhannya dalam satu lawatan.",
        ],
      },
      {
        heading: "Apa yang kumbahan tekanan buat dan sebotol air tidak",
        paragraphs: [
          "Menuang air ke hujung saliran menguji sama ada ia mengalir; ia tidak membuang biofilm yang melapisi paip. Pam menyampaikan isipadu air pada tekanan yang cukup untuk menolak lendir keluar dari tiub, bukan mengelilinginya.",
          "Dibuat dengan betul, kumbahan diikuti cucian dulang — kerana dulang ialah tempat biofilm itu mula-mula tumbuh — dan ujian di mana juruteknik menuang air ke dalam dulang dan melihatnya keluar di titik pelepasan, bukan di unit dalaman.",
        ],
      },
      {
        heading: "Gegelung juga penting, dan di situlah tekanan menjadi berisiko",
        paragraphs: [
          "Gegelung tersumbat menyebabkan kebocoran berbeza: gegelung berais, ais mencair, dan air lebur membanjiri dulang. Mencuci gegelung memulihkan aliran kondensat normal dan menghentikan limpahan.",
          "Tetapi sirip gegelung ialah aluminium nipis, dan jet tekanan tinggi boleh memipihkannya secara kekal. Urutan yang betul ialah kimia dahulu, kemudian bilasan lembut — menyerang bahan yang menahan habuk, bukan logam yang menanggungnya.",
        ],
      },
      {
        heading: "Empat kebocoran yang cucian tidak dapat baiki",
        paragraphs: [
          "Dulang takungan yang retak atau berkarat. Air muncul selepas cucian kerana cucian itu cukup teliti untuk mendedahkan keretakan.",
          "Unit yang tidak rata, jadi air berkumpul di satu sudut dan bukan di alur keluar.",
          "Paip saliran dengan titik rendah atau bahagian menaik, di mana air bertakung dan lendir tumbuh semula dalam beberapa minggu.",
          "Ais daripada refrigeran rendah. Jika gegelung berais kerana sistem kurang gas, mengeringkan saliran tidak akan menghentikan air lebur — kebocoran itu sebenarnya masalah refrigeran.",
        ],
      },
      {
        heading: "Tanda anda akan mendapat lawatan berulang",
        paragraphs: [
          "Air mula menitis semula dalam dua minggu selepas cucian. Itu bermakna puncanya tidak ditangani — titik rendah dalam paip, dulang yang patut diganti, unit yang perlu diratakan, atau gegelung yang masih berais.",
          "Juruteknik yang menguji saliran dengan air sebenar sebelum beredar, dan menunjukkan alirannya di hujung luar, ialah juruteknik yang membuang punca, bukan gejala.",
        ],
      },
      {
        heading: "Apa yang perlu diminta",
        paragraphs: [
          "Minta saliran dikumbah di bawah tekanan, dulang dicuci, dan aliran diuji di titik pelepasan. Tanya sama ada gegelung dicuci kimia atau hanya disiram, dan sama ada unit rata.",
          "Jika titisan kembali, juruteknik yang sama patut kembali dalam jaminan servis. Itulah ujian sama ada lawatan pertama dibuat dengan betul.",
        ],
      },
      {
        heading: "Di mana tekanan membantu, dan di mana ia merosakkan",
        paragraphs: [
          "Tekanan bukan tetapan yang dinaikkan apabila unit sangat kotor. Ia alat dengan satu kegunaan betul dan tiga kegunaan salah, dan yang salah semuanya tidak kelihatan sehingga tahun berikutnya — itulah sebabnya kerosakan sering disalahkan pada mesin.",
        ],
        table: {
          head: ["Apa yang dicuci", "Adakah tekanan sesuai?", "Kenapa"],
          rows: [
            ["Saluran saliran, dikumbah dari hujung dulang", "Ya, tekanan rendah", "Ia membersihkan penyumbat lendir yang tidak dicapai dawai"],
            ["Muka depan gegelung, dari 30 cm", "Ya, dengan corak kipas", "Sirip membengkok pada jarak dekat dengan jet lurus"],
            ["Gegelung dari belakang, tanpa menanggalkannya", "Tidak", "Kotoran masuk ke dalam sirip dan kekal di situ"],
            ["Roda blower semasa masih terpasang", "Tidak", "Air dan kotoran masuk ke rumah kipas dan motor"],
            ["Kotak elektrik, sensor, kawasan papan litar", "Tidak sama sekali", "Satu jet terus menghapuskan papan itu"],
          ],
        },
      },
      {
        heading: "Apa yang diperlukan oleh cucian tekanan yang selamat",
        paragraphs: [
          "Jika juruteknik hendak menggunakan tekanan, empat syarat memisahkan kumbahan daripada banjir. Anda tidak perlu menonton seluruh kerja, tetapi empat ini kelihatan dari pintu.",
        ],
        bullets: [
          "Kuasa diasingkan pada pemutus, bukan sekadar dimatikan pada remote.",
          "Kawasan sekitar unit dilindungi — siling basah dan sofa basah ialah kerosakan sampingan biasa.",
          "Saliran diuji dengan baldi di alur keluar sebelum cucian bermula, supaya dulang tidak melimpah tanpa disedari.",
          "Bahagian elektronik ditutup, dan juruteknik memasang semula penutup sebelum menguji unit.",
        ],
      },
      {
        heading: "Bila kami tidak akan menggunakan tekanan langsung",
        paragraphs: [
          "Ada unit di mana alat yang betul ialah penyembur pam, berus lembut dan kesabaran. Menggunakan tekanan padanya bukan lebih cepat, ia hanya lebih mahal kemudian.",
        ],
        bullets: [
          "Gegelung yang siripnya sudah dibengkokkan oleh cucian sebelumnya — cuci dengan lembut atau gantikannya.",
          "Unit dalam ruang siling tanpa ruang untuk melindungi dengan betul, di mana kerosakan air dijamin berlaku.",
          "Cassette di atas kaunter atau katil yang tidak boleh dialihkan, di mana semburan corak kipas dari jauh ialah satu-satunya pilihan selamat.",
        ],
      },
    ],
    zh: [
      {
        heading: "到底是什么让壁挂机出水",
        paragraphs: [
          "冷凝水积在盘管下面那个浅水盘里，靠重力从小管排走。管子一窄 —— 黏液、灰、生物膜 —— 水盘进得比出得快，溢出来就从机壳往下滴。",
          "这种情况里，什么都没有坏。机器完全照设计在工作，是排水没有。一次压力冲洗加把水盘洗干净，一趟就全解决。",
        ],
      },
      {
        heading: "压力冲洗做了「一瓶水」做不到的事",
        paragraphs: [
          "从管尾倒水，只测得出它通不通；它除不掉管壁上那层生物膜。泵给的是足够压力的水量，把黏液从管子里整段推出去，而不是绕着它走。",
          "做得对的话，冲完还要洗水盘 —— 生物膜本来就从那里长起来 —— 然后做一次实测：师傅往水盘里倒水，看它从外面的出口流出来，而不是从室内机流出来。",
        ],
      },
      {
        heading: "盘管也要管，而压力在那里才危险",
        paragraphs: [
          "盘管堵了带来的是另一种「漏」：盘管结霜、霜化水、化出来的水把水盘淹了。把盘管洗通，冷凝水就恢复正常，溢水也就停了。",
          "但铝片很薄，高压水柱能把它永久压扁。正确的顺序是先化学、后轻冲 —— 打掉糊住它的那层东西，不是打它的金属。",
        ],
      },
      {
        heading: "清洗治不好的四种漏",
        paragraphs: [
          "水盘裂了或锈穿了。水在洗完之后才出现，正因为那次洗得够彻底，把裂痕显出来了。",
          "机器没装平，水积在一个角，而不是流向出口。",
          "排水管有低点或往上走的一段 —— 水停在那里，几周内黏液又长回来。",
          "冷媒不足造成的结霜。如果是缺气导致盘管结霜，把排水弄干也拦不住化霜水 —— 那个「漏」其实是冷媒问题。",
        ],
      },
      {
        heading: "要「再来一次」的信号",
        paragraphs: [
          "洗完两周内又开始滴。那代表原因没处理：管里有低点、水盘该换、机器要调平，或者盘管还在结霜。",
          "离开前真的倒水试过、并且让您看外面出口在流的技师，是拆掉了原因，不是拆掉了症状。",
        ],
      },
      {
        heading: "该要求什么",
        paragraphs: [
          "要求：排水加压冲洗、水盘清洗、在出口处实测流量。再问一句：盘管是化学洗的还是只冲了水？机器平不平？",
          "如果又滴了，同一位技师应该在保养保固期内回来。这也是检验第一次有没有做对的办法。",
        ],
      },
      {
        heading: "压力在哪里有用，在哪里搞破坏",
        paragraphs: [
          "压力不是「机器很脏就把水开大」的开关。它是一件工具有一种正确用法和三种错误用法，而错误的那三种，要到第二年才看得见 —— 这也是为什么损伤常常被算在机器头上。",
        ],
        table: {
          head: ["洗的是什么", "该用压力吗", "为什么"],
          rows: [
            ["排水管，从接水盘那一头冲", "该，低压", "能冲掉铁线够不到的黏液堵塞"],
            ["盘管正面，距离 30 厘米", "该，用扇形水雾", "近距离直射会把翅片打歪"],
            ["不拆机就直接冲盘管背面", "不该", "脏东西被冲进翅片里，然后留在那"],
            ["风轮还装着就冲", "不该", "水和脏东西进风壳和马达"],
            ["电箱、传感器、电板区域", "绝对不行", "一道直射就能报销整块电板"],
          ],
        },
      },
      {
        heading: "一次安全的压力清洗需要什么条件",
        paragraphs: [
          "师傅要用压力，四个条件把「冲洗」和「淹水」分开。您不必全程盯着，但这四样站在门口就看得见。",
        ],
        bullets: [
          "电闸处断电，不是只用遥控关机。",
          "机器周围铺好保护 —— 天花板湿掉、沙发湿掉是最常见的附带损失。",
          "洗之前先在排水出口用桶试排水，接水盘才不会悄悄溢出来。",
          "电子部件盖好，测机之前把盖板装回去。",
        ],
      },
      {
        heading: "哪些情况我们完全不用压力",
        paragraphs: [
          "有些机器正确的工具是手压喷壶、软毛刷和耐心。对它们用压力不会更快，只会让后面更贵。",
        ],
        bullets: [
          "翅片已经被上一次清洗打歪的盘管 —— 请轻洗，或者换掉。",
          "在天花夹层里、没有空间好好铺保护的机器，用水几乎一定会造成水损。",
          "柜台上方或床边搬不动的那台天花机 —— 只能远距离用扇形水雾，这是唯一安全的选择。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "repair"],
    problems: ["waterLeaking", "freezing"],
    posts: ["chemical-wash-vs-basic-service", "cassette-wash-vs-overhaul", "aircond-not-cold-after-service"],
  },
  faqs: {
    en: [
      {
        question: "Does a high-pressure wash cost more than a normal chemical wash?",
        answer: "No — it is a method used inside a chemical wash, not a separate product, so the price stays at the wash rate for your unit type (RM 160 for a 1.0–1.5HP wall unit). If a pressure flush is quoted as an upgrade on top of a wash you have already paid for, ask what the wash itself covers.",
      },
      {
        question: "Can pressure fix a unit that is dripping inside the room?",
        answer: "It can clear the drain, which is the usual cause, and a flush is the right tool for that. It cannot fix a cracked drain pan, a drain line with the wrong fall, or a coil that has been pushed back into the airflow path — those need parts or re-routing, and you should be told which one you have.",
      },
      {
        question: "Will the wash damage the coil if it is old?",
        answer: "It can, if a straight jet is used close to brittle fins. That is exactly why the fan pattern, the distance and the direction matter, and why we wash the coil from the front and clean the back only after removing it. An old coil that is handled properly survives; one that is blasted does not.",
      },
      {
        question: "Does a pressure wash damage the coil fins?",
        answer:
          "It can, if the nozzle is held close or the fin pack is already thin. A competent wash uses pressure on the blower and the drain pan and a gentler method on the coil face. Ask which they use where.",
      },
      {
        question: "Will one flush stop the unit leaking water indoors?",
        answer:
          "Usually yes, when the cause is a blocked drain or a sludge-filled pan. It will not fix a cracked pan, a dislodged pipe or a frozen coil, and those are the four leaks the page lists.",
      },
    ],
    ms: [
      {
        question: "Adakah cucian tekanan tinggi lebih mahal daripada cucian kimia biasa?",
        answer: "Tidak — ia kaedah yang digunakan dalam cucian kimia, bukan produk berasingan, jadi harganya kekal pada kadar cucian bagi jenis unit anda (RM 160 untuk unit dinding 1.0–1.5HP). Jika kumbahan tekanan disebut sebagai peningkatan di atas cucian yang sudah anda bayar, tanya apa yang sebenarnya diliputi oleh cucian itu.",
      },
      {
        question: "Bolehkah tekanan membaiki unit yang menitis di dalam bilik?",
        answer: "Ia boleh membersihkan saliran, yang biasanya puncanya, dan kumbahan ialah alat yang betul untuk itu. Ia tidak boleh membaiki dulang saliran yang retak, saluran yang cerunnya salah, atau gegelung yang telah ditolak ke laluan aliran udara — itu memerlukan alat ganti atau laluan baharu, dan anda patut diberitahu yang mana satu.",
      },
      {
        question: "Adakah cucian merosakkan gegelung jika ia sudah lama?",
        answer: "Boleh, jika jet lurus digunakan dekat dengan sirip rapuh. Itulah sebabnya corak kipas, jarak dan arah penting, dan sebabnya kami mencuci gegelung dari depan dan membersihkan belakang hanya selepas menanggalkannya. Gegelung lama yang dikendalikan dengan betul akan bertahan; yang ditembak tidak.",
      },
      {
        question: "Adakah cucian bertekanan merosakkan sirip gegelung?",
        answer:
          "Boleh, jika muncung didekatkan atau sirip sudah nipis. Cucian cekap menggunakan tekanan pada blower dan dulang saliran serta kaedah lebih lembut pada muka gegelung. Tanya mana satu digunakan di mana.",
      },
      {
        question: "Adakah satu bilasan menghentikan unit membocorkan air di dalam?",
        answer:
          "Biasanya ya, apabila puncanya saliran tersumbat atau dulang penuh lumpur. Ia tidak membaiki dulang retak, paip tercabut atau gegelung beku, dan itulah empat kebocoran yang disenaraikan.",
      },
    ],
    zh: [
      {
        question: "高压清洗比普通化学清洗贵吗？",
        answer: "不贵 —— 它是化学清洗里的一种手法，不是另一个产品，所以价格仍是您机型的清洗价（1.0–1.5 匹壁挂机 RM 160）。如果有人在您已经付过清洗费之后，再把「高压冲洗」当成升级项目加价，请问清楚那次清洗本身到底包含什么。",
      },
      {
        question: "压力能修好室内滴水吗？",
        answer: "能疏通排水，那是最常见的原因，冲洗正是对症的工具。但裂掉的接水盘、坡度做反的排水管、被推歪挡住风路的盘管，压力都修不了 —— 那些要换件或改走向，而且应该有人告诉您是哪一种。",
      },
      {
        question: "老盘管会被洗坏吗？",
        answer: "如果近距离用直射水柱冲脆掉的翅片，会。这正是扇形水雾、距离和方向重要的原因，也是我们只从正面洗盘管、背面要拆下来才清的原因。处理得当的旧盘管撑得住；被水柱硬冲的撑不住。",
      },
      {
        question: "高压冲洗会打坏翅片吗？",
        answer:
          "会，如果枪嘴贴太近或翅片本来就薄。合格的清洗是把压力用在风轮和接水盘上，翅片那一面用更温和的方式。问清楚哪一处用哪种。",
      },
      {
        question: "冲一次就能不再室内漏水吗？",
        answer:
          "多数可以，前提是排水堵了或接水盘积泥。接水盘开裂、管子脱位、翅片结冰这些它修不好 —— 那正是文里列的四种漏法。",
      },
    ],
  },
  };

export default post;
