import { BadgeCheck, FileText, Leaf, ShieldCheck, Timer, Wrench } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { HomeProcess } from "@/components/sections/home-process";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "About us",
    title: "An air-cond specialist, not a general handyman",
    description:
      "ALFAZAL AIR CARE exists because air-conditioning is technical work that gets sold as a commodity. We diagnose properly, explain honestly, and quote in writing.",
    storyTitle: "Why we do it this way",
    story: [
      "Air-conditioning is the one appliance in a Malaysian home that runs every single night, and yet it is the one most people understand least. That gap is where bad practice lives: gas sold without a leak test, coils washed with acid to make them look clean, capacitors changed because the technician did not measure the compressor.",
      "We built our service around closing that gap. Every job starts with measurement rather than assumption. Every price is written down before a tool comes out of the van. And when a repair is not worth the money, we say so — even when it costs us the job.",
      "That is not a marketing position. It is the only way to build a service business in the Klang Valley that people recommend to their neighbours.",
    ],
    valuesTitle: "What we will and will not do",
    will: [
      "Measure before recommending a part",
      "Give a written price before the work",
      "Find a leak before selling refrigerant",
      "Tell you when replacement is the cheaper option",
      "Protect your floor, walls and furniture",
      "Explain what we found in plain language",
    ],
    wont: [
      "Publish customer counts or ratings we cannot verify",
      "Claim certifications we do not hold",
      "Add charges after the quote",
      "Wash coils with acid that shortens their life",
      "Sell gas on a system that is leaking",
      "Use scare tactics to force a decision",
    ],
    coverageTitle: "What we cover",
    coverage:
      "Kuala Lumpur and Selangor, for residential and commercial premises. Wall-mounted, cassette, window and light commercial systems. Installation, servicing, chemical wash, overhaul, repair, gas work and maintenance contracts.",
    findUsTitle: "Details",
    hoursLabel: "Hours",
    hours: "Monday to Saturday, 9am – 7pm · Sunday, 10am – 5pm",
    replyLabel: "Reply time",
    reply: "WhatsApp messages answered within 15 minutes during working hours",
    warrantyLabel: "Warranty",
    warranty: "Written workmanship warranty on every job",
  },
  ms: {
    eyebrow: "Tentang kami",
    title: "Pakar aircond, bukan tukang serba boleh",
    description:
      "ALFAZAL AIR CARE wujud kerana aircond ialah kerja teknikal yang dijual seperti barang biasa. Kami mendiagnosis dengan betul, menerangkan dengan jujur, dan menyebut harga secara bertulis.",
    storyTitle: "Mengapa kami buat begini",
    story: [
      "Aircond ialah satu-satunya perkakas di rumah rakyat Malaysia yang berjalan setiap malam, namun ia yang paling kurang difahami. Jurang itulah tempat amalan buruk bermula: gas dijual tanpa ujian kebocoran, gegelung dibasuh dengan asid supaya kelihatan bersih, kapasitor ditukar kerana juruteknik tidak mengukur kompressor.",
      "Kami membina perkhidmatan kami untuk menutup jurang itu. Setiap kerja bermula dengan pengukuran, bukan andaian. Setiap harga ditulis sebelum sebarang alat keluar dari van. Dan apabila pembaikan tidak berbaloi, kami beritahu — walaupun kami kehilangan kerja itu.",
      "Itu bukan pendirian pemasaran. Ia satu-satunya cara membina perniagaan perkhidmatan di Lembah Klang yang disyorkan orang kepada jiran mereka.",
    ],
    valuesTitle: "Apa yang kami akan dan tidak akan buat",
    will: [
      "Mengukur sebelum mencadangkan alat ganti",
      "Memberi harga bertulis sebelum kerja",
      "Mencari kebocoran sebelum menjual refrigeran",
      "Memberitahu bila penggantian lebih murah",
      "Melindungi lantai, dinding dan perabot anda",
      "Menerangkan penemuan dalam bahasa mudah",
    ],
    wont: [
      "Menerbitkan jumlah pelanggan atau penilaian yang tidak dapat disahkan",
      "Mendakwa pensijilan yang tidak kami pegang",
      "Menambah caj selepas sebut harga",
      "Mencuci gegelung dengan asid yang memendekkan hayatnya",
      "Menjual gas pada sistem yang bocor",
      "Menggunakan taktik menakutkan untuk memaksa keputusan",
    ],
    coverageTitle: "Apa yang kami liputi",
    coverage:
      "Kuala Lumpur dan Selangor, untuk premis kediaman dan komersial. Sistem dinding, cassette, tingkap dan komersial ringan. Pemasangan, servis, cuci kimia, overhaul, pembaikan, kerja gas dan kontrak penyelenggaraan.",
    findUsTitle: "Butiran",
    hoursLabel: "Waktu",
    hours: "Isnin hingga Sabtu, 9 pagi – 7 malam · Ahad, 10 pagi – 5 petang",
    replyLabel: "Masa balasan",
    reply: "Mesej WhatsApp dibalas dalam 15 minit pada waktu bekerja",
    warrantyLabel: "Waranti",
    warranty: "Waranti kerja bertulis pada setiap kerja",
  },
  zh: {
    eyebrow: "关于我们",
    title: "空调专家，不是万能师傅",
    description:
      "ALFAZAL AIR CARE 之所以存在，是因为空调是技术活，却常被当成商品来卖。我们正规诊断、诚实说明、书面报价。",
    storyTitle: "为什么我们这样做",
    story: [
      "空调是马来西亚家庭里唯一每晚都在运转的电器，却也是最多人最不了解的一台。这个落差正是坏做法的温床：不检漏就卖冷媒、用酸洗让盘管「看起来干净」、没量压缩机就换电容。",
      "我们的服务就是为填补这个落差而建。每项工程从测量开始，而不是假设。每一笔价格都在工具离开车厢之前写好。当维修不值得时，我们会直说 —— 即使我们会因此失去这单生意。",
      "这不是营销口号。这是在巴生谷建立一间会被人推荐给邻居的服务公司，唯一可行的做法。",
    ],
    valuesTitle: "我们会做与不会做的事",
    will: [
      "先测量，再建议更换零件",
      "动工前给出书面价格",
      "先找出漏点，再卖冷媒",
      "当换机更省时如实告知",
      "保护好您的地板、墙面与家具",
      "用听得懂的话解释发现的问题",
    ],
    wont: [
      "发布无法核实的客户数量或评分",
      "声称我们没有的认证",
      "报价之后追加收费",
      "用缩短盘管寿命的酸洗",
      "对漏气的系统卖冷媒",
      "用吓人的话术逼您决定",
    ],
    coverageTitle: "我们覆盖什么",
    coverage:
      "吉隆坡与雪兰莪的住宅及商业场所。壁挂机、天花机、窗式机与轻商用系统。安装、保养、化学清洗、大修、维修、冷媒工程与保养合约。",
    findUsTitle: "细节",
    hoursLabel: "营业时间",
    hours: "周一至周六 上午9点 – 晚上7点 · 周日 上午10点 – 下午5点",
    replyLabel: "回复时间",
    reply: "工作时间内，WhatsApp 讯息 15 分钟内回复",
    warrantyLabel: "保修",
    warranty: "每项工程均附书面施工保修",
  },
};

export function AboutPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.about },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-950">
              {c.storyTitle}
            </h2>
            <div className="mt-4 space-y-4">
              {c.story.map((paragraph) => (
                <p key={paragraph.slice(0, 30)} className="text-[14.5px] leading-[1.78] text-ink-700">
                  {paragraph}
                </p>
              ))}
            </div>

            <h2 className="mt-10 font-display text-2xl font-extrabold tracking-tight text-ink-950">
              {c.valuesTitle}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-teal-600/20 bg-teal-500/[0.05] p-5">
                <ul className="space-y-2">
                  {c.will.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-700">
                      <BadgeCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-muted/50 p-5">
                <ul className="space-y-2">
                  {c.wont.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-600">
                      <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ink-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="mt-10 font-display text-2xl font-extrabold tracking-tight text-ink-950">
              {c.coverageTitle}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-ink-700">{c.coverage}</p>
          </div>

          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{c.findUsTitle}</h2>
              <dl className="mt-3 space-y-3 text-[12.5px]">
                <div className="flex items-start gap-2">
                  <Timer aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-700" />
                  <div>
                    <dt className="font-semibold text-ink-500">{c.hoursLabel}</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-700">{c.hours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Wrench aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-700" />
                  <div>
                    <dt className="font-semibold text-ink-500">{c.replyLabel}</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-700">{c.reply}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                  <div>
                    <dt className="font-semibold text-ink-500">{c.warrantyLabel}</dt>
                    <dd className="mt-0.5 leading-relaxed text-ink-700">{c.warranty}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-border bg-muted/50 p-5">
              <ul className="space-y-2 text-[12.5px] text-ink-600">
                <li className="flex items-start gap-2">
                  <FileText aria-hidden className="mt-0.5 size-3.5 shrink-0 text-amber-600" />
                  {locale === "en"
                    ? "Business registration and certification details are published once verified — we do not display documents we cannot produce."
                    : locale === "ms"
                      ? "Butiran pendaftaran perniagaan dan pensijilan diterbitkan setelah disahkan — kami tidak memaparkan dokumen yang tidak dapat kami kemukakan."
                      : "营业登记与认证资料会在核实后公布 —— 我们不展示无法出示的文件。"}
                </li>
                <li className="flex items-start gap-2">
                  <Leaf aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
                  {locale === "en"
                    ? "Refrigerant is recovered and reused, not vented. Waste chemical and condensate are disposed of responsibly."
                    : locale === "ms"
                      ? "Refrigeran dipulihkan dan digunakan semula, bukan dilepaskan. Bahan kimia buangan dan kondensat dilupuskan secara bertanggungjawab."
                      : "冷媒会回收再利用，不会排放到大气。废化学品与冷凝水按规定处理。"}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <HomeProcess locale={locale} />
      <HomeCta locale={locale} />
    </>
  );
}
