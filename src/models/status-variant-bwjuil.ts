import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the policy. */
export const StatusVariantBwjuil = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantBwjuil =
  | (typeof StatusVariantBwjuil)[keyof typeof StatusVariantBwjuil]
  | (string & {});

export const statusVariantBwjuilSchema: EnumSchema<StatusVariantBwjuil> =
  s.enumOf<StatusVariantBwjuil>(StatusVariantBwjuil);
