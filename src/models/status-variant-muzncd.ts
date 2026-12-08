import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the policy engine. */
export const StatusVariantMuzncd = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantMuzncd =
  | (typeof StatusVariantMuzncd)[keyof typeof StatusVariantMuzncd]
  | (string & {});

export const statusVariantMuzncdSchema: EnumSchema<StatusVariantMuzncd> =
  s.enumOf<StatusVariantMuzncd>(StatusVariantMuzncd);
