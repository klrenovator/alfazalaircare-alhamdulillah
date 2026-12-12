"use client";

import * as React from "react";
import { ArrowRight, Check, Info, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import {
  estimate,
  estimatorBands,
  extraMaterials,
  type EstimatorService,
  type EstimatorSystem,
} from "@/lib/pricing/estimator";
import { cn } from "@/lib/utils";

/**
 * The all-in estimator: servicing, chemical wash, overhaul and installation, for
 * both equipment systems, at every published capacity, with the quantity ladder
 * already applied — plus the part customers actually argue about afterwards:
 * what the price includes and what it does not.
 *
 * Every figure comes from lib/pricing (never typed here), so the number on
 * screen is the number the quotation desk would give.
 */

const copy = {
  en: {
    eyebrow: "Price it in one place",
    title: "What will it cost?",
    body: "Servicing, chemical wash, overhaul or a new installation — pick the job, the unit type, the size and how many. The quantity discount is applied as you type, and everything the price does and does not include is listed underneath.",
    service: "Work",
    system: "Unit type",
    size: "Capacity",
    units: "How many units",
    results: "Estimate",
    base: "Published rate",
    discount: "Quantity discount",
    perUnit: "Per unit",
    total: "Total",
    saved: "Discount applied",
    off: "off",
    none: "none",
    perUnitSuffix: "per unit",
    disclaimer:
      "Arithmetic, not a quotation: materials, site conditions and access are priced separately and confirmed in writing before work starts.",
    noFees: "No travel charge inside Kuala Lumpur and Selangor; transport beyond that is quoted separately.",
    includedTitle: "Included in the price",
    excludedTitle: "Not included — priced separately",
    extrasTitle: "Beyond the allowance, at published rates",
    extrasNote:
      "These are the published extra-material rates. They are never discounted by quantity, at any size of job.",
    overhaulNote:
      "Overhaul is priced per unit from its approved row and is not on the quantity ladder; a large overhaul job is confirmed in writing after a site check.",
    installNote:
      "The discount applies to the installation charge only. Copper, wiring, drain, insulation, trunking, brackets, hacking, dismantling and transport are charged at their published rates.",
    panelNote:
      "A service cleans and proves the unit. It does not add gas and does not replace parts — those are separate published lines.",
    cta: "Send this to the quotation desk",
    unitShort: "units",
  },
  ms: {
    eyebrow: "Harga di satu tempat",
    title: "Berapa kosnya?",
    body: "Servis, cuci kimia, overhaul atau pemasangan baharu — pilih kerja, jenis unit, saiz dan bilangan. Diskaun kuantiti dikenakan serta-merta, dan semua yang termasuk serta tidak termasuk disenaraikan di bawah.",
    service: "Kerja",
    system: "Jenis unit",
    size: "Kapasiti",
    units: "Berapa unit",
    results: "Anggaran",
    base: "Kadar diterbitkan",
    discount: "Diskaun kuantiti",
    perUnit: "Seunit",
    total: "Jumlah",
    saved: "Diskaun dikenakan",
    off: "diskaun",
    none: "tiada",
    perUnitSuffix: "seunit",
    disclaimer:
      "Ini kiraan, bukan sebut harga: bahan, keadaan tapak dan akses dinilai berasingan dan disahkan secara bertulis sebelum kerja bermula.",
    noFees: "Tiada caj perjalanan dalam Kuala Lumpur dan Selangor; pengangkutan di luar itu disebut berasingan.",
    includedTitle: "Termasuk dalam harga",
    excludedTitle: "Tidak termasuk — disebut berasingan",
    extrasTitle: "Melebihi elaun, pada kadar yang diterbitkan",
    extrasNote:
      "Ini kadar bahan tambahan yang diterbitkan. Ia tidak pernah didiskaun mengikut kuantiti, pada apa jua saiz kerja.",
    overhaulNote:
      "Overhaul dinilai seunit daripada barisnya yang diluluskan dan tidak berada dalam tangga kuantiti; kerja overhaul besar disahkan secara bertulis selepas pemeriksaan tapak.",
    installNote:
      "Diskaun dikenakan pada caj pemasangan sahaja. Tembaga, pendawaian, saliran, penebat, trunking, braket, hacking, tanggal unit dan pengangkutan dicaj pada kadar yang diterbitkan.",
    panelNote:
      "Servis membersihkan dan menguji unit. Ia tidak menambah gas dan tidak mengganti alat — itu baris berasingan yang diterbitkan.",
    cta: "Hantar ini kepada pasukan sebut harga",
    unitShort: "unit",
  },
  zh: {
    eyebrow: "价格一次看清",
    title: "要花多少钱？",
    body: "保养、化学清洗、大修或新装 —— 选工作、机型、匹数和台数。数量折扣即时计算，价格包含什么、不包含什么，全部列在下面。",
    service: "工作",
    system: "机型",
    size: "匹数",
    units: "多少台",
    results: "估算",
    base: "公布价",
    discount: "数量折扣",
    perUnit: "每台",
    total: "合计",
    saved: "已折金额",
    off: "折扣",
    none: "无",
    perUnitSuffix: "每台",
    disclaimer:
      "这是算术结果，不是报价：材料、现场条件与进出条件另行计价，并在开工前以书面确认。",
    noFees: "吉隆坡与雪兰莪范围内不收车马费；范围以外的运输单独报价。",
    includedTitle: "价格包含",
    excludedTitle: "不包含 —— 另行计价",
    extrasTitle: "超出配额的按公布价加收",
    extrasNote: "以下是公布的额外材料价。无论工程多大，都不享数量折扣。",
    overhaulNote:
      "大修按核准价格行逐台计价，不在数量阶梯内；大批量大修在勘察后以书面确认。",
    installNote:
      "折扣只打在安装费上。铜管、电线、排水、保温、线槽、支架、打墙、拆机与运输都按公布价收取。",
    panelNote: "保养是清洁与检测，不加冷媒、不换零件 —— 那些是单独的公布价行。",
    cta: "把这份估算发给报价团队",
    unitShort: "台",
  },
} as const;

const serviceLabels: Record<EstimatorService, Record<Locale, string>> = {
  servicing: { en: "Normal servicing", ms: "Servis biasa", zh: "常规保养" },
  chemicalWash: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
  chemicalOverhaul: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" },
  installation: { en: "New installation", ms: "Pemasangan baharu", zh: "新安装" },
};

const systemLabels: Record<EstimatorSystem, Record<Locale, string>> = {
  wall: { en: "Wall-mounted", ms: "Unit dinding", zh: "壁挂机" },
  cassette: { en: "Ceiling cassette", ms: "Cassette siling", zh: "天花卡式机" },
};

const scope: Record<EstimatorService, Record<Locale, string[]>> = {
  servicing: {
    en: [
      "Filters removed, washed and refitted",
      "Blower housing brushed and vacuumed",
      "Accessible coil face cleaned",
      "Drain pan and line flushed, fall checked",
      "Gas pressure and running current read",
      "Cooling test before we leave",
    ],
    ms: [
      "Penapis ditanggalkan, dicuci dan dipasang semula",
      "Rumah blower diberus dan divakum",
      "Muka gegelung yang boleh dicapai dibersihkan",
      "Dulang dan paip saliran dibilas, kecerunan diperiksa",
      "Tekanan gas dan arus berjalan dibaca",
      "Ujian penyejukan sebelum kami beredar",
    ],
    zh: [
      "滤网拆下清洗后装回",
      "风轮外壳刷洗并吸尘",
      "可触及的翅片表面清洁",
      "接水盘与排水管冲洗，检查坡度",
      "读取冷媒压力与运行电流",
      "离开前做制冷测试",
    ],
  },
  chemicalWash: {
    en: [
      "Everything in a normal service",
      "Front panel and louvres taken off",
      "Coil front and back chemically treated and rinsed",
      "Blower wheel washed out of its housing",
      "Drain pan interior treated, drain proved",
      "Sheeting and a runoff bag, so nothing enters the wall",
    ],
    ms: [
      "Semua dalam servis biasa",
      "Panel depan dan louvre ditanggalkan",
      "Gegelung depan dan belakang dirawat kimia dan dibilas",
      "Roda blower dicuci keluar dari rumahnya",
      "Bahagian dalam dulang saliran dirawat, saliran dibuktikan",
      "Plastik penutup dan beg takungan, supaya tiada yang masuk dinding",
    ],
    zh: [
      "包含常规保养的全部内容",
      "拆下面板与导风叶",
      "翅片正反面化学处理并冲洗",
      "风轮拆出外壳清洗",
      "接水盘内部处理，排水试水",
      "铺防尘膜并挂接水袋，脏水不进墙体",
    ],
  },
  chemicalOverhaul: {
    en: [
      "Unit taken down from its bracket",
      "Coil removed and soaked off the ladder, not overhead",
      "Casing and drain pan cleaned out",
      "Refitted, pressure tested and vacuumed",
      "Recharged and commissioned",
      "Usually a booked day with two technicians",
    ],
    ms: [
      "Unit ditanggalkan dari braket",
      "Gegelung dikeluarkan dan direndam di luar tangga, bukan di atas kepala",
      "Sarung dan dulang saliran dibersihkan",
      "Dipasang semula, diuji tekanan dan divakum",
      "Dicas semula dan ditauliahkan",
      "Biasanya sehari yang ditempah dengan dua juruteknik",
    ],
    zh: [
      "机器从支架上取下",
      "翅片拆出、在地面浸泡，而不是在头顶作业",
      "外壳与接水盘清理",
      "复装、保压、抽真空",
      "重新充注并调试验收",
      "通常需要一个预约日、两名技师",
    ],
  },
  installation: {
    en: [
      "Standard outdoor bracket",
      "Power switch",
      "Up to 7 ft copper piping",
      "Up to 7 ft electrical wiring",
      "Up to 10 ft drain pipe",
      "Up to 10 ft insulation",
      "Vacuum and commissioning test",
    ],
    ms: [
      "Braket luar standard",
      "Suis kuasa",
      "Paip tembaga sehingga 7 kaki",
      "Pendawaian elektrik sehingga 7 kaki",
      "Paip saliran sehingga 10 kaki",
      "Penebat sehingga 10 kaki",
      "Ujian vakum dan pentauliahan",
    ],
    zh: [
      "标准室外挂架",
      "电源开关",
      "铜管最多 7 英尺",
      "电线最多 7 英尺",
      "排水管最多 10 英尺",
      "保温管最多 10 英尺",
      "抽真空与调试验收",
    ],
  },
};

const excluded: Record<EstimatorService, Record<Locale, string[]>> = {
  servicing: {
    en: ["Gas top-up", "Replacement parts", "Dismantling or relocation", "Transport outside KL and Selangor"],
    ms: ["Tambah gas", "Alat ganti", "Tanggal atau pindah unit", "Pengangkutan di luar KL dan Selangor"],
    zh: ["补充冷媒", "更换零件", "拆机或移机", "吉隆坡与雪兰莪以外的运输"],
  },
  chemicalWash: {
    en: ["Gas top-up", "Replacement parts", "Dismantling or relocation", "Repair work found on site"],
    ms: ["Tambah gas", "Alat ganti", "Tanggal atau pindah unit", "Kerja pembaikan yang ditemui di tapak"],
    zh: ["补充冷媒", "更换零件", "拆机或移机", "现场发现的维修工作"],
  },
  chemicalOverhaul: {
    en: ["Gas beyond the recharge", "Replacement parts", "Electrical work", "Transport outside KL and Selangor"],
    ms: ["Gas melebihi cas semula", "Alat ganti", "Kerja elektrik", "Pengangkutan di luar KL dan Selangor"],
    zh: ["充注以外的冷媒", "更换零件", "电气工程", "吉隆坡与雪兰莪以外的运输"],
  },
  installation: {
    en: [
      "Copper, wiring, drain or insulation beyond the allowance",
      "Trunking, casing or brackets beyond the standard set",
      "Wall hacking and making good",
      "Lifting equipment — crane or gondola",
      "Dismantling of the old unit",
      "Gas top-up",
    ],
    ms: [
      "Tembaga, wayar, saliran atau penebat melebihi elaun",
      "Trunking, sarung atau braket melebihi set standard",
      "Hacking dinding dan menampal semula",
      "Peralatan angkat — kren atau gondola",
      "Tanggal unit lama",
      "Tambah gas",
    ],
    zh: [
      "超出配额的铜管、电线、排水或保温",
      "超出标准套数的线槽、套管或支架",
      "打墙与修补",
      "吊装设备 —— 吊车或吊篮",
      "拆除旧机",
      "补充冷媒",
    ],
  },
};

const presets = [1, 5, 10, 20, 50, 100];

export function AllInEstimator({
  locale,
  initialService = "installation",
  initialSystem = "wall",
  id = "all-in-estimator",
}: {
  locale: Locale;
  initialService?: EstimatorService;
  initialSystem?: EstimatorSystem;
  id?: string;
}) {
  const c = copy[locale];
  const [service, setService] = React.useState<EstimatorService>(initialService);
  const [system, setSystem] = React.useState<EstimatorSystem>(initialSystem);
  const [units, setUnits] = React.useState(20);
  const [bandId, setBandId] = React.useState(
    initialSystem === "wall" ? "w15" : "c15",
  );

  const bands = estimatorBands[system];
  const activeBand = bands.some((band) => band.id === bandId)
    ? bandId
    : bands[0].id;
  const result = estimate({ service, system, bandId: activeBand, units });

  const rm = (value: number) =>
    `RM ${value.toLocaleString("en-MY", { maximumFractionDigits: 2 })}`;

  return (
    <div
      id={id}
      className="scroll-mt-28 overflow-hidden rounded-3xl border border-border bg-white shadow-soft"
    >
      <div className="border-b border-border px-6 py-5 sm:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
          {c.eyebrow}
        </p>
        <h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-ink-950">
          {c.title}
        </h3>
        <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink-600">{c.body}</p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Inputs */}
        <div className="p-6 sm:p-8">
          <fieldset>
            <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              {c.service}
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["servicing", "chemicalWash", "chemicalOverhaul", "installation"] as EstimatorService[]).map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={service === option}
                    onClick={() => setService(option)}
                    className={cn(
                      "rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold transition",
                      service === option
                        ? "border-brand-600 bg-brand-50 text-brand-800"
                        : "border-border bg-white text-ink-600 hover:border-brand-300",
                    )}
                  >
                    {serviceLabels[option][locale]}
                  </button>
                ),
              )}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              {c.system}
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["wall", "cassette"] as EstimatorSystem[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={system === option}
                  onClick={() => {
                    setSystem(option);
                    setBandId(option === "wall" ? "w15" : "c15");
                  }}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold transition",
                    system === option
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-border bg-white text-ink-600 hover:border-brand-300",
                  )}
                >
                  {systemLabels[option][locale]}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              {c.size}
            </legend>
            <div
              className={cn(
                "mt-2 grid gap-2",
                bands.length > 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-3",
              )}
            >
              {bands.map((band) => (
                <button
                  key={band.id}
                  type="button"
                  aria-pressed={activeBand === band.id}
                  onClick={() => setBandId(band.id)}
                  className={cn(
                    "rounded-xl border px-2 py-2.5 text-[12px] font-semibold transition",
                    activeBand === band.id
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-border bg-white text-ink-600 hover:border-brand-300",
                  )}
                >
                  {band.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <label
              htmlFor={`${id}-units`}
              className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500"
            >
              {c.units}
            </label>
            <input
              id={`${id}-units`}
              type="number"
              inputMode="numeric"
              min={1}
              max={5000}
              step={1}
              value={Number.isFinite(units) ? units : ""}
              onChange={(event) => {
                const next = Number(event.target.value);
                setUnits(
                  Number.isFinite(next)
                    ? Math.min(5000, Math.max(1, Math.round(next)))
                    : 1,
                );
              }}
              className="mt-2 h-12 w-full rounded-xl border border-ink-200 bg-white px-3.5 font-display text-lg font-bold text-ink-950 outline-none transition focus-visible:border-brand-500 focus-visible:ring-2 focus-visible:ring-ring"
            />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setUnits(preset)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[12px] font-semibold transition",
                    units === preset
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-border bg-white text-ink-600 hover:border-brand-400 hover:text-brand-700",
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="border-t border-border bg-ink-950 p-6 text-white sm:p-8 lg:border-l lg:border-t-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
            {c.results}
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-brand-200">
            {serviceLabels[service][locale]} · {systemLabels[system][locale]} ·{" "}
            {result?.bandLabel ?? ""}
          </p>

          {result ? (
            <>
              <dl className="mt-5 space-y-2 text-[13px]">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-white/55">{c.base}</dt>
                  <dd className="font-semibold tabular-nums text-white/80">
                    {rm(result.basePerUnit)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-white/55">{c.discount}</dt>
                  <dd className="font-semibold tabular-nums text-white/80">
                    {result.discountPercent > 0
                      ? `${result.discountPercent}% ${c.off}`
                      : c.none}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">
                    {c.perUnit}
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {rm(result.perUnit)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">
                    {c.total}
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-brand-200 sm:text-3xl">
                    {rm(result.total)}
                  </p>
                </div>
              </div>

              {result.saved > 0 ? (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-[12px] font-semibold text-brand-200">
                  <Check aria-hidden className="size-3.5" />
                  {c.saved}: {rm(result.saved)}
                </p>
              ) : null}
            </>
          ) : null}

          <p className="mt-4 text-[12px] leading-relaxed text-white/55">
            {service === "installation"
              ? c.installNote
              : service === "chemicalOverhaul"
                ? c.overhaulNote
                : c.panelNote}
          </p>

          <p className="mt-2 text-[12px] leading-relaxed text-white/45">{c.noFees}</p>

          <a
            href="#bulk-quote"
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-ink-950 transition hover:bg-brand-50"
          >
            {c.cta}
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>

      {/* Inclusion / exclusion panels */}
      <div className="grid gap-6 border-t border-border bg-muted/20 p-6 sm:p-8 lg:grid-cols-2">
        <div>
          <h4 className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-brand-800">
            <Check aria-hidden className="size-4" />
            {c.includedTitle}
          </h4>
          <ul className="mt-3 space-y-2">
            {scope[service][locale].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-700">
                <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-ink-600">
            <X aria-hidden className="size-4" />
            {c.excludedTitle}
          </h4>
          <ul className="mt-3 space-y-2">
            {excluded[service][locale].map((item) => (
              <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-600">
                <X aria-hidden className="mt-0.5 size-3.5 shrink-0 text-ink-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {service === "installation" ? (
        <div className="border-t border-border p-6 sm:p-8">
          <h4 className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-600">
            {c.extrasTitle}
          </h4>
          <p className="mt-1.5 max-w-3xl text-[12.5px] leading-relaxed text-ink-600">
            {c.extrasNote}
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[34rem] border-collapse text-left text-[13px]">
              <caption className="sr-only">{c.extrasTitle}</caption>
              <tbody className="divide-y divide-border">
                {extraMaterials.map((row) => (
                  <tr key={row.name}>
                    <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink-800">
                      {row.name}
                    </th>
                    <td className="px-4 py-2.5 text-right tabular-nums text-ink-700">
                      {row.priceType === "From" ? "from " : ""}
                      RM {row.price.toLocaleString("en-MY")}
                    </td>
                    <td className="px-4 py-2.5 text-right text-[12px] text-ink-500">
                      {row.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <div className="flex items-start gap-2 border-t border-border bg-white px-6 py-4 text-[12px] leading-relaxed text-ink-500 sm:px-8">
        <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
        {c.disclaimer}
      </div>
    </div>
  );
}
