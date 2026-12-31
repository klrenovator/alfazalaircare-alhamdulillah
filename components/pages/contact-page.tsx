import { Check, Clock, ExternalLink, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { QuoteForm } from "@/components/quote-form";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { getFaqSchema } from "@/lib/structured-data";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { SeeAlso } from "@/components/seo/see-also";
import { SameDayBlock } from "@/components/sections/same-day-block";
import { hubLinks } from "@/lib/seo/related";
import { Button } from "@/components/ui/button";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import {
  addressLine,
  mailtoLink,
  mapsLink,
  publishedPhone,
  siteConfig,
  telLink,
  whatsappLink,
} from "@/lib/site";

const copy = {
  en: {
    eyebrow: "Contact",
    title: "Tell us what is wrong — we will tell you what it takes",
    description:
      "Send us the area, the number of units and a photo if you have one — that is usually all we need to price the job. Use the form below, or email us.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Messages are answered during working hours, Mon–Sat 9am–7pm.",
    callTitle: "Call",
    callBody: "Speak to us directly during opening hours.",
    emailTitle: "Email",
    emailBody: "For maintenance contracts, quotations and documentation.",
    addressTitle: "Address",
    addressNote: "Visits are booked ahead — message us before dropping by.",
    addressCta: "Open in Google Maps",
    googleTitle: "Google listing",
    googleBody:
      "Our Google Business Profile is the listing the number above is verified against — photos, hours and directions, plus a place to leave a review after the visit.",
    googleCta: "Open on Google",
    hoursTitle: "Hours",
    hoursBody: "Monday to Saturday, 9am – 7pm. Messages sent later are answered the next working morning.",
    areaTitle: "Coverage",
    areaBody: "Kuala Lumpur and Selangor. Coverage confirmed at booking.",
    sendTitle: "What to put in the message",
    send: [
      "The postcode and the building name — that is what decides which technician's day you land in.",
      "How many units, and whether they are wall-mounted or cassette.",
      "Whether you want a normal service, a chemical wash, an installation, or a repair.",
      "A photo of the indoor unit's label if you have one: capacity and model are printed on it, and both affect the price.",
      "How long the symptom has been there — a week of weak cooling reads differently from six months.",
    ],
    nextTitle: "What happens after you send it",
    next: [
      "We confirm coverage, availability and the technician assigned, in writing and in your language.",
      "You get a starting figure before the visit, and the final figure in writing before any work begins.",
      "The job is signed off against measured readings, and the one-month workmanship warranty is stated on the same sheet.",
    ],
    faqTitle: "Questions we are asked before a booking",
    faqs: [
      { question: "Do you charge to come out and quote?", answer: "No. Within Kuala Lumpur and Selangor, travel time and access are inside the quotation — there is no separate call-out charge. The figure you are quoted before the visit is the figure on the invoice unless you agree to something extra in writing." },
      { question: "How soon can you come?", answer: "Enquiries are answered during working hours, Monday to Saturday, 9am to 7pm, and coverage is confirmed when you book rather than promised in advance. A message sent after seven in the evening is answered the next working morning, so the earliest slot you can be offered is the next working day." },
      { question: "Can I send photos instead of a description?", answer: "Yes, and it usually shortens the conversation. A photo of the indoor unit's label gives capacity and model; a photo of the outdoor unit shows whether the pipe run and clearance are workable. What a photo cannot show is access to a finished ceiling or a fault that only appears under load, which is why those jobs are quoted after a look." },
      { question: "Do you work on weekends?", answer: "Saturday is a working day, 9am to 7pm. Sunday is not, and messages sent on Sunday are answered on Monday morning. If a unit is tripping or dripping into a ceiling, say so in the message — that is what moves a booking forward." },
    ],
    closingNote: "One thing worth saying plainly: we cover Kuala Lumpur and Selangor, we work Monday to Saturday, and we quote in writing before a tool comes out of the van. If your building is outside that, the honest answer is no rather than a maybe — and if the job is one we cannot do well, we will name somebody who can.",
    formTitle: "Request a quotation",
    formBody:
      "Fill this in and we will reply with availability and a starting price. The final figure is confirmed on site, in writing, before any work begins.",
    formNote: "Prefer to talk? Leave your number in the form and note a good time to call.",
  },
  ms: {
    eyebrow: "Hubungi",
    title: "Beritahu kami masalahnya — kami beritahu apa yang diperlukan",
    description:
      "Hantar kawasan anda, bilangan unit dan gambar jika ada — biasanya itu sahaja yang kami perlukan untuk memberi harga. Gunakan borang di bawah, atau e-mel kami.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Mesej dibalas pada waktu bekerja, Isnin–Sabtu 9 pagi–7 malam.",
    callTitle: "Hubungi",
    callBody: "Bercakap dengan kami terus pada waktu operasi.",
    emailTitle: "E-mel",
    emailBody: "Untuk kontrak penyelenggaraan, sebut harga dan dokumentasi.",
    addressTitle: "Alamat",
    addressNote: "Lawatan ditempah lebih awal — hubungi kami sebelum datang.",
    addressCta: "Buka dalam Google Maps",
    googleTitle: "Perniagaan di Google",
    googleBody:
      "Profil Google Business kami ialah penyenaraian yang mengesahkan nombor di atas — gambar, waktu operasi dan arah, serta tempat untuk meninggalkan ulasan selepas lawatan.",
    googleCta: "Buka di Google",
    hoursTitle: "Waktu",
    hoursBody: "Isnin hingga Sabtu, 9 pagi – 7 malam. Mesej selepas itu dijawab pagi bekerja berikutnya.",
    areaTitle: "Liputan",
    areaBody: "Kuala Lumpur dan Selangor. Liputan disahkan semasa tempahan.",
    sendTitle: "Apa yang perlu ada dalam mesej",
    send: [
      "Poskod dan nama bangunan — itulah yang menentukan hari juruteknik mana anda masuk.",
      "Berapa unit, dan sama ada unit dinding atau cassette.",
      "Sama ada anda mahu servis biasa, cuci kimia, pemasangan, atau pembaikan.",
      "Gambar label unit dalam jika ada: kapasiti dan model tercetak di situ, dan kedua-duanya mempengaruhi harga.",
      "Berapa lama gejala itu ada — seminggu pendinginan lemah berbeza bacaan daripada enam bulan.",
    ],
    nextTitle: "Apa yang berlaku selepas anda hantar",
    next: [
      "Kami sahkan liputan, ketersediaan dan juruteknik yang ditugaskan, secara bertulis dan dalam bahasa anda.",
      "Anda dapat angka permulaan sebelum lawatan, dan angka muktamad secara bertulis sebelum sebarang kerja bermula.",
      "Kerja ditutup berdasarkan bacaan yang diukur, dan jaminan kerja sebulan dinyatakan pada helaian yang sama.",
    ],
    faqTitle: "Soalan yang biasa ditanya sebelum tempahan",
    faqs: [
      { question: "Adakah anda mengenakan bayaran untuk datang menilai?", answer: "Tidak. Dalam Kuala Lumpur dan Selangor, masa perjalanan dan akses termasuk dalam sebut harga — tiada caj panggilan berasingan. Angka yang disebut sebelum lawatan ialah angka pada invois melainkan anda bersetuju dengan tambahan secara bertulis." },
      { question: "Berapa cepat anda boleh datang?", answer: "Pertanyaan dijawab pada waktu bekerja, Isnin hingga Sabtu, 9 pagi hingga 7 malam, dan liputan disahkan semasa anda menempah, bukan dijanjikan lebih awal. Mesej selepas pukul tujuh malam dijawab pagi bekerja berikutnya, jadi slot paling awal yang boleh ditawarkan ialah hari bekerja seterusnya." },
      { question: "Bolehkah saya hantar gambar sahaja tanpa penerangan?", answer: "Boleh, dan ia selalunya memendekkan perbualan. Gambar label unit dalam memberi kapasiti dan model; gambar unit luar menunjukkan sama ada laluan paip dan ruangnya boleh dikerjakan. Yang tidak dapat ditunjukkan gambar ialah akses ke siling yang sudah siap atau kerosakan yang hanya muncul di bawah beban — sebab itu kerja begitu disebut harga selepas ditinjau." },
      { question: "Adakah anda bekerja pada hujung minggu?", answer: "Sabtu ialah hari bekerja, 9 pagi hingga 7 malam. Ahad tidak, dan mesej pada Ahad dijawab pagi Isnin. Jika unit trip atau menitis ke siling, nyatakan dalam mesej — itulah yang menggerakkan tempahan ke hadapan." },
    ],
    closingNote: "Satu perkara yang elok dinyatakan terus: kami meliputi Kuala Lumpur dan Selangor, kami bekerja Isnin hingga Sabtu, dan kami menyebut harga secara bertulis sebelum alat keluar dari van. Jika bangunan anda di luar kawasan itu, jawapan jujurnya ialah tidak dan bukan mungkin — dan jika kerja itu bukan yang kami boleh buat dengan baik, kami akan namakan orang yang boleh.",
    formTitle: "Minta sebut harga",
    formBody:
      "Isi borang ini dan kami akan membalas dengan ketersediaan dan harga permulaan. Angka akhir disahkan di lokasi, secara bertulis, sebelum apa-apa kerja bermula.",
    formNote: "Lebih suka bercakap? Masukkan nombor anda dalam borang dan nyatakan waktu yang sesuai untuk dihubungi.",
  },
  zh: {
    eyebrow: "联系我们",
    title: "告诉我们哪里出问题 —— 我们告诉您该怎么处理",
    description:
      "把地区、机器数量，以及若有照片一并发来 —— 通常这样就够我们给您报价。请使用下方表单，或电邮我们。",
    whatsappTitle: "WhatsApp",
    whatsappBody: "工作时间（周一至周六 上午9点–晚上7点）内回复。",
    callTitle: "致电",
    callBody: "营业时间内可直接通话。",
    emailTitle: "电邮",
    emailBody: "适用于保养合约、报价与文件往来。",
    addressTitle: "地址",
    addressNote: "上门服务需提前预约 —— 到访前请先联络我们。",
    addressCta: "在 Google 地图打开",
    googleTitle: "Google 商家资料",
    googleBody:
      "上面的电话号码以我们的 Google 商家资料为准——照片、营业时间和路线都在这里，服务结束后也可以留下评价。",
    googleCta: "在 Google 打开",
    hoursTitle: "营业时间",
    hoursBody: "周一至周六 上午9点 – 晚上7点。之后发来的信息，会在下一个工作日上午回复。",
    areaTitle: "服务范围",
    areaBody: "吉隆坡与雪兰莪。预约时确认覆盖。",
    sendTitle: "信息里请写上这些",
    send: [
      "邮区编号和楼名 —— 这决定您落在哪位技师当天的路线里。",
      "几台机器，壁挂还是卡式。",
      "这次要普通保养、化学清洗、安装，还是维修。",
      "如果方便，拍一张室内机铭牌：冷量和型号都印在上面，两样都影响价格。",
      "这个症状多久了 —— 一周的冷气弱，和半年的冷气弱，读法不一样。",
    ],
    nextTitle: "发出之后会发生什么",
    next: [
      "我们会书面确认覆盖、可预约时段和指派的技师，用您的语言。",
      "上门前先给您一个起价，开工前再给书面确认的最终数字。",
      "收工按实测读数签字，一个月的手工保修印在同一张纸上。",
    ],
    faqTitle: "预约之前常被问到的问题",
    faqs: [
      { question: "上门看现场报价要收费吗？", answer: "不收费。在吉隆坡与雪兰莪范围内，车程和进出场都含在报价里 —— 不另收上门费。上门前报给您的数字，就是发票上的数字，除非您书面同意追加。" },
      { question: "最快什么时候能来？", answer: "询问在工作时间内回复：周一至周六，上午九点到晚上七点；覆盖是预约时才确认，不会提前承诺。晚上七点后发的消息，下一个工作日上午回复，所以最早能给的时段是下一个工作日。" },
      { question: "只发照片、不写描述可以吗？", answer: "可以，而且通常能省掉一半对话。室内机铭牌的照片给出冷量和型号；室外机的照片能看出管路与前方空间做不做得来。照片看不出来的是做好天花后怎么进场，以及只在带负荷时才出现的故障 —— 这类工程要先看现场再报价。" },
      { question: "周末做不做？", answer: "周六上班，上午九点到晚上七点；周日不做，周日发的消息周一上午回。如果机器跳电或往天花板滴水，请在消息里说明 —— 这类情况最能把预约往前排。" },
    ],
    closingNote: "有一句直说：我们覆盖吉隆坡与雪兰莪，周一至周六工作，工具出车之前一定先给书面报价。您的楼在这范围之外，答案就是不做，而不是「也许」；这单我们做不好，我们会说出做得好的人。",
    formTitle: "索取报价",
    formBody:
      "填写以下表单，我们会回复可预约时段与起价。最终金额会在现场、动工前以书面确认。",
    formNote: "想直接谈？在表单留下号码，并注明方便通话的时间。",
  },
};

export function ContactPage({
  locale,
  defaultService,
}: {
  locale: Locale;
  defaultService?: string;
}) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <>
      <JsonLd id="contact-faq-schema" data={getFaqSchema(c.faqs, href(locale, "contact"))} />
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.contact },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
          {/* Contact channels */}
          <div className="space-y-2.5">
            {/* Phone and WhatsApp cards appear only once the owner confirms the number. */}
            {publishedPhone && (
              <>
            <a
              href={whatsappLink(t.whatsapp.general, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-2xl border border-[#1faa53]/25 bg-[#1faa53]/[0.06] p-4 transition hover:border-[#1faa53]/45 hover:bg-[#1faa53]/[0.1]"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1faa53] text-white">
                <WhatsAppIcon className="size-5" />
              </span>
              <span>
                <span className="block font-display text-[14.5px] font-bold text-ink-950">
                  {c.whatsappTitle}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                  {c.whatsappBody}
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-[#128c43]">
                  {publishedPhone}
                </span>
              </span>
            </a>

            <a
              href={telLink(locale)}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-white p-4 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Phone aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block font-display text-[14.5px] font-bold text-ink-950">
                  {c.callTitle}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                  {c.callBody}
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-brand-700">
                  {publishedPhone}
                </span>
              </span>
            </a>
              </>
            )}

            <a
              href={mailtoLink(t.email.general, t.email.body)}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-white p-4 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Mail aria-hidden className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[14.5px] font-bold text-ink-950">
                  {c.emailTitle}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-600">
                  {c.emailBody}
                </span>
                <span className="mt-1 block break-all text-[13px] font-semibold text-brand-700">
                  {siteConfig.email}
                </span>
              </span>
            </a>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 transition hover:border-brand-200 sm:col-span-2 lg:col-span-1"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <MapPin aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">{c.addressTitle}</span>
                  <span className="mt-0.5 block text-[13px] font-semibold leading-relaxed text-ink-900">
                    {addressLine(locale)}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.addressNote}
                  </span>
                  <span className="mt-1 block text-[12px] font-semibold text-brand-700 group-hover:underline">
                    {c.addressCta} →
                  </span>
                </span>
              </a>

              <a
                href={siteConfig.googleBusiness.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 transition hover:border-brand-200 sm:col-span-2 lg:col-span-1"
              >
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <ExternalLink aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">{c.googleTitle}</span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.googleBody}
                  </span>
                  <span className="mt-1 block text-[12px] font-semibold text-brand-700 group-hover:underline">
                    {c.googleCta} →
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <Clock aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">
                    {c.hoursTitle}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.hoursBody}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-600 ring-1 ring-border">
                  <MapPin aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-ink-900">
                    {c.areaTitle}
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-600">
                    {c.areaBody}
                  </span>
                </span>
              </div>
            </div>

            {/* Who you are calling, before the form asks for a number. */}
            <SeeAlso
              locale={locale}
              className="mt-6"
              links={[
                ...hubLinks(locale, ["about", "faq", "services", "areas"]),
                {
                  href: href(locale, "nearMe"),
                  label:
                    locale === "zh"
                      ? "我们在您附近吗？"
                      : locale === "ms"
                        ? "Adakah kami berdekatan anda?"
                        : "Do we reach your area?",
                },
              ]}
            />
          </div>

          {/* Form */}
          <div id="quote" className="scroll-mt-24 rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-7">
            <SectionHeading
              align="left"
              as="h2"
              title={c.formTitle}
              description={c.formBody}
            />
            <div className="mt-5">
              <QuoteForm locale={locale} defaultService={defaultService} />
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-[12px] text-ink-500">
              <MessageSquare aria-hidden className="size-3.5" />
              {c.formNote}
            </p>
            <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4">
              <h3 className="font-display text-[13.5px] font-bold text-ink-950">{c.sendTitle}</h3>
              <ul className="mt-2 flex flex-col gap-1.5">
                {c.send.map((item) => (
                  <li key={item.slice(0, 40)} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                    <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-xl border border-border bg-white p-4">
              <h3 className="font-display text-[13.5px] font-bold text-ink-950">{c.nextTitle}</h3>
              <ol className="mt-2 flex flex-col gap-1.5">
                {c.next.map((item, index) => (
                  <li key={item.slice(0, 40)} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                    <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded bg-brand-50 text-[10px] font-bold text-brand-700">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <Button asChild variant="ghost" size="sm" className="px-0">
                <a
                  href={whatsappLink(t.whatsapp.general, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-3.5 text-[#1faa53]" />
                  {t.actions.whatsapp}
                </a>
              </Button>
              <Button asChild variant="ghost" size="sm" className="px-0">
                <a href={mailtoLink(t.email.general, t.email.body)}>
                  <Mail aria-hidden className="size-3.5 text-brand-700" />
                  {t.actions.email}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-12 sm:py-14">
        <div className="container-page max-w-3xl">
          <h2 className="font-display text-xl font-bold text-ink-950">{c.faqTitle}</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-700">{c.closingNote}</p>
          <FaqList items={c.faqs} />
        </div>
      </section>

      <SameDayBlock locale={locale} />
    </>
  );
}
