import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the dataset. */
export const StatusVariantMfzfgp = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Active: "ACTIVE",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantMfzfgp =
  | (typeof StatusVariantMfzfgp)[keyof typeof StatusVariantMfzfgp]
  | (string & {});

export const statusVariantMfzfgpSchema: EnumSchema<StatusVariantMfzfgp> =
  s.enumOf<StatusVariantMfzfgp>(StatusVariantMfzfgp);
