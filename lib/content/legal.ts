/**
 * Legal copy: privacy notice, terms of service, cookie policy.
 *
 * Kept out of the React component so the three documents can be edited without
 * touching layout, and so the copy can be reviewed as copy. Every claim here is
 * checked against what the site actually does — the analytics consent keys, the
 * search-history key, the hosting and mail providers, the RM 120 diagnosis and
 * the one-month workmanship warranty are all real behaviour, not boilerplate.
 *
 * Two rules for anyone editing this file:
 *   1. Never describe a practice the site does not carry out. The consent strip,
 *      the footer "Cookie settings" link, the search history and the quote form
 *      are described exactly as they are built.
 *   2. Keep it readable. A legal page nobody finishes is not a legal page.
 */

import type { Locale } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site";

/**
 * GA4 is on when either the environment variable is set or `siteConfig.analytics`
 * carries a measurement ID — the ID moved into config on 31 Dec 2026 so a
 * deployment cannot lose it, and this flag had to move with it or the notice
 * would keep saying "we do not run Google Analytics" forever.
 *
 * The policy described below is implied consent, the same rule the cookieless
 * Vercel counters already follow: the strip tells the visitor it is on, and
 * Decline stops it and deletes Google's cookies.
 */
const GA_ENABLED = Boolean(
  process.env.NEXT_PUBLIC_GA_ID || siteConfig.analytics.ga4MeasurementId,
);

const GA_POLICY: Record<Locale, { privacy: string; cookie: string }> = GA_ENABLED
  ? {
      en: {
        privacy:
          "Google Analytics is switched on for this site. It follows the same implied-consent rule as our cookieless counters: the strip tells you it is on, and pressing Decline stops it and deletes its cookies. It sets Google's own _ga cookies, is configured with IP anonymisation, and uses no advertising or cross-site tracking features.",
        cookie:
          "Analytics cookies: Google Analytics sets its _ga and _ga_<property> cookies, which stay for up to two years. Pressing Decline on the strip, or switching analytics off from the footer, stops it and deletes them.",
      },
      ms: {
        privacy:
          "Google Analytics diaktifkan untuk laman ini. Ia mengikut peraturan persetujuan tersirat yang sama seperti pembilang tanpa kuki kami: jalur itu memberitahu anda ia aktif, dan menekan Tolak akan menghentikannya serta memadamkan kukinya. Ia menetapkan kuki _ga milik Google sendiri, ditetapkan dengan penyamaran IP, dan tidak menggunakan ciri pengiklanan atau penjejakan merentas laman.",
        cookie:
          "Kuki analitik: Google Analytics menetapkan kuki _ga dan _ga_<sifat> miliknya, yang kekal sehingga dua tahun. Menekan Tolak pada jalur itu, atau mematikan analitik dari pengaki, akan menghentikannya dan memadamkannya.",
      },
      zh: {
        privacy:
          "本站已启用 Google Analytics。它与我们的无 Cookie 统计采用同样的「默示同意」方式：提示条会告知您它已开启，按「拒绝」即会停止并删除其 Cookie。它设置 Google 自己的 _ga Cookie，已配置 IP 匿名化，且不使用广告或跨站追踪功能。",
        cookie:
          "分析 Cookie：Google Analytics 会设置 _ga 与 _ga_<资源编号> Cookie，最长保留两年。在提示条按「拒绝」，或从页脚关闭分析，都会停止并删除它们。",
      },
    }
  : {
      en: {
        privacy:
          "We do not run Google Analytics today. The site is built so it can be switched on later without a code change, and if that happens this notice already covers it: GA4 would follow the same implied-consent rule as our cookieless counters — the strip tells you, Decline stops it — and it sets Google's own _ga cookies, with IP anonymisation and no advertising or cross-site tracking features.",
        cookie:
          "Analytics cookies are only used if Google Analytics is switched on, and only until you press Decline. It would set its _ga and _ga_<property> cookies for up to two years; declining, or switching analytics off from the footer, deletes them.",
      },
      ms: {
        privacy:
          "Kami tidak menjalankan Google Analytics pada masa ini. Laman dibina supaya ia boleh diaktifkan kemudian tanpa mengubah kod, dan jika itu berlaku notis ini sudah merangkuminya: GA4 akan mengikut peraturan persetujuan tersirat yang sama seperti pembilang tanpa kuki kami — jalur memberitahu anda, Tolak menghentikannya — dan ia menetapkan kuki _ga milik Google sendiri, dengan penyamaran IP tanpa ciri pengiklanan atau penjejakan merentas laman.",
        cookie:
          "Kuki analitik hanya digunakan jika Google Analytics diaktifkan, dan hanya sehingga anda menekan Tolak. Ia akan menetapkan kuki _ga dan _ga_<sifat> sehingga dua tahun; menolak, atau mematikan analitik dari pengaki, akan memadamkannya.",
      },
      zh: {
        privacy:
          "我们目前没有启用 Google Analytics。网站架构允许日后无需更改代码即可启用；一旦启用，本声明已经涵盖：GA4 将采用与无 Cookie 统计相同的「默示同意」方式 —— 提示条会告知您，按「拒绝」即会停止 —— 并设置 Google 自己的 _ga Cookie，使用 IP 匿名化，不启用广告或跨站追踪功能。",
        cookie:
          "只有在启用 Google Analytics 时才会使用分析 Cookie，且在您按下「拒绝」后即停止。它会设置 _ga 与 _ga_<资源编号> Cookie，最长保留两年；按下「拒绝」或从页脚关闭分析，都会删除。",
      },
    };

export type LegalKey = "privacy" | "terms" | "cookies";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}

export const legalDocs: Record<LegalKey, Record<Locale, LegalDoc>> = {
  privacy: {
    en: {
      title: "Privacy notice (PDPA 2010)",
      description:
        "What we collect, why we collect it, where it goes, how long we keep it, and how to have it deleted. Written to be read, not to hide behind.",
      updated: "Last updated: 30 November 2026",
      sections: [
        {
          heading: "Who we are",
          paragraphs: [
            `ALFAZAL AIR CARE is an air-cond servicing and repair business based at ${siteConfig.address.street}, ${siteConfig.address.locality}, Malaysia. We handle personal data as a data user under the Personal Data Protection Act 2010 (PDPA). This notice explains, in plain language, what happens to the information you give us on this website, over WhatsApp and on the phone.`,
            `Data-protection questions and requests go to ${siteConfig.privacyEmail}, which is a monitored role address rather than a personal one. Quotes and job details stay with ${siteConfig.email}.`,
          ],
        },
        {
          heading: "What we collect",
          paragraphs: [
            "When you send a quotation request or message us on WhatsApp, we receive the details you choose to give us: your name, phone number, area, email address if you provide one, and a description of your air-cond issue. Photographs you send are stored with the enquiry so the technician knows what to expect before the visit.",
            "We also count page views, load times and a few button taps — calls, WhatsApp messages, opening the quote form, submitting it or having it rejected, and use of the bulk calculator — through Vercel Analytics and Speed Insights. Those counts are anonymous: they record the page, the language and which button was pressed, never what you typed. The analytics code drops anything that looks like an e-mail address or a phone number before it leaves your browser, so your name, number, address and message never reach it.",
            "Analytics is your choice. Pressing Decline on the consent strip, or turning it off later with the Cookie settings link in the footer, stops all of it: no page view, no event. The site carries on exactly as before.",
            GA_POLICY.en.privacy,
          ],
        },
        {
          heading: "What we never ask for",
          bullets: [
            "Your password, a one-time code (OTP) or a screenshot of your banking app — no air-cond job ever needs them.",
            "Your card number, CVV or online-banking login. Payment is settled after the work is tested, in the way stated on your quotation.",
            "Your identity card number, salary, address proof or any document unrelated to the unit we are servicing.",
            "A deposit by transfer to a personal account that is not named on the written quotation.",
          ],
        },
        {
          heading: "What we do not collect",
          paragraphs: [
            "There is no account and no login on this site, so there is no password or profile to protect. We do not buy contact lists, we do not run advertising or retargeting profiles, and we do not track you across other websites. Nobody at ALFAZAL AIR CARE can see anything you type into a form until you press send.",
          ],
        },
        {
          heading: "Why we collect it",
          bullets: [
            "To prepare your quotation and arrange the visit",
            "To contact you about the enquiry you submitted, by call, WhatsApp or email",
            "To keep a service record — which unit, what was replaced, what was measured — so a warranty claim or a repeat visit starts from facts",
            "To improve the site based on which pages are actually used",
            "To meet accounting and tax record-keeping duties",
          ],
        },
        {
          heading: "Who sees it",
          paragraphs: [
            "Your enquiry is seen by the technicians and staff who need it to do the job. We do not sell, rent or trade your personal data to anyone, ever, and we do not pass your number to other contractors to quote against us.",
            "WhatsApp is a Meta service. Messages sent there are also handled under WhatsApp's own privacy terms, which we do not control; we keep our copy of the conversation only as a job record.",
            "Our site is hosted on Vercel. Enquiry emails, when email notification is enabled, are delivered through Resend. Both providers process data on our instructions under their standard data-processing terms and are not allowed to use it for their own marketing.",
            "Vercel and Resend are global services, so a message can be stored on a server outside Malaysia. Where data leaves the country we rely on the PDPA's cross-border rules: the transfer is for the purpose you gave the data for, and the provider is contractually bound to protect it to a comparable standard.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "Enquiries that do not result in a job are deleted within 12 months. Job records — the unit serviced, parts replaced, readings taken and the invoice — are kept for seven years, which is how long Malaysian businesses are expected to keep accounting records, then deleted.",
            "Hosting logs that record requests to the site, including the IP address, are kept by the provider for a short security window and are not used to build a profile of you. Analytics counts are aggregated and carry no identifier that points back to a person.",
            "Search terms you type into the site search are kept in your own browser, not on our server. They are visible only to you, and they disappear when you clear them.",
          ],
        },
        {
          heading: "How we protect it",
          bullets: [
            "The site runs over HTTPS, so what you type on a form is encrypted in transit.",
            "Enquiries are read by staff who need them, from devices protected by a password or biometric lock.",
            "We do not download enquiry lists to personal phones, and we do not keep a spreadsheet of customer numbers on a shared drive.",
            "If a breach ever affected your data, we would contact you and the Personal Data Protection Commissioner with what we know and what we have done, rather than wait to be asked.",
          ],
        },
        {
          heading: "Your rights under the PDPA",
          bullets: [
            "Ask what personal data we hold about you, and be given a copy",
            "Ask us to correct anything inaccurate, incomplete or out of date",
            "Ask us to delete your data, subject to the record-keeping duties above",
            "Ask us to limit how we use it, or to stop using it for a particular purpose",
            "Withdraw consent for future contact at any time — including a message sent years ago",
            "Complain to the Personal Data Protection Commissioner (Jabatan Perlindungan Data Peribadi) if you believe we have handled your data badly",
          ],
        },
        {
          heading: "How to exercise them",
          paragraphs: [
            `Email ${siteConfig.privacyEmail} with the subject line "PDPA request" and we will respond within 21 days, which is the period set out by the Personal Data Protection Act 2010. Tell us the phone number or email address you used, so we can find the right records; we may ask one verifying question before releasing anything, because we would rather slow a request down than hand somebody else's data to the wrong person.`,
            "There is no fee for a copy of your data or for a correction. Withdrawing consent for marketing or for a follow-up message is immediate and is not tied to any other service.",
          ],
        },
        {
          heading: "Your own contacts",
          paragraphs: [
            "If you send us a tenant's, family member's or colleague's phone number so we can arrange access, you are passing their personal data to us. Please make sure they know, and ask them first if the enquiry is about their home. We will use that number only to arrange that one visit.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "Our services are sold to adults who can approve work and pay for it. We do not knowingly collect data from anyone under 18. If a young person has sent us an enquiry, ask us to delete it and we will — no questions beyond what is needed to find the record.",
          ],
        },
        {
          heading: "Marketing",
          paragraphs: [
            "We do not run a newsletter and we do not add enquiry numbers to a marketing list. You will be contacted about the job you asked about, and about anything we agree with you — a service reminder, for example. If you would rather not receive that reminder, say so and the record is flagged; it does not affect the warranty or the price.",
          ],
        },
        {
          heading: "Changes to this notice",
          paragraphs: [
            "If we start using a new tool that handles personal data, or change how long we keep a record, this page is updated and the date at the top changes with it. The notice always describes the site as it is on the day you read it, not as it was when the site launched.",
          ],
        },
      ],
    },
    ms: {
      title: "Notis privasi (PDPA 2010)",
      description:
        "Apa yang kami kumpul, mengapa kami kumpul, ke mana ia pergi, berapa lama kami simpan, dan cara memadamkannya. Ditulis untuk dibaca, bukan untuk bersembunyi.",
      updated: "Kemas kini terakhir: 30 November 2026",
      sections: [
        {
          heading: "Siapa kami",
          paragraphs: [
            `ALFAZAL AIR CARE ialah perniagaan servis dan pembaikan aircond yang berpangkalan di ${siteConfig.address.street}, ${siteConfig.address.locality}, Malaysia. Kami mengendalikan data peribadi sebagai pengguna data di bawah Akta Perlindungan Data Peribadi 2010 (PDPA). Notis ini menerangkan, dalam bahasa biasa, apa yang berlaku kepada maklumat yang anda berikan di laman ini, melalui WhatsApp dan di telefon.`,
            `Soalan dan permintaan perlindungan data dihantar ke ${siteConfig.privacyEmail}, iaitu alamat peranan yang dipantau dan bukan alamat peribadi. Sebut harga dan butiran kerja kekal di ${siteConfig.email}.`,
          ],
        },
        {
          heading: "Apa yang kami kumpul",
          paragraphs: [
            "Apabila anda menghantar permintaan sebut harga atau menghubungi kami di WhatsApp, kami menerima butiran yang anda pilih untuk berikan: nama, nombor telefon, kawasan, alamat e-mel jika diberikan, dan penerangan masalah aircond anda. Gambar yang anda hantar disimpan bersama pertanyaan itu supaya juruteknik tahu apa yang menanti sebelum lawatan.",
            "Kami juga mengira lawatan halaman, masa muat dan beberapa ketikan butang — panggilan, mesej WhatsApp, pembukaan borang sebut harga, penghantarannya atau penolakannya, dan penggunaan kalkulator pukal — melalui Vercel Analytics dan Speed Insights. Kiraan itu tanpa nama: ia merekodkan halaman, bahasa dan butang yang ditekan, bukan apa yang anda taip. Kod analitik membuang apa-apa yang kelihatan seperti alamat e-mel atau nombor telefon sebelum ia meninggalkan pelayar anda, jadi nama, nombor, alamat dan mesej anda tidak pernah sampai ke sana.",
            "Analitik ialah pilihan anda. Menekan Tolak pada jalur persetujuan, atau mematikannya kemudian melalui pautan Tetapan Kuki di pengaki, menghentikan semuanya: tiada lawatan halaman, tiada peristiwa. Laman berjalan seperti biasa.",
            GA_POLICY.ms.privacy,
          ],
        },
        {
          heading: "Apa yang kami tidak pernah minta",
          bullets: [
            "Kata laluan anda, kod sekali guna (OTP), atau tangkapan skrin aplikasi bank anda — tiada kerja aircond memerlukannya.",
            "Nombor kad, CVV atau log masuk perbankan dalam talian. Bayaran diselesaikan selepas kerja diuji, mengikut cara yang dinyatakan dalam sebut harga.",
            "Nombor kad pengenalan, gaji, bukti alamat atau dokumen yang tiada kaitan dengan unit yang kami servis.",
            "Deposit melalui pindahan ke akaun peribadi yang tidak dinamakan dalam sebut harga bertulis.",
          ],
        },
        {
          heading: "Apa yang kami tidak kumpul",
          paragraphs: [
            "Tiada akaun dan tiada log masuk di laman ini, jadi tiada kata laluan atau profil untuk dilindungi. Kami tidak membeli senarai kenalan, tidak menjalankan pengiklanan atau profil penyasaran semula, dan tidak menjejaki anda di laman web lain. Tiada sesiapa di ALFAZAL AIR CARE dapat melihat apa yang anda taip dalam borang sehingga anda menekan hantar.",
          ],
        },
        {
          heading: "Mengapa kami mengumpulnya",
          bullets: [
            "Untuk menyediakan sebut harga dan mengatur lawatan",
            "Untuk menghubungi anda berkenaan pertanyaan yang anda hantar, melalui panggilan, WhatsApp atau e-mel",
            "Untuk menyimpan rekod servis — unit mana, apa yang diganti, apa yang diukur — supaya tuntutan waranti atau lawatan ulangan bermula daripada fakta",
            "Untuk menambah baik laman berdasarkan halaman yang benar-benar digunakan",
            "Untuk memenuhi kewajipan penyimpanan rekod perakaunan dan cukai",
          ],
        },
        {
          heading: "Siapa yang melihatnya",
          paragraphs: [
            "Pertanyaan anda dilihat oleh juruteknik dan kakitangan yang memerlukannya untuk menyiapkan kerja. Kami tidak menjual, menyewa atau menukar data peribadi anda kepada sesiapa, dan kami tidak menyerahkan nombor anda kepada kontraktor lain untuk bersaing dengan kami.",
            "WhatsApp ialah perkhidmatan Meta. Mesej yang dihantar di sana juga dikendalikan di bawah terma privasi WhatsApp sendiri, yang tidak kami kawal; kami menyimpan salinan perbualan hanya sebagai rekod kerja.",
            "Laman kami dihoskan di Vercel. E-mel pertanyaan, apabila pemberitahuan e-mel diaktifkan, dihantar melalui Resend. Kedua-dua pembekal memproses data atas arahan kami di bawah terma pemprosesan data standard mereka dan tidak dibenarkan menggunakannya untuk pemasaran mereka sendiri.",
            "Vercel dan Resend ialah perkhidmatan global, jadi sesuatu mesej boleh disimpan pada pelayan di luar Malaysia. Apabila data meninggalkan negara, kami berpandukan peraturan rentas sempadan PDPA: pemindahan itu adalah untuk tujuan anda memberikan data, dan pembekal terikat secara kontrak untuk melindunginya pada standard yang setanding.",
          ],
        },
        {
          heading: "Berapa lama kami simpan",
          paragraphs: [
            "Pertanyaan yang tidak menjadi kerja dipadam dalam tempoh 12 bulan. Rekod kerja — unit yang diservis, alat ganti, bacaan yang diambil dan invois — disimpan tujuh tahun, iaitu tempoh perniagaan Malaysia dijangka menyimpan rekod perakaunan, kemudian dipadam.",
            "Log hos yang merekodkan permintaan ke laman, termasuk alamat IP, disimpan oleh pembekal untuk tempoh keselamatan yang singkat dan tidak digunakan untuk membina profil anda. Kiraan analitik diagregat dan tidak membawa pengecam yang menunjuk kepada seseorang.",
            "Istilah carian yang anda taip dalam carian laman disimpan dalam pelayar anda sendiri, bukan pada pelayan kami. Ia hanya kelihatan kepada anda, dan hilang apabila anda memadamkannya.",
          ],
        },
        {
          heading: "Bagaimana kami melindunginya",
          bullets: [
            "Laman berjalan melalui HTTPS, jadi apa yang anda taip dalam borang disulitkan semasa transit.",
            "Pertanyaan dibaca oleh kakitangan yang memerlukannya, dari peranti yang dilindungi kunci kata laluan atau biometrik.",
            "Kami tidak memuat turun senarai pertanyaan ke telefon peribadi, dan tidak menyimpan hamparan nombor pelanggan di pemacu kongsi.",
            "Jika sesuatu kebocoran pernah menjejaskan data anda, kami akan menghubungi anda dan Pesuruhjaya Perlindungan Data Peribadi dengan apa yang kami tahu dan apa yang telah kami lakukan, bukan menunggu ditanya.",
          ],
        },
        {
          heading: "Hak anda di bawah PDPA",
          bullets: [
            "Bertanya data peribadi apa yang kami simpan tentang anda, dan menerima salinannya",
            "Meminta kami membetulkan apa-apa yang tidak tepat, tidak lengkap atau lapuk",
            "Meminta kami memadamkan data anda, tertakluk kepada kewajipan penyimpanan rekod di atas",
            "Meminta kami mengehadkan cara kami menggunakannya, atau berhenti menggunakannya untuk tujuan tertentu",
            "Menarik balik persetujuan untuk hubungan masa depan pada bila-bila masa — termasuk mesej yang dihantar bertahun-tahun lalu",
            "Membuat aduan kepada Pesuruhjaya Perlindungan Data Peribadi (Jabatan Perlindungan Data Peribadi) jika anda percaya kami mengendalikan data anda dengan buruk",
          ],
        },
        {
          heading: "Cara melaksanakannya",
          paragraphs: [
            `Hantar e-mel ke ${siteConfig.privacyEmail} dengan subjek "Permintaan PDPA" dan kami akan membalas dalam tempoh 21 hari, iaitu tempoh yang ditetapkan oleh Akta Perlindungan Data Peribadi 2010. Beritahu nombor telefon atau alamat e-mel yang anda gunakan, supaya kami dapat mencari rekod yang betul; kami mungkin bertanya satu soalan pengesahan sebelum menyerahkan apa-apa, kerana kami lebih suka melambatkan permintaan daripada menyerahkan data orang lain kepada orang yang salah.`,
            "Tiada bayaran untuk salinan data anda atau untuk pembetulan. Menarik balik persetujuan untuk pemasaran atau mesej susulan adalah serta-merta dan tidak terikat kepada perkhidmatan lain.",
          ],
        },
        {
          heading: "Kenalan anda sendiri",
          paragraphs: [
            "Jika anda memberikan nombor telefon penyewa, ahli keluarga atau rakan sekerja supaya kami boleh mengatur akses, anda sedang menyerahkan data peribadi mereka kepada kami. Pastikan mereka tahu, dan tanya mereka dahulu jika pertanyaan itu mengenai rumah mereka. Kami akan menggunakan nombor itu hanya untuk mengatur satu lawatan tersebut.",
          ],
        },
        {
          heading: "Kanak-kanak",
          paragraphs: [
            "Perkhidmatan kami dijual kepada orang dewasa yang boleh meluluskan kerja dan membayarnya. Kami tidak dengan sengaja mengumpul data daripada sesiapa di bawah 18 tahun. Jika seorang remaja pernah menghantar pertanyaan kepada kami, minta kami memadamkannya dan kami akan buat begitu — tiada soalan melebihi apa yang perlu untuk mencari rekod itu.",
          ],
        },
        {
          heading: "Pemasaran",
          paragraphs: [
            "Kami tidak menjalankan surat berita dan tidak menambah nombor pertanyaan ke senarai pemasaran. Anda akan dihubungi mengenai kerja yang anda tanyakan, dan mengenai apa-apa yang kami persetujui dengan anda — peringatan servis, contohnya. Jika anda lebih suka tidak menerima peringatan itu, beritahu kami dan rekod ditanda; ia tidak menjejaskan waranti atau harga.",
          ],
        },
        {
          heading: "Perubahan pada notis ini",
          paragraphs: [
            "Jika kami mula menggunakan alat baharu yang mengendalikan data peribadi, atau menukar tempoh penyimpanan sesuatu rekod, halaman ini dikemas kini dan tarikh di bahagian atas turut berubah. Notis ini sentiasa menerangkan laman sebagaimana ia pada hari anda membacanya, bukan sebagaimana ia pada hari laman dilancarkan.",
          ],
        },
      ],
    },
    zh: {
      title: "隐私声明（PDPA 2010）",
      description:
        "我们收集什么、为何收集、资料去了哪里、保存多久，以及如何要求删除。写给要读的人看，而不是用来藏在后面的。",
      updated: "最后更新：2026 年 11 月 30 日",
      sections: [
        {
          heading: "我们是谁",
          paragraphs: [
            `ALFAZAL AIR CARE 是一家空调保养与维修公司，位于马来西亚 ${siteConfig.address.locality} 的 ${siteConfig.address.street}。我们依据《2010 年个人资料保护法》（PDPA）以资料使用者的身份处理个人资料。本声明用平常的话说明：您在本网站、在 WhatsApp 上以及在电话里提供的资料，会被怎样处理。`,
            `资料保护相关的询问与请求请寄到 ${siteConfig.privacyEmail} —— 这是一个有人查看的职务邮箱，不是个人邮箱。报价与工程细节则留在 ${siteConfig.email}。`,
          ],
        },
        {
          heading: "我们收集什么",
          paragraphs: [
            "当您提交报价请求或在 WhatsApp 上联系我们时，我们会收到您选择提供的资料：姓名、电话、地区、电邮（如果您给了），以及对空调问题的描述。您传来的照片会与这次询问一起保存，让技师在出发前就知道现场情况。",
            "我们也会统计页面浏览、加载时间与少数按钮点击 —— 打电话、发 WhatsApp、打开报价表、提交或被拒、以及使用批量计算器 —— 通过 Vercel Analytics 与 Speed Insights。这些计数是匿名的：它记录页面、语言和按下哪个按钮，绝不记录您输入的内容。分析代码在离开您的浏览器之前会丢弃任何看起来像电邮或电话号码的内容，所以您的姓名、号码、地址与留言永远不会送到那里。",
            "分析是您的选择。在同意提示条上按「拒绝」，或日后用页脚的「Cookie 设置」关掉，一切立即停止：没有页面浏览，没有事件。网站照常运作。",
            GA_POLICY.zh.privacy,
          ],
        },
        {
          heading: "我们绝不会索要的东西",
          bullets: [
            "您的密码、一次性验证码（OTP），或银行 App 的截图 —— 任何空调工程都不需要这些。",
            "卡号、CVV 或网络银行登录信息。工程测试完成后才付款，方式写在您的报价单上。",
            "身份证号、薪水、地址证明，或任何与我们保养的机器无关的文件。",
            "转账到报价单上未列名的私人账户的订金。",
          ],
        },
        {
          heading: "我们不收集什么",
          paragraphs: [
            "本站没有账户，也没有登录，所以没有密码或个人档案需要保护。我们不购买联络名单，不做广告或再营销画像，也不在其他网站上追踪您。在您按下发送之前，ALFAZAL AIR CARE 的任何人都看不到您在表单里输入的内容。",
          ],
        },
        {
          heading: "为什么收集",
          bullets: [
            "为您准备报价并安排上门",
            "就您提交的询问与您联络 —— 电话、WhatsApp 或电邮",
            "保留保养记录：哪台机器、换了什么、量到什么读数 —— 让保修主张或再次上门都从事实开始",
            "根据实际被使用的页面改进网站",
            "履行会计与税务的记录保存义务",
          ],
        },
        {
          heading: "谁会看到",
          paragraphs: [
            "您的询问只会被需要完成这项工作的技师与员工看到。我们绝不出售、出租或交换您的个人资料，也不会把您的号码交给其他承包商来跟我们比价。",
            "WhatsApp 是 Meta 的服务。在那里发送的消息同时受 WhatsApp 自己的隐私条款约束，那部分我们无法控制；我们保存对话副本，只作为工程记录。",
            "本站托管在 Vercel。启用邮件通知时，询问邮件通过 Resend 投递。两家供应商都按我们的指示、依其标准数据处理条款处理资料，不得用于他们自己的营销。",
            "Vercel 与 Resend 是全球服务，所以一条消息可能存放在马来西亚以外的服务器上。资料出境时，我们依循 PDPA 的跨境规则：传输是为了您提供资料的那个目的，而供应商在合同上有义务以相当的标准保护它。",
          ],
        },
        {
          heading: "保存多久",
          paragraphs: [
            "没有变成工程的询问会在 12 个月内删除。工程记录 —— 保养的机器、更换的零件、量到的读数与发票 —— 保存七年，这是马来西亚企业保存会计记录的常规期限，之后删除。",
            "托管方记录网站请求的日志（含 IP 地址）只保留一段短的安全窗口，不会被用来建立您的画像。分析计数是汇总的，不带有能指向某个人的标识。",
            "您在站内搜索里输入的关键词存在您自己的浏览器里，不在我们的服务器上。只有您看得到，清除后即消失。",
          ],
        },
        {
          heading: "我们如何保护",
          bullets: [
            "网站全程走 HTTPS，您在表单里输入的内容在传输中加密。",
            "询问由需要的员工读取，设备有密码或生物识别锁。",
            "我们不把询问名单下载到私人手机，也不在共享盘上保存客户号码表格。",
            "如果真有泄露影响到您的资料，我们会主动告知您与个人资料保护专员，说明我们知道什么、做了什么，而不是等您来问。",
          ],
        },
        {
          heading: "您在 PDPA 下的权利",
          bullets: [
            "查询我们持有您的哪些个人资料，并取得副本",
            "要求更正任何不准确、不完整或过时的资料",
            "要求删除您的资料（受上述记录保存义务限制）",
            "要求限制我们使用资料的方式，或停止用于某个特定目的",
            "随时撤回对未来联络的同意 —— 包括对多年前那条消息的同意",
            "如果您认为我们处理资料不当，可向个人资料保护专员（Jabatan Perlindungan Data Peribadi）投诉",
          ],
        },
        {
          heading: "如何行使",
          paragraphs: [
            `把邮件寄到 ${siteConfig.privacyEmail}，标题写「PDPA 请求」，我们会在 21 天内回复 —— 这是《2010 年个人资料保护法》规定的期限。请告诉我们您当时用的电话号码或电邮，方便我们找到正确的记录；在交出任何资料前，我们可能会问一个核实问题，因为我们宁愿慢一点，也不愿把别人的资料交给错的人。`,
            "索取副本或要求更正都不收费。撤回营销或跟进消息的同意是即时的，也不与任何其他服务挂钩。",
          ],
        },
        {
          heading: "您提供的他人联络方式",
          paragraphs: [
            "如果您把租户、家人或同事的电话给我们以便安排进出，等于您把他们的个人资料交给了我们。请先让他们知道；如果询问是关于他们的住处，请先问过他们。我们只会用那个号码安排那一次上门。",
          ],
        },
        {
          heading: "未成年人",
          paragraphs: [
            "我们的服务卖给能够批准工程并付款的成年人。我们不会有意收集 18 岁以下人士的资料。如果有年轻人曾向我们发过询问，请让我们删除，我们会照做 —— 除了找到那条记录所需之外，不再多问。",
          ],
        },
        {
          heading: "营销",
          paragraphs: [
            "我们没有电子报，也不会把询问号码加进营销名单。我们联络您，是为了您询问的那项工程，以及双方同意的事项 —— 例如保养提醒。如果您不想收到这类提醒，说一声即可，记录会被标注；这不影响保修，也不影响价格。",
          ],
        },
        {
          heading: "本声明的变更",
          paragraphs: [
            "如果我们开始使用处理个人资料的新工具，或改变某项记录的保存期限，这一页会更新，页首日期随之改变。本声明描述的永远是您阅读当天的网站，而不是网站上线那天的样子。",
          ],
        },
      ],
    },
  },

  terms: {
    en: {
      title: "Terms of service",
      description:
        "The conditions under which we quote, work and warrant — including what is not our trade, what a diagnosis costs, and how a claim is handled. Clear terms protect both sides.",
      updated: "Last updated: 30 November 2026",
      sections: [
        {
          heading: "Who these terms are with",
          paragraphs: [
            `These terms cover every job booked through this website, WhatsApp or the phone with ALFAZAL AIR CARE, ${siteConfig.address.street}, ${siteConfig.address.locality}, Malaysia. Booking a visit, approving a quotation or accepting work on site means you accept them. If a signed quotation says something different, the signed quotation wins for that job.`,
          ],
        },
        {
          heading: "The work we take, and the work we do not",
          paragraphs: [
            "We service, repair and install wall-mounted splits, ceiling cassettes, ceiling-suspended units, floor-standing units and small multi-split systems on single-phase supply, in Kuala Lumpur and Selangor. That scope is the same on every page of this site and does not stretch because a job is large.",
            "Ducted and concealed systems, VRV and VRF systems, chillers and central chilled-water plant, window units, and building works — ceilings, hacking, painting, wiring circuits, structural supports — are outside what we do. We will say so before a visit rather than after one, and we will not quote a figure for work we cannot stand behind.",
          ],
        },
        {
          heading: "Quotations",
          paragraphs: [
            "Quotations given over WhatsApp, the website or the phone are estimates based on the information you provide. The binding figure is the written quotation issued after inspection.",
            "No work begins until you have approved that figure. If we discover additional faults during the work — a cracked drain pan under a clean coil, a capacitor that fails on test — we stop, explain, and issue a revised quotation for your approval. Nothing is added to the bill without a version you have seen.",
            "A quotation is valid for the period printed on it. If no period is printed, ask us to reconfirm before the work is scheduled; parts prices and refrigerant costs do move.",
          ],
        },
        {
          heading: "Pricing and what is not included",
          paragraphs: [
            "Published prices are per unit, per visit, for the unit type and capacity band named on the price page. They assume the unit is reachable with a normal ladder, indoors or on an accessible ledge, and that the drain can be reached without opening a wall.",
            "The price does not include parts, refrigerant beyond what is stated, copper, insulation, drain pipe, trunking, brackets, electrical work by a licensed electrician, ceiling works, or making good after hacking. Each of those is quoted from an approved rate and agreed before it is added.",
            "Where a capacity or unit type has no approved row — a ducted system, a window unit, anything unusual — we say it is quoted after inspection instead of inventing a number on the page.",
          ],
        },
        {
          heading: "Diagnosis and call-out",
          paragraphs: [
            "Fault-finding is charged at RM 120 and is the work you receive when the cause is not obvious: measured pressures, current readings, a written note of what failed. If the repair goes ahead on the same visit, the RM 120 is absorbed into the repair and is not billed twice.",
            "If you decide to think about it, the diagnosis stands as the fee — you keep the finding, and you are free to have the repair done by someone else with that information.",
          ],
        },
        {
          heading: "Access, permits and building rules",
          paragraphs: [
            "You are responsible for access: someone aged 18 or over on site to open the door, move a car if the outdoor unit is behind one, and approve any change. In a managed building or strata property, the approval of the JMB or management office for outdoor unit placement, facade appearance, lift booking and working hours is yours to obtain; we can supply insurance and crew details for the application.",
            `Working hours are Monday to Sunday, 9am to 6pm. Work outside those hours, or in a building that requires a permit, an induction or a spotter, is arranged in advance and may carry an attendance charge, which is stated before booking.`,
          ],
        },
        {
          heading: "Scheduling, cancellation and waiting",
          paragraphs: [
            "Please give at least 24 hours' notice to reschedule. If our technician cannot reach the unit on arrival through no fault of ours — no one home, no lift access, a locked rooftop, a unit still running with no one authorised to switch it off — a call-out charge may apply. It is stated at booking, not invented on the doorstep.",
            "If we are delayed and cannot reach you in time, we will call and offer a new slot. We do not charge for a visit we could not make.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "Payment is due on completion of the work, after testing, in the way stated on your quotation. Parts ordered specially may require a deposit, which is stated clearly before the order is placed.",
            "We do not take card numbers over WhatsApp and we do not send bank details that differ from the ones on the written quotation. If a message asks you to pay a different account, call the published number before transferring anything.",
          ],
        },
        {
          heading: "Workmanship warranty",
          paragraphs: [
            "Our workmanship is warranted in writing for one month from the date of the visit. It covers the quality of our installation or repair — a joint that leaks, a drain that backs up because it was not flushed, a bracket that was not fixed properly.",
            "It does not cover the equipment itself. Manufacturer warranty on the unit stays with you as the buyer, and we will help you with the paperwork. Damage from power surges, water ingress, pests, third-party work, or a unit used outside its rating is not covered by our workmanship warranty.",
            "To claim, send the invoice number and a photograph or short video to the number or email on the invoice. We aim to attend a warranty call within three working days.",
          ],
        },
        {
          heading: "Equipment and parts",
          paragraphs: [
            "Parts are supplied either genuine or OEM-equivalent, and the quotation says which. If only a compatible part is available for an older model, we tell you before fitting it and note it on the invoice, because it affects how long the repair is expected to last.",
            "Parts we remove belong to you unless you ask us to dispose of them. If you want the old compressor, board or pan, say so before the visit and we will leave it with you.",
          ],
        },
        {
          heading: "Your property, our conduct",
          paragraphs: [
            "We lay sheets, contain wash water, and put ceiling tiles and panels back the way we found them. If a tile, panel or fixing is already brittle, we will show you before touching it rather than after it breaks.",
            "We photograph the unit and the works for the job record — before, during and after. Those photographs are used for the quotation, the warranty and internal training. We do not publish a photograph that identifies your home or your business without asking you first.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "We are responsible for damage we cause through negligence during our work, and we carry that responsibility through to putting it right.",
            "We are not responsible for pre-existing faults, structural weaknesses, concealed pipes or wiring we could not see, or failures of equipment we did not install or maintain. We are not liable for indirect losses such as lost rent, lost trading or lost business while a unit is out of service — we will tell you honestly when a repair is likely to take longer than a day so you can plan around it.",
          ],
        },
        {
          heading: "Refusing or stopping work",
          paragraphs: [
            "We may decline or stop a job where the work is outside our trade, where the electrical supply or the mounting is unsafe, where refrigerant would have to be vented to proceed, or where a request would mean doing something we could not warrant afterwards. In that case you pay only for work already done and parts already supplied, and we explain the reason in writing.",
          ],
        },
        {
          heading: "Refrigerant and the environment",
          paragraphs: [
            "Refrigerant is recovered, not released. We leak-test before charging, charge by the PSI actually used, and record the gas type on the invoice so nobody mixes R22, R32 and R410A later. Where a system is old enough that a repair means repeatedly topping up a leaking circuit, we will say that plainly instead of selling a top-up every quarter.",
          ],
        },
        {
          heading: "Complaints and disputes",
          paragraphs: [
            `If something is not right, tell us within 14 days of the visit: ${siteConfig.email} or the published phone number, with the invoice number. We will respond within three working days and, where a return visit is needed, book it. Most complaints are a drain that needs a second flush or a panel that was put back a screw short — things we would rather fix than argue about.`,
            "If a complaint cannot be settled between us, these terms are governed by the laws of Malaysia and any dispute is subject to the jurisdiction of the Malaysian courts. Nothing here removes a right you have under the Consumer Protection Act 1999.",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "These terms are updated when our practice changes — a new payment method, a new warranty period, a change in what we take on. The date at the top of the page changes with them. The version that applies to your job is the one published on the day you booked it.",
          ],
        },
      ],
    },
    ms: {
      title: "Terma perkhidmatan",
      description:
        "Syarat di mana kami menyebut harga, bekerja dan menjamin — termasuk apa yang bukan bidang kami, kos diagnosis, dan cara tuntutan dikendalikan. Terma yang jelas melindungi kedua-dua pihak.",
      updated: "Kemas kini terakhir: 30 November 2026",
      sections: [
        {
          heading: "Dengan siapa terma ini",
          paragraphs: [
            `Terma ini meliputi setiap kerja yang ditempah melalui laman ini, WhatsApp atau telefon dengan ALFAZAL AIR CARE, ${siteConfig.address.street}, ${siteConfig.address.locality}, Malaysia. Menempah lawatan, meluluskan sebut harga atau menerima kerja di tapak bermakna anda menerimanya. Jika sebut harga bertandatangan menyatakan sesuatu yang berbeza, sebut harga itu mengatasi terma ini bagi kerja tersebut.`,
          ],
        },
        {
          heading: "Kerja yang kami ambil, dan yang kami tidak ambil",
          paragraphs: [
            "Kami menservis, membaiki dan memasang split dinding, cassette siling, unit gantung siling, unit berdiri lantai dan sistem multi-split kecil pada bekalan fasa tunggal, di Kuala Lumpur dan Selangor. Skop itu sama di setiap halaman laman ini dan tidak meluas hanya kerana kerja itu besar.",
            "Sistem bersalur dan tersorok, sistem VRV dan VRF, chiller dan loji air sejuk berpusat, unit tingkap, serta kerja bangunan — siling, hacking, mengecat, litar pendawaian, sokongan struktur — di luar bidang kami. Kami akan berkata begitu sebelum lawatan, bukan selepasnya, dan kami tidak akan menyebut angka untuk kerja yang kami tidak dapat pertanggungjawabkan.",
          ],
        },
        {
          heading: "Sebut harga",
          paragraphs: [
            "Sebut harga melalui WhatsApp, laman web atau telefon ialah anggaran berdasarkan maklumat yang anda berikan. Angka yang mengikat ialah sebut harga bertulis yang dikeluarkan selepas pemeriksaan.",
            "Tiada kerja bermula sehingga anda meluluskan angka itu. Jika kami menemui kerosakan tambahan semasa kerja — dulang bocor di bawah gegelung yang bersih, kapasitor yang gagal semasa ujian — kami berhenti, menerangkan, dan mengeluarkan sebut harga yang disemak untuk kelulusan anda. Tiada apa ditambah pada bil tanpa versi yang anda telah lihat.",
            "Sebut harga sah untuk tempoh yang tercetak padanya. Jika tiada tempoh tercetak, minta kami mengesahkannya semula sebelum kerja dijadualkan; harga alat ganti dan kos refrigeran memang berubah.",
          ],
        },
        {
          heading: "Harga dan apa yang tidak termasuk",
          paragraphs: [
            "Harga yang diterbitkan ialah seunit, setiap lawatan, bagi jenis unit dan kelas kapasiti yang dinamakan di halaman harga. Ia menganggap unit boleh dicapai dengan tangga biasa, di dalam rumah atau di birai yang boleh diakses, dan saliran boleh dicapai tanpa membuka dinding.",
            "Harga tidak termasuk alat ganti, refrigeran melebihi apa yang dinyatakan, tembaga, penebat, paip saliran, trunking, braket, kerja elektrik oleh juruelektrik berlesen, kerja siling, atau membaik pulih selepas hacking. Setiap satu disebut harga daripada kadar yang diluluskan dan dipersetujui sebelum ditambah.",
            "Jika sesuatu kapasiti atau jenis unit tiada baris yang diluluskan — sistem bersalur, unit tingkap, apa-apa yang luar biasa — kami nyatakan ia disebut harga selepas pemeriksaan dan bukan mencipta angka di halaman.",
          ],
        },
        {
          heading: "Diagnosis dan panggilan",
          paragraphs: [
            "Mencari punca kerosakan dicaj RM 120 dan itulah kerja yang anda terima apabila puncanya tidak jelas: tekanan yang diukur, bacaan arus, catatan bertulis tentang apa yang gagal. Jika pembaikan diteruskan pada lawatan yang sama, RM 120 diserap ke dalam pembaikan dan tidak dicaj dua kali.",
            "Jika anda memutuskan untuk berfikir dahulu, diagnosis itu kekal sebagai bayaran — penemuan itu milik anda, dan anda bebas mendapatkan pembaikan daripada orang lain dengan maklumat tersebut.",
          ],
        },
        {
          heading: "Akses, permit dan peraturan bangunan",
          paragraphs: [
            "Anda bertanggungjawab untuk akses: seseorang berumur 18 tahun ke atas di tapak untuk membuka pintu, mengalihkan kereta jika unit luar terhalang, dan meluluskan sebarang perubahan. Di bangunan berurus niaga atau hartanah strata, kelulusan JMB atau pejabat pengurusan untuk penempatan unit luar, rupa fasad, tempahan lif dan waktu kerja ialah tanggungjawab anda; kami boleh membekalkan butiran insurans dan krew untuk permohonan itu.",
            `Waktu bekerja ialah Mon–Sun 9am–6pm. Kerja di luar waktu itu, atau di bangunan yang memerlukan permit, induksi atau pemantau, diatur terlebih dahulu dan mungkin dikenakan caj kehadiran, yang dinyatakan sebelum tempahan.`,
          ],
        },
        {
          heading: "Penjadualan, pembatalan dan menunggu",
          paragraphs: [
            "Sila beri notis sekurang-kurangnya 24 jam untuk menjadualkan semula. Jika juruteknik kami tidak dapat mencapai unit semasa tiba bukan kerana kesilapan kami — tiada orang di rumah, tiada akses lif, bumbung berkunci, unit masih berjalan tanpa sesiapa yang diberi kuasa mematikannya — caj panggilan mungkin dikenakan. Ia dinyatakan semasa tempahan, bukan dicipta di muka pintu.",
            "Jika kami lewat dan tidak dapat sampai tepat pada masanya, kami akan menelefon dan menawarkan slot baharu. Kami tidak mengenakan caj untuk lawatan yang kami sendiri tidak dapat hadir.",
          ],
        },
        {
          heading: "Bayaran",
          paragraphs: [
            "Bayaran perlu dijelaskan setelah kerja selesai dan diuji, mengikut cara yang dinyatakan dalam sebut harga. Alat ganti yang ditempah khas mungkin memerlukan deposit, yang dinyatakan dengan jelas sebelum pesanan dibuat.",
            "Kami tidak mengambil nombor kad melalui WhatsApp dan tidak menghantar butiran bank yang berbeza daripada yang ada pada sebut harga bertulis. Jika sesuatu mesej meminta anda membayar ke akaun lain, hubungi nombor yang diterbitkan sebelum memindahkan apa-apa.",
          ],
        },
        {
          heading: "Waranti kerja",
          paragraphs: [
            "Kerja kami dijamin secara bertulis selama satu bulan dari tarikh lawatan. Ia meliputi kualiti pemasangan atau pembaikan kami — sambungan yang bocor, saliran yang tersumbat kerana tidak dibilas, braket yang tidak dipasang dengan betul.",
            "Ia tidak meliputi peralatan itu sendiri. Waranti pengeluar kekal milik anda sebagai pembeli, dan kami akan membantu dengan dokumennya. Kerosakan akibat lonjakan kuasa, kemasukan air, perosak, kerja pihak ketiga, atau unit yang digunakan melebihi kadarnya tidak dilindungi waranti kerja kami.",
            "Untuk menuntut, hantar nombor invois dan gambar atau video pendek ke nombor atau e-mel pada invois. Kami menyasarkan untuk hadir bagi panggilan waranti dalam tiga hari bekerja.",
          ],
        },
        {
          heading: "Peralatan dan alat ganti",
          paragraphs: [
            "Alat ganti dibekalkan sama ada tulen atau setara OEM, dan sebut harga menyatakan yang mana. Jika hanya alat ganti serasi tersedia untuk model lama, kami memberitahu anda sebelum memasangnya dan mencatatnya pada invois, kerana ia mempengaruhi berapa lama pembaikan itu dijangka bertahan.",
            "Alat ganti yang kami buang menjadi milik anda melainkan anda meminta kami melupuskannya. Jika anda mahu kompresor, papan atau dulang lama, beritahu sebelum lawatan dan kami akan tinggalkannya dengan anda.",
          ],
        },
        {
          heading: "Harta anda, tingkah laku kami",
          paragraphs: [
            "Kami menghamparkan cadar, menakung air cucian, dan meletakkan jubin serta panel siling kembali seperti asalnya. Jika sesuatu jubin, panel atau pengikat sudah rapuh, kami akan menunjukkannya kepada anda sebelum menyentuhnya, bukan selepas ia pecah.",
            "Kami mengambil gambar unit dan kerja untuk rekod kerja — sebelum, semasa dan selepas. Gambar itu digunakan untuk sebut harga, waranti dan latihan dalaman. Kami tidak menerbitkan gambar yang mengenal pasti rumah atau perniagaan anda tanpa bertanya dahulu.",
          ],
        },
        {
          heading: "Liabiliti",
          paragraphs: [
            "Kami bertanggungjawab atas kerosakan yang kami sebabkan melalui kecuaian semasa kerja, dan kami memikul tanggungjawab itu sehingga ia diperbaiki.",
            "Kami tidak bertanggungjawab atas kerosakan sedia ada, kelemahan struktur, paip atau pendawaian tersembunyi yang tidak dapat kami lihat, atau kegagalan peralatan yang tidak kami pasang atau selenggara. Kami tidak bertanggungjawab atas kerugian tidak langsung seperti sewa yang hilang, perdagangan yang terhenti atau perniagaan yang terjejas semasa unit tidak beroperasi — kami akan memberitahu dengan jujur apabila sesuatu pembaikan mungkin mengambil masa lebih daripada sehari supaya anda boleh merancang.",
          ],
        },
        {
          heading: "Menolak atau menghentikan kerja",
          paragraphs: [
            "Kami boleh menolak atau menghentikan kerja jika ia di luar bidang kami, jika bekalan elektrik atau pemasangan tidak selamat, jika refrigeran perlu dilepaskan ke udara untuk meneruskan, atau jika permintaan itu bermakna melakukan sesuatu yang kami tidak dapat jamin kemudian. Dalam kes itu anda hanya membayar kerja yang telah dilakukan dan alat ganti yang telah dibekalkan, dan kami menerangkan sebabnya secara bertulis.",
          ],
        },
        {
          heading: "Refrigeran dan alam sekitar",
          paragraphs: [
            "Refrigeran dipulihkan, bukan dilepaskan. Kami menguji kebocoran sebelum mengisi, mengisi mengikut PSI yang benar-benar digunakan, dan mencatat jenis gas pada invois supaya tiada siapa mencampur R22, R32 dan R410A kemudian. Jika sistem itu cukup lama sehingga pembaikan bermakna berulang kali menambah gas pada litar yang bocor, kami akan berkata begitu terus, bukan menjual tambahan gas setiap suku tahun.",
          ],
        },
        {
          heading: "Aduan dan pertikaian",
          paragraphs: [
            `Jika ada yang tidak kena, beritahu kami dalam 14 hari selepas lawatan: ${siteConfig.email} atau nombor telefon yang diterbitkan, dengan nombor invois. Kami akan membalas dalam tiga hari bekerja dan, jika lawatan semula diperlukan, menempahnya. Kebanyakan aduan ialah saliran yang perlu dibilas sekali lagi atau panel yang dipasang kurang satu skru — perkara yang kami lebih suka baiki daripada berbincang panjang.`,
            "Jika aduan tidak dapat diselesaikan antara kami, terma ini ditadbir oleh undang-undang Malaysia dan sebarang pertikaian tertakluk kepada bidang kuasa mahkamah Malaysia. Tiada apa di sini yang menghapuskan hak anda di bawah Akta Perlindungan Pengguna 1999.",
          ],
        },
        {
          heading: "Perubahan pada terma ini",
          paragraphs: [
            "Terma ini dikemas kini apabila amalan kami berubah — kaedah bayaran baharu, tempoh waranti baharu, perubahan pada apa yang kami ambil. Tarikh di bahagian atas halaman turut berubah. Versi yang terpakai untuk kerja anda ialah versi yang diterbitkan pada hari anda menempahnya.",
          ],
        },
      ],
    },
    zh: {
      title: "服务条款",
      description:
        "我们报价、施工与保修的规则 —— 包括哪些不是我们的工种、诊断怎么收费、投诉怎么处理。条款写清楚，双方都受保护。",
      updated: "最后更新：2026 年 11 月 30 日",
      sections: [
        {
          heading: "本条款的对象",
          paragraphs: [
            `本条款适用于通过本网站、WhatsApp 或电话向 ALFAZAL AIR CARE（马来西亚 ${siteConfig.address.locality} ${siteConfig.address.street}）预约的每一项工程。预约上门、批准报价，或在场接受施工，即表示您接受本条款。如果签署的报价单另有约定，就该项工程而言以报价单为准。`,
          ],
        },
        {
          heading: "我们接的活，与不接的活",
          paragraphs: [
            "我们在吉隆坡与雪兰莪保养、维修和安装单相供电的壁挂分体机、天花机、吊顶机、座地机与小型多联机。这个范围在本站每一页都一致，不会因为工程大就自动扩大。",
            "风管机与隐藏式系统、VRV 与 VRF 系统、冷水机与中央冷冻水机房、窗口机，以及建筑工程 —— 吊顶、打墙、油漆、线路、结构支撑 —— 都不在我们的范围内。我们会在上门前说清楚，而不是上门后才说；也不会为自己无法负责的工程报一个数字。",
          ],
        },
        {
          heading: "报价",
          paragraphs: [
            "通过 WhatsApp、网站或电话给的报价，是根据您提供的资料作出的估算。具约束力的数字，是现场查看后开出的书面报价。",
            "在您批准那个数字之前，我们不会开工。如果施工中发现额外故障 —— 干净盘管下方的接水盘裂了、测试时电容失效 —— 我们会停下来、解释，并开一份修订报价请您批准。没有您看过的版本，账单上不会多出任何一项。",
            "报价单上印的有效期为准。若没有印期限，请在排期前让我们重新确认；零件价格与冷媒成本确实会变。",
          ],
        },
        {
          heading: "价格与不包含的部分",
          paragraphs: [
            "公布价格是按台、每次上门，适用于价目页上列明的机型与匹数区间。前提是机器能用普通梯子够到（室内或可到达的机位），排水不拆墙也够得到。",
            "价格不含零件、超出说明的冷媒、铜管、保温、排水管、线槽、支架、持牌电工的电气工程、吊顶工程，以及打墙后的修补。每一项都按核准费率报价，并在加进账单前先谈定。",
            "如果某个匹数或机型没有核准价目行 —— 风管机、窗口机、任何不常见的机器 —— 我们会写明要现场查看后报价，而不在页面上编一个数字。",
          ],
        },
        {
          heading: "诊断与上门",
          paragraphs: [
            "查故障收费 RM 120，这是原因不明显时您得到的实际工作：量压力、量电流、写下哪里坏了。如果同一次上门就做维修，RM 120 并入维修费，不会重复收。",
            "如果您决定先想想，诊断费照收 —— 结论归您，您完全可以拿这份信息去找别人修。",
          ],
        },
        {
          heading: "进出、许可与楼宇规定",
          paragraphs: [
            "进出由您负责：现场要有一位 18 岁以上的成年人开门、在室外机被挡住时挪车、批准任何变更。在有人管理或分层地契的楼里，室外机位置、外观、电梯预约与施工时段需要 JMB 或管理处批准，这份申请由您办理；我们可以提供保险与人员名单等申请材料。",
            "工作时间是周一至周日 9am–6pm。这个时段之外的工程，或需要许可证、安全培训、监护人的楼宇，都要提前安排，可能收取到场费，并在预约前说明。",
          ],
        },
        {
          heading: "排期、取消与等待",
          paragraphs: [
            "改期请至少提前 24 小时通知。如果技师到场后并非因我们的原因无法接触到机器 —— 没人在家、电梯进不去、天台锁着、机器还在运转却没人有权关掉 —— 可能收取上门费。这项费用在预约时说明，不在门口临时发明。",
            "如果是我们延误、无法按时到达，我们会打电话并另约时间；我们自己到不了的这一次不收费。",
          ],
        },
        {
          heading: "付款",
          paragraphs: [
            "工程完成并测试后付款，方式以报价单所写为准。特别订购的零件可能需要订金，订货前会说清楚。",
            "我们不会在 WhatsApp 上收卡号，也不会发出与书面报价单不同的银行资料。如果某条消息要您付到另一个账户，请先打公布的电话核实。",
          ],
        },
        {
          heading: "施工保修",
          paragraphs: [
            "我们的施工自上门当日起有一份书面保修，为期一个月。它保的是施工与维修质量 —— 接头渗漏、没冲洗导致的排水倒灌、没装牢的支架。",
            "它不保机器本身。机器的原厂保修归您，我们帮您处理文件。电压浪涌、进水、虫害、第三方施工，或超范围使用造成的损坏，不在施工保修内。",
            "要主张保修，请把发票号码与一张照片或短视频发到发票上的号码或邮箱。我们以三个工作日内上门为目标。",
          ],
        },
        {
          heading: "设备与零件",
          paragraphs: [
            "零件可能是原厂件，也可能是同规格替代件，报价单会写明是哪种。老机型只能拿到兼容件时，我们会在装之前告诉您，并写在发票上，因为这影响这次维修能撑多久。",
            "拆下来的零件归您，除非您让我们处理掉。想要旧压缩机、电板或接水盘，请在施工前说一声，我们会留给您。",
          ],
        },
        {
          heading: "您的财产，我们的做法",
          paragraphs: [
            "我们铺防护垫、把清洗用水接住、把吊顶板与面板按原样装回。如果某块板或固定件本来就脆，我们会在碰它之前指给您看，而不是等它裂了才说。",
            "我们会为工程记录拍下机器与施工现场 —— 施工前、中、后。这些照片用于报价、保修与内部培训；未经询问，我们不会公开任何能认出您住宅或店面的照片。",
          ],
        },
        {
          heading: "责任",
          paragraphs: [
            "因我们施工疏忽造成的损坏，由我们负责，并且负责修好。",
            "既有故障、结构弱点、我们看不到的暗管暗线，以及不是我们安装或保养的设备故障，不在我们责任内。因机器停用造成的间接损失（例如租金、营业或生意损失），我们也不承担 —— 但如果某项维修可能超过一天，我们会如实告诉您，方便您安排。",
          ],
        },
        {
          heading: "拒绝或中止施工",
          paragraphs: [
            "如果工程超出我们的工种、供电或安装不安全、继续施工就必须排放冷媒，或者某项要求会让我们事后无法负责，我们可以拒绝或中止。这种情况下，您只需支付已完成的工作与已供的零件，我们会书面说明原因。",
          ],
        },
        {
          heading: "冷媒与环境",
          paragraphs: [
            "冷媒是回收，不是排放。加注前先查漏，按实际使用的 PSI 计费，并把雪种型号写在发票上，避免日后有人把 R22、R32、R410A 混在一起。如果系统老到「维修」等于反复给一个漏的回路加气，我们会直说，而不是每季度卖您一次加气。",
          ],
        },
        {
          heading: "投诉与争议",
          paragraphs: [
            `如果哪里不对，请在 14 天内告诉我们：${siteConfig.email} 或公布的电话，附上发票号码。我们会在三个工作日内回复；需要回访就安排回访。多数投诉是排水要再冲一次，或面板少装了一颗螺丝 —— 这类事我们宁愿去修，也不想争。`,
            "如果投诉在我们之间无法解决，本条款受马来西亚法律管辖，任何争议提交马来西亚法院管辖。本条款不剥夺您在《1999 年消费者保护法》下的任何权利。",
          ],
        },
        {
          heading: "条款的变更",
          paragraphs: [
            "当我们的做法改变 —— 新的付款方式、新的保修期、承接范围的调整 —— 本条款会更新，页首日期随之改变。适用于您那项工程的，是您预约当天公布的版本。",
          ],
        },
      ],
    },
  },

  cookies: {
    en: {
      title: "Cookie policy",
      description:
        "Two browser storage keys, one optional analytics tool, and nothing that follows you around the internet. Here is the whole list.",
      updated: "Last updated: 30 November 2026",
      sections: [
        {
          heading: "What a cookie is, and what this site actually stores",
          paragraphs: [
            "A cookie is a small file a website asks your browser to keep, so the site can remember something on the next page. Browser storage does the same job without sending anything back on every request. This site uses browser storage for two small things, and one of them exists only because you typed in the search box.",
            "There is no login, no basket, no advertising pixel and no third-party tag manager. If you block everything below, the site still works — you will simply be asked about analytics again on your next visit, and your recent searches will not be remembered.",
          ],
        },
        {
          heading: "The two keys we set",
          bullets: [
            "afc-analytics-consent — remembers whether you pressed Accept or Decline on the consent strip, so we do not ask on every page. It holds one word, granted or denied, and no identifier. It stays until you clear your browser storage or change your choice.",
            "alfazal:search-history — your last five site-search terms, kept in your own browser so the search box can show them again. It never leaves your device, is not sent to our server, and disappears if you clear the search history or your browser data.",
          ],
        },
        {
          heading: "Analytics: counted, not identified",
          paragraphs: [
            "Vercel Analytics and Speed Insights count page views, load times and a handful of button presses — call, WhatsApp, opening the quote form, submitting it, and use of the bulk and mixed-fleet calculators. They set no cookies. They do record the page, the language and the approximate region of the request, which is why we treat them as optional rather than strictly necessary.",
            "The code removes anything that looks like an email address or a phone number before an event is sent, so what you type into a form never becomes a statistic. The counts are aggregated: nobody can pull up a list of visitors and see you in it.",
            GA_POLICY.en.cookie,
          ],
        },
        {
          heading: "Your choice",
          paragraphs: [
            "You can accept or decline analytics on the consent strip. Declining stops the analytics scripts; the site continues to work normally, including the quote form and the calculators.",
            "You can change your choice at any time using the Cookie settings link in the footer. Pressing it re-opens the strip wherever you are on the site, and the new answer takes effect without a reload.",
            "If you keep browsing without choosing, the site treats that as permission to count anonymously — that is what the strip says. If you would rather it did not, press Decline; it is one tap and it is remembered.",
          ],
        },
        {
          heading: "What we deliberately do not do",
          bullets: [
            "No advertising, retargeting, social or affiliate cookies.",
            "No Facebook pixel, TikTok pixel, Google Ads tag or remarketing audience.",
            "No embedded video player, map or chat widget that would set its own cookies — WhatsApp links are plain links that open the app or the web client.",
            "No cross-site tracking, fingerprinting or selling of visitor data.",
          ],
        },
        {
          heading: "Links to other services",
          paragraphs: [
            "When you tap a WhatsApp link, you leave this site and Meta's own terms apply, including any cookies WhatsApp or the WhatsApp web client sets. The same is true of Google Maps if you follow a map link from a contact page. We do not control those services and cannot read their cookies.",
          ],
        },
        {
          heading: "Managing cookies in your browser",
          paragraphs: [
            "Every modern browser lets you block or delete cookies and site data, and most let you do it for one site rather than all of them. Because this site stores so little, blocking it will not stop you browsing, searching, using the calculators or submitting a quotation request.",
            "Clearing site data resets both keys: the consent strip will appear again, and your recent searches will be gone. That is the intended behaviour, not a fault.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "If we add a tool that stores something in your browser, it gets listed here before it is switched on, with its name and its lifetime. The date at the top of the page changes whenever the list does.",
          ],
        },
      ],
    },
    ms: {
      title: "Dasar kuki",
      description:
        "Dua kunci storan pelayar, satu alat analitik pilihan, dan tiada apa yang mengekori anda di seluruh internet. Inilah senarai penuhnya.",
      updated: "Kemas kini terakhir: 30 November 2026",
      sections: [
        {
          heading: "Apa itu kuki, dan apa yang laman ini sebenarnya simpan",
          paragraphs: [
            "Kuki ialah fail kecil yang diminta oleh laman web supaya pelayar menyimpannya, supaya laman boleh mengingati sesuatu pada halaman seterusnya. Storan pelayar melakukan kerja yang sama tanpa menghantar apa-apa balik pada setiap permintaan. Laman ini menggunakan storan pelayar untuk dua perkara kecil, dan satu daripadanya wujud hanya kerana anda menaip dalam kotak carian.",
            "Tiada log masuk, tiada bakul, tiada piksel pengiklanan dan tiada pengurus tag pihak ketiga. Jika anda menyekat semua yang di bawah, laman tetap berfungsi — anda hanya akan ditanya tentang analitik sekali lagi pada lawatan berikutnya, dan carian terkini anda tidak akan diingati.",
          ],
        },
        {
          heading: "Dua kunci yang kami tetapkan",
          bullets: [
            "afc-analytics-consent — mengingati sama ada anda menekan Terima atau Tolak pada jalur persetujuan, supaya kami tidak bertanya pada setiap halaman. Ia menyimpan satu perkataan, granted atau denied, dan tiada pengecam. Ia kekal sehingga anda memadam storan pelayar atau menukar pilihan.",
            "alfazal:search-history — lima istilah carian terakhir anda, disimpan dalam pelayar anda sendiri supaya kotak carian boleh menunjukkannya semula. Ia tidak pernah meninggalkan peranti anda, tidak dihantar ke pelayan kami, dan hilang jika anda memadam sejarah carian atau data pelayar.",
          ],
        },
        {
          heading: "Analitik: dikira, bukan dikenal pasti",
          paragraphs: [
            "Vercel Analytics dan Speed Insights mengira lawatan halaman, masa muat dan beberapa ketikan butang — panggilan, WhatsApp, pembukaan borang sebut harga, penghantarannya, dan penggunaan kalkulator pukal serta armada bercampur. Ia tidak menetapkan kuki. Ia merekodkan halaman, bahasa dan anggaran wilayah permintaan, dan itulah sebabnya kami menganggapnya pilihan dan bukan perlu secara ketat.",
            "Kod membuang apa-apa yang kelihatan seperti alamat e-mel atau nombor telefon sebelum peristiwa dihantar, jadi apa yang anda taip dalam borang tidak pernah menjadi statistik. Kiraan itu diagregat: tiada siapa boleh mengeluarkan senarai pelawat dan melihat anda di dalamnya.",
            GA_POLICY.ms.cookie,
          ],
        },
        {
          heading: "Pilihan anda",
          paragraphs: [
            "Anda boleh menerima atau menolak analitik pada jalur persetujuan. Menolak menghentikan skrip analitik; laman terus berfungsi seperti biasa, termasuk borang sebut harga dan kalkulator.",
            "Anda boleh menukar pilihan anda pada bila-bila masa melalui pautan Tetapan Kuki di pengaki. Menekannya membuka semula jalur itu di mana-mana halaman, dan jawapan baharu berkuat kuasa tanpa memuat semula.",
            "Jika anda terus melayari tanpa memilih, laman menganggapnya sebagai kebenaran untuk mengira secara tanpa nama — itulah yang tertulis pada jalur itu. Jika anda lebih suka tidak, tekan Tolak; satu ketikan dan ia diingati.",
          ],
        },
        {
          heading: "Apa yang kami sengaja tidak buat",
          bullets: [
            "Tiada kuki pengiklanan, penyasaran semula, sosial atau affliasi.",
            "Tiada piksel Facebook, piksel TikTok, tag Google Ads atau audiens pemasaran semula.",
            "Tiada pemain video, peta atau widget sembang tertanam yang akan menetapkan kukinya sendiri — pautan WhatsApp ialah pautan biasa yang membuka aplikasi atau klien web.",
            "Tiada penjejakan merentas laman, pengecaman cap jari atau penjualan data pelawat.",
          ],
        },
        {
          heading: "Pautan ke perkhidmatan lain",
          paragraphs: [
            "Apabila anda menekan pautan WhatsApp, anda meninggalkan laman ini dan terma Meta terpakai, termasuk kuki yang ditetapkan oleh WhatsApp atau klien web WhatsApp. Perkara sama berlaku untuk Google Maps jika anda mengikuti pautan peta dari halaman hubungi. Kami tidak mengawal perkhidmatan itu dan tidak dapat membaca kukinya.",
          ],
        },
        {
          heading: "Menguruskan kuki dalam pelayar anda",
          paragraphs: [
            "Setiap pelayar moden membolehkan anda menyekat atau memadam kuki dan data laman, dan kebanyakannya membenarkan anda melakukannya untuk satu laman sahaja. Kerana laman ini menyimpan sangat sedikit, menyekatnya tidak menghalang anda melayari, mencari, menggunakan kalkulator atau menghantar permintaan sebut harga.",
            "Memadam data laman menetapkan semula kedua-dua kunci: jalur persetujuan akan muncul semula, dan carian terkini anda akan hilang. Itu memang tingkah laku yang dirancang, bukan kerosakan.",
          ],
        },
        {
          heading: "Perubahan pada dasar ini",
          paragraphs: [
            "Jika kami menambah alat yang menyimpan sesuatu dalam pelayar anda, ia disenaraikan di sini sebelum diaktifkan, bersama nama dan tempoh hayatnya. Tarikh di bahagian atas halaman berubah apabila senarai itu berubah.",
          ],
        },
      ],
    },
    zh: {
      title: "Cookie 政策",
      description:
        "浏览器里两个存储键、一个可选的分析工具，没有任何会跟着您跑遍全网的东西。完整清单在这里。",
      updated: "最后更新：2026 年 11 月 30 日",
      sections: [
        {
          heading: "Cookie 是什么，本站实际存了什么",
          paragraphs: [
            "Cookie 是网站请浏览器保存的一小段文件，让网站在下一页还记得某件事。浏览器存储做的是同一件事，只是不会在每次请求时把东西送回服务器。本站用浏览器存储做两件小事，其中一件只有在您用过搜索框之后才存在。",
            "没有登录、没有购物车、没有广告像素，也没有第三方标签管理器。即使您把下面全部封掉，网站照样能用 —— 只是下次访问会再问一次分析的事，最近的搜索也不会被记住。",
          ],
        },
        {
          heading: "我们设置的两个键",
          bullets: [
            "afc-analytics-consent —— 记住您在同意提示条上按了「接受」还是「拒绝」，免得每页都问。里面只有一个词：granted 或 denied，没有任何标识。它会一直留着，直到您清除浏览器数据或改变选择。",
            "alfazal:search-history —— 您最近五条站内搜索词，存在您自己的浏览器里，让搜索框能再显示出来。它从不离开您的设备，也不会送到我们的服务器；清除搜索历史或浏览器数据后即消失。",
          ],
        },
        {
          heading: "分析：只计数，不认人",
          paragraphs: [
            "Vercel Analytics 与 Speed Insights 统计页面浏览、加载时间和少数按钮点击 —— 打电话、WhatsApp、打开报价表、提交报价，以及使用批量与混合机型计算器。它们不设置 Cookie。它们会记录页面、语言和请求的大致地区，所以我们把它当作可选项，而不是必要项。",
            "事件发出前，代码会丢掉任何看起来像邮箱或电话号码的内容，所以您在表单里输入的东西永远不会变成统计数据。计数是汇总的：没有人能拉出一份访客名单，在里面找到您。",
            GA_POLICY.zh.cookie,
          ],
        },
        {
          heading: "您的选择",
          paragraphs: [
            "您可以在同意提示条上接受或拒绝分析。拒绝会停止分析脚本；网站照常运作，包括报价表与计算器。",
            "您随时可以用页脚的「Cookie 设置」更改选择。按下它会就地重新打开提示条，新的选择无需刷新即可生效。",
            "如果一直浏览不作选择，本站视为同意匿名计数 —— 提示条上写的就是这个意思。如果您不希望如此，按「拒绝」，一次点击，之后会记住。",
          ],
        },
        {
          heading: "我们刻意不做的事",
          bullets: [
            "没有广告、再营销、社交或联盟 Cookie。",
            "没有 Facebook 像素、TikTok 像素、Google Ads 标签或再营销受众。",
            "没有内嵌视频、地图或聊天组件去设置它自己的 Cookie —— WhatsApp 链接就是普通链接，打开 App 或网页版。",
            "没有跨站追踪、浏览器指纹，也不出售访客数据。",
          ],
        },
        {
          heading: "指向其他服务的链接",
          paragraphs: [
            "点开 WhatsApp 链接，您就离开了本站，适用 Meta 自己的条款，包括 WhatsApp 或 WhatsApp 网页版设置的 Cookie。从联系页点开地图链接去 Google Maps 也一样。那些服务我们无法控制，也读不到它们的 Cookie。",
          ],
        },
        {
          heading: "在浏览器里管理 Cookie",
          paragraphs: [
            "所有现代浏览器都能封锁或删除 Cookie 与网站数据，多数还能只针对某一个网站设置。由于本站存得极少，封锁它不会影响您浏览、搜索、使用计算器或提交报价请求。",
            "清除网站数据会把两个键都重置：同意提示条会再出现，最近的搜索也会消失。这是预期行为，不是故障。",
          ],
        },
        {
          heading: "本政策的变更",
          paragraphs: [
            "如果我们新增了会在您浏览器里存东西的工具，它会在启用之前先列在这里，带上名称与保存期限。清单一变，页首日期就跟着变。",
          ],
        },
      ],
    },
  },
};
