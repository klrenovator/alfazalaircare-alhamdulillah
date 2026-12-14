import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-3-minute-rule",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "The three-minute rule: why you should not restart an air-cond straight away",
    ms: "Peraturan tiga minit: kenapa anda tidak patut menghidupkan semula aircond terus",
    zh: "三分钟规则：为什么冷气关机后不能马上再开",
  },
  excerpt: {
    en: "It is not superstition and it is not about the bill. It is pressure, oil and the single part that costs the most to replace.",
    ms: "Ia bukan tahayul dan bukan tentang bil. Ia tentang tekanan, minyak, dan satu komponen yang paling mahal untuk diganti.",
    zh: "这不是迷信，也不是电费的事。这是压力、润滑油，以及那个换起来最贵的部件。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-3-minute-rule.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A hand hovering over an air-cond remote control, with a wall clock visible in the background",
      ms: "Tangan terhenti di atas remote aircond, jam dinding kelihatan di latar belakang",
      zh: "一只手悬在冷气遥控器上方，背景里能看到墙上的时钟",
    },
  },
  body: {
    en: [
      {
        heading: "What happens in the three minutes after you switch off",
        paragraphs: [
          "While the compressor runs, the high side of the system is hot and pressurised and the low side is cold. When it stops, pressures equalise through the circuit, and the oil that lubricates the compressor settles back where it belongs.",
          "That equalising takes a few minutes. Restart while the high side is still pressurised and the compressor has to start against a pressure head it was never designed to overcome — the motor draws far more current than normal and the windings take a hit each time.",
        ],
      },
      {
        heading: "The part being protected is the expensive one",
        paragraphs: [
          "Capacitors, boards, fan motors — all replaceable and all much cheaper than the compressor. The compressor is the single most expensive component, and it is the one that pays for every impatient restart.",
          "On a ten-year-old machine, a compressor that dies takes the whole unit with it. That is why \"just try switching it on and off again\" is advice that costs money over years.",
        ],
      },
      {
        heading: "Your unit probably enforces it already",
        paragraphs: [
          "Most modern units, including most inverters, have a short-cycle protection timer: after the compressor stops, the control board refuses to restart it for about three minutes, whatever you press. If your remote seems to be \"ignoring\" you, this is often why — the display changes, but the compressor stays off.",
          "That is not a fault. It is the machine refusing to damage itself on your behalf.",
        ],
      },
      {
        heading: "After a power cut or a trip, the same rule applies",
        paragraphs: [
          "When the supply comes back after an outage, leave the unit off for a few minutes rather than letting it restart instantly — especially after several quick brownouts, which is common during a thunderstorm season.",
          "And if there is a surge protector on the board, let it do its job before you switch back on.",
        ],
      },
      {
        heading: "Where the rule does not apply",
        paragraphs: [
          "Switching between cooling and fan, adjusting the temperature, changing fan speed — none of those stop the compressor abruptly in a way that matters, and none needs a three-minute wait.",
          "The rule is about the compressor stopping and restarting. If the unit has been off for ten minutes, you have waited long enough. If it has been off for thirty seconds, you have not.",
        ],
      },
      {
        heading: "The habit worth having",
        paragraphs: [
          "One setpoint, one mode, and patience. If the room is not cooling, changing the mode twice in a minute does not help — it restarts a cycle you just began.",
          "Give it fifteen minutes at 24 °C before you decide something is wrong. If it is still not cool by then, the problem is worth diagnosing, and switching it on and off has only added wear while you decided.",
        ],
      },
        {
          heading: "If it keeps switching itself off, that is a different fault",
          paragraphs: [
            "A unit that restarts, runs for ninety seconds and stops again is not enforcing the three-minute rule — it is tripping a protection. Low refrigerant, a blocked coil, a failing capacitor or a fan that is not turning will all cause it.",
            "Count how long it runs before it stops. Seconds means a protection trip; twenty minutes means a thermostat or a setpoint problem; hours of running without reaching temperature means the unit is undersized, short of gas, or fighting a hot room.",
            "Write that number down before you call anyone. It is the single most useful piece of information you can give a technician, and it costs nothing to collect.",
          ],
        },

      {
        heading: "When the rule applies, and when it is irrelevant",
        paragraphs: [
          "The three-minute wait protects the compressor during a rapid restart. In five of the situations below it matters, and in the last two it is a distraction from a real fault.",
        ],
        table: {
          head: ["Situation", "Does the wait apply", "What to do"],
          rows: [
            ["Switching off and straight back on", "Yes", "Wait; the unit may also wait for you"],
            ["Power cut that lasts a few seconds", "Yes", "Leave the unit off for three minutes after supply returns"],
            ["Breaker tripped and reset", "Yes, and find out why it tripped", "Reset once; if it trips again, stop and call"],
            ["Adjusting the thermostat upward", "No — the compressor may cycle, the board handles it", "Nothing"],
            ["Inverter unit ramping down slowly", "No, that is normal modulation", "Nothing"],
            ["Unit that will not start at all, minutes later", "Not the rule — that is a fault", "Check the remote, then the breaker, then call"],
          ],
        },
      },
      {
        heading: "Four signs it is not the protection",
        paragraphs: [
          "People learn about the rule and then explain every failure with it. If any of these four is true, the three minutes are not the problem.",
        ],
        bullets: [
          "It has been off for an hour and still will not start.",
          "The indoor fan runs, but the outdoor unit never does.",
          "The breaker trips within seconds of starting, every time.",
          "It runs for a while and then stops, and never comes back on its own.",
          "The display is blank, or the remote does not reach the unit at all — change the batteries first.",
          "Watch the outdoor fan when it does start: ten seconds of spin and then a stop is a pressure switch or a board, not the wait, and it will behave the same at midnight as at noon.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang berlaku dalam tiga minit selepas anda mematikan",
        paragraphs: [
          "Semasa kompressor berjalan, bahagian tekanan tinggi sistem panas dan bertekanan manakala bahagian rendah sejuk. Apabila ia berhenti, tekanan menjadi seimbang melalui litar, dan minyak yang melincirkan kompressor kembali ke tempatnya.",
          "Penyamaan itu mengambil beberapa minit. Mulakan semula ketika bahagian tinggi masih bertekanan dan kompressor terpaksa bermula melawan tekanan yang ia tidak direka untuk atasi — motor menarik arus jauh lebih tinggi daripada biasa dan belitan menerima kesan setiap kali.",
        ],
      },
      {
        heading: "Komponen yang dilindungi ialah yang mahal",
        paragraphs: [
          "Kapasitor, papan, motor kipas — semuanya boleh diganti dan jauh lebih murah daripada kompressor. Kompressor ialah komponen tunggal paling mahal, dan ia yang membayar setiap permulaan semula yang tergesa-gesa.",
          "Pada mesin sepuluh tahun, kompressor yang mati membawa seluruh unit bersamanya. Sebab itulah \"cuba hidup-matikan semula\" ialah nasihat yang berharga wang sepanjang tahun.",
        ],
      },
      {
        heading: "Unit anda mungkin sudah melaksanakannya",
        paragraphs: [
          "Kebanyakan unit moden, termasuk kebanyakan inverter, mempunyai pemasa perlindungan kitaran pendek: selepas kompressor berhenti, papan kawalan enggan menghidupkannya semula selama kira-kira tiga minit, apa pun yang anda tekan. Jika remote anda kelihatan \"mengabaikan\" anda, inilah sebabnya — paparan berubah, tetapi kompressor kekal mati.",
          "Itu bukan kerosakan. Itu mesin enggan merosakkan dirinya bagi pihak anda.",
        ],
      },
      {
        heading: "Selepas gangguan bekalan atau pelantikan, peraturan sama berlaku",
        paragraphs: [
          "Apabila bekalan kembali selepas gangguan, biarkan unit mati beberapa minit daripada membiarkannya bermula serta-merta — terutama selepas beberapa kejatuhan voltan pantas, yang biasa pada musim ribut.",
          "Dan jika ada pelindung lonjakan pada papan, biarkan ia menjalankan tugasnya sebelum anda menghidupkan semula.",
        ],
      },
      {
        heading: "Di mana peraturan ini tidak terpakai",
        paragraphs: [
          "Menukar antara penyejukan dan kipas, melaraskan suhu, menukar kelajuan kipas — tiada satu pun menghentikan kompressor secara mendadak dengan cara yang penting, dan tiada satu pun memerlukan tunggu tiga minit.",
          "Peraturan ini tentang kompressor berhenti dan bermula semula. Jika unit sudah mati sepuluh minit, anda sudah cukup menunggu. Jika baru tiga puluh saat, belum.",
        ],
      },
      {
        heading: "Kebiasaan yang wajar dimiliki",
        paragraphs: [
          "Satu setpoint, satu mod, dan kesabaran. Jika bilik tidak sejuk, menukar mod dua kali dalam satu minit tidak membantu — ia memulakan semula kitaran yang baru anda mulakan.",
          "Beri lima belas minit pada 24 °C sebelum anda memutuskan ada sesuatu yang tidak kena. Jika masih tidak sejuk selepas itu, masalahnya wajar didiagnosis, dan menghidup-matikan unit hanya menambah kehausan semasa anda membuat keputusan.",
        ],
      },
        {
          heading: "Jika ia terus mematikan diri, itu kerosakan lain",
          paragraphs: [
            "Unit yang mula semula, berjalan sembilan puluh saat dan berhenti lagi tidak sedang melaksanakan peraturan tiga minit — ia trip perlindungan. Refrigeran rendah, gegelung tersumbat, kapasitor haus atau kipas yang tidak berpusing semuanya akan menyebabkannya.",
            "Kira berapa lama ia berjalan sebelum berhenti. Saat bermaksud trip perlindungan; dua puluh minit bermaksud masalah termostat atau suhu sasaran; berjam-jam berjalan tanpa mencapai suhu bermaksud unit kurang saiz, kurang gas, atau melawan bilik yang panas.",
            "Catat angka itu sebelum menghubungi sesiapa. Ia maklumat paling berguna yang boleh anda berikan kepada juruteknik, dan ia percuma untuk dikumpul.",
          ],
        },

      {
        heading: "Bila peraturan terpakai, dan bila ia tidak relevan",
        paragraphs: [
          "Tiga minit menunggu melindungi kompressor semasa permulaan semula yang cepat. Dalam lima situasi di bawah ia penting, dan dalam dua yang terakhir ia mengalihkan perhatian daripada kerosakan sebenar.",
        ],
        table: {
          head: ["Situasi", "Adakah menunggu terpakai", "Apa yang perlu dibuat"],
          rows: [
            ["Matikan dan hidupkan semula terus", "Ya", "Tunggu; unit pun mungkin menunggu anda"],
            ["Gangguan bekalan beberapa saat", "Ya", "Biarkan unit mati tiga minit selepas bekalan kembali"],
            ["Pemutus melantik dan direset", "Ya, dan cari sebabnya", "Reset sekali; jika melantik lagi, berhenti dan hubungi"],
            ["Menaikkan termostat", "Tidak — kompressor boleh berkitar, papan mengendalikannya", "Tiada"],
            ["Unit inverter menurun perlahan", "Tidak, itu modulasi normal", "Tiada"],
            ["Unit tidak mahu hidup langsung, beberapa minit kemudian", "Bukan peraturan ini — itu kerosakan", "Periksa remote, kemudian pemutus, kemudian hubungi"],
          ],
        },
      },
      {
        heading: "Empat tanda ia bukan perlindungan",
        paragraphs: [
          "Orang belajar tentang peraturan ini dan kemudian menjelaskan setiap kegagalan dengannya. Jika mana-mana daripada empat ini benar, tiga minit itu bukan masalahnya.",
        ],
        bullets: [
          "Ia sudah mati sejam dan masih tidak mahu hidup.",
          "Kipas dalaman berjalan, tetapi unit luaran tidak pernah berjalan.",
          "Pemutus melantik dalam beberapa saat selepas bermula, setiap kali.",
          "Ia berjalan sekejap kemudian berhenti, dan tidak pernah hidup sendiri semula.",
          "Paparan kosong, atau remote langsung tidak sampai ke unit — tukar bateri dahulu.",
          "Perhati kipas luaran apabila ia benar-benar bermula: sepuluh saat berpusing kemudian berhenti ialah suis tekanan atau papan, bukan waktu menunggu, dan ia akan berkelakuan sama pada tengah malam dan tengah hari.",
        ],
      },
    ],
    zh: [
      {
        heading: "关机后的三分钟里发生什么",
        paragraphs: [
          "压缩机运转时，系统高压侧又热又带压，低压侧是冷的。它一停，压力会在回路里慢慢平衡，润滑压缩机的冷冻油也回到该在的地方。",
          "这个平衡要几分钟。高压侧还没回落就重启，压缩机就得顶着一个它本来设计上不需要顶的压力差启动 —— 电机拉走的电流比正常大得多，绕组每一次都挨一下。",
        ],
      },
      {
        heading: "被保护的是最贵的那个部件",
        paragraphs: [
          "电容、主板、风机马达 —— 都能换，也都比压缩机便宜得多。压缩机是整台机里最贵的零件，而每一次急躁的重启，都是它在付账。",
          "在十年的机器上，压缩机一死，整台就跟着走。所以「关了再开试试看」这句建议，长年下来是要花钱的。",
        ],
      },
      {
        heading: "您的机器多半已经替您执行了",
        paragraphs: [
          "多数现代机型、包括大部分变频机，都有短循环保护：压缩机停了之后，主板大约三分钟内拒绝再启动，您按什么都没用。遥控器像在「无视」您，往往就是这个原因 —— 屏幕变了，压缩机没动。",
          "那不是故障。那是机器不肯替您伤害自己。",
        ],
      },
      {
        heading: "停电跳闸之后，规则一样",
        paragraphs: [
          "供电恢复后，先让机器关几分钟，别让它立刻重启 —— 尤其是雷雨季常见的那种连续几次电压骤降之后。",
          "如果配电箱有电涌保护器，也让它先做完它的事，再开机。",
        ],
      },
      {
        heading: "这条规则不适用的时候",
        paragraphs: [
          "制冷与送风之间切换、调温度、调风速 —— 这些都不会以「要紧的方式」让压缩机急停，也都不需要等三分钟。",
          "这条规则讲的是「压缩机停、再启动」。已经关了十分钟，等够了；才关三十秒，还没够。",
        ],
      },
      {
        heading: "值得养成的习惯",
        paragraphs: [
          "一个温度、一个模式，然后等。房间不凉，一分钟内换两次模式帮不上忙 —— 那只是把您刚开始的循环又重开一次。",
          "在 24 °C 下给它十五分钟，再判断有没有问题。到那时候还不凉，就值得查；而您在上面浪费的那些开关，只是多添了磨损。",
        ],
      },
        {
          heading: "如果它一直自己停机，那是另一个故障",
          paragraphs: [
            "一台机器重启、跑九十秒又停，不是它严格执行了三分钟规则 —— 是保护跳了。冷媒不足、盘管堵塞、电容老化、风轮不转，都会造成这个。",
            "算一下它每次能跑多久。几秒就停是保护动作；二十分钟才停是温控或设定温度的问题；连续跑几个小时都到不了温，是匹数不够、冷媒不足，或者在跟一个很热的房间硬拼。",
            "打电话之前把这个数字记下来。这是能给技师的最有用的一条信息，而且不花一分钱。",
          ],
        },

      {
        heading: "什么时候适用，什么时候根本无关",
        paragraphs: [
          "三分钟保护的是「太快重启」时的压缩机。下面六种情况里，前三种它有用，后三种它只是在转移注意力。",
        ],
        table: {
          head: ["情况", "要不要等", "怎么做"],
          rows: [
            ["关了马上又开", "要", "等；机器自己可能也在等"],
            ["只停了几秒的断电", "要", "来电后再让它歇三分钟"],
            ["跳闸后复位", "要，而且要查为什么跳", "复位一次；再跳就停手叫人来"],
            ["把温度调高", "不用 —— 压缩机会自己循环，电板管这个", "什么都不用做"],
            ["变频机缓慢降频", "不用，那是正常调节", "什么都不用做"],
            ["几分钟后仍然完全不能启动", "不是这条规则 —— 那是故障", "先看遥控，再看电闸，然后打电话"],
          ],
        },
      },
      {
        heading: "四个迹象说明问题不在保护",
        paragraphs: [
          "人一学会这条规则，就会用它解释所有故障。下面四条只要中一条，三分钟就不是问题所在。",
        ],
        bullets: [
          "已经关了一个小时，还是起不来。",
          "室内风机在转，室外机从来不转。",
          "每次一启动，几秒内就跳闸。",
          "跑一阵就停，而且不会自己再开起来。",
          "显示屏是黑的，或者遥控根本对不上机器 —— 先换电池。",
          "真启动起来时看室外风机：转十秒就停，是压力开关或电板，不是那段等待，而且半夜和中午的表现一模一样。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["switchingOff", "notTurningOn"],
  },
  faqs: {
    en: [
      {
        question: "Does the three-minute rule apply to inverter units?",
        answer: "Yes, but you will rarely notice it. An inverter unit ramps down instead of stopping dead, so most of its restarts are gentle. The exception is a full power interruption, where the board still protects the compressor on the way back up.",
      },
      {
        question: "Can I damage the compressor by ignoring the rule?",
        answer: "Once or twice, probably not. Repeated short-cycling is what does the damage: the compressor starts against a pressure it has not had time to equalise, draws a high current, and runs hot. It is the same wear a car takes from flooring the throttle from cold.",
      },
      {
        question: "The unit clicks and does nothing for three minutes, every time. Is it broken?",
        answer: "That is usually the protection working exactly as designed, especially on a unit with a short-cycle lockout. If the clicks continue after ten minutes and the outdoor fan never starts, then it is a fault — a capacitor, a board or a pressure switch.",
      },
      {
        question: "Does the three-minute rule apply to inverter units too?",
        answer:
          "Yes. Inverters soften the start, but the compressor still needs the refrigerant pressures to equalise before it restarts, so most inverters hold three minutes themselves. The rule on the remote buys nothing there: wait for the unit, not the clock.",
      },
      {
        question: "Can short cycling actually break a compressor?",
        answer:
          "Not the first time. Repeated short cycling overheats the windings and hammers the mounts, and the damage shows up months later as a unit that trips or hums. It is the accumulation, not one mistake, that costs you.",
      },
    ],
    ms: [
      {
        question: "Adakah peraturan tiga minit terpakai pada unit inverter?",
        answer: "Ya, tetapi anda jarang perasannya. Unit inverter menurun perlahan dan bukan berhenti mati, jadi kebanyakan permulaan semulanya lembut. Pengecualian ialah gangguan bekalan penuh, di mana papan tetap melindungi kompressor semasa naik semula.",
      },
      {
        question: "Bolehkah saya merosakkan kompressor dengan mengabaikan peraturan ini?",
        answer: "Sekali dua, mungkin tidak. Kitaran pendek berulang itulah yang merosakkan: kompressor bermula melawan tekanan yang belum ada masa untuk menyamai, menarik arus tinggi, dan berjalan panas. Ia haus yang sama seperti kereta yang ditekan minyak dari sejuk.",
      },
      {
        question: "Unit berbunyi klik dan tidak berbuat apa-apa selama tiga minit, setiap kali. Adakah ia rosak?",
        answer: "Itu biasanya perlindungan berfungsi seperti direka, terutamanya pada unit dengan kunci kitaran pendek. Jika klik berterusan selepas sepuluh minit dan kipas luaran tidak pernah bermula, maka ia kerosakan — kapasitor, papan atau suis tekanan.",
      },
      {
        question: "Adakah peraturan tiga minit terpakai pada unit inverter?",
        answer:
          "Ya. Inverter melembutkan permulaan, tetapi kompresor masih perlu tekanan refrigeran menyamai sebelum ia bermula semula, jadi kebanyakan inverter menahan tiga minit sendiri. Peraturan pada alat kawalan tidak memberi apa-apa di situ: tunggu unit, bukan jam.",
      },
      {
        question: "Bolehkah kitaran pendek benar-benar merosakkan kompresor?",
        answer:
          "Bukan kali pertama. Kitaran pendek berulang memanaskan belitan dan menghantam tapak, dan kerosakan muncul berbulan kemudian sebagai unit yang trip atau berdengung. Pengulangan, bukan satu kesilapan, yang merugikan.",
      },
    ],
    zh: [
      {
        question: "变频机也适用三分钟规则吗？",
        answer: "适用，但您很少会感觉到。变频机是慢慢降频、不是直接停死，所以大多数重启都很温和。例外是全断电，那来电时电板照样会先保护压缩机。",
      },
      {
        question: "不理这条规则会弄坏压缩机吗？",
        answer: "一两次大概不会。真正伤机的是反复短循环：压缩机顶着还没平衡的压力启动，电流大、温度高。这和冷车地板油是同一种磨损。",
      },
      {
        question: "每次关机都「咔」一声、三分钟没反应，是坏了吗？",
        answer: "那通常是保护按设计在工作，尤其是带短循环锁定的机器。如果十分钟后还在咔、室外风机始终不转，那才是故障 —— 电容、电板或压力开关。",
      },
      {
        question: "变频机也需要遵守三分钟规则吗？",
        answer:
          "需要。变频把启动放软，但压缩机仍要等冷媒压力平衡后才能重启，多数变频机自己就守着三分钟。这时候在遥控上守毫无用处：要等机器，不是等时钟。",
      },
      {
        question: "短循环真的会烧坏压缩机吗？",
        answer:
          "一次不会。反复短循环会让绕组过热、把减震脚震松，几个月后才以跳闸或异响的形式出现。让你花钱的是累积，不是那一次。",
      },
    ],
  },
  };

export default post;
