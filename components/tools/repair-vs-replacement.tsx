"use client";

import * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { ringgit } from "@/lib/tools/i18n";
import { repairVsReplace } from "@/lib/tools/calc";
import {
  Breakdown,
  EstimateNote,
  NumberField,
  ResultHero,
  Stat,
  ToolActions,
  ToolCard,
} from "@/components/tools/parts";

const copy = {
  en: {
    intro:
      "Put the repair quote next to the age of the unit and the price of a new one. The tool compares cost per year of life, not the two totals, because that is the comparison that decides it.",
    repair: "Repair quote",
    repairHint: "The figure you were given for the fault, including parts.",
    age: "Age of the unit",
    ageHint: "From the installation date. Above about 8 years, parts and efficiency both get worse.",
    remaining: "Expected years left if repaired",
    remainingHint: "Be pessimistic: 2 years is typical for a compressor repair on an older unit.",
    newCost: "New unit, installed",
    newCostHint: "Unit plus installation. Use an estimate from the installation tool if you have no quote yet.",
    running: "Annual running cost now",
    runningHint: "From the electricity cost calculator. Leave it at zero if you do not know it.",
    efficiency: "Running-cost saving of the new unit",
    efficiencyHint: "A new inverter unit typically uses 25–40% less for the same room.",
    resultTitle: "Recommendation",
    repairVerdict: "Repair is the cheaper option",
    replaceVerdict: "Replacement is the cheaper option",
    closeVerdict: "Too close to call on money alone",
    verdictBody: {
      repair:
        "The repair costs less per year of remaining life than the replacement. Fix it, keep up the servicing, and revisit when the next fault appears.",
      replace:
        "The repair costs more per year of remaining life than a new unit, once the new unit's lower running cost is counted. Put the money into a replacement.",
      close:
        "The two paths are within a few ringgit per year of each other. Decide on noise, reliability and how long you plan to stay, not on the arithmetic.",
    },
    repairPerYear: "Repair, per year of life",
    replacePerYear: "Replacement, per year",
    runningSaving: "Running-cost saving per year",
    fiveYear: "Five-year cash view",
    fiveYearRepair: "Repair now, keep the old unit",
    fiveYearReplace: "Replace now",
    caveat:
      "Money is only one input. A unit that has been repaired twice in two years is telling you something the arithmetic cannot. If the fault is a leaking coil or a failing compressor on an old unit, replacement usually wins even when the numbers are close.",
  },
  ms: {
    intro:
      "Letakkan sebut harga baiki di sebelah usia unit dan harga unit baharu. Alat ini membandingkan kos setahun hayat, bukan dua jumlah penuh, kerana itulah perbandingan yang menentukan.",
    repair: "Sebut harga baiki",
    repairHint: "Angka yang diberi untuk kerosakan itu, termasuk alat ganti.",
    age: "Usia unit",
    ageHint: "Dari tarikh pemasangan. Melebihi kira-kira 8 tahun, alat ganti dan kecekapan makin merosot.",
    remaining: "Jangkaan tahun baki jika dibaiki",
    remainingHint: "Bersikap pesimis: 2 tahun biasa untuk pembaikan pemampat pada unit lama.",
    newCost: "Unit baharu, termasuk pemasangan",
    newCostHint: "Unit tambah pemasangan. Guna anggaran daripada alat pemasangan jika belum ada sebut harga.",
    running: "Kos operasi tahunan sekarang",
    runningHint: "Daripada kalkulator kos elektrik. Biarkan sifar jika tidak tahu.",
    efficiency: "Penjimatan kos operasi unit baharu",
    efficiencyHint: "Unit inverter baharu biasanya menggunakan 25–40% kurang untuk bilik yang sama.",
    resultTitle: "Cadangan",
    repairVerdict: "Membaiki lebih murah",
    replaceVerdict: "Mengganti lebih murah",
    closeVerdict: "Terlalu hampir untuk diputuskan dengan wang semata-mata",
    verdictBody: {
      repair:
        "Kos baiki lebih rendah setahun hayat baki berbanding penggantian. Baiki, teruskan servis, dan nilai semula apabila kerosakan seterusnya muncul.",
      replace:
        "Kos baiki lebih tinggi setahun hayat baki berbanding unit baharu, setelah mengambil kira kos operasi yang lebih rendah. Letakkan wang itu pada penggantian.",
      close:
        "Kedua-dua pilihan dalam beberapa ringgit setahun. Putuskan berdasarkan bunyi, kebolehpercayaan dan tempoh anda mahu kekal, bukan aritmetik semata-mata.",
    },
    repairPerYear: "Baiki, setahun hayat",
    replacePerYear: "Ganti, setahun",
    runningSaving: "Penjimatan operasi setahun",
    fiveYear: "Pandangan tunai lima tahun",
    fiveYearRepair: "Baiki sekarang, kekalkan unit lama",
    fiveYearReplace: "Ganti sekarang",
    caveat:
      "Wang hanya satu input. Unit yang dibaiki dua kali dalam dua tahun memberi isyarat yang aritmetik tidak dapat tunjukkan. Jika kerosakan ialah gegelung bocor atau pemampat gagal pada unit lama, penggantian biasanya menang walaupun angka hampir sama.",
  },
  zh: {
    intro:
      "把维修报价与机器机龄、新机价格放在一起看。工具比较的是「每年寿命成本」，而不是两个总额，因为那才是决定因素。",
    repair: "维修报价",
    repairHint: "为这次故障拿到的报价，含零件。",
    age: "机器机龄",
    ageHint: "从安装日期算起。超过约 8 年，零件与效率都会变差。",
    remaining: "修好后预计还能用几年",
    remainingHint: "保守估计：老旧机器的压缩机维修，2 年很常见。",
    newCost: "新机含安装",
    newCostHint: "机器加安装。若还没有报价，可用安装估算器。",
    running: "目前每年运行费用",
    runningHint: "来自电费计算器。若不清楚可留 0。",
    efficiency: "新机可省的运行费用",
    efficiencyHint: "新变频机在同样房间通常省 25–40%。",
    resultTitle: "建议",
    repairVerdict: "维修更省",
    replaceVerdict: "更换更省",
    closeVerdict: "单看金钱，两者太接近",
    verdictBody: {
      repair:
        "按剩余寿命摊分，维修费低于更换成本。修好、继续保养，等下一次故障再评估。",
      replace:
        "把新机更低的运行费用算进去后，维修的每年寿命成本高于更换。这笔钱应放在更换上。",
      close:
        "两条路每年只差几块钱。请按噪音、可靠性以及您打算住多久来决定，而不是靠算术。",
    },
    repairPerYear: "维修，每年寿命成本",
    replacePerYear: "更换，每年",
    runningSaving: "每年省下的运行费用",
    fiveYear: "五年现金视角",
    fiveYearRepair: "现在修，继续用旧机",
    fiveYearReplace: "现在更换",
    caveat:
      "金钱只是一个因素。两年内修了两次的机器，正在传达算术看不见的信息。若故障是老旧机器的盘管泄漏或压缩机损坏，即便数字接近，更换通常仍占优。",
  },
} as const;

const initial = {
  repair: 450,
  age: 8,
  remaining: 2,
  newCost: 1600,
  running: 600,
  efficiency: 30,
};

export function RepairVsReplacement({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [state, setState] = React.useState(initial);
  const set = <K extends keyof typeof initial>(key: K, value: number) =>
    setState((prev) => ({ ...prev, [key]: value }));

  const result = repairVsReplace({
    repairQuote: state.repair,
    ageYears: state.age,
    remainingYears: state.remaining,
    newUnitCost: state.newCost,
    annualRunningCost: state.running,
    efficiencySavingPercent: state.efficiency,
  });

  const verdictLabel =
    result.verdict === "repair" ? c.repairVerdict : result.verdict === "replace" ? c.replaceVerdict : c.closeVerdict;

  const message = [
    "Hi ALFAZAL AIR CARE, I used the repair vs replacement calculator.",
    `Unit age: ${state.age} years, repair quote RM ${state.repair}, expected ${state.remaining} more years`,
    `New unit installed: RM ${state.newCost}, running cost now RM ${state.running}/year, new unit saves ${state.efficiency}%`,
    `Result: repair RM ${result.repairPerYear}/year vs replacement RM ${result.netReplacementPerYear}/year → ${result.verdict}`,
    "Please advise on the next step.",
  ].join("\n");

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <ToolCard>
        <p className="text-[13px] leading-relaxed text-ink-600">{c.intro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <NumberField id="rr-repair" label={c.repair} hint={c.repairHint} value={state.repair} onChange={(v) => set("repair", v)} min={0} max={20000} step={10} suffix="RM" />
          <NumberField id="rr-age" label={c.age} hint={c.ageHint} value={state.age} onChange={(v) => set("age", v)} min={0} max={25} suffix="yr" />
          <NumberField id="rr-remaining" label={c.remaining} hint={c.remainingHint} value={state.remaining} onChange={(v) => set("remaining", v)} min={0.5} max={15} step={0.5} suffix="yr" />
          <NumberField id="rr-new" label={c.newCost} hint={c.newCostHint} value={state.newCost} onChange={(v) => set("newCost", v)} min={0} max={30000} step={50} suffix="RM" />
          <NumberField id="rr-running" label={c.running} hint={c.runningHint} value={state.running} onChange={(v) => set("running", v)} min={0} max={20000} step={50} suffix="RM/yr" />
          <NumberField id="rr-efficiency" label={c.efficiency} hint={c.efficiencyHint} value={state.efficiency} onChange={(v) => set("efficiency", v)} min={0} max={60} suffix="%" />
        </div>
        <ToolActions locale={locale} onReset={() => setState(initial)} message={message} />
      </ToolCard>

      <ToolCard className="lg:sticky lg:top-24">
        <ResultHero
          eyebrow={c.resultTitle}
          value={verdictLabel}
          sub={c.verdictBody[result.verdict]}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Stat label={c.repairPerYear} value={ringgit(result.repairPerYear, locale, 0)} />
          <Stat label={c.replacePerYear} value={ringgit(result.netReplacementPerYear, locale, 0)} />
        </div>
        <div className="mt-2.5">
          <Stat label={c.runningSaving} value={ringgit(result.runningSavingPerYear, locale, 0)} />
        </div>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">{c.fiveYear}</p>
        <Breakdown
          rows={[
            { label: c.fiveYearRepair, value: ringgit(result.fiveYearRepair, locale, 0) },
            { label: c.fiveYearReplace, value: ringgit(result.fiveYearReplace, locale, 0) },
            { label: c.repairPerYear, value: ringgit(result.repairPerYear, locale, 0) },
            { label: c.replacePerYear, value: ringgit(result.netReplacementPerYear, locale, 0) },
          ]}
        />
        <p className="mt-3 text-[12px] leading-relaxed text-ink-600">{c.caveat}</p>
        <EstimateNote locale={locale} />
      </ToolCard>
    </div>
  );
}
