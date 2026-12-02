import type { Faq, Localized } from "@/lib/content/types";

/**
 * Site-wide FAQs, translated.
 *
 * Rules applied here:
 *  • No invented statistics, review counts or certifications.
 *  • Prices quoted are the verified acservice.my reference figures (preview
 *    pricing pending owner approval).
 *  • Anything unverifiable is framed as a policy, not a claim.
 */
export const faqs: Localized<Faq[]> = {
  en: [
    {
      question: "How much does air-cond servicing cost in Kuala Lumpur?",
      answer:
        "Routine servicing for a 1.0–1.5 HP wall-mounted unit starts at RM99. A chemical wash for the same unit starts at RM160, and a chemical overhaul at RM220. Cassette and higher-capacity units cost more. Every price is confirmed in writing before work starts, and the final figure depends on the unit type, its condition and access.",
    },
    {
      question: "What is the difference between servicing and a chemical wash?",
      answer:
        "Servicing is routine maintenance: filters, blower, coil face, drain flush and a gas check. A chemical wash dismantles the indoor unit and cleans the coil, blower and tray with a coil-safe chemical at controlled pressure. If your unit smells musty, has visibly weak airflow after cleaning the filter, or has gone 12–18 months without a deep clean, you need the chemical wash.",
    },
    {
      question: "Do you add gas during every service?",
      answer:
        "No. An air-cond system is sealed — it does not consume refrigerant. If the pressure is low, refrigerant has leaked, so we test for a leak before adding anything. Topping up a leaking system just postpones the same problem and costs you twice.",
    },
    {
      question: "How quickly can you come?",
      answer:
        "We book by area and route, so the honest answer is a date rather than a promise: send your area and the number of units on WhatsApp and we will reply with the earliest slot we can actually hold. We answer during working hours, Mon–Sat 9am–7pm, and we confirm the date and the price before we set out.",
    },
    {
      question: "Is there a call-out or diagnostic fee?",
      answer:
        "A diagnostic fee applies to fault-finding, and it is credited against the repair if you proceed on the same visit. We confirm the amount before we start, and we do not charge for a diagnosis you did not approve.",
    },
    {
      question: "What warranty do you provide?",
      answer:
        "Every job carries a one-month workmanship warranty, written on the quotation. Manufacturer warranty on the unit itself stays with you as the buyer and is unaffected by our work.",
    },
    {
      question: "Do you install units I bought myself?",
      answer:
        "Yes. Our installation service is labour and materials. You buy the unit, and we install it to manufacturer specification so your unit warranty stays in your name. We can advise on the right capacity before you buy.",
    },
    {
      question: "Which brands do you work on?",
      answer:
        "All common wall-mounted, cassette and window units sold in Malaysia. For very old or discontinued models, parts availability may decide whether a repair makes sense — we will tell you honestly before you commit.",
    },
    {
      question: "Do you cover commercial premises?",
      answer:
        "Yes — offices, shops, clinics, salons and restaurants. Commercial maintenance is scheduled around your operating hours, and every visit produces a written report suitable for accounting or landlord records.",
    },
    {
      question: "How can I pay?",
      answer:
        "Payment is settled after the work is completed and tested. We confirm the accepted methods on your quotation so there are no surprises at the end.",
    },
    {
      question: "What should I do before the technician arrives?",
      answer:
        "Clear access to the indoor unit and, if possible, to the outdoor unit. Move fragile items away from the work area, and make sure someone is home to let the technician in and approve the quote.",
    },
    {
      question: "Can you work around my tenants?",
      answer:
        "Yes. We coordinate access directly with the tenant and send you the written report afterwards. You do not need to be present if the tenant can let us in.",
    },
  ],
  ms: [
    {
      question: "Berapa kos servis aircond di Kuala Lumpur?",
      answer:
        "Servis berkala untuk unit dinding 1.0–1.5 HP bermula dari RM99. Cuci kimia untuk unit yang sama bermula dari RM160, dan overhaul kimia dari RM220. Unit cassette dan kapasiti lebih tinggi lebih mahal. Setiap harga disahkan secara bertulis sebelum kerja bermula, dan jumlah akhir bergantung pada jenis unit, keadaannya dan akses.",
    },
    {
      question: "Apakah perbezaan antara servis dan cuci kimia?",
      answer:
        "Servis ialah penyelenggaraan rutin: penapis, blower, permukaan gegelung, bilasan saliran dan semakan gas. Cuci kimia membuka unit dalaman dan mencuci gegelung, blower serta dulang dengan bahan kimia selamat gegelung pada tekanan terkawal. Jika unit anda berbau hapak, aliran angin jelas lemah selepas penapis dibersihkan, atau sudah 12–18 bulan tanpa cucian mendalam, anda perlukan cuci kimia.",
    },
    {
      question: "Adakah anda menambah gas pada setiap servis?",
      answer:
        "Tidak. Sistem aircond adalah tertutup — ia tidak menggunakan refrigeran. Jika tekanan rendah, refrigeran telah bocor, jadi kami uji kebocoran sebelum menambah apa-apa. Menambah gas pada sistem bocor hanya menangguhkan masalah yang sama dan membuat anda membayar dua kali.",
    },
    {
      question: "Berapa cepat anda boleh datang?",
      answer:
        "Kami menempah mengikut kawasan dan laluan, jadi jawapan yang jujur ialah tarikh dan bukan janji: hantar kawasan anda dan bilangan unit melalui WhatsApp, dan kami akan balas dengan slot terawal yang benar-benar boleh kami pegang. Kami membalas pada waktu bekerja, Isnin–Sabtu 9 pagi–7 malam, dan kami sahkan tarikh serta harga sebelum bertolak.",
    },
    {
      question: "Adakah bayaran panggilan atau diagnostik?",
      answer:
        "Bayaran diagnostik dikenakan untuk mencari kerosakan, dan ia dikreditkan ke dalam pembaikan jika anda meneruskan pada lawatan yang sama. Kami sahkan jumlahnya sebelum bermula, dan kami tidak mengenakan bayaran untuk diagnosis yang tidak anda setujui.",
    },
    {
      question: "Waranti apa yang anda berikan?",
      answer:
        "Setiap kerja membawa waranti kerja tangan satu bulan, tertulis dalam sebut harga anda. Waranti pengeluar bagi unit itu sendiri kekal dengan anda sebagai pembeli dan tidak terjejas oleh kerja kami.",
    },
    {
      question: "Adakah anda memasang unit yang saya beli sendiri?",
      answer:
        "Ya. Perkhidmatan pemasangan kami ialah buruh dan bahan. Anda membeli unit, dan kami memasangnya mengikut spesifikasi pengeluar supaya waranti unit kekal atas nama anda. Kami boleh menasihati kapasiti yang betul sebelum anda membeli.",
    },
    {
      question: "Jenama apa yang anda kerjakan?",
      answer:
        "Semua unit dinding, cassette dan tingkap biasa yang dijual di Malaysia. Untuk model sangat lama atau dihentikan, ketersediaan alat ganti mungkin menentukan sama ada pembaikan wajar — kami akan beritahu dengan jujur sebelum anda komited.",
    },
    {
      question: "Adakah anda meliputi premis komersial?",
      answer:
        "Ya — pejabat, kedai, klinik, salon dan restoran. Penyelenggaraan komersial dijadualkan mengikut waktu operasi anda, dan setiap lawatan menghasilkan laporan bertulis sesuai untuk perakaunan atau rekod tuan tanah.",
    },
    {
      question: "Bagaimana saya boleh membayar?",
      answer:
        "Bayaran diselesaikan selepas kerja selesai dan diuji. Kami sahkan kaedah yang diterima dalam sebut harga anda supaya tiada kejutan di akhir.",
    },
    {
      question: "Apa yang perlu saya buat sebelum juruteknik tiba?",
      answer:
        "Pastikan akses lapang ke unit dalaman dan, jika boleh, ke unit luaran. Alihkan barang rapuh daripada kawasan kerja, dan pastikan ada orang di rumah untuk membuka pintu dan meluluskan sebut harga.",
    },
    {
      question: "Bolehkah anda bekerja mengikut jadual penyewa saya?",
      answer:
        "Boleh. Kami berurusan terus dengan penyewa untuk akses dan menghantar laporan bertulis kepada anda selepas itu. Anda tidak perlu hadir jika penyewa boleh membuka pintu.",
    },
  ],
  zh: [
    {
      question: "在吉隆坡，空调保养要多少钱？",
      answer:
        "1.0–1.5 匹壁挂机的常规保养 RM99 起。同型机的化学清洗 RM160 起，化学大修 RM220 起。天花机与大匹数机型费用更高。所有价格会在动工前以书面确认，最终金额取决于机型、状况与施工位置。",
    },
    {
      question: "常规保养和化学清洗有什么差别？",
      answer:
        "常规保养是日常维护：滤网、风轮、盘管表面、排水疏通与冷媒检查。化学清洗会拆下室内机，以不伤盘管的清洁剂在受控水压下清洗盘管、风轮与接水盘。若机器有霉味、清洗滤网后风量仍明显偏弱，或已 12–18 个月未深度清洗，就需要化学清洗。",
    },
    {
      question: "每次保养都会加冷媒吗？",
      answer:
        "不会。空调系统是密闭的 —— 不会消耗冷媒。压力偏低说明冷媒泄漏，所以我们会先检漏再加注。对漏气系统加冷媒，只是把同一个问题往后推，让您付两次钱。",
    },
    {
      question: "你们多快能上门？",
      answer:
        "我们按地区和路线排期，所以老实的回答是一个日期，不是一句保证：把地区与数量用 WhatsApp 发来，我们会回复真的能留住的最近时段。我们在工作时间（周一至周六 上午9点–晚上7点）内回复；出发前会把日期和价格确认清楚。",
    },
    {
      question: "有上门费或诊断费吗？",
      answer:
        "查修会收取诊断费，若您在同一次上门继续维修，费用可折抵。开始前我们会确认金额，未经您同意的诊断绝不收费。",
    },
    {
      question: "你们提供什么保修？",
      answer:
        "每项工程都附一个月工艺保修，写明在报价单上。机身本身的厂商保修仍归您所有，不受我们施工影响。",
    },
    {
      question: "你们安装我自己买的机器吗？",
      answer:
        "安装。我们的安装服务只收人工与材料。机身由您购买，我们按厂商规格安装，机身保修仍归您名下。购买前我们也可提供匹数建议。",
    },
    {
      question: "你们处理哪些品牌？",
      answer:
        "马来西亚常见的壁挂、天花与窗式机都能处理。对于极旧或已停产的机型，零件供应可能是能否维修的关键 —— 我们会在您决定前如实告知。",
    },
    {
      question: "服务商业场所吗？",
      answer:
        "服务 —— 办公室、店铺、诊所、美发院与餐厅。商用保养会配合您的营业时间安排，每次上门都提供可用于会计或房东记录的书面报告。",
    },
    {
      question: "付款方式如何？",
      answer:
        "工程完成并测试后付款。我们会把可接受的付款方式写在报价单上，避免结束时出现意外。",
    },
    {
      question: "技师到达前我需要准备什么？",
      answer:
        "请清空通往室内机的通道，若可能也清空室外机周围。把易碎物品移离施工区，并确保有人在家开门并确认报价。",
    },
    {
      question: "可以配合我的租客时间吗？",
      answer:
        "可以。我们直接与租客协调进场时间，事后把书面报告发给您。只要租客能开门，您不必亲自在场。",
    },
  ],
};
