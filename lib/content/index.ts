import type { ProblemContent, ServiceContent } from "@/lib/content/types";
import type { RouteKey } from "@/lib/i18n/routes";

import * as servicesA from "@/lib/content/services-a";
import * as servicesB from "@/lib/content/services-b";
import * as servicesC from "@/lib/content/services-c";
import * as problemsA from "@/lib/content/problems-a";
import * as problemsB from "@/lib/content/problems-b";
import * as problemsC from "@/lib/content/problems-c";
import * as problemsD from "@/lib/content/problems-d";
import * as problemsE from "@/lib/content/problems-e";
import * as problemsF from "@/lib/content/problems-f";

/* ── Services ─────────────────────────────────────────────────────────────── */

export const services: ServiceContent[] = [
  servicesA.installation,
  servicesA.servicing,
  servicesA.chemicalWash,
  servicesB.chemicalOverhaul,
  servicesB.repair,
  servicesB.gasTopUp,
  servicesC.maintenance,
  servicesC.residential,
  servicesC.commercial,
];

export const serviceByRoute = Object.fromEntries(
  services.map((service) => [service.route, service]),
) as Partial<Record<RouteKey, ServiceContent>>;

export function getService(route: RouteKey): ServiceContent | undefined {
  return serviceByRoute[route];
}

/* ── Problems ─────────────────────────────────────────────────────────────── */

export const problems: ProblemContent[] = [
  problemsA.notCooling,
  problemsA.waterLeaking,
  problemsC.notTurningOn,
  problemsA.noisy,
  problemsB.badSmell,
  problemsB.freezing,
  problemsB.weakAirflow,
  problemsB.compressor,
  problemsC.pcb,
  problemsC.remote,
  problemsC.switchingOff,
  problemsC.tripping,
  problemsD.gasLeak,
  problemsD.outdoorNotRunning,
  problemsD.fanNotSpinning,
  problemsD.blinkingLight,
  problemsD.drainPump,
  problemsD.mouldInUnit,
  problemsD.shortCycling,
  problemsE.coolsThenWarm,
  problemsE.burningSmell,
  problemsE.wontTurnOff,
  problemsE.swingFlap,
  problemsE.fanSpeedStuck,
  problemsE.noisyOutdoor,
  problemsE.oneRoomNotCooling,
  problemsF.dustFromVents,
  problemsF.clickingNoise,
  problemsF.ceilingStain,
  problemsF.highBill,
  problemsF.undersizedUnit,
  problemsF.frequentGasTopUp,
  problemsF.wrongGas,
];

export const problemByRoute = Object.fromEntries(
  problems.map((problem) => [problem.route, problem]),
) as Partial<Record<RouteKey, ProblemContent>>;

export function getProblem(route: RouteKey): ProblemContent | undefined {
  return problemByRoute[route];
}

/* ── Areas ────────────────────────────────────────────────────────────────── */

// Areas live in their own module because there are many of them and each one
// carries a full page of copy. Re-exported here so callers import from one place.
export {
  areaBySlug,
  areas,
  getArea,
  getNearbyAreas,
  groupedAreas,
  publishedAreas,
  type AreaGroup,
} from "@/lib/content/areas";

export { servicesA, servicesB, servicesC, problemsA, problemsB, problemsC };
