import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the data source. */
export const StatusVariantFdprcm = {
  Available: "AVAILABLE",
  Deleting: "DELETING",
  DeleteUnsuccessful: "DELETE_UNSUCCESSFUL",
  Creating: "CREATING",
  Updating: "UPDATING",
  Failed: "FAILED",
} as const;
export type StatusVariantFdprcm =
  | (typeof StatusVariantFdprcm)[keyof typeof StatusVariantFdprcm]
  | (string & {});

export const statusVariantFdprcmSchema: EnumSchema<StatusVariantFdprcm> =
  s.enumOf<StatusVariantFdprcm>(StatusVariantFdprcm);
