import { Mail } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { mailtoLink, siteConfig } from "@/lib/site";

/**
 * GA4 is dormant unless the owner sets NEXT_PUBLIC_GA_ID, and the loader waits
 * for an explicit Accept either way. The notice therefore follows the build:
 * it can describe a site that is live, but never one that is not. The next
 * `npm run build` after the env var changes rewrites these sentences with it.
 */
const GA_ENABLED = Boolean(process.env.NEXT_PUBLIC_GA_ID);

/**
 * The legal pages say "email hello@…" in prose. Prose cannot be tapped on a
 * phone, so the same address is repeated as a real mailto with the request
 * type already in the subject line — PDPA requests reach the right place
 * without the visitor retyping anything.
 */
const LEGAL_CONTACT: Record<Locale, { title: string; body: string; subject: string }> = {
  en: {
    title: "Questions about this notice",
    body: "Ask for a copy, a correction or a deletion of the data we hold about you.",
    subject: "PDPA request — ALFAZAL AIR CARE",
  },
  ms: {
    title: "Soalan tentang notis ini",
    body: "Minta salinan, pembetulan atau pemadaman data yang kami simpan tentang anda.",
    subject: "Permintaan PDPA — ALFAZAL AIR CARE",
  },
  zh: {
    title: "关于本通知的疑问",
    body: "您可要求查阅、更正或删除我们所保存的您的资料。",
    subject: "PDPA 请求 — ALFAZAL AIR CARE",
  },
};

const GA_POLICY: Record<Locale, { privacy: string; cookie: string }> = GA_ENABLED
  ? {
      en: {
        privacy:
          "Google Analytics is switched on for this site, and it loads only after you press Accept on the consent strip. It sets Google's own _ga cookies, is configured with IP anonymisation, and uses no advertising or cross-site tracking features.",
        cookie:
          "Analytics cookies, once you accept: Google Analytics sets its _ga and _ga_<property> cookies, which stay for up to two years. Switching analytics off deletes them.",
      },
      ms: {
        privacy:
          "Google Analytics diaktifkan untuk laman ini, dan ia hanya dimuatkan selepas anda menekan Terima pada jalur persetujuan. Ia menetapkan kuki _ga milik Google sendiri, ditetapkan dengan penyamaran IP, dan tidak menggunakan ciri pengiklanan atau penjejakan merentas laman.",
        cookie:
          "Kuki analitik, selepas anda menerima: Google Analytics menetapkan kuki _ga dan _ga_<sifat> miliknya, yang kekal sehingga dua tahun. Mematikan analitik akan memadamkannya.",
      },
      zh: {
        privacy:
          "本站已启用 Google Analytics，且只有在您于同意提示条按下「接受」后才会加载。它设置 Google 自己的 _ga Cookie，已配置 IP 匿名化，且不使用广告或跨站追踪功能。",
        cookie:
          "您接受后才会出现的分析 Cookie：Google Analytics 会设置 _ga 与 _ga_<资源编号> Cookie，最长保留两年。关闭分析时会被删除。",
      },
    }
  : {
      en: {
        privacy:
          "We do not run Google Analytics today. The site is built so it can be switched on later without a code change, and if that happens this notice already covers it: GA4 loads only after you press Accept, sets Google's own _ga cookies, and uses IP anonymisation with no advertising or cross-site tracking features.",
        cookie:
          "Analytics cookies are only used if Google Analytics is switched on — and then only after you press Accept. It would set its _ga and _ga_<property> cookies for up to two years; switching analytics off deletes them.",
      },
      ms: {
        privacy:
          "Kami tidak menjalankan Google Analytics pada masa ini. Laman dibina supaya ia boleh diaktifkan kemudian tanpa mengubah kod, dan jika itu berlaku notis ini sudah merangkuminya: GA4 dimuatkan hanya selepas anda menekan Terima, menetapkan kuki _ga milik Google sendiri, dan menggunakan penyamaran IP tanpa ciri pengiklanan atau penjejakan merentas laman.",
        cookie:
          "Kuki analitik hanya digunakan jika Google Analytics diaktifkan — dan hanya selepas anda menekan Terima. Ia akan menetapkan kuki _ga dan _ga_<sifat> sehingga dua tahun; mematikan analitik akan memadamkannya.",
      },
      zh: {
        privacy:
          "我们目前没有启用 Google Analytics。网站架构允许日后无需更改代码即可启用；一旦启用，本声明已经涵盖：GA4 只在您按下「接受」后加载，设置 Google 自己的 _ga Cookie，并使用 IP 匿名化，不启用广告或跨站追踪功能。",
        cookie:
          "只有在启用 Google Analytics 且您按下「接受」后，才会使用分析 Cookie。它会设置 _ga 与 _ga_<资源编号> Cookie，最长保留两年；关闭分析即会删除。",
      },
    };

type LegalKey = "privacy" | "terms" | "cookies";

interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

const docs: Record<LegalKey, Record<Locale, LegalDoc>> = {
  privacy: {
    en: {
      title: "Privacy notice (PDPA 2010)",
      description:
        "What we collect, why we collect it, where it goes, and how to have it deleted. Written to be read, not to hide behind.",
      updated: "Last updated: 30 November 2026",
      sections: [
        {
          heading: "What we collect",
          paragraphs: [
            "When you send a quotation request or message us on WhatsApp, we receive the details you choose to give us: your name, phone number, area, email address if you provide one, and a description of your air-cond issue.",
            "We also count page views, load times and a few button taps — calls, WhatsApp messages, opening the quote form, submitting it or having it rejected, and use of the bulk calculator — through Vercel Analytics and Speed Insights. Those counts are anonymous: they record the page, the language and which button was pressed, never what you typed. The analytics code drops anything that looks like an e-mail address or a phone number before it leaves your browser, so your name, number, address and message never reach it.",
            "Analytics is your choice. Pressing Decline on the consent strip, or turning it off later with the Cookie settings link in the footer, stops all of it: no page view, no event. The site carries on exactly as before.",
            GA_POLICY.en.privacy,
          ],
        },
        {
          heading: "Why we collect it",
          bullets: [
            "To prepare your quotation and arrange the visit",
            "To contact you about the enquiry you submitted",
            "To keep a service record for warranty purposes",
            "To improve the site based on which pages are actually used",
          ],
        },
        {
          heading: "Who sees it",
          paragraphs: [
            "Your enquiry is seen by the technicians and staff who need it to do the job. We do not sell, rent or trade your personal data to anyone, ever.",
            "Our site is hosted on Vercel. Enquiry emails, when email notification is enabled, are delivered through Resend. Both providers process data on our instructions under their standard data-processing terms.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "Enquiries that do not result in a job are deleted within 12 months. Job records are kept for as long as needed for warranty and accounting purposes, then deleted.",
          ],
        },
        {
          heading: "Your rights under the PDPA",
          bullets: [
            "Ask what personal data we hold about you",
            "Ask us to correct anything inaccurate",
            "Ask us to delete your data (subject to legal record-keeping obligations)",
            "Withdraw consent for future contact at any time",
          ],
        },
        {
          heading: "How to exercise them",
          paragraphs: [
            `Email ${siteConfig.email} with the subject line "PDPA request" and we will respond within 21 days, which is the period set out by the Personal Data Protection Act 2010.`,
          ],
        },
      ],
    },
    ms: {
      title: "Notis privasi (PDPA 2010)",
      description:
        "Apa yang kami kumpul, mengapa kami kumpul, ke mana ia pergi, dan cara memadamkannya. Ditulis untuk dibaca, bukan untuk bersembunyi.",
      updated: "Kemas kini terakhir: 30 November 2026",
      sections: [
        {
          heading: "Apa yang kami kumpul",
          paragraphs: [
            "Apabila anda menghantar permintaan sebut harga atau menghubungi kami di WhatsApp, kami menerima butiran yang anda pilih untuk berikan: nama, nombor telefon, kawasan, alamat e-mel jika diberikan, dan penerangan masalah aircond anda.",
            "Kami juga mengira lawatan halaman, masa muat dan beberapa ketikan butang — panggilan, mesej WhatsApp, pembukaan borang sebut harga, penghantarannya atau penolakannya, dan penggunaan kalkulator pukal — melalui Vercel Analytics dan Speed Insights. Kiraan itu tanpa nama: ia merekodkan halaman, bahasa dan butang yang ditekan, bukan apa yang anda taip. Kod analitik membuang apa-apa yang kelihatan seperti alamat e-mel atau nombor telefon sebelum ia meninggalkan pelayar anda, jadi nama, nombor, alamat dan mesej anda tidak pernah sampai ke sana.",
            "Analitik ialah pilihan anda. Menekan Tolak pada jalur persetujuan, atau mematikannya kemudian melalui pautan Tetapan Kuki di pengaki, menghentikan semuanya: tiada lawatan halaman, tiada peristiwa. Laman berjalan seperti biasa.",
            GA_POLICY.ms.privacy,
          ],
        },
        {
          heading: "Mengapa kami mengumpulnya",
          bullets: [
            "Untuk menyediakan sebut harga dan mengatur lawatan",
            "Untuk menghubungi anda berkenaan pertanyaan yang anda hantar",
            "Untuk menyimpan rekod servis bagi tujuan waranti",
            "Untuk menambah baik laman berdasarkan halaman yang benar-benar digunakan",
          ],
        },
        {
          heading: "Siapa yang melihatnya",
          paragraphs: [
            "Pertanyaan anda dilihat oleh juruteknik dan kakitangan yang memerlukannya untuk menjalankan kerja. Kami tidak menjual, menyewa atau memperdagangkan data peribadi anda kepada sesiapa, selamanya.",
            "Laman kami dihoskan di Vercel. E-mel pertanyaan, apabila pemberitahuan e-mel diaktifkan, dihantar melalui Resend. Kedua-dua penyedia memproses data mengikut arahan kami di bawah terma pemprosesan data standard mereka.",
          ],
        },
        {
          heading: "Berapa lama kami menyimpannya",
          paragraphs: [
            "Pertanyaan yang tidak menghasilkan kerja dipadamkan dalam tempoh 12 bulan. Rekod kerja disimpan selama yang diperlukan untuk tujuan waranti dan perakaunan, kemudian dipadamkan.",
          ],
        },
        {
          heading: "Hak anda di bawah PDPA",
          bullets: [
            "Bertanya data peribadi apa yang kami simpan tentang anda",
            "Meminta kami membetulkan apa-apa yang tidak tepat",
            "Meminta kami memadamkan data anda (tertakluk kepada kewajipan penyimpanan rekod undang-undang)",
            "Menarik balik persetujuan untuk hubungan masa depan pada bila-bila masa",
          ],
        },
        {
          heading: "Cara melaksanakannya",
          paragraphs: [
            `E-mel ${siteConfig.email} dengan baris subjek "Permintaan PDPA" dan kami akan membalas dalam 21 hari, iaitu tempoh yang ditetapkan oleh Akta Perlindungan Data Peribadi 2010.`,
          ],
        },
      ],
    },
    zh: {
      title: "隐私声明（PDPA 2010）",
      description:
        "我们收集什么、为什么收集、资料流向何处，以及如何要求删除。写来让人读懂，而不是用来藏事。",
      updated: "最后更新：2026 年 11 月 30 日",
      sections: [
        {
          heading: "我们收集什么",
          paragraphs: [
            "当您提交报价请求或通过 WhatsApp 联系我们时，我们会收到您主动提供的资料：姓名、电话号码、地区、电邮地址（若提供），以及您对空调问题的描述。",
            "我们也会统计页面浏览、加载时间与几个按钮点击 —— 电话、WhatsApp 讯息、打开报价表单、提交或被退回，以及使用批量计算器 —— 通过 Vercel Analytics 与 Speed Insights。这些统计是匿名的：只记录页面、语言与按了哪个按钮，绝不记录您填写的任何内容。分析代码在离开您的浏览器之前，会把看起来像电邮地址或电话号码的内容移除，因此您的姓名、号码、地址与留言都不会进入分析。",
            "是否使用分析由您决定。在同意提示条按下「拒绝」，或日后通过页脚的「Cookie 设置」关闭，一切即停止：不记录页面浏览，也不发送事件。网站照常运作。",
            GA_POLICY.zh.privacy,
          ],
        },
        {
          heading: "为什么收集",
          bullets: [
            "准备报价并安排上门",
            "就您提交的询问与您联系",
            "为保修目的保留服务记录",
            "根据实际被使用的页面改进网站",
          ],
        },
        {
          heading: "谁会看到",
          paragraphs: [
            "您的询问只有为完成工作而需要的技师与员工会看到。我们绝不出售、出租或交换您的个人资料。",
            "本站托管于 Vercel。启用电邮通知后，询问电邮通过 Resend 发送。两家服务商均按其标准资料处理条款，依我们的指示处理资料。",
          ],
        },
        {
          heading: "保存多久",
          paragraphs: [
            "未成交的询问会在 12 个月内删除。工程记录按保修与会计需要保存，之后删除。",
          ],
        },
        {
          heading: "您在 PDPA 下的权利",
          bullets: [
            "查询我们持有您哪些个人资料",
            "要求更正不准确的资料",
            "要求删除您的资料（受法定记录保存义务限制）",
            "随时撤回对未来联系的同意",
          ],
        },
        {
          heading: "如何行使",
          paragraphs: [
            `请电邮 ${siteConfig.email}，主旨写上「PDPA 请求」。我们会依《2010 年个人资料保护法》规定的 21 天内回复。`,
          ],
        },
      ],
    },
  },

  terms: {
    en: {
      title: "Terms of service",
      description:
        "The conditions under which we quote, work and warrant. Clear terms protect both sides.",
      updated: "Last updated: 30 November 2026",
      sections: [
        {
          heading: "Quotations",
          paragraphs: [
            "Quotations given over WhatsApp or the website are estimates based on the information you provide. The binding figure is the written quotation issued on site after inspection.",
            "No work begins until you have approved that figure. If we discover additional faults during the work, we will stop, explain, and issue a revised quotation for your approval.",
          ],
        },
        {
          heading: "Pricing",
          paragraphs: [
            "Published starting prices cover the smallest unit in each category and the conditions listed on the price page. The final price depends on unit type, capacity, condition, access, pipe runs and parts.",
          ],
        },
        {
          heading: "Warranty",
          paragraphs: [
            "Our workmanship is warranted in writing for one month from the date of the visit. The warranty covers the quality of our installation or repair work, not the equipment itself.",
            "Manufacturer warranty on the unit remains with you as the buyer. Damage caused by power surges, water ingress, pests, third-party work or misuse is not covered by our workmanship warranty.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "Payment is due on completion of the work, after testing. Accepted methods are stated on your quotation. Parts ordered specially may require a deposit, which we will state clearly before ordering.",
          ],
        },
        {
          heading: "Cancellation and access",
          paragraphs: [
            "Please give at least 24 hours' notice to reschedule. If our technician cannot access the unit on arrival through no fault of ours, a call-out charge may apply — this is stated at booking.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "We are responsible for damage we cause through negligence during our work. We are not responsible for pre-existing faults, structural weaknesses or failures of equipment that we did not install or maintain.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of Malaysia. Any dispute is subject to the jurisdiction of the Malaysian courts.",
          ],
        },
      ],
    },
    ms: {
      title: "Terma perkhidmatan",
      description:
        "Syarat di mana kami menyebut harga, bekerja dan menjamin. Terma yang jelas melindungi kedua-dua pihak.",
      updated: "Kemas kini terakhir: 30 November 2026",
      sections: [
        {
          heading: "Sebut harga",
          paragraphs: [
            "Sebut harga melalui WhatsApp atau laman web ialah anggaran berdasarkan maklumat yang anda berikan. Angka yang mengikat ialah sebut harga bertulis yang dikeluarkan di lokasi selepas pemeriksaan.",
            "Tiada kerja bermula sehingga anda meluluskan angka itu. Jika kami menemui kerosakan tambahan semasa kerja, kami akan berhenti, menerangkan, dan mengeluarkan sebut harga yang disemak untuk kelulusan anda.",
          ],
        },
        {
          heading: "Harga",
          paragraphs: [
            "Harga permulaan yang diterbitkan meliputi unit terkecil dalam setiap kategori dan syarat yang disenaraikan di halaman harga. Harga akhir bergantung pada jenis unit, kapasiti, keadaan, akses, laluan paip dan alat ganti.",
          ],
        },
        {
          heading: "Waranti",
          paragraphs: [
            "Kerja kami dijamin secara bertulis selama satu bulan dari tarikh lawatan. Waranti meliputi kualiti pemasangan atau pembaikan kami, bukan peralatan itu sendiri.",
            "Waranti pengeluar bagi unit kekal dengan anda sebagai pembeli. Kerosakan akibat lonjakan kuasa, kemasukan air, perosak, kerja pihak ketiga atau salah guna tidak diliputi waranti kerja kami.",
          ],
        },
        {
          heading: "Bayaran",
          paragraphs: [
            "Bayaran perlu dijelaskan selepas kerja selesai dan diuji. Kaedah yang diterima dinyatakan dalam sebut harga anda. Alat ganti yang dipesan khas mungkin memerlukan deposit, yang akan kami nyatakan dengan jelas sebelum memesan.",
          ],
        },
        {
          heading: "Pembatalan dan akses",
          paragraphs: [
            "Sila beri notis sekurang-kurangnya 24 jam untuk menukar jadual. Jika juruteknik kami tidak dapat mengakses unit semasa tiba bukan kerana kesilapan kami, bayaran panggilan mungkin dikenakan — ini dinyatakan semasa tempahan.",
          ],
        },
        {
          heading: "Liabiliti",
          paragraphs: [
            "Kami bertanggungjawab atas kerosakan yang kami akibatkan melalui kecuaian semasa kerja kami. Kami tidak bertanggungjawab atas kerosakan sedia ada, kelemahan struktur atau kegagalan peralatan yang tidak kami pasang atau selenggara.",
          ],
        },
        {
          heading: "Undang-undang yang mentadbir",
          paragraphs: [
            "Terma ini ditadbir oleh undang-undang Malaysia. Sebarang pertikaian tertakluk kepada bidang kuasa mahkamah Malaysia.",
          ],
        },
      ],
    },
    zh: {
      title: "服务条款",
      description: "我们报价、施工与保修的条件。清楚的条款保护双方。",
      updated: "最后更新：2026 年 11 月 30 日",
      sections: [
        {
          heading: "报价",
          paragraphs: [
            "通过 WhatsApp 或网站提供的报价，是基于您所提供资料的估算。具约束力的金额，是现场检查后出具的书面报价。",
            "在您确认该金额之前，工程不会开始。若施工中发现额外故障，我们会暂停、说明，并出具修订报价供您确认。",
          ],
        },
        {
          heading: "价格",
          paragraphs: [
            "已公布的起价涵盖每类中最小机型及价格页所列条件。最终价格取决于机型、匹数、状况、施工位置、管路长度与零件。",
          ],
        },
        {
          heading: "保修",
          paragraphs: [
            "我们的施工从上门当天起提供一个月书面保修。保修涵盖安装或维修的施工质量，不包含设备本身。",
            "机身厂商保修仍归您所有。因电压突波、进水、虫害、第三方施工或使用不当造成的损坏，不在我们的施工保修范围内。",
          ],
        },
        {
          heading: "付款",
          paragraphs: [
            "工程完成并测试后付款。可接受的付款方式写在报价单上。特别订购的零件可能需要订金，我们会在订货前清楚说明。",
          ],
        },
        {
          heading: "取消与进场",
          paragraphs: [
            "更改时间请至少提前 24 小时通知。若技师到达时因非我方原因无法进场，可能会收取上门费 —— 该费用会在预约时说明。",
          ],
        },
        {
          heading: "责任",
          paragraphs: [
            "我们对自己在施工中因疏忽造成的损坏负责。对于既有故障、结构弱点，或并非由我们安装或保养的设备故障，我们不承担责任。",
          ],
        },
        {
          heading: "适用法律",
          paragraphs: [
            "本条款受马来西亚法律管辖。任何争议须受马来西亚法院管辖。",
          ],
        },
      ],
    },
  },

  cookies: {
    en: {
      title: "Cookie policy",
      description:
        "The shortest cookie policy you will read today — because we barely use them.",
      updated: "Last updated: 30 November 2026",
      sections: [
        {
          heading: "What we use",
          bullets: [
            "Strictly necessary: a single local storage key remembers your analytics choice so you are not asked again.",
            "Analytics without cookies: Vercel Analytics and Speed Insights count page views, load times and button taps in aggregate. They set no cookies and cannot identify you.",
            GA_POLICY.en.cookie,
            "No advertising, retargeting, social or third-party marketing cookies are used on this site.",
          ],
        },
        {
          heading: "Your choice",
          paragraphs: [
            "You can accept or decline analytics on the consent strip. Declining stops the analytics scripts; the site continues to work normally.",
            "You can change your choice at any time using the Cookie settings link in the footer.",
          ],
        },
        {
          heading: "Managing cookies in your browser",
          paragraphs: [
            "Every modern browser lets you block or delete cookies. Because this site barely uses any, blocking them will not stop you from browsing or submitting a quotation request.",
          ],
        },
      ],
    },
    ms: {
      title: "Dasar kuki",
      description:
        "Dasar kuki paling pendek yang akan anda baca hari ini — kerana kami hampir tidak menggunakannya.",
      updated: "Kemas kini terakhir: 30 November 2026",
      sections: [
        {
          heading: "Apa yang kami guna",
          bullets: [
            "Perlu secara ketat: satu kunci storan setempat mengingati pilihan analitik anda supaya anda tidak ditanya lagi.",
            "Analitik tanpa kuki: Vercel Analytics dan Speed Insights mengira lawatan halaman, masa muat dan ketikan butang secara agregat. Ia tidak menetapkan kuki dan tidak dapat mengenal pasti anda.",
            GA_POLICY.ms.cookie,
            "Tiada kuki pengiklanan, penyasaran semula, sosial atau pemasaran pihak ketiga digunakan di laman ini.",
          ],
        },
        {
          heading: "Pilihan anda",
          paragraphs: [
            "Anda boleh menerima atau menolak analitik pada jalur persetujuan. Menolak menghentikan skrip analitik; laman terus berfungsi seperti biasa.",
            "Anda boleh menukar pilihan anda pada bila-bila masa melalui pautan Tetapan Kuki di pengaki.",
          ],
        },
        {
          heading: "Menguruskan kuki dalam pelayar anda",
          paragraphs: [
            "Setiap pelayar moden membolehkan anda menyekat atau memadam kuki. Kerana laman ini hampir tidak menggunakan apa-apa, menyekatnya tidak menghalang anda daripada melayari atau menghantar permintaan sebut harga.",
          ],
        },
      ],
    },
    zh: {
      title: "Cookie 政策",
      description: "今天您会读到最短的 Cookie 政策 —— 因为我们几乎不用。",
      updated: "最后更新：2026 年 11 月 30 日",
      sections: [
        {
          heading: "我们使用什么",
          bullets: [
            "必要项：一个本地存储键记住您的分析选择，以免再次询问。",
            "无 Cookie 分析：Vercel Analytics 与 Speed Insights 汇总统计页面浏览、加载时间与按钮点击。它们不设置 Cookie，也无法识别您的身份。",
            GA_POLICY.zh.cookie,
            "本站不使用任何广告、再营销、社交或第三方营销 Cookie。",
          ],
        },
        {
          heading: "您的选择",
          paragraphs: [
            "您可以在同意提示条上接受或拒绝分析。拒绝会停止分析脚本，网站仍可正常运作。",
            "您随时可以通过页脚的「Cookie 设置」更改选择。",
          ],
        },
        {
          heading: "在浏览器中管理 Cookie",
          paragraphs: [
            "所有现代浏览器都能阻挡或删除 Cookie。由于本站几乎不使用 Cookie，阻挡它们不会影响您浏览或提交报价请求。",
          ],
        },
      ],
    },
  },
};

const legalNav: { key: LegalKey; label: Record<Locale, string> }[] = [
  { key: "privacy", label: { en: "Privacy notice", ms: "Notis privasi", zh: "隐私声明" } },
  { key: "terms", label: { en: "Terms of service", ms: "Terma perkhidmatan", zh: "服务条款" } },
  { key: "cookies", label: { en: "Cookie policy", ms: "Dasar kuki", zh: "Cookie 政策" } },
];

export function LegalPage({ locale, doc }: { locale: Locale; doc: LegalKey }) {
  const t = dictionaries[locale];
  const lc = LEGAL_CONTACT[locale];
  const d = docs[doc][locale];

  return (
    <>
      <PageHeader
        title={d.title}
        description={d.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: d.title },
        ]}
      />

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-14">
          <article className="min-w-0 max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-wide text-ink-400">
              {d.updated}
            </p>

            {d.sections.map((section) => (
              <section key={section.heading} className="mt-8 first:mt-5">
                <h2 className="font-display text-[1.15rem] font-bold text-ink-950">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 30)}
                    className="mt-2.5 text-[14px] leading-[1.78] text-ink-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-3 space-y-1.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-700"
                      >
                        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-muted/50 p-5">
              <ul className="space-y-2">
                {legalNav.map((item) => (
                  <li key={item.key}>
                    <a
                      href={href(locale, item.key)}
                      aria-current={item.key === doc ? "page" : undefined}
                      className={
                        item.key === doc
                          ? "text-[13px] font-semibold text-brand-700"
                          : "text-[13px] text-ink-600 transition hover:text-brand-700"
                      }
                    >
                      {item.label[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 rounded-2xl border border-border bg-white p-5">
              <p className="text-[13px] font-semibold text-ink-900">{lc.title}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">{lc.body}</p>
              <a
                href={mailtoLink(lc.subject)}
                className="mt-2.5 inline-flex items-center gap-1.5 break-all text-[13px] font-semibold text-brand-700 hover:underline"
              >
                <Mail aria-hidden className="size-3.5 shrink-0" />
                {siteConfig.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
