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

/** Every problem page has an image. */
export const problemImages: Record<string, string> = {
  notCooling: "/images/problems/not-cooling.jpg",
  waterLeaking: "/images/problems/water-leaking.jpg",
  notTurningOn: "/images/problems/not-turning-on.jpg",
  noisy: "/images/problems/noisy.jpg",
  badSmell: "/images/problems/bad-smell.jpg",
  freezing: "/images/problems/freezing.jpg",
  weakAirflow: "/images/problems/weak-airflow.jpg",
  compressor: "/images/problems/compressor.jpg",
  pcb: "/images/problems/pcb.jpg",
  remote: "/images/problems/remote.jpg",
  switchingOff: "/images/problems/switching-off.jpg",
  tripping: "/images/problems/tripping.jpg",
};

/** Alt text describes what is shown — never a claim about a real job. */
export const problemImageAlt: Record<string, Record<Locale, string>> = {
  notCooling: {
    en: "A wall-mounted air-conditioner running with its flap open in a room that is still warm, with a standing fan alongside",
    ms: "Aircond dinding beroperasi dengan flap terbuka di bilik yang masih panas, dengan kipas berdiri di sebelahnya",
    zh: "壁挂空调运转中、出风面板打开，房间却依然闷热，旁边放着立式风扇",
  },
  waterLeaking: {
    en: "Water dripping from an indoor air-conditioner unit onto a brown stain on the wall below, with a bucket catching the drip",
    ms: "Air menitis dari unit aircond dalaman ke kesan perang pada dinding di bawahnya, dengan baldi menadah titisan",
    zh: "室内机滴水，下方墙面留下褐色水痕，地上放了水桶接水",
  },
  notTurningOn: {
    en: "A switched-off air-conditioner unit with a dark display and a remote control resting on the bed below it",
    ms: "Unit aircond yang tidak hidup dengan paparan gelap dan alat kawalan jauh terletak di atas katil di bawahnya",
    zh: "空调机组未通电、显示屏全黑，遥控器放在下方的床上",
  },
  noisy: {
    en: "An outdoor condenser unit on a wall bracket showing rust and a worn rubber mounting foot",
    ms: "Unit kondenser luaran pada braket dinding menunjukkan karat dan tapak getah yang haus",
    zh: "装在墙面支架上的室外冷凝机，支架生锈、橡胶脚垫已磨损",
  },
  badSmell: {
    en: "The open front panel of a split air-conditioner showing dark mould on the blower wheel and coil",
    ms: "Panel depan aircond split terbuka menunjukkan kulat gelap pada roda blower dan gegelung",
    zh: "分体空调面板打开，风轮与盘管上可见深色霉斑",
  },
  freezing: {
    en: "A thick layer of frost and ice forming across the evaporator coil and pipework of an indoor unit",
    ms: "Lapisan fros dan ais tebal terbentuk pada gegelung penyejat dan paip unit dalaman",
    zh: "室内机蒸发器盘管与管路上结了厚厚一层霜冰",
  },
  weakAirflow: {
    en: "An air-conditioner vent barely moving a light curtain, with airflow too weak to lift a tissue",
    ms: "Vent aircond hampir tidak menggerakkan langsir nipis, aliran udara terlalu lemah untuk mengangkat tisu",
    zh: "空调出风口几乎吹不动薄窗帘，风弱到托不起一张纸巾",
  },
  compressor: {
    en: "An outdoor compressor unit with its service panel removed, exposing the compressor and electrical terminals, while a clamp meter reads the supply cable",
    ms: "Unit kompressor luaran dengan panel servis dibuka, mendedahkan kompressor dan terminal elektrik, sementara meter penyepit membaca kabel bekalan",
    zh: "室外压缩机检修面板已拆开，露出压缩机与电气端子，钳形表正夹在供电电缆上",
  },
  pcb: {
    en: "A removed air-conditioner circuit board with a visible burn mark and a bulging capacitor",
    ms: "Papan litar aircond yang ditanggalkan dengan kesan terbakar dan kapasitor yang menggelembung",
    zh: "拆下的空调电路板上有明显烧痕与鼓起的电容",
  },
  remote: {
    en: "An air-conditioner remote control with the battery cover open, showing corroded contacts from a leaked battery",
    ms: "Alat kawalan jauh aircond dengan penutup bateri terbuka, menunjukkan sesentuh berkarat akibat bateri bocor",
    zh: "空调遥控器电池盖打开，电池漏液导致接点腐蚀",
  },
  switchingOff: {
    en: "A wall-mounted air conditioner with a dark display after shutting itself off, with someone looking up at it from the sofa",
    ms: "Aircond dinding dengan paparan gelap selepas terpadam sendiri, dengan seseorang memandang ke atas dari sofa",
    zh: "壁挂空调自行关机后显示屏全黑，有人坐在沙发上抬头查看",
  },
  tripping: {
    en: "An open household distribution board with one miniature circuit breaker tripped to the down position",
    ms: "Papan agihan rumah yang terbuka dengan satu pemutus litar mini tercetus ke kedudukan bawah",
    zh: "打开的家用配电箱，其中一个微型断路器已跳闸到下方位置",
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

/**
 * Hero backdrop sequence: indoor installation → outdoor compressor → water-jet
 * chemical wash. Same honesty rule as every other image on the site — these are
 * generated illustrations of the work, not photographs of a specific job, and
 * the hero carries a small "illustrative imagery" note.
 *
 * Replace the three files with real job photography (same paths, same names)
 * and nothing else needs to change.
 */
export const heroFrames = [
  { src: "/images/hero/hero-indoor-install.jpg" },
  { src: "/images/hero/hero-outdoor-unit.jpg" },
  { src: "/images/hero/hero-chemical-wash.jpg" },
] as const satisfies readonly { src: string }[];

/**
 * Drop a real clip here — `/images/hero/aircon-hero.mp4`, H.264, muted, under
 * ~4 MB — and the hero plays it over the stills automatically. Until the file
 * exists the still sequence runs and no video request is ever made.
 */
export const heroVideoSrc = "/images/hero/aircon-hero.mp4";

export const heroImageryLabel: Record<Locale, string> = {
  en: "Illustrative imagery",
  ms: "Imej ilustrasi",
  zh: "示意图",
};
