import type { UnitServiceCopyTable } from "./unit-services";
import { wallServiceCopy } from "./unit-services-wall";
import { cassetteServiceCopy } from "./unit-services-cassette";

/**
 * Both systems in one lookup, so a page component can take `systemKey` as data
 * instead of branching between two imports.
 */
export const unitServiceCopyTable: UnitServiceCopyTable = {
  wall: wallServiceCopy,
  cassette: cassetteServiceCopy,
};
