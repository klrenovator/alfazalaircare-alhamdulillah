import { ClipboardCheck, MessageSquareText, Search, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import type { Locale } from "@/lib/i18n/config";

const copy = {
  en: {
    eyebrow: "How it works",
    title: "Four steps, no surprises",
    description:
      "You always know what happens next, what it costs, and when it will be done.",
    steps: [
      {
        icon: MessageSquareText,
        title: "Message us",
        body: "Send your area, unit count and a photo on WhatsApp. We reply with availability and a starting price.",
      },
      {
        icon: Search,
        title: "We diagnose on site",
        body: "The technician measures the actual fault — airflow, pressures, electrical values — instead of guessing.",
      },
      {
        icon: ClipboardCheck,
        title: "Fixed price, your approval",
        body: "You get a written figure covering parts and labour. Nothing starts until you say yes.",
      },
      {
        icon: Wrench,
        title: "Work, test, clean up",
        body: "We complete the job, test cooling and drainage, clean the area and leave a written record.",
      },
    ],
  },
  ms: {
    eyebrow: "Cara ia berfungsi",
    title: "Empat langkah, tanpa kejutan",
    description: "Anda sentiasa tahu apa yang berlaku seterusnya, kosnya, dan bila ia selesai.",
    steps: [
      {
        icon: MessageSquareText,
        title: "Hantar mesej",
        body: "Beritahu kawasan anda, bilangan unit dan hantar gambar melalui WhatsApp. Kami balas dengan ketersediaan dan harga permulaan.",
      },
      {
        icon: Search,
        title: "Kami diagnosis di lokasi",
        body: "Juruteknik mengukur kerosakan sebenar — aliran udara, tekanan, nilai elektrik — bukan meneka.",
      },
      {
        icon: ClipboardCheck,
        title: "Harga tetap, kelulusan anda",
        body: "Anda mendapat angka bertulis merangkumi alat ganti dan buruh. Tiada apa bermula sehingga anda setuju.",
      },
      {
        icon: Wrench,
        title: "Kerja, uji, bersih",
        body: "Kami selesaikan kerja, uji penyejukan dan saliran, bersihkan kawasan dan tinggalkan rekod bertulis.",
      },
    ],
  },
  zh: {
    eyebrow: "服务流程",
    title: "四个步骤，绝无意外",
    description: "您始终清楚下一步是什么、要付多少钱、什么时候完成。",
    steps: [
      {
        icon: MessageSquareText,
        title: "传讯给我们",
        body: "通过 WhatsApp 告知地区、数量并附上照片。我们回复可预约时段与起价。",
      },
      {
        icon: Search,
        title: "现场诊断",
        body: "技师以测量找出真正故障 —— 风量、压力、电气数值 —— 而不是靠猜。",
      },
      {
        icon: ClipboardCheck,
        title: "固定报价，由您决定",
        body: "您会拿到含零件与人工的书面金额。您点头之前，工程不会开始。",
      },
      {
        icon: Wrench,
        title: "施工、测试、清理",
        body: "完成工程、测试制冷与排水、清理现场，并留下书面记录。",
      },
    ],
  },
};

export function HomeProcess({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-40" />
      <div
        aria-hidden
        className="absolute -right-20 top-0 size-[26rem] rounded-full bg-brand-700/25 blur-[120px]"
      />
      <div className="container-page relative">
        <SectionHeading
          align="center"
          invert
          eyebrow={c.eyebrow}
          title={c.title}
          description={c.description}
        />

        {/*
          Connected timeline rather than four floating cards: the line makes
          the sequence read as a process, which is the whole promise of the
          section ("you always know what happens next").
        */}
        <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Horizontal rail on desktop, hidden on stacked layouts */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-brand-500/0 via-brand-400/35 to-brand-500/0 lg:block"
          />
          {c.steps.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                <span className="relative inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/25 to-teal-500/10 text-brand-200 ring-1 ring-inset ring-white/15 backdrop-blur-sm">
                  <step.icon aria-hidden className="size-6" />
                  <span className="absolute -right-1.5 -top-1.5 inline-flex size-5 items-center justify-center rounded-full bg-white font-display text-[10px] font-extrabold text-ink-950 shadow-sm">
                    {index + 1}
                  </span>
                </span>
                <h3 className="font-display text-[15px] font-bold text-white lg:mt-5">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 max-w-[26ch] text-[13px] leading-relaxed text-white/55 lg:mt-2.5">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
