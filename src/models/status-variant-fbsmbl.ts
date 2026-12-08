import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the recommendation. */
export const StatusVariantFbsmbl = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusVariantFbsmbl =
  | (typeof StatusVariantFbsmbl)[keyof typeof StatusVariantFbsmbl]
  | (string & {});

export const statusVariantFbsmblSchema: EnumSchema<StatusVariantFbsmbl> =
  s.enumOf<StatusVariantFbsmbl>(StatusVariantFbsmbl);
