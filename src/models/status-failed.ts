import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow. */
export const StatusFailed = {
  Failed: "Failed",
  Prepared: "Prepared",
  Preparing: "Preparing",
  NotPrepared: "NotPrepared",
} as const;
export type StatusFailed = (typeof StatusFailed)[keyof typeof StatusFailed] | (string & {});

export const statusFailedSchema: EnumSchema<StatusFailed> = s.enumOf<StatusFailed>(StatusFailed);
