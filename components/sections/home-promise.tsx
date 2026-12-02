import { Award, BadgeCheck, FileText, Leaf, Timer, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import type { Locale } from "@/lib/i18n/config";

const copy = {
  en: {
    eyebrow: "Why us",
    title: "Six promises we can actually keep",
    description:
      "We do not publish customer counts or star ratings we cannot verify. These are commitments we control, and you can hold us to every one of them.",
    noReviewsNote:
      "There are no customer reviews on this site yet — we would rather show nothing than show something invented. Once real jobs are completed and customers agree to be quoted, their reviews will appear here, with the area and unit type, and nothing else.",
    items: [
      {
        icon: FileText,
        title: "Written quote first",
        body: "The figure comes before the work. If we find something else, we stop and re-quote — we never add charges afterwards.",
      },
      {
        icon: BadgeCheck,
        title: "Diagnosis, not guessing",
        body: "We measure pressures, currents and temperatures. If a part is not the problem, we do not replace it.",
      },
      {
        icon: Timer,
        title: "Answer during working hours",
        body: "Mon–Sat, 9am–7pm. Every enquiry gets a real answer from a person — not an automated reply and a wait. Messages that arrive after hours are answered the next working morning.",
      },
      {
        icon: Wrench,
        title: "Tidy work, protected space",
        body: "Drop cloths, a dust catch when drilling, and a full clean-up before we leave. Your floor is not our workshop.",
      },
      {
        icon: Leaf,
        title: "No unnecessary gas",
        body: "We find leaks before selling gas. A sealed system that is losing refrigerant has a problem, and topping up hides it.",
      },
      {
        icon: Award,
        title: "Honest repair-or-replace advice",
        body: "If a repair is not worth the money, we say so and show you the replacement figure next to it.",
      },
    ],
  },
  ms: {
    eyebrow: "Mengapa kami",
    title: "Enam janji yang benar-benar mampu kami tunaikan",
    description:
      "Kami tidak menerbitkan jumlah pelanggan atau penilaian bintang yang tidak dapat disahkan. Ini komitmen yang kami kawal, dan anda boleh tuntut setiap satunya.",
    noReviewsNote:
      "Belum ada ulasan pelanggan di laman ini — kami lebih suka tidak menunjukkan apa-apa daripada menunjukkan sesuatu yang direka. Sebaik sahaja kerja sebenar selesai dan pelanggan bersetuju untuk dipetik, ulasan mereka akan muncul di sini, bersama kawasan dan jenis unit, dan tiada yang lain.",
    items: [
      {
        icon: FileText,
        title: "Sebut harga bertulis dahulu",
        body: "Angka datang sebelum kerja. Jika kami jumpa perkara lain, kami berhenti dan sebut harga semula — kami tidak menambah caj selepas itu.",
      },
      {
        icon: BadgeCheck,
        title: "Diagnosis, bukan tekaan",
        body: "Kami mengukur tekanan, arus dan suhu. Jika sesuatu alat ganti bukan punca masalah, kami tidak menggantikannya.",
      },
      {
        icon: Timer,
        title: "Dijawab pada waktu bekerja",
        body: "Isnin–Sabtu, 9 pagi–7 malam. Setiap pertanyaan dijawab oleh manusia — bukan balasan automatik kemudian menunggu. Mesej selepas waktu bekerja dijawab pada pagi bekerja berikutnya.",
      },
      {
        icon: Wrench,
        title: "Kerja kemas, ruang dilindungi",
        body: "Kain pelindung, penangkap habuk semasa menggerudi, dan pembersihan penuh sebelum kami beredar. Lantai anda bukan bengkel kami.",
      },
      {
        icon: Leaf,
        title: "Tiada gas tidak perlu",
        body: "Kami cari kebocoran sebelum menjual gas. Sistem tertutup yang kehilangan refrigeran mempunyai masalah, dan menambah gas menyembunyikannya.",
      },
      {
        icon: Award,
        title: "Nasihat jujur baiki-atau-ganti",
        body: "Jika pembaikan tidak berbaloi, kami beritahu dan tunjukkan angka penggantian di sebelahnya.",
      },
    ],
  },
  zh: {
    eyebrow: "为什么选择我们",
    title: "六项我们确实做得到的承诺",
    description:
      "我们不发布无法核实的客户数量或星级评价。以下是我们可以掌控的承诺，每一項您都可以拿来要求我们。",
    noReviewsNote:
      "本站暂时还没有客户评价 —— 与其放一条编出来的，我们宁愿什么都不放。当真实工程完成、客户同意引用之后，评价会出现在这里，连同地区与机型，仅此而已。",
    items: [
      {
        icon: FileText,
        title: "先给书面报价",
        body: "金额先于施工。若中途发现其他问题，我们会停下重新报价 —— 绝不在事后追加费用。",
      },
      {
        icon: BadgeCheck,
        title: "靠诊断，不靠猜",
        body: "我们测量压力、电流与温度。如果零件不是问题所在，我们不会更换它。",
      },
      {
        icon: Timer,
        title: "工作时间内回复",
        body: "周一至周六 上午9点–晚上7点。每个询问都由真人回复 —— 不是自动回复后再让您干等。非工作时间的讯息会在下一个工作日上午回复。",
      },
      {
        icon: Wrench,
        title: "施工整洁，空间受保护",
        body: "铺设防护布、钻孔带集尘罩，离开前完整清理。您的地板不是我们的工场。",
      },
      {
        icon: Leaf,
        title: "不多卖冷媒",
        body: "先检漏，再充注。密闭系统若在流失冷媒，就是有问题，加气只是掩盖它。",
      },
      {
        icon: Award,
        title: "维修或更换，诚实建议",
        body: "如果维修不值得，我们会直说，并把换机的数字摆在旁边。",
      },
    ],
  },
};

export function HomePromise({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow={c.eyebrow}
          title={c.title}
          description={c.description}
        />

        <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((item, index) => (
            <li
              key={item.title}
              className="group relative bg-white p-6 transition-colors hover:bg-brand-50/40 sm:p-7"
            >
              <span className="absolute right-5 top-5 font-display text-[11px] font-bold tabular-nums text-ink-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-teal-50 text-brand-700 ring-1 ring-inset ring-brand-100 transition-transform duration-300 group-hover:-translate-y-0.5">
                <item.icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-[15.5px] font-bold text-ink-950">
                {item.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">{item.body}</p>
            </li>
          ))}
        </ul>

        {/*
          Honest-proof note. The owner asked for reviews; there are none yet.
          Rather than invent them, the section states plainly what is behind
          these promises and what will appear when real evidence exists.
        */}
        <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-ink-200 bg-muted/40 p-5 sm:flex-row sm:items-center sm:gap-4">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-ink-500 ring-1 ring-border">
            <Leaf aria-hidden className="size-4" />
          </span>
          <p className="text-[12.5px] leading-relaxed text-ink-500">
            {c.noReviewsNote}
          </p>
        </div>
      </div>
    </section>
  );
}
