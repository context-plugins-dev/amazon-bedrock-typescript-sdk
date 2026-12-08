import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the browser profile. */
export const StatusVariantXlduss = {
  Ready: "READY",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Saving: "SAVING",
} as const;
export type StatusVariantXlduss =
  | (typeof StatusVariantXlduss)[keyof typeof StatusVariantXlduss]
  | (string & {});

export const statusVariantXldussSchema: EnumSchema<StatusVariantXlduss> =
  s.enumOf<StatusVariantXlduss>(StatusVariantXlduss);
