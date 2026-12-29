import type { ToolContent } from "@/lib/content/tools-types";

/**
 * Supporting copy for the capacity and energy tools.
 *
 * Same rules as the rest of the site: no invented figures, no promises the
 * owner has not made, and the method is stated plainly enough that another
 * technician could follow it.
 */
export const capacityToolContent: Record<string, ToolContent> = {
  "aircon-btu-calculator": {
    intro: {
      en: [
        "A BTU calculator answers one question: how much heat does this room gain, and therefore how much cooling must be removed every hour to hold it at a comfortable temperature. Get that figure roughly right and the unit you buy will cool the room, dehumidify properly and run at a sensible cost. Get it wrong in either direction and you either live with a unit that never catches up on a hot afternoon, or pay for capacity you never use while the room still feels clammy.",
        "This calculator is built for Malaysian conditions. It assumes a tropical outdoor temperature, a typical local house or apartment, and rooms that sit in 28–34 °C air most of the year. It also asks about the things that actually change the answer: west-facing sun, ceilings higher than the standard 2.7 m, several people in one room, and equipment that produces heat while the air-conditioner is working.",
      ],
      ms: [
        "Kalkulator BTU menjawab satu soalan: berapa banyak haba masuk ke bilik ini, dan oleh itu berapa banyak penyejukan perlu dikeluarkan setiap jam untuk mengekalkannya pada suhu selesa. Jika angka itu kira-kira betul, unit yang anda beli akan menyejukkan bilik, menyahlembap dengan baik dan beroperasi pada kos yang munasabah. Jika tersilap pada mana-mana arah, anda sama ada hidup dengan unit yang tidak pernah mengejar pada petang panas, atau membayar kapasiti yang tidak digunakan sementara bilik masih terasa lembap.",
        "Kalkulator ini dibina untuk keadaan Malaysia. Ia menganggap suhu luar tropika, rumah atau apartmen tempatan biasa, dan bilik yang berada dalam udara 28–34 °C hampir sepanjang tahun. Ia juga bertanya perkara yang benar-benar mengubah jawapan: matahari barat, siling melebihi 2.7 m, beberapa orang dalam satu bilik, dan peralatan yang menghasilkan haba semasa penghawa dingin beroperasi.",
      ],
      zh: [
        "BTU 计算器只回答一个问题：这个房间每小时获得多少热量，因此每小时需要移走多少冷量，才能把室温维持在舒适水平。这个数字大致准确，你买到的机器才既能降温、又能好好除湿，运行成本也合理。两个方向都算错的话，你要么在炎热午后永远追不上温度，要么为用不到的容量付费，而房间依旧黏腻。",
        "这个计算器是按马来西亚环境设计的：热带室外温度、本地常见住宅或公寓、全年多数时间处在 28–34 °C 的房间。它还会问那些真正会改变答案的因素：西晒、超过标准 2.7 米的净高、房间人数，以及空调运行时同时发热的设备。",
      ],
    },
    steps: {
      en: [
        "Measure the room's floor length and width, wall to wall, and choose metres or feet.",
        "Enter the ceiling height. Most Malaysian apartments are 2.7–2.9 m; a link house can be higher.",
        "Count the people who normally use the room, not the maximum it could hold at a party.",
        "Count the windows, then pick the sun exposure that matches the worst afternoon, not the average day.",
        "Choose the room type, the equipment level and the insulation quality, and read the result on the right.",
      ],
      ms: [
        "Ukur panjang dan lebar lantai bilik, dinding ke dinding, dan pilih meter atau kaki.",
        "Masukkan tinggi siling. Kebanyakan apartmen Malaysia 2.7–2.9 m; rumah teres boleh lebih tinggi.",
        "Kira bilangan orang yang biasa menggunakan bilik, bukan maksimum ketika majlis.",
        "Kira tingkap, kemudian pilih pendedahan matahari yang sepadan dengan petang paling teruk, bukan hari biasa.",
        "Pilih jenis bilik, tahap peralatan dan kualiti penebat, kemudian baca keputusan di sebelah kanan.",
      ],
      zh: [
        "量出房间地面的长与宽（墙到墙），并选择米或英尺。",
        "输入净高。马来西亚公寓多为 2.7–2.9 米，排屋可能更高。",
        "按平时使用房间的人数计算，而不是聚会时的最大人数。",
        "数清窗户数量，然后选择「最糟的午后」而非平均天气对应的日照强度。",
        "选择房间用途、电器数量与隔热状况，右侧即会显示结果。",
      ],
    },
    method: {
      en: [
        "The method starts with a load density in BTU/hr per square metre, chosen by how the room is used: about 600 for a bedroom, 650 for a living or dining room, 700 for an office and 850 for a kitchen, where cooking heat loads the same space. That base is adjusted for ceiling height above 2.7 m, for each occupant beyond the first two at 400 BTU/hr, and for glazing — each window carries a base load multiplied by 0.6, 1.0 or 1.35 depending on how much sun it takes.",
        "Heat-producing equipment adds a fixed allowance, and the envelope quality multiplies the whole figure by 0.9, 1.0 or 1.15. The result is the room's sensible load, which is then rounded up to the next standard capacity sold in Malaysia — 9,000, 10,000, 12,000, 18,000, 24,000 BTU/hr and so on. The horsepower shown is the nominal label attached to that capacity, not the load divided by 9,000, because a 24,000 BTU/hr unit is sold as 2.5 HP here even though the arithmetic says 2.67.",
      ],
      ms: [
        "Kaedah bermula dengan ketumpatan beban dalam BTU/j per meter persegi, dipilih mengikut kegunaan bilik: kira-kira 600 untuk bilik tidur, 650 untuk ruang tamu atau makan, 700 untuk pejabat dan 850 untuk dapur, di mana haba memasak membebankan ruang yang sama. Asas itu diselaraskan untuk siling melebihi 2.7 m, bagi setiap penghuni selepas dua yang pertama pada 400 BTU/j, dan untuk kaca — setiap tingkap membawa beban asas didarab 0.6, 1.0 atau 1.35 bergantung pada cahaya matahari.",
        "Peralatan penghasil haba menambah elaun tetap, dan kualiti selubung bangunan mendarab keseluruhan angka dengan 0.9, 1.0 atau 1.15. Hasilnya ialah beban sensibel bilik, kemudian dibundarkan ke atas kepada kapasiti standard yang dijual di Malaysia — 9,000, 10,000, 12,000, 18,000, 24,000 BTU/j dan seterusnya. Kuasa kuda yang dipaparkan ialah label nominal bagi kapasiti itu, bukan beban dibahagi 9,000, kerana unit 24,000 BTU/j dijual sebagai 2.5 HP di sini walaupun aritmetik memberi 2.67.",
      ],
      zh: [
        "方法从单位面积的负荷密度（BTU/小时/平方米）出发，按房间用途取值：卧室约 600、客餐厅 650、办公室 700、厨房 850（烹饪热负荷也落在同一空间）。基础值再按超过 2.7 米的净高、超出前两人的每位 400 BTU/小时，以及玻璃窗数量调整 —— 每扇窗的基础负荷乘以 0.6、1.0 或 1.35，取决于日照强度。",
        "发热设备加上固定额度，最后按围护结构质量把整体乘以 0.9、1.0 或 1.15。得到的是房间显热负荷，再向上取到马来西亚在售的标准容量：9,000、10,000、12,000、18,000、24,000 BTU/小时等。显示的匹数是该容量对应的名义标签，而不是把负荷除以 9,000，因为在本地 24,000 BTU/小时的机器就标作 2.5 匹，尽管算术给的是 2.67。",
      ],
    },
    example: {
      en: "A 4.0 × 3.5 m bedroom with a 2.7 m ceiling, one window with moderate sun, two people and a television comes out at roughly 9,150 BTU/hr. That rounds up to a 10,000 BTU/hr unit, which is sold as 1.0 HP — the size most Malaysian bedrooms actually need, and the one that keeps a comfortable margin on a hot night without short-cycling.",
      ms: "Bilik tidur 4.0 × 3.5 m dengan siling 2.7 m, satu tingkap dengan cahaya sederhana, dua orang dan sebuah televisyen menghasilkan kira-kira 9,150 BTU/j. Ia dibundarkan ke atas kepada unit 10,000 BTU/j, dijual sebagai 1.0 HP — saiz yang benar-benar diperlukan kebanyakan bilik tidur di Malaysia, dan yang mengekalkan margin selesa pada malam panas tanpa kitaran terlalu pendek.",
      zh: "一间 4.0 × 3.5 米、净高 2.7 米的卧室，一扇中等日照的窗、两人加一台电视，算出来约 9,150 BTU/小时，向上取到 10,000 BTU/小时的机型，也就是 1.0 匹 —— 这正是多数马来西亚卧室真正需要的尺寸，炎热夜晚仍有余量，又不会频繁短循环。",
    },
    notes: {
      en: [
        "Sizing is not the same as efficiency. A correctly sized 2-star unit uses less than an oversized 5-star one in the same room.",
        "If the result sits exactly on a capacity boundary, take the larger unit — a hot afternoon, four guests and a west-facing wall all push the load upward.",
        "The calculation is an estimate. Ceiling cavities, uninsulated extensions and glass walls need a measured cooling-load survey before equipment is ordered. Ducted systems are not work we take, so no sizing is offered for them.",
      ],
      ms: [
        "Saiz bukan sama dengan kecekapan. Unit 2 bintang yang bersaiz betul menggunakan kurang daripada unit 5 bintang yang terlalu besar dalam bilik yang sama.",
        "Jika keputusan tepat pada sempadan kapasiti, ambil unit lebih besar — petang panas, empat tetamu dan dinding menghadap barat semuanya menaikkan beban.",
        "Pengiraan ini anggaran. Rongga siling, sambungan tanpa penebat, dinding kaca dan sistem duct perlu tinjauan beban penyejukan yang diukur sebelum pesanan peralatan.",
      ],
      zh: [
        "容量不等于能效。同样房间里，容量合适的 2 星机比容量过大的 5 星机更省电。",
        "如果结果正好落在容量分界线上，选大一号 —— 炎热午后、四位访客和西晒墙都会把负荷推高。",
        "这是估算。天花夹层、无隔热扩建与玻璃幕墙，在下单前都需要实测冷负荷。风管机不在我们承接的范围内，所以也不给这类机型配冷量。",
      ],
    },
    faqs: {
      en: [
        { question: "Is 60 BTU per square foot accurate for Malaysia?", answer: "It is a starting point, not an answer. 60 BTU/sq ft (about 650 BTU/m²) is roughly the residential middle, but it says nothing about sun, ceiling height or how many people use the room. This calculator starts from a room-type density and then adjusts, which is why a west-facing top-floor bedroom and a shaded ground-floor bedroom of the same size come out differently." },
        { question: "Should I buy a bigger unit than the result to be safe?", answer: "Only if the result sits within a few hundred BTU of the next size up and the room has an unusually hot wall or a lot of glass. Oversizing beyond that costs more to buy, cycles the compressor on and off, and dehumidifies worse — which is why an oversized unit can leave a room feeling cold and clammy at the same time." },
        { question: "Does the calculator work for ceiling cassette and floor-standing units?", answer: "It calculates the room's load, which is the same whatever shape the indoor unit takes. What changes is installation and price, not the BTU figure. Use the servicing and installation estimators for those figures." },
      ],
      ms: [
        { question: "Adakah 60 BTU setiap kaki persegi tepat untuk Malaysia?", answer: "Ia titik permulaan, bukan jawapan. 60 BTU/kaki persegi (kira-kira 650 BTU/m²) ialah pertengahan kediaman, tetapi tidak mengambil kira matahari, tinggi siling atau bilangan pengguna bilik. Kalkulator ini bermula dengan ketumpatan mengikut jenis bilik kemudian menyelaraskannya, sebab itu bilik tidur tingkat atas menghadap barat dan bilik tidur tingkat bawah berteduh dengan saiz sama memberi hasil berbeza." },
        { question: "Patutkah saya beli unit lebih besar daripada hasil untuk keselamatan?", answer: "Hanya jika hasil berada dalam beberapa ratus BTU daripada saiz seterusnya dan bilik mempunyai dinding sangat panas atau banyak kaca. Terlalu besar selain itu menelan kos pembelian, menyebabkan pemampat hidup-mati dan menyahlembap dengan lebih teruk — sebab itu unit terlalu besar boleh membuat bilik terasa sejuk dan lembap serentak." },
        { question: "Adakah kalkulator ini berfungsi untuk cassette siling dan unit berdiri lantai?", answer: "Ia mengira beban bilik, yang sama tanpa mengira bentuk unit dalaman. Yang berubah ialah pemasangan dan harga, bukan angka BTU. Gunakan penganggar servis dan pemasangan untuk angka tersebut." },
      ],
      zh: [
        { question: "每平方英尺 60 BTU 在马来西亚准确吗？", answer: "那只是起点，不是答案。60 BTU/平方英尺（约 650 BTU/m²）大致是住宅中值，但它不管日照、净高和实际使用人数。本计算器先按房间用途取密度再逐项调整，所以同样面积的西晒顶层卧室与有遮阴的底层卧室，结果会不同。" },
        { question: "是否应该比结果买大一号以求保险？", answer: "只有当结果与上一级容量只差几百 BTU，且房间有异常热的墙或大量玻璃时才考虑。再往大买，购机更贵、压缩机会频繁启停、除湿更差 —— 这就是机器过大时房间又冷又黏的原因。" },
        { question: "这个计算器适用于天花机和座地机吗？", answer: "它算的是房间负荷，与室内机形态无关。会变的是安装方式与价格，不是 BTU 数字。相关金额请用保养与安装估算器。" },
      ],
    },
  },

  "aircon-hp-calculator": {
    intro: {
      en: [
        "Horsepower is the label Malaysian shops use, but it is not a unit of cooling capacity — it is a nickname for a band of BTU/hr. A 1.0 HP unit is around 9,000–10,000 BTU/hr, a 1.5 HP around 12,000, a 2.0 HP around 18,000 and a 2.5 HP around 24,000. This calculator converts your room into that labelling, using the same capacity ladder the manufacturers sell on.",
        "Use it when you already know roughly what you want and just need to check the number on the price tag before you commit. If you want the full picture — windows, sun, occupants, equipment — start with the BTU calculator instead; it produces the same final recommendation with more detail behind it.",
      ],
      ms: [
        "Kuasa kuda ialah label yang digunakan kedai di Malaysia, tetapi ia bukan unit kapasiti penyejukan — ia nama panggilan bagi julat BTU/j. Unit 1.0 HP sekitar 9,000–10,000 BTU/j, 1.5 HP sekitar 12,000, 2.0 HP sekitar 18,000 dan 2.5 HP sekitar 24,000. Kalkulator ini menukar bilik anda kepada label itu, menggunakan tangga kapasiti yang sama dengan pengeluar.",
        "Gunakan apabila anda sudah tahu kira-kira apa yang diperlukan dan hanya perlu semak angka pada tanda harga sebelum membeli. Jika mahu gambaran penuh — tingkap, matahari, penghuni, peralatan — mula dengan kalkulator BTU; ia memberi cadangan akhir yang sama dengan lebih terperinci.",
      ],
      zh: [
        "「匹」是马来西亚门店使用的标签，但它不是制冷量单位，而是一段 BTU/小时的俗称：1.0 匹约 9,000–10,000 BTU/小时，1.5 匹约 12,000，2.0 匹约 18,000，2.5 匹约 24,000。这个计算器把你的房间换算成这套标签，用的是厂商实际销售的容量阶梯。",
        "当你大致知道要什么、只想在下单前核对价签上的数字时用它。若想看完整情况（窗户、日照、人数、电器），请先用 BTU 计算器 —— 最终建议相同，但依据更完整。",
      ],
    },
    steps: {
      en: [
        "Enter the room's length and width, or switch to feet if that is what you measured.",
        "Add the ceiling height — anything above 2.7 m adds to the load.",
        "Choose the room type and the sun exposure; those two move the answer the most.",
        "Set the insulation quality, then read the horsepower and the matching standard capacity.",
      ],
      ms: [
        "Masukkan panjang dan lebar bilik, atau tukar ke kaki jika itu yang anda ukur.",
        "Tambah tinggi siling — apa-apa melebihi 2.7 m menambah beban.",
        "Pilih jenis bilik dan pendedahan matahari; dua perkara ini paling mengubah jawapan.",
        "Tetapkan kualiti penebat, kemudian baca kuasa kuda dan kapasiti standard sepadan.",
      ],
      zh: [
        "输入房间长度与宽度；若量的是英尺可切换单位。",
        "填上净高 —— 超过 2.7 米就会增加负荷。",
        "选择房间用途与日照强度，这两项对结果影响最大。",
        "设定隔热状况，然后读取匹数与对应的标准容量。",
      ],
    },
    method: {
      en: [
        "The room load is calculated exactly as in the BTU calculator, then rounded up to the next standard capacity. The horsepower is read from that capacity rather than divided from the load, because Malaysian retail labels use nominal horsepower: a 24,000 BTU/hr machine is a 2.5 HP unit even though 24,000 ÷ 9,000 = 2.67.",
        "That matters in practice. Dividing and rounding up would call the same room a 3.0 HP job, which costs more, cycles harder and dehumidifies worse. Using the nominal ladder keeps the recommendation inside the range of equipment that actually exists on a shop floor.",
      ],
      ms: [
        "Beban bilik dikira sama seperti dalam kalkulator BTU, kemudian dibundarkan ke atas kepada kapasiti standard seterusnya. Kuasa kuda dibaca daripada kapasiti itu dan bukan dibahagi daripada beban, kerana label runcit Malaysia menggunakan kuasa kuda nominal: mesin 24,000 BTU/j ialah unit 2.5 HP walaupun 24,000 ÷ 9,000 = 2.67.",
        "Ini penting dalam praktik. Membahagi dan membundarkan ke atas akan melabel bilik yang sama sebagai kerja 3.0 HP, yang lebih mahal, lebih kerap berkitar dan menyahlembap dengan lebih teruk. Menggunakan tangga nominal mengekalkan cadangan dalam julat peralatan yang benar-benar wujud di kedai.",
      ],
      zh: [
        "房间负荷与 BTU 计算器完全相同，然后向上取到标准容量。匹数由该容量读取，而不是用负荷相除，因为马来西亚零售标签使用名义匹数：24,000 BTU/小时的机器就是 2.5 匹，尽管 24,000 ÷ 9,000 = 2.67。",
        "这在实务上很重要。若用相除再进位，同一间房会被判成 3.0 匹，购机更贵、启停更频繁、除湿更差。使用名义阶梯，建议才会落在店里真的买得到的机型范围内。",
      ],
    },
    example: {
      en: "A 5.0 × 6.0 m living room (30 m²) with strong afternoon sun, two windows and four occupants calculates to about 21,800 BTU/hr. That lands on a 24,000 BTU/hr unit, which is the 2.5 HP class — not the 3.0 HP the raw division would suggest.",
      ms: "Ruang tamu 5.0 × 6.0 m (30 m²) dengan matahari petang kuat, dua tingkap dan empat penghuni dikira sekitar 21,800 BTU/j. Ia jatuh pada unit 24,000 BTU/j, iaitu kelas 2.5 HP — bukan 3.0 HP seperti yang dicadangkan pembahagian mentah.",
      zh: "一间 5.0 × 6.0 米（30 m²）的客厅，下午西晒强、两扇窗、四人，算出来约 21,800 BTU/小时，落在 24,000 BTU/小时的机型上，也就是 2.5 匹 —— 而不是直接相除会得到的 3.0 匹。",
    },
    notes: {
      en: [
        "Two rooms of the same size can need different horsepower. Sun, height and occupancy decide it.",
        "If a shop only stocks the next size up, take it — but do not jump two steps.",
        "Horsepower does not describe running cost. Check the energy label and the rated kW before comparing prices.",
      ],
      ms: [
        "Dua bilik bersaiz sama boleh memerlukan kuasa kuda berbeza. Matahari, ketinggian dan penghuni menentukan.",
        "Jika kedai hanya menyimpan saiz seterusnya, ambil — tetapi jangan lompat dua langkah.",
        "Kuasa kuda tidak menggambarkan kos operasi. Periksa label tenaga dan kW terkadar sebelum membandingkan harga.",
      ],
      zh: [
        "同样大小的两间房，所需匹数可能不同，决定因素是日照、净高与人数。",
        "若店家只备大一号，可以接受，但不要一次跳两级。",
        "匹数不代表运行成本。比价前请看能源标签与额定 kW。",
      ],
    },
    faqs: {
      en: [
        { question: "How many BTU is 1 HP?", answer: "The trade shorthand is 9,000 BTU/hr per horsepower, but units are sold in fixed steps and the labels are nominal. In practice a 1.0 HP machine is 9,000–10,000 BTU/hr, a 1.5 HP is around 12,000 and a 2.5 HP is around 24,000. Always check the BTU/hr figure on the box rather than trusting the HP badge alone." },
        { question: "Is a bigger HP always better?", answer: "No. An oversized unit reaches the set temperature quickly, then cycles, which removes less humidity and uses more energy over the same period than a correctly sized unit. It also costs more to buy and to install." },
        { question: "Can I use this for a room with a very high ceiling?", answer: "Increase the ceiling height in the form and the tool adjusts the load. Above roughly 3.5 m, or in a double-volume space, get a measured survey — air stratifies and the unit needs to be positioned and sized for the occupied zone, not the whole volume." },
      ],
      ms: [
        { question: "Berapa BTU untuk 1 HP?", answer: "Shorthand perdagangan ialah 9,000 BTU/j setiap kuasa kuda, tetapi unit dijual dalam langkah tetap dan label bersifat nominal. Dalam praktik, mesin 1.0 HP ialah 9,000–10,000 BTU/j, 1.5 HP sekitar 12,000 dan 2.5 HP sekitar 24,000. Sentiasa periksa angka BTU/j pada kotak, bukan hanya lencana HP." },
        { question: "Adakah HP lebih besar sentiasa lebih baik?", answer: "Tidak. Unit terlalu besar mencapai suhu sasaran dengan cepat, kemudian berkitar, yang mengeluarkan kurang kelembapan dan menggunakan lebih tenaga berbanding unit bersaiz betul. Ia juga lebih mahal untuk dibeli dan dipasang." },
        { question: "Bolehkah saya gunakan ini untuk siling sangat tinggi?", answer: "Masukkan tinggi siling dalam borang dan alat akan menyelaraskan beban. Melebihi kira-kira 3.5 m, atau ruang dua tingkat, dapatkan tinjauan sebenar — udara berlapis dan unit perlu diletakkan serta bersaiz untuk zon didiami, bukan keseluruhan isipadu." },
      ],
      zh: [
        { question: "1 匹等于多少 BTU？", answer: "行业简写是每匹 9,000 BTU/小时，但机型按固定阶梯销售，标签是名义值。实务上 1.0 匹约 9,000–10,000 BTU/小时，1.5 匹约 12,000，2.5 匹约 24,000。请以外箱上的 BTU/小时数字为准，不要只看匹数。", },
        { question: "匹数越大越好吗？", answer: "不是。过大的机器很快到达设定温度然后频繁启停，除湿更少、同期耗电更多，购机与安装也更贵。" },
        { question: "净高很高的房间能用吗？", answer: "在表单里填入实际净高，工具会调整负荷。超过约 3.5 米或挑高空间，请做实测 —— 空气会分层，机器要按人员活动区而不是整个体积来定位与选型。" },
      ],
    },
  },

  "aircon-electricity-cost-calculator": {
    intro: {
      en: [
        "An air-conditioner is usually the largest single line on a Malaysian electricity bill, and most people have no idea what one hour of it costs. This calculator turns the rated power on the unit, the hours you actually use it and your tariff into ringgit per day, per month and per year — before the bill arrives and without guessing.",
        "It also shows the same unit under different habits, because the difference between six hours a night and twelve is not a rounding error. Everything is recalculated as you type, and the tariff is a slider you control, so the result matches your bill rather than an average.",
      ],
      ms: [
        "Penghawa dingin biasanya penyumbang terbesar dalam bil elektrik di Malaysia, dan kebanyakan orang tidak tahu kos sejamnya. Kalkulator ini menukar kuasa terkadar pada unit, jam penggunaan sebenar dan tarif anda kepada ringgit sehari, sebulan dan setahun — sebelum bil sampai dan tanpa meneka.",
        "Ia juga menunjukkan unit yang sama di bawah tabiat berbeza, kerana perbezaan antara enam jam dan dua belas jam setiap malam bukan perkara kecil. Semua dikira semula semasa anda menaip, dan tarif ialah slider yang anda kawal, jadi hasilnya sepadan dengan bil anda, bukan purata.",
      ],
      zh: [
        "空调通常是马来西亚电费单上最大的一项，但多数人并不知道它开一小时要多少钱。这个计算器把机身额定功率、你实际使用的时长与电价，换算成每天、每月、每年的令吉 —— 在账单到来之前，而且不靠猜。",
        "它还会显示同一台机器在不同使用习惯下的差异，因为每晚六小时与十二小时不是舍入误差。所有数字随输入即时重算，电价是你可以控制的滑杆，所以结果对应你的账单，而不是平均值。",
      ],
    },
    steps: {
      en: [
        "Find the input power in kW on the unit's rating plate or in the brochure. If it only lists watts, divide by 1,000.",
        "Enter the hours per day you actually run it, not the hours it is plugged in.",
        "Set the days per month — 30 is fine, 22 if it is an office unit used on working days only.",
        "Enter how many units run at once, then drag the tariff slider to the figure on your bill.",
      ],
      ms: [
        "Cari kuasa input dalam kW pada plat penilaian unit atau dalam risalah. Jika hanya watt, bahagi dengan 1,000.",
        "Masukkan jam sehari penggunaan sebenar, bukan jam ia dipasang pada soket.",
        "Tetapkan hari sebulan — 30 memadai, 22 jika unit pejabat yang digunakan pada hari bekerja sahaja.",
        "Masukkan bilangan unit yang beroperasi serentak, kemudian laraskan slider tarif kepada angka pada bil anda.",
      ],
      zh: [
        "在机身铭牌或宣传单上找到以 kW 表示的输入功率；若只标瓦特，除以 1,000。",
        "填入每天实际运行的小时数，而不是插着电的时间。",
        "设定每月天数 —— 30 可用；办公室只在工作日开就填 22。",
        "填入同时运行的台数，再把电价滑杆调到电费单上的数字。",
      ],
    },
    method: {
      en: [
        "The arithmetic is deliberately plain: rated kW × hours per day × number of units gives kWh per day; × days per month gives kWh per month; × tariff gives ringgit. Annual figures multiply by twelve. No efficiency factor is applied, because the rated figure is already the maximum the unit draws, and adding a fudge factor would make the number harder to check against a meter.",
        "The default tariff of RM 0.52/kWh is a blended domestic figure — the energy charge plus the 8% service tax and efficiency incentive that apply once a household is above the 600 kWh block. It is a starting point, not a published rate for your address. If your bill is higher or lower, move the slider; the result follows your reality, and the page says plainly that the bill is the only authority.",
      ],
      ms: [
        "Aritmetiknya sengaja mudah: kW terkadar × jam sehari × bilangan unit memberi kWh sehari; × hari sebulan memberi kWh sebulan; × tarif memberi ringgit. Angka tahunan didarab dua belas. Tiada faktor kecekapan digunakan, kerana angka terkadar sudah merupakan maksimum yang ditarik unit, dan menambah faktor anggaran akan menyukarkan semakan dengan meter.",
        "Tarif lalai RM 0.52/kWh ialah angka domestik campuran — caj tenaga serta cukai perkhidmatan 8% dan insentif kecekapan yang dikenakan apabila isi rumah melebihi blok 600 kWh. Ia titik permulaan, bukan kadar rasmi untuk alamat anda. Jika bil lebih tinggi atau rendah, gerakkan slider; hasilnya mengikut realiti anda, dan halaman ini menyatakan dengan jelas bahawa bil ialah rujukan tunggal.",
      ],
      zh: [
        "算术刻意保持简单：额定 kW × 每天小时 × 台数 = 每天 kWh；× 每月天数 = 每月 kWh；× 电价 = 令吉。年度数字乘以十二。没有额外套用效率系数，因为额定值本身已是机器的最大耗电；再乘一个模糊系数，只会让数字更难与电表核对。",
        "默认电价 RM 0.52/kWh 是家庭综合值 —— 包含电费、8% 服务税，以及超过 600 kWh 档后适用的效率奖励。它是起点，不是你地址的官方费率。若账单更高或更低，请移动滑杆；结果会跟随你的现实，页面也明确说明：只有账单才是依据。",
      ],
    },
    example: {
      en: "A 1.1 kW unit running eight hours a night, 30 days a month, at RM 0.52/kWh, uses 264 kWh a month and costs about RM 137. That same unit running twelve hours would cost roughly RM 206 — which is the case for servicing the coil and checking the size before blaming the tariff.",
      ms: "Unit 1.1 kW beroperasi lapan jam semalaman, 30 hari sebulan, pada RM 0.52/kWh, menggunakan 264 kWh sebulan dan berharga kira-kira RM 137. Unit sama yang beroperasi dua belas jam berharga kira-kira RM 206 — sebab itu servis gegelung dan semak saiz sebelum menyalahkan tarif.",
      zh: "一台 1.1 kW 的机器每晚开八小时、每月 30 天、电价 RM 0.52/kWh，每月用电 264 kWh，费用约 RM 137。同样一台开十二小时约 RM 206 —— 所以在怪电价之前，先洗盘管、先核对容量。",
    },
    notes: {
      en: [
        "Rated kW is a ceiling. An inverter unit running steadily draws less than its rating; a fouled coil pushes it back up.",
        "Standby power is real but small: the remote receiver and clock draw a few watts, not tens.",
        "If the bill jumps without a change in hours, check for a failing capacitor, a dirty coil or a refrigerant leak before assuming the tariff moved.",
      ],
      ms: [
        "kW terkadar ialah had atas. Unit inverter yang beroperasi stabil menarik kurang daripada kadarnya; gegelung kotor menaikkannya semula.",
        "Kuasa siap sedia nyata tetapi kecil: penerima remote dan jam menarik beberapa watt, bukan puluhan.",
        "Jika bil melonjak tanpa perubahan jam, periksa kapasitor yang gagal, gegelung kotor atau kebocoran refrigeran sebelum menganggap tarif berubah.",
      ],
      zh: [
        "额定 kW 是上限。稳定运行的变频机会低于额定值；盘管脏污又会把它推高。",
        "待机耗电确实存在但很小：接收器与时钟只耗几瓦，不是几十瓦。",
        "若使用时长没变而电费跳升，先查电容老化、盘管脏污或冷媒泄漏，再怀疑电价。",
      ],
    },
    faqs: {
      en: [
        { question: "What electricity tariff should I use?", answer: "Use the effective rate on your own bill: total ringgit divided by total kWh for the month. That already includes tax and any incentive, and it is the only figure that describes what you actually pay. The RM 0.52 default is a starting point for a household above the 600 kWh block." },
        { question: "Why is my real bill higher than the calculator?", answer: "The calculator uses the unit's rated power. A dirty coil, low refrigerant, a hot room or an undersized unit all make the machine run longer or harder than the rating assumes. If the gap is large, the air-conditioner is the thing to service, not the arithmetic." },
        { question: "Does this include other appliances?", answer: "No. It multiplies only the air-conditioner load you enter. If several units run at once, enter the number of units; for the whole house, add the other appliances separately from their own ratings." },
      ],
      ms: [
        { question: "Tarif elektrik apa yang patut saya gunakan?", answer: "Gunakan kadar efektif pada bil anda sendiri: jumlah ringgit dibahagi jumlah kWh bulan itu. Ia sudah termasuk cukai dan sebarang insentif, dan itulah satu-satunya angka yang menggambarkan apa yang anda bayar. Lalai RM 0.52 ialah titik permulaan untuk isi rumah melebihi blok 600 kWh." },
        { question: "Mengapa bil sebenar lebih tinggi daripada kalkulator?", answer: "Kalkulator menggunakan kuasa terkadar unit. Gegelung kotor, refrigeran rendah, bilik panas atau unit terlalu kecil menyebabkan mesin beroperasi lebih lama atau lebih kuat daripada andaian kadar. Jika jurang besar, aircond itu yang perlu diservis, bukan aritmetiknya." },
        { question: "Adakah ini termasuk peralatan lain?", answer: "Tidak. Ia hanya mendarab beban aircond yang anda masukkan. Jika beberapa unit beroperasi serentak, masukkan bilangan unit; untuk seluruh rumah, tambah peralatan lain secara berasingan mengikut kadarnya." },
      ],
      zh: [
        { question: "我应该用哪个电价？", answer: "用你自己账单上的有效费率：当月总令吉除以总 kWh。它已包含税费与奖励，是唯一真正描述你实付金额的数字。RM 0.52 只是超过 600 kWh 档家庭的起点值。" },
        { question: "为什么实际电费比计算器高？", answer: "计算器用的是额定功率。盘管脏污、冷媒不足、房间过热或容量偏小，都会让机器运行更久更吃力。若差距很大，该处理的是空调，不是算术。" },
        { question: "这包含其他电器吗？", answer: "不包含。它只乘你输入的空调负荷。多台同时运行就填台数；要看整屋用电，请按各自额定值另行相加。" },
      ],
    },
  },

  "inverter-savings-calculator": {
    intro: {
      en: [
        "Inverter units cost more and use less. Whether that trade is worth it depends on how long the unit runs, what you pay for electricity and how big the price gap is. This calculator puts those three together and gives you a monthly saving and a payback period.",
        "The saving percentage is the one assumption in the model, so it is a slider you control rather than a number we assert. Twenty-five percent is a fair middle for a bedroom that runs most of the night in a Malaysian climate; a room that is cooled for two hours at a time will save less, and a large living area running all evening will save more.",
      ],
      ms: [
        "Unit inverter lebih mahal dan menggunakan kurang. Sama ada ia berbaloi bergantung pada berapa lama ia beroperasi, berapa anda bayar untuk elektrik dan berapa besar jurang harga. Kalkulator ini menggabungkan ketiga-tiganya dan memberi penjimatan bulanan serta tempoh pulang modal.",
        "Peratus penjimatan ialah satu-satunya andaian dalam model ini, jadi ia slider yang anda kawal dan bukan angka yang kami dakwa. Dua puluh lima peratus ialah pertengahan wajar untuk bilik tidur yang beroperasi hampir sepanjang malam dalam iklim Malaysia; bilik yang disejukkan dua jam sekali akan menjimatkan kurang, dan ruang tamu besar sepanjang malam akan menjimatkan lebih.",
      ],
      zh: [
        "变频机更贵，也更省电。这笔交易是否值得，取决于运行时长、电价和价差大小。这个计算器把三者放在一起，给出每月省下的金额与回本周期。",
        "省电百分比是模型里唯一的假设，所以它是你可以控制的滑杆，而不是我们断言的数字。对马来西亚气候下整夜运行的卧室，25% 是合理中值；每次只开两小时的房间省得更少，整晚开的大客厅省得更多。",
      ],
    },
    steps: {
      en: [
        "Enter the rated kW of the non-inverter unit you would otherwise buy.",
        "Set the hours per day and days per month it would run.",
        "Enter your tariff, and how many units you are comparing.",
        "Set the saving assumption, then the price difference between the two models, to see the payback.",
      ],
      ms: [
        "Masukkan kW terkadar unit bukan inverter yang akan anda beli.",
        "Tetapkan jam sehari dan hari sebulan pengoperasiannya.",
        "Masukkan tarif anda dan bilangan unit yang dibandingkan.",
        "Tetapkan andaian penjimatan, kemudian perbezaan harga antara dua model, untuk melihat tempoh pulang modal.",
      ],
      zh: [
        "输入你原本要买的定频机额定 kW。",
        "设定它每天运行的小时数与每月天数。",
        "填入电价以及比较的台数。",
        "设定省电假设，再填入两个型号的价差，即可看到回本时间。",
      ],
    },
    method: {
      en: [
        "Running cost is calculated from rated kW, hours, days, units and tariff exactly as in the electricity calculator. The inverter figure is that cost reduced by the saving percentage you choose. Payback is the price difference divided by the monthly saving, rounded up to whole months.",
        "Two honest caveats sit on the page. First, the saving depends on load profile: an inverter unit earns its advantage by running long and slow, so short bursts narrow the gap. Second, the comparison is money only — inverter units also hold temperature more steadily, which most people notice more than the bill.",
      ],
      ms: [
        "Kos operasi dikira daripada kW terkadar, jam, hari, unit dan tarif sama seperti kalkulator elektrik. Angka inverter ialah kos itu dikurangkan dengan peratus penjimatan yang anda pilih. Tempoh pulang modal ialah perbezaan harga dibahagi penjimatan bulanan, dibundarkan ke atas kepada bulan penuh.",
        "Dua kaveat jujur dipaparkan pada halaman. Pertama, penjimatan bergantung pada profil beban: unit inverter memperoleh kelebihan dengan beroperasi lama dan perlahan, jadi penggunaan sekejap mengurangkan jurang. Kedua, perbandingan ini wang semata-mata — unit inverter juga mengekalkan suhu lebih stabil, yang lebih dirasai berbanding bil.",
      ],
      zh: [
        "运行成本按额定 kW、时长、天数、台数与电价计算，与电费计算器一致。变频机的数字就是该成本减去你选择的省电百分比。回本时间＝价差 ÷ 每月省下，向上取整到月。",
        "页面上保留两点诚实说明：一，省电幅度取决于负荷曲线 —— 变频机的优势来自长时间低速运行，短时间猛开差距会缩小；二，这只是金钱比较，变频机同时让温度更稳定，多数人对这一点的感受比电费更明显。",
      ],
    },
    example: {
      en: "Two 1.1 kW units running eight hours a night at RM 0.52/kWh cost about RM 275 a month. At a 25% saving the inverter versions cost about RM 206, so RM 69 a month and roughly RM 824 a year. If the inverter models cost RM 400 more in total, the difference pays back in about six months.",
      ms: "Dua unit 1.1 kW beroperasi lapan jam semalaman pada RM 0.52/kWh berharga kira-kira RM 275 sebulan. Dengan penjimatan 25%, versi inverter berharga kira-kira RM 206, jadi RM 69 sebulan dan kira-kira RM 824 setahun. Jika model inverter berharga RM 400 lebih, perbezaan itu pulang modal dalam kira-kira enam bulan.",
      zh: "两台 1.1 kW 每晚开八小时、电价 RM 0.52/kWh，每月约 RM 275。按 25% 省电，变频版本约 RM 206，即每月省 RM 69、每年约 RM 824。若变频机型总共贵 RM 400，大约六个月就回本。",
    },
    notes: {
      en: [
        "Payback assumes the unit stays in the room and the tariff stays put. Both are reasonable over five years, neither is guaranteed.",
        "Short, infrequent use is where inverter premiums struggle to pay back.",
        "Check the model's CSPF or star rating as well — two inverter models can differ by more than an inverter and a non-inverter.",
      ],
      ms: [
        "Tempoh pulang modal menganggap unit kekal di bilik itu dan tarif tidak berubah. Kedua-duanya munasabah dalam lima tahun, tetapi bukan jaminan.",
        "Penggunaan singkat dan jarang ialah keadaan di mana premium inverter sukar pulang modal.",
        "Periksa juga CSPF atau penarafan bintang model — dua model inverter boleh berbeza lebih daripada satu inverter dan satu bukan inverter.",
      ],
      zh: [
        "回本计算假设机器留在原房间、电价不变。五年内这两点算合理，但不是保证。",
        "使用时间短、频率低，正是变频溢价难以回收的情况。",
        "同时看型号的 CSPF 或星等 —— 两个变频型号之间的差距，可能比变频与定频之间还大。",
      ],
    },
    faqs: {
      en: [
        { question: "Is a 25% saving realistic?", answer: "For a bedroom running six to ten hours a night, 20–30% is the usual range quoted by manufacturers and borne out in practice. For two-hour bursts it is optimistic; for all-evening use of a large room it is conservative. That is why the slider exists." },
        { question: "Will an inverter unit still save money if I only use it a few hours a week?", answer: "It will save something, but the price premium may never pay back during the unit's life. If usage is that light, spend the difference on correct sizing and a yearly service instead." },
        { question: "Does this include the cost of installation?", answer: "No. It compares running cost and the model price difference only. Installation labour is similar for both types and is priced by the installation estimator." },
      ],
      ms: [
        { question: "Adakah penjimatan 25% realistik?", answer: "Untuk bilik tidur yang beroperasi enam hingga sepuluh jam semalaman, 20–30% ialah julat biasa yang dinyatakan pengeluar dan terbukti dalam praktik. Untuk penggunaan dua jam, ia optimistik; untuk ruang besar sepanjang malam, ia konservatif. Sebab itu slider disediakan." },
        { question: "Adakah unit inverter tetap menjimatkan jika saya hanya guna beberapa jam seminggu?", answer: "Ia menjimatkan sedikit, tetapi premium harga mungkin tidak pulang modal sepanjang hayat unit. Jika penggunaan begitu ringan, belanjakan perbezaan itu pada saiz yang betul dan servis tahunan." },
        { question: "Adakah ini termasuk kos pemasangan?", answer: "Tidak. Ia membandingkan kos operasi dan perbezaan harga model sahaja. Buruh pemasangan hampir sama untuk kedua-dua jenis dan dihargakan oleh penganggar pemasangan." },
      ],
      zh: [
        { question: "25% 的省电幅度现实吗？", answer: "对每晚运行六到十小时的卧室，厂商常引用的 20–30% 与实际相符。每次只开两小时则偏乐观；整晚开大客厅则偏保守。滑杆的存在就是为了让你按实际调整。" },
        { question: "每周只用几个小时，变频机还省钱吗？", answer: "会省一点，但溢价可能在机器寿命内都收不回来。使用这么轻的话，把差价花在选对容量和每年保养上更值得。" },
        { question: "这包含安装费吗？", answer: "不包含。这里只比较运行成本与机型价差。两种机型的安装工费接近，请用安装估算器计算。" },
      ],
    },
  },
};
