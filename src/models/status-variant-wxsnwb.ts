import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the A/B test. */
export const StatusVariantWxsnwb = {
  Creating: "CREATING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusVariantWxsnwb =
  | (typeof StatusVariantWxsnwb)[keyof typeof StatusVariantWxsnwb]
  | (string & {});

export const statusVariantWxsnwbSchema: EnumSchema<StatusVariantWxsnwb> =
  s.enumOf<StatusVariantWxsnwb>(StatusVariantWxsnwb);
