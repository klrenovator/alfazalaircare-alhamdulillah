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
      "The tools follow from that. A manifold gauge set and a clamp meter go into every van, along with a vacuum pump that pulls a system below 500 microns before any refrigerant is released, a leak detector rather than a guess, and a thermometer that measures the air off the coil so a unit is judged on its temperature difference and not on how cold the vent feels to a hand. If a diagnosis cannot be shown on an instrument, the diagnosis is not finished.",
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
    processTitle: "How a visit actually runs",
    process: [
      { title: "Look, measure, then quote", body: "We check the unit, the drainage and the outdoor position, take the pressure and temperature readings, and write the price down before a tool comes out of the van. If the job changes once the cover is off, we stop and re-quote rather than carry on." },
      { title: "Protect the room first", body: "Floor sheets, furniture covers and a drain bag go down before anything is dismantled. Cassette panels and wall units come off as complete assemblies, and the water out of a drain pan goes into a container, not onto your ceiling board." },
      { title: "Work to the approved list", body: "A service and a chemical wash each have a fixed list of steps — filters, blower, coil face, drain tray and line, gas pressure — and the list is the same at every address. What changes between jobs is the condition found, not the scope." },
      { title: "Test before we pack up", body: "Gas pressure, airflow, drain flow and the temperature difference across the coil are checked with the unit running, then again after fifteen minutes. A unit is not signed off because it sounds better; it is signed off because the readings moved." },
      { title: "Leave a written record", body: "You get what was found, what was done, and anything that will need attention next — with the one-month workmanship warranty stated on the same sheet. Same document whether the job was one bedroom unit or a floor of cassettes." },
    ],
    quoteTitle: "How to read any air-cond quote, including ours",
    quoteChecks: [
      "It names the capacity and the unit type, because that is what the price is built on — a quote that says “one unit” and nothing else is still a placeholder.",
      "It separates the work from the extras: copper beyond the allowance, brackets, hacking and any part that may need replacing each carry their own published figure.",
      "It says what happens if the job turns out bigger once the cover is off, and who decides whether to continue.",
      "It is in writing before the visit, not spoken on the phone and written up afterwards.",
    ],
    coverageTitle: "What we cover",
    coverage:
      "Kuala Lumpur and Selangor, for residential and commercial premises. Wall-mounted, cassette and light commercial systems. Installation, servicing, chemical wash, overhaul, repair, gas work and maintenance contracts.",
    findUsTitle: "Details",
    hoursLabel: "Hours",
    hours: "Monday to Saturday, 9am – 7pm",
    replyLabel: "Reply time",
    reply: "Enquiries answered during working hours, Mon–Sat 9am–7pm",
    warrantyLabel: "Warranty",
    warranty: "One-month workmanship warranty, in writing on every job",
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
      "Alatan mengikut dari situ. Set tolok manifold dan meter pengapit masuk ke setiap van, bersama pam vakum yang menurunkan sistem ke bawah 500 mikron sebelum sebarang gas dilepaskan, pengesan kebocoran dan bukan tekaan, serta termometer yang mengukur udara keluar dari gegelung supaya unit dinilai pada perbezaan suhunya, bukan pada rasa sejuk di tangan. Jika diagnosis tidak dapat ditunjukkan pada alat, diagnosis itu belum selesai.",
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
    processTitle: "Bagaimana lawatan sebenarnya berjalan",
    process: [
      { title: "Lihat, ukur, kemudian sebut harga", body: "Kami periksa unit, saliran dan kedudukan luar, ambil bacaan tekanan dan suhu, dan tulis harga sebelum alat keluar dari van. Jika kerja berubah selepas penutup dibuka, kami berhenti dan sebut harga semula, bukan meneruskan." },
      { title: "Lindungi ruang dahulu", body: "Plastik lantai, penutup perabot dan beg saliran dipasang sebelum apa-apa dibuka. Panel cassette dan unit dinding ditanggalkan sebagai satu unit lengkap, dan air dari dulang saliran masuk ke bekas, bukan ke papan siling anda." },
      { title: "Kerja ikut senarai yang diluluskan", body: "Servis dan cuci kimia masing-masing ada senarai langkah tetap — penapis, blower, muka gegelung, dulang dan laluan saliran, tekanan gas — dan senarai itu sama di setiap alamat. Yang berubah antara kerja ialah keadaan yang ditemui, bukan skopnya." },
      { title: "Uji sebelum berkemas", body: "Tekanan gas, aliran udara, aliran saliran dan perbezaan suhu merentas gegelung diperiksa dengan unit berjalan, kemudian sekali lagi selepas lima belas minit. Unit tidak ditutup kerana bunyinya lebih baik; ia ditutup kerana bacaannya berubah." },
      { title: "Tinggalkan rekod bertulis", body: "Anda dapat apa yang ditemui, apa yang dibuat, dan apa yang perlu diberi perhatian kemudian — dengan jaminan kerja sebulan dinyatakan pada helaian yang sama. Dokumen yang sama, sama ada kerja itu satu unit bilik tidur atau satu tingkat cassette." },
    ],
    quoteTitle: "Cara membaca sebut harga aircond, termasuk milik kami",
    quoteChecks: [
      "Ia menyatakan kapasiti dan jenis unit, kerana itulah asas harga — sebut harga yang tertulis “satu unit” sahaja masih lakaran.",
      "Ia memisahkan kerja daripada lebihan: tembaga melebihi elaun, braket, pemecahan dinding dan mana-mana alat ganti yang mungkin perlu diganti masing-masing membawa angka diterbitkannya sendiri.",
      "Ia menyatakan apa yang berlaku jika kerja menjadi lebih besar selepas penutup dibuka, dan siapa yang memutuskan sama ada mahu teruskan.",
      "Ia bertulis sebelum lawatan, bukan disebut di telefon dan ditulis kemudian.",
    ],
    coverageTitle: "Apa yang kami liputi",
    coverage:
      "Kuala Lumpur dan Selangor, untuk premis kediaman dan komersial. Sistem dinding, cassette dan komersial ringan. Pemasangan, servis, cuci kimia, overhaul, pembaikan, kerja gas dan kontrak penyelenggaraan.",
    findUsTitle: "Butiran",
    hoursLabel: "Waktu",
    hours: "Isnin hingga Sabtu, 9 pagi – 7 malam",
    replyLabel: "Masa balasan",
    reply: "Pertanyaan dibalas pada waktu bekerja, Isnin–Sabtu 9 pagi–7 malam",
    warrantyLabel: "Waranti",
    warranty: "Waranti kerja tangan satu bulan, bertulis pada setiap kerja",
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
      "工具也跟着这个来。每台车都带歧管压力表和钳形表，还有一台在放雪种之前先把系统抽到 500 微米以下的真空泵、测漏仪而不是猜，以及量出风温度的探头 —— 机器是按温差判定的，不是按手背觉得凉。说不清是哪个仪器量出来的，就还不算诊断完。",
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
    processTitle: "一次上门实际怎么走",
    process: [
      { title: "先看、先量，再报价", body: "先查机器、排水和室外位置，取压力与温度读数，价格在工具出车之前就写好。拆开外壳后情况变了，我们停下来重新报，而不是硬做下去。" },
      { title: "先保护现场", body: "铺地垫、盖家具、挂接水袋，然后才动螺丝。卡式面板和壁挂机整机拆下，接水盘里的水进桶，不进您的天花板。" },
      { title: "按核定清单做", body: "普通保养和化学清洗各有固定的步骤清单 —— 滤网、风轮、盘管表面、接水盘与排水管、气压 —— 去哪个地址都是同一份清单。变的是现场状况，不是范围。" },
      { title: "收工前先测", body: "开机状态下测气压、风量、排水流量和盘管前后的温差，十五分钟后再测一次。机器不是因为听起来顺了就签字，是因为读数动了才签字。" },
      { title: "留一张书面记录", body: "查出什么、做了什么、下次要注意什么，都写在同一张纸上，一个月的手工保修也印在同一张。不管是卧室一台，还是一层卡式机，都是同一份文件。" },
    ],
    quoteTitle: "任何空调报价该怎么读，包括我们的",
    quoteChecks: [
      "写明冷量和机型，因为价格就建在这两样上 —— 只写「一台」的报价，还是草稿。",
      "把工程和超出部分分开：配额以外的铜管、挂架、打墙、以及可能要换的零件，各自带自己的公布价。",
      "写明拆开外壳后工程变大时怎么办、由谁决定要不要继续。",
      "是上门之前就写在纸上的，不是电话里说、事后补写的。",
    ],
    coverageTitle: "我们覆盖什么",
    coverage:
      "吉隆坡与雪兰莪的住宅及商业场所。壁挂机、天花机与轻商用系统。安装、保养、化学清洗、大修、维修、冷媒工程与保养合约。",
    findUsTitle: "细节",
    hoursLabel: "营业时间",
    hours: "周一至周六 上午9点 – 晚上7点",
    replyLabel: "回复时间",
    reply: "工作时间（周一至周六 上午9点–晚上7点）内回复",
    warrantyLabel: "保修",
    warranty: "每项工程均附一个月工艺保修，写入报价单",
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
              <div className="rounded-2xl border border-cyan-700/20 bg-cyan-500/[0.05] p-5">
                <ul className="space-y-2">
                  {c.will.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-700">
                      <BadgeCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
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
              {c.processTitle}
            </h2>
            <ol className="mt-4 space-y-3">
              {c.process.map((step, index) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-[12px] font-bold text-brand-700">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-display text-[14.5px] font-bold text-ink-950">{step.title}</span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-ink-600">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <h2 className="mt-10 font-display text-2xl font-extrabold tracking-tight text-ink-950">
              {c.quoteTitle}
            </h2>
            <ul className="mt-4 space-y-2">
              {c.quoteChecks.map((item) => (
                <li key={item.slice(0, 40)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-700">
                  <BadgeCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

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
                  <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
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
                  <FileText aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                  {locale === "en"
                    ? "Business registration and certification details are published once verified — we do not display documents we cannot produce."
                    : locale === "ms"
                      ? "Butiran pendaftaran perniagaan dan pensijilan diterbitkan setelah disahkan — kami tidak memaparkan dokumen yang tidak dapat kami kemukakan."
                      : "营业登记与认证资料会在核实后公布 —— 我们不展示无法出示的文件。"}
                </li>
                <li className="flex items-start gap-2">
                  <Leaf aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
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
