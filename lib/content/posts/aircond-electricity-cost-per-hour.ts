import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-electricity-cost-per-hour",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "用电" },
  title: {
    en: "What one hour of air-cond actually costs — and how to work it out for your own unit",
    ms: "Berapa sebenarnya kos satu jam aircond — dan cara mengiranya untuk unit anda sendiri",
    zh: "吹一小时冷气到底多少钱 —— 以及怎样算你家那台",
  },
  excerpt: {
    en: "Horsepower is not wattage, and the sticker is not your bill. Here is the arithmetic, with real numbers for 1.0, 1.5 and 2.0 HP units, inverter and not.",
    ms: "Kuasa kuda bukan watt, dan pelekat itu bukan bil anda. Inilah kiraannya, dengan nombor sebenar untuk unit 1.0, 1.5 dan 2.0 HP, inverter dan bukan.",
    zh: "匹数不是瓦数，贴纸也不是你的账单。这里是算法，附 1.0、1.5、2.0 匹变频与非变频的真实数字。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-electricity-cost-per-hour.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall clock and an electricity meter beside a remote control set to 24 degrees, illustrating hourly running cost",
      ms: "Jam dinding dan meter elektrik di sebelah alat kawalan jauh yang ditetapkan pada 24 darjah, menggambarkan kos setiap jam",
      zh: "挂钟与电表，旁边是设定在 24 度的遥控器，示意每小时用电成本",
    },
  },
  body: {
    en: [
      {
        heading: "The only formula you need",
        paragraphs: [
          "Cost per hour = (watts drawn ÷ 1,000) × hours × your rate per kWh. That is all. Everything else is a question of getting the two inputs right.",
          "Your rate is on the bill: take the total amount charged and divide it by the total kWh used that month. That blended figure already includes the energy charge, capacity charge, network charge and, for domestic accounts, the retail charge where it applies. For most households it lands somewhere around RM 0.50 to RM 0.55 per kWh; heavy users and businesses differ.",
          "The watts are the hard part, because a unit does not draw one constant number. It draws a high figure at start-up and while pulling the room down, then settles into a much lower figure once the setpoint is reached.",
        ],
      },
      {
        heading: "Realistic draw by size and type",
        paragraphs: [
          "A 1.0 HP non-inverter split typically draws about 0.75 to 0.9 kW while the compressor runs. A 1.0 HP inverter averages roughly 0.35 to 0.6 kW over a night, because it throttles down instead of switching on and off.",
          "A 1.5 HP non-inverter runs around 1.1 to 1.3 kW; the inverter version averages about 0.5 to 0.75 kW. A 2.0 HP inverter averages roughly 0.7 to 1.0 kW in a normally sized room.",
          "These are measured averages over a full cooling cycle in Malaysian conditions, not the rated maximum on the nameplate. The nameplate figure is the worst case, which is why quoted \"power consumption\" numbers often look frightening and the bill does not match.",
        ],
      },
      {
        heading: "The numbers, worked out",
        paragraphs: [
          "At RM 0.52 per kWh, a 1.0 HP inverter averaging 0.45 kW for eight hours uses 3.6 kWh — about RM 1.87 a night, or roughly RM 56 a month at 30 nights.",
          "The same room with a 1.0 HP non-inverter averaging 0.85 kW uses 6.8 kWh a night: about RM 3.54, or roughly RM 106 a month. That gap — around RM 50 a month, RM 600 a year — is the entire case for an inverter in a bedroom used every night.",
          "A 1.5 HP inverter in a living room, 0.62 kW for eight hours, uses 4.96 kWh: about RM 2.58 a night, RM 77 a month. A 4-hour night on the 1.0 HP inverter is only 54 kWh a month, around RM 28.",
        ],
      },
      {
        heading: "Why your bill never matches the estimate",
        paragraphs: [
          "Setpoint is the biggest variable. Every degree you lower it adds roughly 5 to 8 per cent to consumption, and 18 °C does not make the room cool faster — it just makes the compressor run longer to reach a temperature it may never hit.",
          "Room load matters more than the machine: an unshaded west-facing wall, a gap under the door, an old single-glazed window, or a unit that is half a horsepower too small for the space will all push the average draw up.",
          "And a dirty coil is a hidden tax. A clogged filter and a matted evaporator can add 10 to 25 per cent to running cost before the unit starts dripping or smelling.",
        ],
      },
      {
        heading: "What actually moves the monthly figure",
        paragraphs: [
          "Setting 24 to 25 °C instead of 20 °C, running the fan on auto, and closing the curtains before 4 pm will each do more than any gadget.",
          "Use the timer so the unit switches off an hour after you fall asleep, and use sleep mode where the unit ramps the setpoint up overnight. Both are free and both cut the tail end of the night, which is when the room is coolest anyway.",
          "If you are choosing between repairing and replacing, the arithmetic is worth doing on the annual figure rather than the hourly one: a 10-year-old non-inverter at RM 106 a month versus a new inverter at RM 56 is RM 600 a year, which is a meaningful part of a replacement unit's price.",
        ],
      },
      {
        heading: "Business and shoplot accounts",
        paragraphs: [
          "Commercial tariffs differ, and a shop running three cassettes for 12 hours a day is a different calculation from a bedroom. Multiply the per-unit draw by units, by hours, by your commercial rate — and do not forget the load factor: a shop with a glass frontage will run near maximum for most of the day.",
          "For a business, the biggest single lever is usually scheduling: cooling the space from opening time rather than from 6 am, and zoning so that the stockroom is not cooled like the customer area.",
          "If the bill has jumped without any change in hours, suspect a fault before the tariff: a failing capacitor, a refrigerant leak causing the compressor to run continuously, or a thermostat reading the wrong place will all show up as kilowatt-hours.",
        ],
      },
      {
        heading: "What changes the hourly figure, and by how much",
        paragraphs: [
          "The formula is fixed; the inputs are not. Four things move the number more than any other, and three of them cost nothing to change.",
        ],
        table: {
          head: ["Factor", "Effect on cost per hour", "Who controls it"],
          rows: [
            ["Setpoint 2 degrees lower", "Meaningfully higher — the compressor never settles", "You"],
            ["Coil and filter condition", "A blocked coil can draw noticeably more for less cooling", "Whoever services it"],
            ["Inverter or fixed speed", "The largest single difference between two units of the same size", "The purchase"],
            ["Outdoor unit in direct sun or boxed in", "Higher head pressure, so higher current", "The installation"],
            ["Room heat gain, glass and door traffic", "Longer runtime at the same draw", "The room, partly"],
            ["Your blended tariff", "Moves every figure in proportion", "Your bill, not the unit"],
          ],
        },
      },
      {
        heading: "Three readings before you trust any estimate",
        paragraphs: [
          "An estimate built on a guessed wattage is a number with a decimal point, nothing more. These three are what turn a guess into something you can check against the bill.",
        ],
        bullets: [
          "The nameplate or manual figure for the model, in watts — not the marketing kW of cooling capacity.",
          "A meter reading at the same time on two nights, with the unit as the only difference.",
          "Your blended rate: total charged divided by total kWh on the last bill, not the headline tariff.",
        ],
      },
    ],
    ms: [
      {
        heading: "Satu-satunya formula yang anda perlukan",
        paragraphs: [
          "Kos sejam = (watt digunakan ÷ 1,000) × jam × kadar anda per kWh. Itu sahaja. Selebihnya soal mendapatkan dua input itu dengan betul.",
          "Kadar anda ada pada bil: ambil jumlah keseluruhan dan bahagikan dengan jumlah kWh digunakan bulan itu. Angka campuran itu sudah termasuk caj tenaga, caj kapasiti, caj rangkaian dan, untuk akaun domestik, caj runcit jika terpakai. Bagi kebanyakan isi rumah ia sekitar RM 0.50 hingga RM 0.55 per kWh; pengguna berat dan perniagaan berbeza.",
          "Watt ialah bahagian yang sukar, kerana unit tidak menarik satu nombor tetap. Ia menarik angka tinggi semasa mula dan ketika menyejukkan bilik, kemudian menetap pada angka jauh lebih rendah selepas suhu sasaran dicapai.",
        ],
      },
      {
        heading: "Penggunaan realistik mengikut saiz dan jenis",
        paragraphs: [
          "Split bukan inverter 1.0 HP biasanya menarik kira-kira 0.75 hingga 0.9 kW semasa pemampat berjalan. Inverter 1.0 HP purata kira-kira 0.35 hingga 0.6 kW sepanjang malam, kerana ia mengurangkan kuasa dan bukan hidup-mati.",
          "Bukan inverter 1.5 HP berjalan sekitar 1.1 hingga 1.3 kW; versi inverter purata kira-kira 0.5 hingga 0.75 kW. Inverter 2.0 HP purata kira-kira 0.7 hingga 1.0 kW dalam bilik bersaiz normal.",
          "Ini purata yang diukur sepanjang kitaran penyejukan penuh dalam keadaan Malaysia, bukan maksimum berkadar pada plat nama. Angka plat nama ialah kes terburuk, sebab itu angka \"penggunaan kuasa\" yang dipetik selalunya menakutkan dan bilnya tidak sepadan.",
        ],
      },
      {
        heading: "Nombornya, dikira",
        paragraphs: [
          "Pada RM 0.52 per kWh, inverter 1.0 HP dengan purata 0.45 kW selama lapan jam menggunakan 3.6 kWh — kira-kira RM 1.87 semalam, atau sekitar RM 56 sebulan untuk 30 malam.",
          "Bilik yang sama dengan bukan inverter 1.0 HP purata 0.85 kW menggunakan 6.8 kWh semalam: kira-kira RM 3.54, atau sekitar RM 106 sebulan. Jurang itu — sekitar RM 50 sebulan, RM 600 setahun — ialah keseluruhan hujah untuk inverter di bilik tidur yang digunakan setiap malam.",
          "Inverter 1.5 HP di ruang tamu, 0.62 kW selama lapan jam, menggunakan 4.96 kWh: kira-kira RM 2.58 semalam, RM 77 sebulan. Malam empat jam pada inverter 1.0 HP hanya 54 kWh sebulan, sekitar RM 28.",
        ],
      },
      {
        heading: "Mengapa bil anda tidak sepadan dengan anggaran",
        paragraphs: [
          "Suhu sasaran ialah pemboleh ubah terbesar. Setiap darjah lebih rendah menambah kira-kira 5 hingga 8 peratus penggunaan, dan 18 °C tidak menyejukkan bilik lebih cepat — ia hanya membuat pemampat berjalan lebih lama untuk mencapai suhu yang mungkin tidak tercapai.",
          "Beban bilik lebih penting daripada mesin: dinding menghadap barat tanpa perlindungan, jurang di bawah pintu, tingkap kaca tunggal lama, atau unit yang kurang setengah kuasa kuda untuk ruang itu semuanya menaikkan purata penggunaan.",
          "Dan gegelung kotor ialah cukai tersembunyi. Penapis tersumbat dan penyejat yang mampat boleh menambah 10 hingga 25 peratus kepada kos operasi sebelum unit mula menitis atau berbau.",
        ],
      },
      {
        heading: "Apa yang benar-benar menggerakkan angka bulanan",
        paragraphs: [
          "Menetapkan 24 hingga 25 °C dan bukan 20 °C, menjalankan kipas pada auto, dan menutup langsir sebelum pukul 4 petang masing-masing berbuat lebih daripada mana-mana alat.",
          "Gunakan pemasa supaya unit mati sejam selepas anda tidur, dan gunakan mod tidur di mana unit menaikkan suhu sasaran sepanjang malam. Kedua-duanya percuma dan kedua-duanya memotong hujung malam, ketika bilik paling sejuk.",
          "Jika anda memilih antara membaiki dan mengganti, kira angka tahunan dan bukan setiap jam: bukan inverter berusia 10 tahun pada RM 106 sebulan berbanding inverter baharu pada RM 56 ialah RM 600 setahun, sebahagian besar daripada harga unit pengganti.",
        ],
      },
      {
        heading: "Akaun perniagaan dan kedai",
        paragraphs: [
          "Tarif komersial berbeza, dan kedai yang menjalankan tiga kaset 12 jam sehari ialah pengiraan berbeza daripada bilik tidur. Darabkan penggunaan seunit dengan bilangan unit, dengan jam, dengan kadar komersial anda — dan jangan lupa faktor beban: kedai bermuka kaca akan berjalan hampir maksimum sebahagian besar hari.",
          "Bagi perniagaan, tuas terbesar biasanya penjadualan: menyejukkan ruang dari waktu buka dan bukan dari 6 pagi, dan mengezonkan supaya stor tidak disejukkan seperti kawasan pelanggan.",
          "Jika bil melonjak tanpa perubahan jam, syak kerosakan sebelum tarif: kapasitor yang gagal, kebocoran refrigeran yang menyebabkan pemampat berjalan berterusan, atau termostat yang membaca tempat salah semuanya akan muncul sebagai kilowatt-jam.",
        ],
      },
      {
        heading: "Apa yang mengubah angka sejam, dan berapa banyak",
        paragraphs: [
          "Formulanya tetap; inputnya tidak. Empat perkara menggerakkan angka itu lebih daripada yang lain, dan tiga daripadanya tidak berharga apa-apa untuk diubah.",
        ],
        table: {
          head: ["Faktor", "Kesan pada kos sejam", "Siapa yang mengawalnya"],
          rows: [
            ["Suhu ditetapkan 2 darjah lebih rendah", "Ketara lebih tinggi — kompressor tidak pernah stabil", "Anda"],
            ["Keadaan gegelung dan penapis", "Gegelung tersumbat boleh menarik jauh lebih banyak untuk kurang penyejukan", "Siapa yang menservisnya"],
            ["Inverter atau kelajuan tetap", "Perbezaan tunggal terbesar antara dua unit saiz sama", "Pembelian"],
            ["Unit luaran di bawah matahari atau terkurung", "Tekanan lebih tinggi, jadi arus lebih tinggi", "Pemasangan"],
            ["Haba masuk ke bilik, kaca dan lalu lintas pintu", "Masa berjalan lebih panjang pada arus sama", "Bilik, sebahagiannya"],
            ["Tarif campuran anda", "Menggerakkan setiap angka secara berkadar", "Bil anda, bukan unit"],
          ],
        },
      },
      {
        heading: "Tiga bacaan sebelum anda percaya mana-mana anggaran",
        paragraphs: [
          "Anggaran yang dibina atas watt yang diteka ialah angka dengan titik perpuluhan, tidak lebih. Tiga ini menukar tekaan menjadi sesuatu yang boleh diperiksa terhadap bil.",
        ],
        bullets: [
          "Angka pelekat atau manual untuk model itu, dalam watt — bukan kW kapasiti penyejukan pemasaran.",
          "Bacaan meter pada masa sama dua malam, dengan unit sebagai satu-satunya perbezaan.",
          "Kadar campuran anda: jumlah dicaj dibahagi jumlah kWj pada bil terakhir, bukan tarif utama.",
        ],
      },
    ],
    zh: [
      {
        heading: "你只需要这一条公式",
        paragraphs: [
          "每小时电费 =（实际瓦数 ÷ 1000）× 小时 × 你的每度电价。就这一条。剩下全是「把两个输入搞对」的功夫。",
          "电价在账单上：把当月总金额除以当月总度数。这个混合单价已经含了电能量费、容量费、网络费，家用账户还可能有零售费。多数家庭落在每度 RM 0.50 到 RM 0.55；用电大户和商业用户不一样。",
          "难的是瓦数，因为机器不会一直吃同一个数。刚开机、正在把房间拉下来的时候很高，到温之后就掉到一个低得多的数。",
        ],
      },
      {
        heading: "按匹数和机型看的真实功耗",
        paragraphs: [
          "1.0 匹定频挂机，压缩机运转时大约 0.75 到 0.9 kW。1.0 匹变频整晚平均大约 0.35 到 0.6 kW，因为它会降频，而不是开开关关。",
          "1.5 匹定频大约 1.1 到 1.3 kW；变频版平均约 0.5 到 0.75 kW。2.0 匹变频在正常大小的房间里，平均大约 0.7 到 1.0 kW。",
          "这些是马来西亚条件下、整个制冷循环的实测平均值，不是铭牌上的额定最大值。铭牌那个数是「最坏情况」，所以网上抄来的功耗数字往往吓人，账单却对不上。",
        ],
      },
      {
        heading: "算给你看",
        paragraphs: [
          "每度 RM 0.52，一台 1.0 匹变频平均 0.45 kW 跑八小时，用 3.6 度 —— 一晚约 RM 1.87，30 晚大约 RM 56。",
          "同一个房间换成 1.0 匹定频、平均 0.85 kW，一晚 6.8 度：约 RM 3.54，一个月约 RM 106。这个差距 —— 每月约 RM 50、每年 RM 600 —— 就是「卧室每晚都开，就该买变频」的全部理由。",
          "客厅一台 1.5 匹变频，0.62 kW 跑八小时，用 4.96 度：一晚约 RM 2.58，一个月 RM 77。1.0 匹变频只开四小时，一个月 54 度，大约 RM 28。",
        ],
      },
      {
        heading: "为什么账单永远对不上估算",
        paragraphs: [
          "设定温度是最大的变量。每调低一度，耗电大约多 5 到 8%；而 18 °C 不会让房间冷得更快，只会让压缩机为了一个可能永远到不了的温度一直跑。",
          "房间负荷比机器本身更重要：西晒没遮、门底有缝、老旧单层玻璃，或者机器比空间小了半匹，都会把平均功耗推高。",
          "脏盘管是隐形税。滤网堵住、蒸发器糊死，能让运行成本多 10 到 25% —— 在开始滴水、开始有味道之前就已经在收了。",
        ],
      },
      {
        heading: "真正能让月费降下来的事",
        paragraphs: [
          "设 24 到 25 °C 而不是 20 °C、风扇用自动、下午四点前拉上窗帘 —— 任何一件小工具都不如这三件。",
          "用定时，让你睡着后一小时自动关；或者用睡眠模式，让设定温度整晚慢慢上抬。两者都免费，砍掉的都是后半夜 —— 房间本来就最凉的时候。",
          "在「修还是换」之间犹豫时，用年度数字算，不用每小时数字：十年旧定频每月 RM 106，新变频每月 RM 56，一年 RM 600 —— 这是新机价格里相当大的一块。",
        ],
      },
      {
        heading: "商业和店面账户",
        paragraphs: [
          "商业电价不同，一间店三台卡式机一天跑 12 小时，跟一间卧室完全是两回事。单台功耗 × 台数 × 小时 × 你的商业电价 —— 别忘了负荷系数：玻璃门面的店，一天大部分时间都接近满负荷。",
          "对生意来说，最大的杠杆通常是排程：从开门时间才开始降温，而不是早上六点就开；分区控制，让仓库不必按顾客区那样冷。",
          "如果营业时间没变、账单却跳了，先怀疑故障再怀疑电价：电容老化、冷媒泄漏导致压缩机不停机、温控探头装在错的位置，最后都会变成度数。",
        ],
      },
      {
        heading: "什么在改变每小时的数字，改变多少",
        paragraphs: [
          "公式是固定的，输入不是。四样东西对那个数字的影响最大，而其中三样改起来不花钱。",
        ],
        table: {
          head: ["因素", "对每小时成本的影响", "谁控制"],
          rows: [
            ["设定温度低 2 度", "明显更高 —— 压缩机永远停不下来稳定", "您"],
            ["盘管和滤网的状况", "堵住的盘管可能吃更多电、做出更少冷", "做保养的人"],
            ["变频还是定频", "同匹数两台机器之间最大的单项差别", "购买时"],
            ["室外机直晒或被围住", "高压，也就是高电流", "安装方式"],
            ["房间进热、玻璃和门的人流", "同样的功率跑更久", "一半在房间"],
            ["您的混合电价", "按比例推动每一个数字", "您的账单，不是机器"],
          ],
        },
      },
      {
        heading: "信任何估算之前，先拿三个读数",
        paragraphs: [
          "建立在猜出来的瓦数上的估算，只是一个带小数点的数字。这三样能把猜测变成可以拿去对账单的东西。",
        ],
        bullets: [
          "该机型铭牌或说明书上的瓦数 —— 不是宣传里那个「制冷千瓦」。",
          "两晚同一时间读一次电表，唯一的差别就是开不开这台机器。",
          "您的混合电价：上一张账单的总金额除以总千瓦时，不是宣传费率。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "maintenance"],
    problems: ["notCooling", "compressor"],
  },
  faqs: {
    en: [
      {
        question: "Is the watts figure on the nameplate the real consumption?",
        answer: "It is the rated input for the test condition, and a real unit drifts around it. An inverter runs below it most of the time and above it in the first minutes; a fixed-speed unit sits close to it whenever the compressor is on. It is a good starting point, not a measurement.",
      },
      {
        question: "Why is my bill higher than the per-hour figure times my hours?",
        answer: "Because the rate on your bill is blended, the hours are rarely exactly what you think, and the room heat gain that a test condition ignores is real. The estimate explains the size of the cost; the meter explains the bill.",
      },
      {
        question: "Does running the unit longer at a higher setpoint cost less than short bursts at a low one?",
        answer: "Usually yes, for a room that stays occupied. A low setpoint on a hot room drives the compressor hard from the start, and the walls and furniture then hold that heat for the rest of the evening — the same load, paid twice.",
      },
      {
        question: "Is it cheaper to leave an air-cond on all day than to switch it off and on?",
        answer:
          "Only on an inverter, and only when the room stays occupied. An inverter idling at low speed draws less than the pull-down that follows a cold start; a non-inverter gains nothing and loses on every restart.",
      },
      {
        question: "Do these figures include the tiered tariff?",
        answer:
          "No. One flat rate is used so units can be compared honestly. Your bill is tiered, so the same kWh costs more in a high-use month. Multiply the hourly figure by your own marginal rate, not the headline one.",
      },
    ],
    ms: [
      {
        question: "Adakah angka watt pada pelekat itu penggunaan sebenar?",
        answer: "Ia input berkadar untuk keadaan ujian, dan unit sebenar melayang di sekelilingnya. Inverter berjalan di bawahnya sebahagian besar masa dan di atasnya pada minit pertama; unit kelajuan tetap berada dekat dengannya setiap kali kompressor hidup. Ia titik permulaan yang baik, bukan ukuran.",
      },
      {
        question: "Kenapa bil saya lebih tinggi daripada angka sejam darab jam saya?",
        answer: "Kerana kadar pada bil anda adalah campuran, jam jarang tepat seperti yang anda sangka, dan haba masuk ke bilik yang diabaikan keadaan ujian itu nyata. Anggaran menerangkan saiz kos; meter menerangkan bil.",
      },
      {
        question: "Adakah berjalan lebih lama pada suhu lebih tinggi lebih murah daripada semburan pendek pada suhu rendah?",
        answer: "Biasanya ya, untuk bilik yang kekal didiami. Suhu rendah pada bilik panas memacu kompressor keras dari awal, dan dinding serta perabot kemudian menyimpan haba itu sepanjang malam — beban yang sama, dibayar dua kali.",
      },
      {
        question: "Adakah lebih murah biarkan aircond hidup sepanjang hari daripada tutup dan buka?",
        answer:
          "Hanya pada inverter, dan hanya jika bilik sentiasa diduduki. Inverter yang melahu pada kelajuan rendah menggunakan kurang daripada tarikan selepas mula sejuk; unit bukan inverter tidak untung dan rugi pada setiap permulaan semula.",
      },
      {
        question: "Adakah angka ini mengambil kira tarif berperingkat?",
        answer:
          "Tidak. Satu kadar rata digunakan supaya unit boleh dibandingkan dengan adil. Bil anda berperingkat, jadi kWh yang sama lebih mahal pada bulan penggunaan tinggi. Darab angka sejam dengan kadar marginal anda sendiri, bukan kadar utama.",
      },
    ],
    zh: [
      {
        question: "铭牌上的瓦数就是实际耗电吗？",
        answer: "那是测试条件下的额定输入，真实机器会绕着它漂。变频机大部分时间在它下面，头几分钟在它上面；定频机压缩机一开就贴着它。它是好起点，不是测量值。",
      },
      {
        question: "为什么账单比我「每小时 × 小时数」算出来的高？",
        answer: "因为您账单上的电价是混合的，小时数很少正好是您以为的，而测试条件忽略掉的那些房间进热是真实的。估算解释的是成本量级，电表解释的是账单。",
      },
      {
        question: "高温长时间开，真的比低温短时开省钱吗？",
        answer: "对一个一直有人的房间，通常是。热房间里设低温，压缩机一上来就满负荷，墙和家具再把那份热存一整晚 —— 同一份负荷，付两次。",
      },
      {
        question: "让空调整天开着比反复开关更省吗？",
        answer:
          "只有变频机、而且房间一直有人时才如此。变频机低速维持的耗电低于冷启动后的拉低过程；定频机不但没好处，每次重启都更亏。",
      },
      {
        question: "这些数字含阶梯电价吗？",
        answer:
          "不含。这里用统一费率，好让不同机型公平比较。你的电费是阶梯的，用电多的月份同样一度电更贵。请用你自己的边际电价去乘每小时数字，而不是用标价费率。",
      },
    ],
  },
  };

export default post;
