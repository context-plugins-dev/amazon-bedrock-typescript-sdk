import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the policy. */
export const StatusWithoutReady = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  UpdateFailed: "UPDATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusWithoutReady = (typeof StatusWithoutReady)[keyof typeof StatusWithoutReady] | (string & {});

export const statusWithoutReadySchema: EnumSchema<StatusWithoutReady> =
  s.enumOf<StatusWithoutReady>(StatusWithoutReady);
