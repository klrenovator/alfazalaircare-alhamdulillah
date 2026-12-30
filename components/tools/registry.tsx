import type * as React from "react";
import type { Locale } from "@/lib/i18n/config";
import { BtuCalculator } from "@/components/tools/btu-calculator";
import { HpCalculator } from "@/components/tools/hp-calculator";
import { ElectricityCostCalculator } from "@/components/tools/electricity-cost-calculator";
import { InverterSavingsCalculator } from "@/components/tools/inverter-savings-calculator";
import { InstallationCostEstimator } from "@/components/tools/installation-cost-estimator";
import { ServicingCostEstimator } from "@/components/tools/servicing-cost-estimator";
import { RepairVsReplacement } from "@/components/tools/repair-vs-replacement";
import { TroubleshootingAssistant } from "@/components/tools/troubleshooting-assistant";
import { GasTopUpEstimator } from "@/components/tools/gas-top-up-estimator";
import { MultiRoomPlanner } from "@/components/tools/multi-room-planner";

/**
 * Slug → calculator component.
 *
 * The page route looks the component up here, so adding a tool is: registry
 * entry + component + copy. Nothing in the routing layer changes.
 */
export const toolComponents: Record<string, React.ComponentType<{ locale: Locale }>> = {
  "aircon-btu-calculator": BtuCalculator,
  "aircon-hp-calculator": HpCalculator,
  "aircon-electricity-cost-calculator": ElectricityCostCalculator,
  "inverter-savings-calculator": InverterSavingsCalculator,
  "aircon-installation-cost-estimator": InstallationCostEstimator,
  "aircon-servicing-cost-estimator": ServicingCostEstimator,
  "aircon-repair-vs-replacement": RepairVsReplacement,
  "aircon-troubleshooting-assistant": TroubleshootingAssistant,
  "aircon-gas-top-up-estimator": GasTopUpEstimator,
  "multi-room-aircon-planner": MultiRoomPlanner,
};
