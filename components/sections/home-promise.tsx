import { Award, BadgeCheck, FileText, Leaf, Timer, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import type { Locale } from "@/lib/i18n/config";

const copy = {
  en: {
    eyebrow: "Why us",
    title: "Six promises we can actually keep",
    description:
      "We do not publish customer counts or star ratings we cannot verify. These are commitments we control, and you can hold us to every one of them.",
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
        title: "Reply within 15 minutes",
        body: "During working hours, WhatsApp enquiries get a real answer — not an automated reply and a wait.",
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
        title: "Balas dalam 15 minit",
        body: "Pada waktu bekerja, pertanyaan WhatsApp mendapat jawapan sebenar — bukan balasan automatik dan menunggu.",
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
        title: "15 分钟内回复",
        body: "工作时间内，WhatsApp 询问会得到真实答复 —— 不是自动回复后再让您干等。",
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

        <ul className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-white p-5 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <item.icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-3.5 font-display text-[15px] font-bold text-ink-950">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
