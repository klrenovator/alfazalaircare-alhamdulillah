import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";

/**
 * Illustrative imagery for service, problem and area pages.
 *
 * IMPORTANT — honesty rule (docs/phase-3-owner-decisions.md §3):
 * These images are AI-generated illustration, not photographs of a real job.
 * Alt text therefore describes **what is shown**, never a claim about a past
 * customer, address or certificate. The `illustrative` caption is shown
 * wherever an image could otherwise be mistaken for a documentary photo.
 *
 * When real job photography arrives, drop the files in at the same paths under
 * `public/images/` and nothing here needs to change.
 */

const illustrativeLabel: Record<Locale, string> = {
  en: "Illustrative image",
  ms: "Imej ilustrasi",
  zh: "示意图",
};

export interface IllustrationProps {
  /** Path under /public, e.g. "/images/services/chemical-wash.jpg". */
  src: string;
  /** Describes what the image shows — not a claim about a real job. */
  alt: string;
  locale?: Locale;
  className?: string;
  /** Aspect ratio wrapper class. Defaults to 3/2. */
  ratio?: "3/2" | "16/9" | "4/3" | "1/1";
  /** Only true for the hero — everything else lazy-loads. */
  priority?: boolean;
  sizes?: string;
  /** Show the small "Illustrative image" caption. */
  caption?: boolean;
  /** Optional rounded corners; defaults to 2xl. */
  rounded?: string;
}

const ratioClass: Record<NonNullable<IllustrationProps["ratio"]>, string> = {
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
};

export function Illustration({
  src,
  alt,
  locale = "en",
  className,
  ratio = "3/2",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px",
  caption = true,
  rounded = "rounded-2xl",
}: IllustrationProps) {
  return (
    <figure className={cn("group relative overflow-hidden", rounded, className)}>
      <div className={cn("relative w-full bg-muted", ratioClass[ratio])}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-ink-950/55 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-white/75 backdrop-blur-sm">
          {illustrativeLabel[locale]}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ── Per-service imagery ─────────────────────────────────────────────────── */

export const serviceImages: Record<string, string> = {
  installation: "/images/services/installation.jpg",
  servicing: "/images/services/servicing.jpg",
  chemicalWash: "/images/services/chemical-wash.jpg",
  chemicalOverhaul: "/images/services/chemical-overhaul.jpg",
  repair: "/images/services/repair.jpg",
  gasTopUp: "/images/services/gas-top-up.jpg",
  maintenance: "/images/services/maintenance.jpg",
  residential: "/images/services/residential.jpg",
  commercial: "/images/services/commercial.jpg",
};

/** Alt text describes what is shown, per language. Never a claim. */
export const serviceImageAlt: Record<string, Record<Locale, string>> = {
  chemicalWash: {
    en: "A technician dismantling the cover of a wall-mounted split air-conditioner unit for a chemical wash, with protective sheeting on the wall and floor",
    ms: "Juruteknik membuka penutup unit aircond dinding untuk cuci kimia, dengan pelindung plastik pada dinding dan lantai",
    zh: "技师正在拆开壁挂式空调的外壳进行化学清洗，墙面与地面已铺好防护",
  },
  installation: {
    en: "A technician mounting a new wall-mounted split air-conditioner indoor unit onto a bracket, with insulated copper pipe running down the wall",
    ms: "Juruteknik memasang unit dalaman aircond dinding baharu pada braket, dengan paip tembaga bertebat menuruni dinding",
    zh: "技师将新的壁挂式空调室内机安装到支架上，包覆保温层的铜管沿墙而下",
  },
  servicing: {
    en: "Gloved hands removing a dusty mesh filter from beneath the flap of a wall-mounted split air-conditioner during a routine service",
    ms: "Tangan bersarung mengeluarkan penapis mesh berdebu dari bawah flap unit aircond dinding semasa servis berkala",
    zh: "戴着手套的双手正在进行常规保养，从壁挂空调面板下方取出积尘的滤网",
  },
  chemicalOverhaul: {
    en: "An indoor unit removed from the wall and placed on a protective sheet while a technician cleans the exposed evaporator coil",
    ms: "Unit dalaman ditanggalkan dari dinding dan diletakkan di atas pelindung sementara juruteknik mencuci gegelung penyejat",
    zh: "室内机已从墙面拆下放在防护垫上，技师正在清洗外露的蒸发器盘管",
  },
  repair: {
    en: "A technician using a digital multimeter on the wiring of an open wall-mounted air-conditioner unit during fault diagnosis",
    ms: "Juruteknik menggunakan multimeter digital pada pendawaian unit aircond yang terbuka semasa diagnosis kerosakan",
    zh: "技师在故障诊断时用数位电表测量已打开的空调机组线路",
  },
  gasTopUp: {
    en: "Manifold gauge hoses connected to the service valves of an outdoor condenser unit during a refrigerant check",
    ms: "Hos tolok manifold disambungkan ke injap servis unit kondenser luaran semasa pemeriksaan refrigeran",
    zh: "冷媒检查时，歧管压力表软管连接到室外冷凝机的检修阀",
  },
  maintenance: {
    en: "Technicians servicing a ceiling cassette air-conditioner unit above office desks during a scheduled maintenance visit",
    ms: "Juruteknik menservis unit aircond cassette siling di atas meja pejabat semasa lawatan penyelenggaraan berjadual",
    zh: "技师在定期保养时清洗办公桌上方天花卡式空调机组",
  },
  residential: {
    en: "A technician servicing a wall-mounted air-conditioner above a bed in a home bedroom, with the mattress protected",
    ms: "Juruteknik menservis aircond dinding di atas katil dalam bilik tidur rumah, dengan tilam dilindungi",
    zh: "技师在住家卧室保养床铺上方的壁挂空调，床垫已做好防护",
  },
  commercial: {
    en: "A technician cleaning a ceiling cassette air-conditioner above restaurant tables before opening hours",
    ms: "Juruteknik mencuci aircond cassette siling di atas meja restoran sebelum waktu dibuka",
    zh: "技师在营业前清洗餐厅桌面上的天花卡式空调",
  },
};

/* ── Per-problem imagery ─────────────────────────────────────────────────── */
/** Add entries here as the files land in public/images/problems/. */
export const problemImages: Record<string, string> = {
  // notCooling: "/images/problems/not-cooling.jpg",
  // waterLeaking: "/images/problems/water-leaking.jpg",
  // notTurningOn: "/images/problems/not-turning-on.jpg",
  // noisy: "/images/problems/noisy.jpg",
  // badSmell: "/images/problems/bad-smell.jpg",
  // freezing: "/images/problems/freezing.jpg",
  // weakAirflow: "/images/problems/weak-airflow.jpg",
  // compressor: "/images/problems/compressor.jpg",
  // pcb: "/images/problems/pcb.jpg",
  // remote: "/images/problems/remote.jpg",
  // switchingOff: "/images/problems/switching-off.jpg",
  // tripping: "/images/problems/tripping.jpg",
};

export const problemImageAlt: Record<string, Record<Locale, string>> = {
  notCooling: {
    en: "A wall-mounted air-conditioner running with its flap open in a warm bedroom",
    ms: "Aircond dinding beroperasi dengan flap terbuka di bilik tidur yang panas",
    zh: "壁挂空调在闷热的卧室中运转，出风面板打开",
  },
};

export const heroImage = {
  src: "/images/hero/hero-technician.jpg",
  alt: {
    en: "An air-conditioner technician examining a wall-mounted unit in a bright modern Malaysian living room",
    ms: "Juruteknik aircond memeriksa unit dinding di ruang tamu Malaysia moden yang terang",
    zh: "空调技师在明亮现代的马来西亚客厅中检查壁挂式机组",
  },
} as const satisfies { src: string; alt: Record<Locale, string> };
