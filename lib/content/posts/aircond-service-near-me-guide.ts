import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-service-near-me-guide",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Air-cond service near me: how to pick a workshop that actually turns up",
    ms: "Servis aircond berhampiran: cara memilih bengkel yang benar-benar datang",
    zh: "附近的冷气维修：怎样挑一家真的会來的店",
  },
  excerpt: {
    en: "Searching \"air-cond service near me\" returns ads, directories and three workshops you cannot verify. Here is how to tell, in five minutes, which one is real.",
    ms: "Mencari \"servis aircond berhampiran\" memberi iklan, direktori dan tiga bengkel yang tidak dapat anda sahkan. Ini cara menilai dalam lima minit.",
    zh: "搜「附近的冷气维修」，出来的是广告、目录和三家你无法核实的店。五分钟之内怎样判断哪一家是真的，看这里。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-service-near-me-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A phone showing a map with nearby pins next to a technician's van parked outside a terrace house",
      ms: "Telefon memaparkan peta dengan pin berdekatan di sebelah van juruteknik di luar rumah teres",
      zh: "手机屏幕显示带附近标记的地图，旁边是停在排屋外的技师小货车",
    },
  },
  body: {
    en: [
      {
        heading: "What \"near me\" is really telling the search engine",
        paragraphs: [
          "When you search for air-cond service near me, Google is not looking for the closest workshop. It is looking for the business most likely to be a good answer for someone in your area — which it judges from proximity, reviews, how complete the listing is, and how consistently the business responds.",
          "For you, that translates into three practical questions: will they come to this address, how soon, and what will the visit cost including travel? A workshop 4 km away that covers your postcode is more useful than one 2 km away that does not.",
          "Proximity also matters less than people think. A 20-minute drive is nothing; being able to reach you on the day you booked is everything, and that depends on how many crews a workshop runs, not on the map pin.",
        ],
      },
      {
        heading: "Five checks that take five minutes",
        paragraphs: [
          "One: a real address and a company registration number — searchable on SSM's portal. Two: a landline or an office number as well as a mobile. Three: photos of actual jobs, not stock images of a man in a hard hat.",
          "Four: reviews spread over years, not forty five-star reviews in one week. Look for the three-star reviews — they usually describe the real experience better than the glowing ones.",
          "Five: what happens when you message. A reply that asks for your unit count and postcode within an hour is a working operation. A reply that only asks for your phone number is a lead-generation form.",
        ],
      },
      {
        heading: "The travel-charge trap",
        paragraphs: [
          "Most Klang Valley workshops quote a price for a defined area and charge extra outside it. Ask which postcodes are included before you book, especially if you are in a newer township, a high-rise with restricted access, or somewhere across a toll.",
          "\"Near me\" also breaks down for buildings. A condo in your postcode may require a booking with the management office, a lift deposit, or a service lift window — all of which change the timing and sometimes the price.",
          "Ask one question that settles it: \"Is the price I was quoted the price I pay at the door, including travel?\" Get the answer in writing, on WhatsApp.",
        ],
      },
      {
        heading: "What a good local operator looks like on the day",
        paragraphs: [
          "They call or message before arriving. They come with a vacuum pump, gauges and cleaning bags, not just a brush and a bottle. They put a cloth down before opening the unit, and they take the dirty water away with them.",
          "They can explain what they found in one sentence, and they give you a price before starting work that is not on the original quote. If the diagnosis changes the job, you get told, not billed.",
          "And they leave an invoice with a company name, a registration number, the units serviced, and the warranty period. That single document is what separates a workshop from a person with a phone.",
        ],
      },
      {
        heading: "Search in all three languages",
        paragraphs: [
          "In Malaysia, the same workshop often ranks for aircond service near me in English, servis aircond berhampiran in Malay, and 冷气维修 in Chinese — but different results surface different businesses. If one search returns only ads, try the other two; the organic results differ.",
          "Malay searches tend to surface smaller local workshops and WhatsApp-first operators. Chinese searches often surface shops with a physical counter. English searches attract the larger companies and the platforms.",
          "Whichever language you use, ignore the sponsored block until you have read the organic results. The sponsored listing is whoever paid most, not whoever is nearest or best.",
        ],
      },
      {
        heading: "How to judge the word \"best\"",
        paragraphs: [
          "\"Best air-cond service near me\" is answered online mostly by listicles that were paid for. Treat every list that ranks a company first while describing it in the same words as its own website as an advertisement.",
          "The honest test of best is boring: did they diagnose before quoting, did the price match the invoice, did the fault stay fixed, and would you call them again? That is what the three-star reviews are telling you.",
          "Start a new workshop with one unit and a basic service. If they are careful with a RM 120 job, they will be careful with a RM 640 overhaul. If they are careless with the small job, no discount is worth the risk.",
        ],
      },
      {
        heading: "Five questions that separate an operator from a lead site",
        paragraphs: [
          "Most of the results for a local service search are not workshops. They are pages built to capture your phone number and sell it to whichever workshop answers first. You can tell the difference in one phone call with five questions, and the answers are short enough that a real operator will simply give them.",
        ],
        bullets: [
          "Which unit are you sending, and is that technician yours or a sub-contractor?",
          "What is the price per unit for a 1.0 HP wall unit, all in, before you see my house?",
          "Do you charge travel to my area, and how much?",
          "Will the invoice carry your company name and registration number?",
          "What is the workmanship warranty, in writing?",
        ],
      },
      {
        heading: "Why we publish areas instead of a near-me page",
        paragraphs: [
          "Every locality we work in has its own page, with the housing stock, the access rules and the faults that actually recur there — a JMB lift booking in the CBD, a walk-up in Ampang Jaya, salt corrosion in Port Klang. A near-me page cannot carry that detail, because it is written for everyone and therefore for no one.",
          "It is also the honest structure for a service business. A page that says we serve your postcode is a claim; a page that describes your street is proof that we have been there. If your area is not listed, that is a real answer too — it means we have not written it up yet, and you should ask before assuming coverage.",
        ],
        table: {
          head: ["What you see on a page", "What it usually means", "What to ask"],
          rows: [
            ["A map with a 20 km circle", "A template, generated for every city", "Which street did you last work on here?"],
            ["\"Serving all of Klang Valley\"", "No stated boundary", "Do you charge travel to my postcode?"],
            ["Prices \"from RM 49\"", "A filter rinse, not a service", "What exactly is included at that price?"],
            ["No address, no registration", "A lead broker or a one-man operation", "Can the invoice carry a company number?"],
            ["A named technician and a vehicle", "A workshop with its own crew", "Is that the person coming to my unit?"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Apa yang \"berhampiran\" sebenarnya beritahu enjin carian",
        paragraphs: [
          "Apabila anda mencari servis aircond berhampiran, Google tidak mencari bengkel paling dekat. Ia mencari perniagaan yang paling mungkin menjadi jawapan baik untuk seseorang di kawasan anda — dinilai dari jarak, ulasan, kelengkapan penyenaraian, dan konsistensi respons perniagaan itu.",
          "Bagi anda, itu bermaksud tiga soalan praktikal: adakah mereka datang ke alamat ini, berapa cepat, dan berapa kos lawatan termasuk perjalanan? Bengkel 4 km jauhnya yang meliputi poskod anda lebih berguna daripada yang 2 km jauhnya tetapi tidak.",
          "Jarak juga kurang penting daripada sangkaan orang. Pemanduan 20 minit bukan apa-apa; keupayaan tiba pada hari yang anda tempah ialah segalanya, dan itu bergantung pada berapa banyak krew sesebuah bengkel, bukan pada pin peta.",
        ],
      },
      {
        heading: "Lima pemeriksaan dalam lima minit",
        paragraphs: [
          "Satu: alamat sebenar dan nombor pendaftaran syarikat — boleh dicari di portal SSM. Dua: nombor talian tetap atau pejabat selain telefon bimbit. Tiga: gambar kerja sebenar, bukan gambar stok lelaki berbaju keselamatan.",
          "Empat: ulasan bertaburan sepanjang tahun, bukan empat puluh ulasan lima bintang dalam satu minggu. Lihat ulasan tiga bintang — ia biasanya menggambarkan pengalaman sebenar lebih baik daripada yang memuji.",
          "Lima: apa berlaku apabila anda menghantar mesej. Balasan yang bertanya bilangan unit dan poskod dalam sejam ialah operasi yang berjalan. Balasan yang hanya meminta nombor telefon ialah borang penjanaan petunjuk.",
        ],
      },
      {
        heading: "Perangkap caj perjalanan",
        paragraphs: [
          "Kebanyakan bengkel Lembah Klang menyebut harga untuk kawasan tertentu dan mengenakan tambahan di luarnya. Tanya poskod mana yang termasuk sebelum menempah, terutama jika anda di taman perumahan baharu, bangunan tinggi dengan akses terhad, atau di seberang tol.",
          "\"Berhampiran\" juga tidak berkesan untuk bangunan. Kondominium dalam poskod anda mungkin memerlukan tempahan dengan pejabat pengurusan, deposit lif, atau tetingkap lif servis — semuanya mengubah masa dan kadangkala harga.",
          "Tanya satu soalan yang menyelesaikannya: \"Adakah harga yang disebut itu harga yang saya bayar di pintu, termasuk perjalanan?\" Dapatkan jawapan bertulis di WhatsApp.",
        ],
      },
      {
        heading: "Rupa pengusaha tempatan yang baik pada hari itu",
        paragraphs: [
          "Mereka menelefon atau menghantar mesej sebelum tiba. Mereka datang dengan pam vakum, tolok dan beg pembersih, bukan sekadar berus dan botol. Mereka letak kain sebelum membuka unit, dan mereka bawa air kotor itu pergi.",
          "Mereka boleh menjelaskan apa yang ditemui dalam satu ayat, dan memberi harga sebelum memulakan kerja yang tidak ada dalam sebut harga asal. Jika diagnosis mengubah kerja, anda diberitahu, bukan dibilkan.",
          "Dan mereka meninggalkan invois dengan nama syarikat, nombor pendaftaran, unit yang diservis, dan tempoh jaminan. Dokumen tunggal itulah yang membezakan bengkel daripada seseorang yang mempunyai telefon.",
        ],
      },
      {
        heading: "Cari dalam ketiga-tiga bahasa",
        paragraphs: [
          "Di Malaysia, bengkel yang sama kerap muncul untuk aircond service near me dalam bahasa Inggeris, servis aircond berhampiran dalam bahasa Melayu, dan 冷气维修 dalam bahasa Cina — tetapi hasil berbeza memaparkan perniagaan berbeza. Jika satu carian hanya memberi iklan, cuba dua lagi; hasil organiknya berbeza.",
          "Carian Melayu cenderung memaparkan bengkel tempatan kecil dan pengusaha yang mula dengan WhatsApp. Carian Cina kerap memaparkan kedai dengan kaunter fizikal. Carian Inggeris menarik syarikat lebih besar dan platform.",
          "Apa pun bahasanya, abaikan blok tajaan sehingga anda membaca hasil organik. Penyenaraian tajaan ialah siapa yang paling banyak membayar, bukan siapa yang paling hampir atau terbaik.",
        ],
      },
      {
        heading: "Cara menilai perkataan \"terbaik\"",
        paragraphs: [
          "\"Servis aircond terbaik berhampiran saya\" dijawab dalam talian kebanyakannya oleh senarai yang dibayar. Anggap setiap senarai yang meletakkan sebuah syarikat di tempat pertama sambil menerangkannya dengan kata-kata yang sama seperti laman webnya sendiri sebagai iklan.",
          "Ujian jujur untuk terbaik itu membosankan: adakah mereka mendiagnosis sebelum menyebut harga, adakah harga sepadan dengan invois, adakah kerosakan kekal dibaiki, dan adakah anda akan menghubungi mereka lagi? Itulah yang diberitahu oleh ulasan tiga bintang.",
          "Mulakan bengkel baharu dengan satu unit dan servis asas. Jika mereka berhati-hati dengan kerja RM 120, mereka akan berhati-hati dengan overhaul RM 640. Jika mereka cuai dengan kerja kecil, tiada diskaun yang berbaloi dengan risikonya.",
        ],
      },
      {
        heading: "Lima soalan yang memisahkan pengendali daripada laman prospek",
        paragraphs: [
          "Kebanyakan hasil carian servis berhampiran bukanlah bengkel. Ia laman yang dibina untuk menangkap nombor telefon anda dan menjualnya kepada bengkel yang menjawab dahulu. Anda boleh bezakan dalam satu panggilan dengan lima soalan, dan jawapannya cukup pendek sehingga pengendali sebenar akan memberikannya terus.",
        ],
        bullets: [
          "Unit mana yang anda hantar, dan juruteknik itu milik anda atau sub-kontraktor?",
          "Berapa harga seunit untuk unit dinding 1.0 HP, termasuk semua, sebelum anda melihat rumah saya?",
          "Adakah anda mengenakan caj perjalanan ke kawasan saya, dan berapa?",
          "Adakah invois membawa nama syarikat dan nombor pendaftaran anda?",
          "Apakah waranti kerja tangan, secara bertulis?",
        ],
      },
      {
        heading: "Kenapa kami terbitkan halaman kawasan dan bukan halaman berhampiran",
        paragraphs: [
          "Setiap lokasi yang kami khidmati mempunyai halaman sendiri, dengan jenis rumah, peraturan akses dan kerosakan yang benar-benar berulang di situ — tempahan lif JMB di pusat bandar, rumah walk-up di Ampang Jaya, hakisan garam di Pelabuhan Klang. Halaman berhampiran tidak boleh membawa butiran itu, kerana ia ditulis untuk semua orang dan kerana itu untuk tiada sesiapa.",
          "Ia juga struktur yang jujur bagi perniagaan servis. Halaman yang menyatakan kami meliputi poskod anda ialah dakwaan; halaman yang menerangkan jalan anda ialah bukti kami pernah ke sana. Jika kawasan anda tiada dalam senarai, itu juga jawapan sebenar — ia bermakna kami belum menulisnya, dan anda patut bertanya sebelum menganggap ia diliputi.",
        ],
        table: {
          head: ["Apa yang anda lihat pada halaman", "Apa maksudnya biasanya", "Apa yang perlu ditanya"],
          rows: [
            ["Peta dengan bulatan 20 km", "Templat, dijana untuk setiap bandar", "Jalan mana yang terakhir anda kerja di sini?"],
            ["Meliputi seluruh Lembah Klang", "Tiada sempadan yang dinyatakan", "Adakah anda caj perjalanan ke poskod saya?"],
            ["Harga dari RM 49", "Bilasan penapis, bukan servis", "Apa sebenarnya termasuk pada harga itu?"],
            ["Tiada alamat, tiada pendaftaran", "Broker prospek atau pengusaha seorang", "Bolehkah invois membawa nombor syarikat?"],
            ["Juruteknik bernama dan kenderaan", "Bengkel dengan krew sendiri", "Adakah orang itu yang datang ke unit saya?"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "「附近」这两个字，搜索引擎到底在听什么",
        paragraphs: [
          "你搜「附近的冷气维修」，Google 并不是在找最近的那家店。它在找「对住在你这个区域的人来说，最可能是好答案」的那家公司 —— 依据距离、评价、商家资料完整度，以及回应的稳定程度。",
          "对你来说，这只剩下三个实用问题：来不来这个地址、多快能来、这次上门含车马费一共多少钱。4 公里但覆盖你邮编的店，比 2 公里却不覆盖的有用。",
          "距离也没有大家以为的那么关键。二十分钟车程不算什么；在你预约的那天能到才是关键，而这取决于一家店有几组人手，不取决于地图上的那个点。",
        ],
      },
      {
        heading: "五分钟能做完的五项核实",
        paragraphs: [
          "一：有真实地址和公司注册号 —— 能在 SSM 网站上查得到。二：除了手机，还有公司座机或办公室号码。三：真实施工照片，不是戴安全帽的素材图。",
          "四：评价分散在好几年里，而不是一周内冒出四十条五星。特别看三星评价 —— 它通常比满星更准确描述真实体验。",
          "五：你发消息之后发生什么。一小时内回你、问你几台机、在哪个邮编的，是正常运作的公司。只问你要手机号的，是卖线索的表单。",
        ],
      },
      {
        heading: "车马费陷阱",
        paragraphs: [
          "巴生谷多数工场都有「区内一个价、区外另加」。预约前问清楚哪些邮编算区内，尤其是你住新住宅区、门禁严格的高楼，或者要过收费站的那一头。",
          "「附近」在高楼里也会失效。同一个邮编的公寓，可能要跟管理处预约、交电梯押金、走货梯时段 —— 这些都会改变上门时间，有时也改变价格。",
          "问一句就能定：「你报的这个价，是不是连车马费在内、到门口就是这个数？」把答案留在 WhatsApp 上。",
        ],
      },
      {
        heading: "靠谱的本地师傅，当天是什么样子",
        paragraphs: [
          "到之前会打电话或发消息。带的家伙是真空泵、压力表和清洗袋，不是一把刷子加一瓶药水。开工前先铺布，脏水自己带走。",
          "能用一句话说清找到什么问题，并且在动手之前把报价里没有的项目先报给你。诊断变了，你会被告知，而不是被加进账单。",
          "走的时候留下一张发票：公司名、注册号、做了哪几台、保用多久。这一张纸，是一家店和「一个有手机的人」之间的分界。",
        ],
      },
      {
        heading: "三种语言都搜一遍",
        paragraphs: [
          "在马来西亚，同一家店常常同时出现在 aircond service near me、servis aircond berhampiran 和 冷气维修 三个搜索结果里，但搜出来的商家并不完全相同。英文只给你广告时，换另外两种试试。",
          "马来文搜索偏向小型本地工场和「先 WhatsApp」的业者；中文搜索常出现有实体柜台的店；英文搜索则被大公司和平台占据。",
          "不管用哪种语言，先把赞助的那一块放一边，读完自然结果再决定。排在最上面的广告，是最肯付钱的那家，不是最近或最好的那家。",
        ],
      },
      {
        heading: "「最好」这两个字怎么判断",
        paragraphs: [
          "网上回答「附近最好的冷气维修」的，多半是收了钱的榜单。凡是把某家公司排第一、用的形容词又跟那家公司自己网站一模一样的，就当广告看。",
          "真正判断「好」的标准其实很闷：有没有先诊断再报价、发票金额对不对得上、同一个故障有没有真的修好、你还会不会再打给他。这些答案，都在三星评价里。",
          "新找一家店，先用一台机、一个基本保养试。RM 120 的小活他都仔细，RM 640 的大修也会仔细；小活都随便，那点折扣不值得冒这个险。",
        ],
      },
      {
        heading: "五个问题，分清「师傅」和「卖名单的网站」",
        paragraphs: [
          "搜「附近冷气维修」，跳出来的大多数不是师傅，而是专门收你电话、再转卖给先接单那家师傅的页面。一通电话、五个问题就能分清 —— 答案都很短，真正的师傅会直接给你。",
        ],
        bullets: [
          "派哪一台机器来？技师是你们自己的，还是外包？",
          "1.0 匹壁挂机每台多少钱，全部算完，在我还没让你看房子之前？",
          "到我这个区收不收车马费？多少？",
          "单据上有没有公司名和注册号？",
          "工艺保修多久，写不写在纸上？",
        ],
      },
      {
        heading: "为什么我们写地区页，而不是写「附近」页",
        paragraphs: [
          "我们服务的每个地区都有自己的页面，写着那里的房型、进场规矩，以及真正反复出现的故障 —— 市中心的 JMB 电梯预约、安邦再也的走楼梯单位、巴生港的盐蚀。「附近」页装不下这些，因为它写给所有人，所以谁也没写到。",
          "对服务业来说，这也才是诚实的结构。写「我们服务你的邮区」是宣称；写清楚你那一条街，才是在过那里。如果你的地区不在名单里，那也是真实的答案 —— 表示我们还没写，您应该先问，而不是先假设覆盖。",
        ],
        table: {
          head: ["页面上看到的", "通常意味着", "该问什么"],
          rows: [
            ["画着 20 公里圆圈的地图", "模板，每个城市自动生成一份", "你们上一次在这边做的是哪条街？"],
            ["服务整个巴生谷", "没有说出边界", "到我这个邮区收车马费吗？"],
            ["价格「从 RM 49 起」", "那是冲滤网，不是保养", "这个价钱具体包含什么？"],
            ["没有地址、没有注册号", "卖名单的中介或个人接单", "单据能写公司注册号吗？"],
            ["写明技师名字和车牌", "有自己班组的工场", "来的就是这位吗？"],
          ],
        },
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["notCooling", "waterLeaking"],
    posts: ["aircond-booking-options-guide", "aircond-service-price-malaysia-2026", "aircond-booking-platform-vs-direct"],
  },
  faqs: {
    en: [
      {
        question: "Do you charge extra for travel within the Klang Valley?",
        answer: "No. Every area we publish is inside our coverage, and travel for those is already in the quoted price — the figure you agree is the figure on the invoice. Areas we have not published are quoted first and confirmed before booking, rather than discovered on the day.",
      },
      {
        question: "Why is my area not on your list?",
        answer: "Either we have not written the page yet, or it is outside the coverage we can serve honestly. Ask us directly with your postcode — a straight answer costs nothing, and a page that claims every postcode in Selangor would be the kind of claim this article is warning you about.",
      },
      {
        question: "Can I book a visit for the same week?",
        answer: "Usually yes for a service or a wash, booked into a two-hour window on a working day, Monday to Saturday. What we will not do is promise a slot we cannot hold: the visit is scheduled in advance, and after-hours work is arranged and quoted separately rather than sold as an emergency call-out.",
      },
      {
        question: "Is a workshop with hundreds of five-star reviews safer than a small one?",
        answer:
          "Not automatically. Volume brings review velocity, and velocity can be bought. What you can check is whether the reviews describe the same technician turning up twice, and whether the price quoted on the phone is the price on the invoice.",
      },
      {
        question: "Should I pay a deposit before the visit?",
        answer:
          "For a normal service, no. A deposit is reasonable for parts ordered for you or a booked slot in peak season, and it should come with a written scope. A deposit for a routine wash protects nobody but the seller.",
      },
    ],
    ms: [
      {
        question: "Adakah anda mengenakan caj tambahan untuk perjalanan dalam Lembah Klang?",
        answer: "Tidak. Setiap kawasan yang kami terbitkan berada dalam liputan kami, dan perjalanan untuk kawasan itu sudah termasuk dalam harga yang disebut — angka yang dipersetujui ialah angka pada invois. Kawasan yang belum diterbitkan disebut harga dahulu dan disahkan sebelum tempahan, bukan ditemui pada hari itu.",
      },
      {
        question: "Kenapa kawasan saya tiada dalam senarai?",
        answer: "Sama ada kami belum menulis halamannya, atau ia di luar liputan yang boleh kami khidmati dengan jujur. Tanya kami terus dengan poskod anda — jawapan lurus tidak berharga apa-apa, dan halaman yang mendakwa setiap poskod di Selangor ialah jenis dakwaan yang artikel ini memberi amaran.",
      },
      {
        question: "Bolehkah saya menempah lawatan minggu ini?",
        answer: "Biasanya boleh untuk servis atau cucian, ditempah dalam tetingkap dua jam pada hari bekerja, Isnin hingga Sabtu. Yang kami tidak akan lakukan ialah menjanjikan slot yang tidak dapat dipegang: lawatan dijadualkan lebih awal, dan kerja luar waktu diatur serta disebut harga berasingan dan bukan dijual sebagai panggilan kecemasan.",
      },
      {
        question: "Adakah bengkel dengan ratusan ulasan lima bintang lebih selamat daripada yang kecil?",
        answer:
          "Tidak secara automatik. Jumlah besar membawa kelajuan ulasan, dan kelajuan boleh dibeli. Yang boleh anda periksa ialah sama ada ulasan menyebut juruteknik yang sama datang dua kali, dan sama ada harga yang disebut di telefon sama dengan invois.",
      },
      {
        question: "Perlukah saya bayar deposit sebelum lawatan?",
        answer:
          "Untuk servis biasa, tidak. Deposit munasabah untuk alat ganti yang ditempah khas atau slot dalam musim puncak, dan ia perlu disertai skop bertulis. Deposit untuk cucian rutin tidak melindungi sesiapa kecuali penjual.",
      },
    ],
    zh: [
      {
        question: "巴生谷内的车马费另收吗？",
        answer: "不收。我们公布的每个地区都在服务范围内，交通已含在报价里 —— 谈定的金额就是单据上的金额。还没公布页码的地区，会先报价、确认后才接单，而不是当天才发现。",
      },
      {
        question: "为什么我的地区不在名单里？",
        answer: "要么页面还没写，要么它超出我们诚实能服务的范围。把邮区编号直接发来问就好 —— 一个直白的答案不花钱；而一个声称「雪兰莪每个邮区都服务」的页面，正是本文在提醒您小心的那种宣称。",
      },
      {
        question: "可以约本周上门吗？",
        answer: "保养或清洗通常可以，安排在周一至周六工作日的一个两小时时段。我们不会做的，是答应一个守不住的时段：上门都是提前排定，非营业时段的工程另行安排与报价，而不是包装成紧急出车。",
      },
      {
        question: "评价几百条五星的工坊一定比小店稳吗？",
        answer:
          "不一定。量大带来评价速度，而速度是可以买的。你能查的是：评价里是不是同一位技师第二次上门，电话里报的价和发票上的价是否一致。",
      },
      {
        question: "上门前要先付订金吗？",
        answer:
          "例行保养不用。为你专门的订件或旺季的预约时段，收订金合理，但要附书面范围。只为一次例行清洗收订金，保护的只有卖家。",
      },
    ],
  },
  };

export default post;
