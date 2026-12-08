import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the registry. Possible values include CREATING, READY, UPDATING,
 * CREATE_FAILED, UPDATE_FAILED, DELETING, and DELETE_FAILED.
 */
export const StatusVariantQjijsl = {
  Creating: "CREATING",
  Ready: "READY",
  Updating: "UPDATING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantQjijsl =
  | (typeof StatusVariantQjijsl)[keyof typeof StatusVariantQjijsl]
  | (string & {});

export const statusVariantQjijslSchema: EnumSchema<StatusVariantQjijsl> =
  s.enumOf<StatusVariantQjijsl>(StatusVariantQjijsl);
