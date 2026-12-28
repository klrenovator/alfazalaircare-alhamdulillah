import type { Locale } from "@/lib/i18n/config";

/**
 * Anchor-text diversity.
 *
 * Every internal link to the same target used to read the same: the page's own
 * name. Ninety-one areas × four link slots each produced a wall of exact-match
 * anchors, which reads as machine-generated to both people and Google.
 *
 * This module gives each target a small set of natural phrasings per language
 * and picks one **deterministically** — the same slug always gets the same
 * variant, so the HTML is stable between builds (a random anchor would churn
 * the page on every deploy and break caching).
 */

export type AnchorKind = "service" | "problem" | "area" | "brand";

type Template = string;

/** `{name}` is replaced with the localised display name of the target. */
const TEMPLATES: Record<AnchorKind, Record<Locale, Template[]>> = {
  service: {
    en: [
      "{name}",
      "{name} across the Klang Valley",
      "Book {name}",
      "{name} for homes and offices",
      "our {name} service",
    ],
    ms: [
      "{name}",
      "{name} di seluruh Lembah Klang",
      "Tempah {name}",
      "{name} untuk rumah dan pejabat",
      "perkhidmatan {name} kami",
    ],
    zh: ["{name}", "巴生谷的{name}", "预约{name}", "住家与办公室的{name}", "我们的{name}服务"],
  },
  problem: {
    en: ["{name}", "fixing {name}", "{name} repair", "what causes {name}"],
    ms: ["{name}", "mengatasi {name}", "pembaikan {name}", "punca {name}"],
    zh: ["{name}", "解决{name}", "{name}维修", "{name}的原因"],
  },
  area: {
    en: ["{name}", "air-cond service in {name}", "{name} coverage", "servicing in {name}"],
    ms: ["{name}", "servis aircond di {name}", "liputan {name}", "servis di {name}"],
    zh: ["{name}", "{name}空调服务", "{name}服务范围", "{name}的空调保养"],
  },
  brand: {
    en: ["{name}", "{name} air-cond service", "{name} servicing and repair"],
    ms: ["{name}", "servis aircond {name}", "servis dan pembaikan {name}"],
    zh: ["{name}", "{name}空调服务", "{name}保养与维修"],
  },
};

/**
 * FNV-1a. Tiny, stable across runs and platforms — unlike `Math.random()` or
 * `String.prototype.length`, which produced the same anchor for every slug of
 * the same length.
 */
export function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/**
 * Pick an anchor for one target.
 *
 * @param salt Position of the link inside its block, so a list of eight area
 *   links does not repeat the same phrasing four times.
 */
export function anchorFor(
  kind: AnchorKind,
  target: string,
  name: string,
  locale: Locale,
  salt = 0,
): string {
  const variants = TEMPLATES[kind][locale];
  const variant = variants[(hashString(`${kind}:${target}`) + salt) % variants.length];
  return variant.replace("{name}", name);
}
