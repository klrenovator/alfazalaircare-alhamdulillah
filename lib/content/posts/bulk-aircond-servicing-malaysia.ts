import type { BlogPost } from "@/lib/content/types";

/**
 * The bulk-servicing guide. Written to answer the question a property manager
 * actually asks — how quantity pricing works, what changes at 20 units, and how
 * to compare two large quotations without being fooled by a headline rate.
 *
 * Every figure matches `lib/pricing/bulk.ts` and the landing page; if the ladder
 * changes, three places change together (data, page, post).
 */
const post: BlogPost = {
  slug: "bulk-aircond-servicing-malaysia",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Bulk air-cond servicing in Malaysia: how quantity pricing really works",
    ms: "Servis aircond pukal di Malaysia: cara harga kuantiti sebenarnya berfungsi",
    zh: "马来西亚批量空调保养：数量计价到底怎么算",
  },
  excerpt: {
    en: "Why 20 units changes the price, what the 5% and 10% discounts stop being at that point, and what a proper quotation for a whole building should contain.",
    ms: "Mengapa 20 unit mengubah harga, apa yang berlaku pada diskaun 5% dan 10% selepas itu, dan apa yang sepatutnya ada dalam sebut harga untuk seluruh bangunan.",
    zh: "为什么 20 台会让价格变样、5% 与 10% 折扣到那时为什么失效，以及一份整栋楼的报价单应该包含什么。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 8,
  image: {
    src: "/blog/bulk-aircond-servicing-malaysia.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Rows of ceiling cassette air-cond units in a commercial building corridor",
      ms: "Deretan unit aircond cassette siling di koridor bangunan komersial",
      zh: "商业大楼走廊里成排的天花嵌入式空调",
    },
  },
  body: {
    en: [
      {
        heading: "What bulk servicing changes — and what it does not",
        paragraphs: [
          "A bulk job does not clean a unit differently. The filters still come out, the blower still gets cleaned, the drain still gets flushed and the same cooling test happens before the technician leaves. What changes is everything around the work: one schedule instead of forty appointments, one access arrangement with the building, one quotation, one invoice and one record per unit.",
          "That is why the price per unit can fall at volume without the work getting thinner. The saving comes from mobilisation, travel and administration, not from skipping steps. If a quotation is much cheaper because the scope shrank, the invoice will show it later.",
        ],
      },
      {
        heading: "The quantity ladder, in one table",
        paragraphs: [
          "Our ladder is published, which is unusual in this market. Every tier is a percentage off the band's own standard rate: 5% at 5–9 units, 10% at 10–19, 15% at 20–49, 20% at 50–99 and 25% from 100.",
        ],
        table: {
          head: ["Units", "Normal service", "Chemical wash", "Basis"],
          rows: [
            ["1–4", "RM 120", "RM 160", "Standard rate"],
            ["5–9", "RM 114", "RM 152", "5% off standard"],
            ["10–19", "RM 108", "RM 144", "10% off standard"],
            ["20–49", "RM 102", "RM 136", "15% off the band rate"],
            ["50–99", "RM 96", "RM 128", "20% off the band rate"],
            ["100+", "Quotation", "Quotation", "Site check, then written quote"],
          ],
        },
      },
      {
        heading: "The same ladder, on every wall-mounted size",
        paragraphs: [
          "Horsepower changes the standard rate, but not the ladder. Each approved wall-mounted band takes exactly the same percentage off its own standard rate: 1.0–1.5 HP starts at RM 120 and RM 160, 2.0–2.5 HP at RM 140 and RM 210, and 3.0–3.5 HP at RM 170 and RM 250. Every figure below is per unit, for one visit, normal service first and chemical wash second.",
          "The reason to be explicit about horsepower is that a 3.0 HP wall-mounted unit is a longer job than a 1.0 HP one — a bigger coil face, more condensate, often a longer reach — so it cannot honestly sit on the same ringgit as a small unit. What carries across is the percentage, which is the part a customer should be able to predict.",
        ],
        table: {
          head: ["Units", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["1–4", "RM 120 / 160", "RM 140 / 210", "RM 170 / 250"],
            ["5–9", "RM 114 / 152", "RM 133 / 200", "RM 162 / 238"],
            ["10–19", "RM 108 / 144", "RM 126 / 189", "RM 153 / 225"],
            ["20–49", "RM 102 / 136", "RM 119 / 179", "RM 145 / 213"],
            ["50–99", "RM 96 / 128", "RM 112 / 168", "RM 136 / 200"],
            ["100+", "RM 90 / 120", "RM 105 / 158", "RM 128 / 188"],
          ],
        },
      },
      {
        heading: "Why the discounts stop at 20 units",
        paragraphs: [
          "The 5% and 10% discounts exist to reward a bigger booking without pretending a five-unit job costs the same to run as a forty-unit one. At 20 units the percentage steps up to 15%, then 20% at fifty and 25% from a hundred — the tiers never combine. Stacking one tier on another would produce a number that no longer covers a crew day, and a rate that cannot be delivered is worse than a rate that is slightly higher.",
          "It is worth saying plainly: 19 units and 20 units are different jobs commercially, and the price per unit reflects that. If you are planning a 19-unit building, waiting for one more unit does not help — the band is decided by the units actually serviced on the day.",
        ],
      },
      {
        heading: "What 100 units actually requires",
        paragraphs: [
          "Above 99 units we stop publishing a figure. Not because the price is a secret, but because the inputs multiply: how many blocks, how many floors per block, whether the lift can be booked, whether any units are in tenants' premises, how many are cassettes or high-HP, and whether the building will allow work during operating hours.",
          "A site check takes an hour and answers all of it. The written quotation that follows lists units by type, the rate for each type, the phases, the exclusions and the dates. That is a document a committee can approve; a per-unit number on its own is not.",
        ],
      },
      {
        heading: "Where cheap per-unit offers break down",
        paragraphs: [
          "In a single-unit job, a suspiciously low price usually means something small was left out. On a 40-unit job, the same gap multiplies by forty, and it usually shows up in one of these places.",
        ],
        bullets: [
          "Only the filter and casing are cleaned; the blower and coil face are not touched.",
          "The drain is not flushed, so a week later three units are dripping into a ceiling.",
          "Cassette and high-HP units are counted as normal units, then re-priced on site.",
          "Travel, parking or lift charges appear for the first time on the invoice.",
          "Units found to be faulty are billed as repairs without a quotation.",
          "No per-unit record is kept, so nobody can prove which rooms were done.",
        ],
      },
      {
        heading: "Why one rate cannot cover every unit type",
        paragraphs: [
          "A cassette takes longer than a wall-mounted unit of the same horsepower: the cover, the filters and often the drain pump are in a different place, and the working position above a ceiling is slower. A ceiling-suspended unit is different again, and a ducted system is not a job we take at all.",
          "So the published bulk rates apply to standard wall-mounted units in the three approved capacity bands — 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP — on the same ladder for each. Cassettes are priced from their own rows — for example RM 160 per unit for a normal service on a 1.0–1.5 HP cassette and RM 190 for a chemical wash — and anything without an approved figure is quoted after inspection. A supplier who quotes one flat rate for a mixed building is either guessing or planning to re-price later.",
        ],
      },
      {
        heading: "How to scope a building properly",
        paragraphs: [
          "The inventory is the whole project. If it is wrong, every later number is wrong. Walk the building once with a clipboard, or send us the list and we will check it during the site visit.",
        ],
        bullets: [
          "Count by type first: wall-mounted, cassette, floor-standing, window.",
          "Then by capacity: 1.0, 1.5, 2.0, 2.5, 3.0 HP and above.",
          "Note which units are in common areas and which are inside tenanted premises.",
          "Note access: ceiling height, ladder or scaffold needs, plant room rules.",
          "Note working hours the building will allow, including weekend or night access.",
          "List units already known to leak, smell or trip, so they are quoted separately.",
          "Check where the drain water can go — a bulk wash produces a lot of water.",
        ],
      },
      {
        heading: "What a proper bulk quotation contains",
        paragraphs: [
          "Six lines on a WhatsApp message is not a quotation, whatever the total says. A quotation for a building should be a document you can file and later check the invoice against.",
        ],
        bullets: [
          "The unit inventory, by type and capacity.",
          "The rate applied to each type and the arithmetic to the total.",
          "What the service includes, item by item.",
          "What is excluded, and the price basis for anything found on site.",
          "The proposed dates and phases, and who coordinates access.",
          "Payment terms, warranty on workmanship and what happens if a unit fails afterwards.",
        ],
      },
      {
        heading: "Phasing without losing the thread",
        paragraphs: [
          "Large buildings are almost never done in one day. Phasing by block, floor or tenancy keeps occupancy and trading undisturbed, but it also creates a bookkeeping risk: which units were done in phase one, and which were inaccessible that morning?",
          "Per-unit records solve it. A simple list — unit ID, location, service performed, condition found, next action — takes a minute per unit and answers every question a management committee asks six months later. We keep that record as part of the job, not as an extra.",
        ],
      },
      {
        heading: "How often should a large building be serviced",
        paragraphs: [
          "Twice a year is the common default for residential buildings and offices in Malaysia, because dust and humidity are constant. Restaurants and kitchens usually need more, because grease reaches the coil faster than dust does. A building beside a construction site or a main road can be dirtier than its age suggests.",
          "The honest way to set frequency is to look at what comes out of the coil on the first visit. If the water runs black within six months, quarterly is not an upsell, it is maintenance. If the units are lightly used, an annual visit with a mid-year filter clean is enough.",
        ],
      },
      {
        heading: "Red flags in a bulk contract",
        paragraphs: [
          "Most disputes on large jobs are not about cleaning quality. They are about scope that was never written down. These are the patterns worth pausing on.",
        ],
        bullets: [
          "A rate per unit with no list of what that unit gets.",
          "A contract that says service as required, with no visit count.",
          "Requests for full payment before the first phase.",
          "Refusal to put exclusions and on-site pricing in writing.",
          "No process for units that are inaccessible or switched off.",
          "No record of which units were completed in each phase.",
        ],
      },
      {
        heading: "Comparing two bulk quotations honestly",
        paragraphs: [
          "Divide each quotation by the number of units actually covered, then check whether the same number of units is covered at all. A quote that excludes cassettes, or counts 40 units where the building has 52, will always look cheaper per unit.",
          "After the arithmetic matches, compare inclusions: is the drain flushed, is the coil face washed, is a gas pressure check included, is the water carried away. Then compare the record you receive afterwards. On a building, the paper trail is part of the service.",
        ],
      },
      {
        heading: "Getting a quotation for your building",
        paragraphs: [
          "Send the address, the number of units, the unit types and the service you need — a photo of a typical unit or two helps. For 20–99 units on standard wall-mounted units we can quote from the published band immediately. For 100 units and above, we will ask for a site check first, because that is the only way the figure means anything.",
          "Nothing is charged for a quotation and nothing is booked until it is approved in writing.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang berubah dengan servis pukal — dan apa yang tidak",
        paragraphs: [
          "Kerja pukal tidak mencuci unit dengan cara berbeza. Penapis tetap dibuka, blower tetap dicuci, saliran tetap dikumbah dan ujian penyejukan yang sama dibuat sebelum juruteknik beredar. Yang berubah ialah segala-galanya di sekeliling kerja itu: satu jadual dan bukan empat puluh temujanji, satu urusan akses dengan bangunan, satu sebut harga, satu invois dan satu rekod bagi setiap unit.",
          "Sebab itulah harga seunit boleh turun pada kuantiti besar tanpa kerja menjadi nipis. Penjimatan datang daripada pergerakan, perjalanan dan pentadbiran, bukan daripada melangkau langkah. Jika sebut harga jauh lebih murah kerana skopnya dipotong, invois akan menunjukkannya kemudian.",
        ],
      },
      {
        heading: "Tangga kuantiti, dalam satu jadual",
        paragraphs: [
          "Tangga kami diterbitkan, dan itu jarang dalam pasaran ini. Setiap lapisan ialah peratusan daripada kadar standard kelas itu sendiri: 5% pada 5–9 unit, 10% pada 10–19, 15% pada 20–49, 20% pada 50–99 dan 25% dari 100 unit.",
        ],
        table: {
          head: ["Unit", "Servis biasa", "Cuci kimia", "Asas"],
          rows: [
            ["1–4", "RM 120", "RM 160", "Kadar standard"],
            ["5–9", "RM 114", "RM 152", "5% kurang daripada standard"],
            ["10–19", "RM 108", "RM 144", "10% kurang daripada standard"],
            ["20–49", "RM 102", "RM 136", "15% diskaun kadar kelas"],
            ["50–99", "RM 96", "RM 128", "20% diskaun kadar kelas"],
            ["100+", "RM 90 / 120", "RM 105 / 158", "RM 128 / 188"],
          ],
        },
      },
      {
        heading: "Tangga yang sama, pada setiap saiz unit dinding",
        paragraphs: [
          "Kuasa kuda mengubah kadar standard, tetapi bukan tangganya. Setiap jalur unit dinding yang diluluskan mengambil peratusan yang sama daripada kadar standardnya sendiri: 1.0–1.5 HP bermula pada RM 120 dan RM 160, 2.0–2.5 HP pada RM 140 dan RM 210, serta 3.0–3.5 HP pada RM 170 dan RM 250. Semua angka di bawah adalah seunit, untuk satu lawatan, servis biasa dahulu dan cuci kimia kedua.",
          "Sebab kami nyatakan kuasa kuda secara jelas: unit dinding 3.0 HP ialah kerja yang lebih lama daripada 1.0 HP — permukaan gegelung lebih besar, lebih banyak kondensat, selalunya jangkauan lebih jauh — jadi ia tidak wajar diletakkan pada ringgit yang sama dengan unit kecil. Yang kekal sama ialah peratusannya, dan itulah bahagian yang patut boleh dijangka oleh pelanggan.",
        ],
        table: {
          head: ["Unit", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["1–4", "RM 120 / 160", "RM 140 / 210", "RM 170 / 250"],
            ["5–9", "RM 114 / 152", "RM 133 / 200", "RM 162 / 238"],
            ["10–19", "RM 108 / 144", "RM 126 / 189", "RM 153 / 225"],
            ["20–49", "RM 105 / 140", "RM 123 / 184", "RM 149 / 219"],
            ["50–99", "RM 100 / 135", "RM 117 / 175", "RM 142 / 208"],
            ["100+", "Sebut harga", "Sebut harga", "Sebut harga"],
          ],
        },
      },
      {
        heading: "Mengapa diskaun berhenti pada 20 unit",
        paragraphs: [
          "Diskaun 5% dan 10% ada untuk menghargai tempahan lebih besar tanpa berpura-pura kerja lima unit sama kosnya dengan kerja empat puluh unit. Pada 20 unit peratus meningkat ke 15%, kemudian 20% pada lima puluh dan 25% dari seratus — lapisan tidak pernah bergabung. Menambah satu lapisan di atas lapisan lain akan menghasilkan angka yang tidak lagi menampung kos sehari krew, dan kadar yang tidak dapat ditunaikan lebih buruk daripada kadar yang sedikit lebih tinggi.",
          "Perlu dikatakan terus: 19 unit dan 20 unit ialah kerja yang berbeza dari segi komersial, dan harga seunit mencerminkannya. Jika anda merancang bangunan 19 unit, menunggu satu unit tambahan tidak membantu — jalur ditentukan oleh unit yang benar-benar diservis pada hari itu.",
        ],
      },
      {
        heading: "Apa yang 100 unit sebenarnya perlukan",
        paragraphs: [
          "Melebihi 99 unit kami berhenti menerbitkan angka. Bukan kerana harganya rahsia, tetapi kerana inputnya berganda: berapa blok, berapa aras setiap blok, boleh atau tidak lif ditempah, ada unit di dalam premis penyewa, berapa yang cassette atau HP tinggi, dan sama ada bangunan membenarkan kerja pada waktu operasi.",
          "Semakan tapak mengambil masa sejam dan menjawab semuanya. Sebut harga bertulis yang menyusul menyenaraikan unit mengikut jenis, kadar setiap jenis, fasa, pengecualian dan tarikh. Itulah dokumen yang boleh diluluskan jawatankuasa; satu angka seunit sahaja bukan.",
        ],
      },
      {
        heading: "Di mana tawaran seunit yang murah runtuh",
        paragraphs: [
          "Dalam kerja satu unit, harga yang terlalu murah biasanya bermakna ada sesuatu yang kecil ditinggalkan. Pada kerja 40 unit, jurang yang sama berganda empat puluh kali, dan biasanya muncul di salah satu tempat ini.",
        ],
        bullets: [
          "Hanya penapis dan selongsong dicuci; blower dan permukaan gegelung tidak disentuh.",
          "Saliran tidak dikumbah, jadi seminggu kemudian tiga unit menitis ke siling.",
          "Unit cassette dan HP tinggi dikira sebagai unit biasa, kemudian dihargakan semula di tapak.",
          "Caj perjalanan, parkir atau lif muncul pertama kali pada invois.",
          "Unit yang didapati rosak dibilkan sebagai pembaikan tanpa sebut harga.",
          "Tiada rekod setiap unit, jadi tiada siapa boleh membuktikan bilik mana yang sudah dibuat.",
        ],
      },
      {
        heading: "Mengapa satu kadar tidak boleh meliputi semua jenis unit",
        paragraphs: [
          "Cassette mengambil masa lebih lama daripada unit dinding dengan kuasa kuda yang sama: penutup, penapis dan selalunya pam saliran berada di tempat berbeza, dan posisi kerja di atas siling lebih lambat. Unit gantung siling lain lagi, dan sistem bersalur langsung bukan kerja yang kami ambil.",
          "Jadi kadar pukal yang diterbitkan terpakai untuk unit dinding standard dalam tiga jalur kapasiti yang diluluskan — 1.0–1.5, 2.0–2.5 dan 3.0–3.5 HP — pada tangga yang sama bagi setiap jalur. Cassette dihargakan daripada barisnya sendiri — contohnya RM 160 seunit untuk servis biasa cassette 1.0–1.5 HP dan RM 190 untuk cuci kimia — dan apa-apa tanpa angka yang diluluskan disebut selepas pemeriksaan. Pembekal yang memberi satu kadar rata untuk bangunan bercampur sama ada meneka atau merancang untuk menukar harga kemudian.",
        ],
      },
      {
        heading: "Cara menetapkan skop bangunan dengan betul",
        paragraphs: [
          "Inventori ialah keseluruhan projek. Jika ia salah, setiap angka selepasnya salah. Jalankan bangunan sekali dengan papan klip, atau hantar senarai kepada kami dan kami akan menyemaknya semasa lawatan tapak.",
        ],
        bullets: [
          "Kira mengikut jenis dahulu: dinding, cassette, berdiri lantai, tingkap.",
          "Kemudian mengikut kapasiti: 1.0, 1.5, 2.0, 2.5, 3.0 HP dan ke atas.",
          "Catat unit mana di kawasan awam dan mana di dalam premis penyewa.",
          "Catat akses: ketinggian siling, keperluan tangga atau perancah, peraturan bilik mesin.",
          "Catat waktu kerja yang dibenarkan, termasuk akses hujung minggu atau malam.",
          "Senaraikan unit yang sudah diketahui menitis, berbau atau trip, supaya disebut berasingan.",
          "Semak ke mana air saliran boleh dibuang — cucian pukal menghasilkan banyak air.",
        ],
      },
      {
        heading: "Apa yang sepatutnya ada dalam sebut harga pukal",
        paragraphs: [
          "Enam baris dalam mesej WhatsApp bukan sebut harga, walau apa pun jumlahnya. Sebut harga untuk sebuah bangunan sepatutnya dokumen yang boleh difailkan dan kemudian disemak terhadap invois.",
        ],
        bullets: [
          "Inventori unit, mengikut jenis dan kapasiti.",
          "Kadar yang dikenakan pada setiap jenis dan kiraan hingga ke jumlah.",
          "Apa yang termasuk dalam servis, satu per satu.",
          "Apa yang dikecualikan, dan asas harga untuk apa-apa yang ditemui di tapak.",
          "Tarikh dan fasa yang dicadangkan, serta siapa menyelaras akses.",
          "Terma bayaran, waranti kerja tangan dan apa berlaku jika unit rosak kemudian.",
        ],
      },
      {
        heading: "Bekerja berperingkat tanpa kehilangan jejak",
        paragraphs: [
          "Bangunan besar hampir tidak pernah siap dalam satu hari. Membahagikan mengikut blok, aras atau penyewa memastikan penghunian dan perniagaan tidak terganggu, tetapi ia juga menimbulkan risiko perakaunan: unit mana yang dibuat dalam fasa satu, dan mana yang tidak dapat dimasuki pagi itu?",
          "Rekod setiap unit menyelesaikannya. Satu senarai ringkas — ID unit, lokasi, servis dibuat, keadaan ditemui, tindakan seterusnya — mengambil satu minit seunit dan menjawab setiap soalan jawatankuasa pengurusan enam bulan kemudian. Kami menyimpan rekod itu sebagai sebahagian daripada kerja, bukan sebagai tambahan.",
        ],
      },
      {
        heading: "Berapa kerap bangunan besar perlu diservis",
        paragraphs: [
          "Dua kali setahun ialah default biasa untuk bangunan kediaman dan pejabat di Malaysia, kerana habuk dan kelembapan berterusan. Restoran dan dapur biasanya perlu lebih kerap, kerana minyak sampai ke gegelung lebih cepat daripada habuk. Bangunan bersebelahan tapak pembinaan atau jalan besar boleh jadi lebih kotor daripada yang usianya gambarkan.",
          "Cara jujur menetapkan kekerapan ialah melihat apa yang keluar dari gegelung pada lawatan pertama. Jika air mengalir hitam dalam tempoh enam bulan, setiap tiga bulan bukan jualan tambahan, ia penyelenggaraan. Jika unit jarang digunakan, lawatan tahunan dengan cucian penapis pertengahan tahun sudah memadai.",
        ],
      },
      {
        heading: "Tanda bahaya dalam kontrak pukal",
        paragraphs: [
          "Kebanyakan pertikaian dalam kerja besar bukan tentang kualiti cucian. Ia tentang skop yang tidak pernah ditulis. Ini pola yang wajar dihentikan sejenak.",
        ],
        bullets: [
          "Kadar seunit tanpa senarai apa yang unit itu dapat.",
          "Kontrak yang menyebut servis mengikut keperluan, tanpa bilangan lawatan.",
          "Permintaan bayaran penuh sebelum fasa pertama.",
          "Enggan meletakkan pengecualian dan harga di tapak secara bertulis.",
          "Tiada proses untuk unit yang tidak dapat dimasuki atau dimatikan.",
          "Tiada rekod unit mana yang selesai dalam setiap fasa.",
        ],
      },
      {
        heading: "Membanding dua sebut harga pukal dengan jujur",
        paragraphs: [
          "Bahagikan setiap sebut harga dengan bilangan unit yang benar-benar diliputi, kemudian semak sama ada bilangan unit itu sama. Sebut harga yang mengecualikan cassette, atau mengira 40 unit sedangkan bangunan ada 52, akan sentiasa kelihatan lebih murah seunit.",
          "Selepas kiraan sepadan, bandingkan kandungan: adakah saliran dikumbah, adakah permukaan gegelung dicuci, adakah semakan tekanan gas termasuk, adakah air dibawa keluar. Kemudian bandingkan rekod yang anda terima selepasnya. Dalam sebuah bangunan, jejak dokumen ialah sebahagian daripada perkhidmatan.",
        ],
      },
      {
        heading: "Mendapatkan sebut harga untuk bangunan anda",
        paragraphs: [
          "Hantar alamat, bilangan unit, jenis unit dan perkhidmatan yang diperlukan — gambar satu atau dua unit biasa membantu. Untuk 20–99 unit dinding standard kami boleh menyebut terus daripada jalur yang diterbitkan. Untuk 100 unit ke atas, kami akan minta semakan tapak dahulu, kerana itulah satu-satunya cara angka itu bermakna.",
          "Tiada bayaran untuk sebut harga dan tiada tempahan sehingga ia diluluskan secara bertulis.",
        ],
      },
    ],
    zh: [
      {
        heading: "批量保养改变了什么，没改变什么",
        paragraphs: [
          "批量作业不会用另一种方式洗机器。滤网照样拆、风轮照样洗、排水照样通，技师离开前同样做制冷测试。改变的是工作之外的一切：一张排期而不是四十次预约、一套与大楼的进出安排、一份报价、一张发票，以及每台机器一份记录。",
          "这也是为什么数量上来后单价能降、工序却没有缩水。省下来的是调度、交通与行政，不是省掉步骤。如果一份报价便宜很多是因为范围被砍了，后面发票会告诉你。",
        ],
      },
      {
        heading: "数量阶梯，一张表说清",
        paragraphs: [
          "我们的阶梯是公开的，这在这个市场并不常见。20 台以下在标准价上打百分比折扣；从 20 台起，固定的批量单价取代标准价与折扣。",
        ],
        table: {
          head: ["台数", "常规保养", "化学清洗", "计价基础"],
          rows: [
            ["1–4", "RM 120", "RM 160", "标准价"],
            ["5–9", "RM 114", "RM 152", "标准价减 5%"],
            ["10–19", "RM 108", "RM 144", "标准价减 10%"],
            ["20–49", "RM 102", "RM 136", "该匹数段价格减 15%"],
            ["50–99", "RM 96", "RM 128", "该匹数段价格减 20%"],
            ["100+", "RM 90 / 120", "RM 105 / 158", "RM 128 / 188"],
          ],
        },
      },
      {
        heading: "同一条阶梯，适用于每个壁挂机匹数",
        paragraphs: [
          "匹数改变的是标准价，不是阶梯。每个已核准的壁挂机区间，都按自身标准价扣完全相同的百分比：1.0–1.5 匹为 RM 120 与 RM 160，2.0–2.5 匹为 RM 140 与 RM 210，3.0–3.5 匹为 RM 170 与 RM 250。下表全部为每台、单次上门，先列常规保养，再列化学清洗。",
          "之所以把匹数写清楚：3.0 匹壁挂机的工时本来就比 1.0 匹长 —— 盘管面积更大、冷凝水更多、作业距离往往更远 —— 所以它不该和小编号同价。真正一致的是百分比，而百分比正是客户应该能够预估的部分。",
        ],
        table: {
          head: ["台数", "1.0–1.5 匹", "2.0–2.5 匹", "3.0–3.5 匹"],
          rows: [
            ["1–4", "RM 120 / 160", "RM 140 / 210", "RM 170 / 250"],
            ["5–9", "RM 114 / 152", "RM 133 / 200", "RM 162 / 238"],
            ["10–19", "RM 108 / 144", "RM 126 / 189", "RM 153 / 225"],
            ["20–49", "RM 105 / 140", "RM 123 / 184", "RM 149 / 219"],
            ["50–99", "RM 100 / 135", "RM 117 / 175", "RM 142 / 208"],
            ["100+", "单独报价", "单独报价", "单独报价"],
          ],
        },
      },
      {
        heading: "为什么折扣停在 20 台",
        paragraphs: [
          "5% 与 10% 的存在，是为了回报更大的预约，同时不假装 5 台的活和 40 台的活成本一样。20 台起百分比升到 15%，50 台 20%，100 台 25% —— 各档永不叠加。把两档叠在一起，算出来的数字已经养不起一组人一天，而一个做不出来的价格，比一个稍高的价格更糟。",
          "说白一点：19 台和 20 台在商业上是两件不同的活，单价也反映这一点。如果你在规划 19 台的大楼，多凑一台并不会让更多机器变便宜 —— 区间看的是当天真正服务的台数。",
        ],
      },
      {
        heading: "100 台真正需要什么",
        paragraphs: [
          "超过 99 台我们就不公布数字。不是价格见不得人，而是变量成倍增加：几栋、每栋几层、电梯能不能预约、有没有机器在租户单位里、多少台是天花机或高匹数、大楼允不允许在营业时间作业。",
          "看一次现场一小时就能回答这些。随后的书面报价会列出按机型分类的台数、每类的单价、分期、不含项目与日期。那是委员会能批的文件；单独一个单价不是。",
        ],
      },
      {
        heading: "低价按台报价会在哪里崩",
        paragraphs: [
          "单台作业里，异常便宜通常意味着漏了某个小步骤。在 40 台的作业里，同一个缺口要乘四十倍，而且多半出现在下面这些地方。",
        ],
        bullets: [
          "只洗滤网和外壳，风轮与盘管表面不动。",
          "排水没通，一周后有三台往天花板滴水。",
          "天花机与高匹数机器先按普通机计数，到现场再改价。",
          "交通、停车或电梯费用第一次出现在发票上。",
          "现场发现故障的机器，未经报价直接算作维修收费。",
          "没有逐台记录，没人能证明哪些房间做过。",
        ],
      },
      {
        heading: "为什么一个价格盖不住所有机型",
        paragraphs: [
          "同匹数的天花机比壁挂机费时：外壳、滤网、常常还有排水泵位置都不同，站在天花板上的姿势更慢。吊顶机又不一样，而风管机不是我们接的活。",
          "所以公布的批量价适用于三个已核准匹数区间（1.0–1.5、2.0–2.5、3.0–3.5 匹）的标准壁挂机，每个区间走同一条阶梯。天花机按自己的价目行计价 —— 例如 1.0–1.5 匹天花机常规保养 RM 160／台、化学清洗 RM 190 —— 任何没有核准价目的都先看现场再报。对一栋混合机型的大楼只报一个统一价的供应商，不是在猜，就是准备之后改价。",
        ],
      },
      {
        heading: "怎样把一栋楼的范围定对",
        paragraphs: [
          "清单就是整个项目。清单错，后面每个数字都错。拿个夹板把大楼走一遍，或者把清单发给我们，现场查看时核对。",
        ],
        bullets: [
          "先按机型数：壁挂、天花、座地、窗口。",
          "再按匹数：1.0、1.5、2.0、2.5、3.0 匹及以上。",
          "标明哪些在公共区域、哪些在租户单位内。",
          "记录进出条件：层高、是否需要梯子或脚手架、机房规定。",
          "记录大楼允许的作业时间，包括周末或夜间。",
          "列出已知漏水、异味或跳闸的机器，单独报价。",
          "先确认排水能往哪里排 —— 批量清洗会产生大量水。",
        ],
      },
      {
        heading: "一份合格批量报价该包含什么",
        paragraphs: [
          "WhatsApp 里六行字不是报价，不管总额写得多漂亮。整栋楼的报价应该是一份能归档、之后能拿来对发票的文件。",
        ],
        bullets: [
          "按机型与匹数分类的机器清单。",
          "每类适用的单价，以及算到总额的算式。",
          "服务逐项包含什么。",
          "不含什么，以及现场发现问题的计价方式。",
          "建议的日期与分期，以及谁协调进出。",
          "付款条件、工艺保修，以及之后机器故障如何处理。",
        ],
      },
      {
        heading: "分期施工，不丢线头",
        paragraphs: [
          "大型物业几乎不可能一天做完。按楼栋、楼层或租户分期，入住与营业都不受打扰，但也带来记账风险：第一期做了哪些，那天早上进不去的是哪些？",
          "逐台记录能解决。一份简单的表 —— 机器编号、位置、做了哪项服务、发现什么状况、下一步 —— 每台一分钟，六个月后管理委员会问什么都能答。这份记录我们当作工作的一部分保留，不另外收费。",
        ],
      },
      {
        heading: "大楼多久做一次",
        paragraphs: [
          "马来西亚的住宅楼与办公室，常见默认是一年两次，因为灰尘与湿度从不休息。餐厅与厨房通常更密，因为油污比灰尘更快到达盘管。紧邻工地或大马路的楼，可能比它的楼龄看起来脏得多。",
          "诚实的定频方法，是看第一次洗出来的水。如果六个月内水就发黑，那每季一次不是推销，是保养。如果机器用得少，一年一次加年中洗滤网就够了。",
        ],
      },
      {
        heading: "批量合约里的危险信号",
        paragraphs: [
          "大工程多半不是为清洗质量吵架，而是为从没写下来的范围吵架。下面这些模式值得停下来问一句。",
        ],
        bullets: [
          "只给每台单价，不列这台机器做什么。",
          "写按需要进行保养，却不写一年几次。",
          "要求第一期开工前就全额付款。",
          "不愿意把不含项目和现场计价写进文件。",
          "对进不去或已断电的机器没有处理流程。",
          "每期完成哪些机器，没有任何记录。",
        ],
      },
      {
        heading: "怎样公平地比两份批量报价",
        paragraphs: [
          "先用总价除以实际覆盖的台数，再确认两边覆盖的台数是否一样。一份把天花机排除在外、或把 52 台写成 40 台的报价，单价永远看起来更便宜。",
          "算式对得上之后，比包含项目：排水有没有通、盘管表面有没有洗、冷媒压力检查算不算、污水有没有带走。最后比交付记录 —— 在一栋楼里，纸面记录本身就是服务的一部分。",
        ],
      },
      {
        heading: "为您的楼索取报价",
        paragraphs: [
          "发来地址、台数、机型与需要的服务 —— 附一两张典型机器的照片更好。20–99 台的标准壁挂机，我们可以按公布区间直接报价。100 台以上，我们会先要求看现场，因为那是让数字有意义的唯一办法。",
          "报价不收费，书面确认之前不会排期。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is bulk servicing actually cheaper per unit?",
        answer:
          "Yes, from 20 units — and it keeps deepening. The 20–49 tier is 15% off: RM 102 per unit for a normal service and RM 136 for a chemical wash, against RM 120 and RM 160 for one to four units. At 50–99 it is RM 96 and RM 128, and from 100 units RM 90 and RM 120 with a written quotation. The saving comes from one mobilisation and one administration, not from a shorter service.",
      },
      {
        question: "Can I mix wall-mounted and cassette units in one bulk job?",
        answer:
          "Yes. Each type is priced on its own line: wall-mounted units use the bulk bands, cassettes use the cassette rows, and the total is the sum. No type is averaged into another.",
      },
      {
        question: "What is the minimum number of units for bulk pricing?",
        answer: "Twenty. Between 5 and 19 units the standard rate still applies, with 5% off for 5–9 and 10% off for 10–19.",
      },
      {
        question: "Do you charge travel for bulk jobs?",
        answer:
          "Travel within Kuala Lumpur and Selangor is part of the quotation rather than a surprise on the invoice. If a site needs parking, lift booking or equipment hire, it is listed in the quotation before work starts.",
      },
      {
        question: "What happens if some units are faulty during a bulk service?",
        answer:
          "They are recorded, not silently repaired. Each faulty unit gets a note on what was found and a separate quotation for the repair, so the building can decide what to approve.",
      },
      {
        question: "Do I need to be on site during the work?",
        answer:
          "Not necessarily. For managed buildings, the management office usually holds the keys and signs off each phase. For offices and shops, someone who can open rooms and confirm completion is enough.",
      },
    ],
    ms: [
      {
        question: "Adakah servis pukal benar-benar lebih murah seunit?",
        answer:
          "Ya, dari 20 unit — dan ia terus meningkat. Lapisan 20–49 ialah 15% diskaun: RM 102 seunit untuk servis biasa dan RM 136 untuk cuci kimia, berbanding RM 120 dan RM 160 untuk satu hingga empat unit. Pada 50–99 ia RM 96 dan RM 128, dan dari 100 unit RM 90 dan RM 120 dengan sebut harga bertulis. Penjimatan datang daripada satu pergerakan dan satu pentadbiran, bukan daripada servis yang lebih singkat.",
      },
      {
        question: "Bolehkah unit dinding dan cassette dicampur dalam satu kerja pukal?",
        answer:
          "Boleh. Setiap jenis dihargakan pada barisnya sendiri: unit dinding menggunakan jalur pukal, cassette menggunakan baris cassette, dan jumlahnya ialah hasil tambah. Tiada jenis dipuratakan ke dalam jenis lain.",
      },
      {
        question: "Berapakah bilangan unit minimum untuk harga pukal?",
        answer: "Dua puluh. Antara 5 dan 19 unit, kadar standard masih terpakai, dengan 5% kurang untuk 5–9 dan 10% kurang untuk 10–19.",
      },
      {
        question: "Adakah anda mengenakan caj perjalanan untuk kerja pukal?",
        answer:
          "Perjalanan dalam Kuala Lumpur dan Selangor ialah sebahagian daripada sebut harga, bukan kejutan pada invois. Jika tapak memerlukan parkir, tempahan lif atau sewa peralatan, ia disenaraikan dalam sebut harga sebelum kerja bermula.",
      },
      {
        question: "Apa berlaku jika beberapa unit rosak semasa servis pukal?",
        answer:
          "Ia direkodkan, bukan dibaiki secara senyap. Setiap unit rosak mendapat nota tentang apa yang ditemui dan sebut harga berasingan untuk pembaikan, supaya bangunan boleh memutuskan apa yang hendak diluluskan.",
      },
      {
        question: "Perlukah saya berada di tapak semasa kerja?",
        answer:
          "Tidak semestinya. Untuk bangunan terurus, pejabat pengurusan biasanya memegang kunci dan mengesahkan setiap fasa. Untuk pejabat dan kedai, cukup seorang yang boleh membuka bilik dan mengesahkan kerja selesai.",
      },
    ],
    zh: [
      {
        question: "批量保养每台真的更便宜吗？",
        answer:
          "从 20 台起是，而且逐档加深。20–49 台为 15% 折扣：常规保养 RM 102／台、化学清洗 RM 136／台，而 1–4 台是 RM 120 与 RM 160。50–99 台为 RM 96 与 RM 128，100 台起 RM 90 与 RM 120，并附书面报价。省下的是一次调度与一次行政，而不是把工序做短。",
      },
      {
        question: "同一个批量项目可以混壁挂机和天花机吗？",
        answer:
          "可以。每种机型单独一行计价：壁挂机用批量区间，天花机用天花机价目，总额相加。不会把一种机型平均成另一种。",
      },
      {
        question: "批量价的最低台数是多少？",
        answer: "20 台。5 至 19 台仍按标准价，5–9 台减 5%，10–19 台减 10%。",
      },
      {
        question: "批量作业另收交通费吗？",
        answer:
          "吉隆坡与雪兰莪范围内的交通包含在报价里，不会在发票上突然出现。如果场地需要停车、预约电梯或租用设备，会在开工前写进报价。",
      },
      {
        question: "批量保养时发现部分机器故障怎么办？",
        answer:
          "我们会记录，而不是默默修掉。每台故障机器都有发现说明，维修另外报价，由大楼决定批不批。",
      },
      {
        question: "施工期间我需要到场吗？",
        answer:
          "不一定。有管理处的楼，通常由管理处保管钥匙、逐期签收。办公室与店铺，只要有能开门并在完工后确认的人在就可以。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "commercial"],
    problems: ["notCooling", "waterLeaking", "badSmell"],
  },
};

export default post;
