import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the AgentCore Runtime. */
export const StatusVariantRybwgc = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantRybwgc =
  | (typeof StatusVariantRybwgc)[keyof typeof StatusVariantRybwgc]
  | (string & {});

export const statusVariantRybwgcSchema: EnumSchema<StatusVariantRybwgc> =
  s.enumOf<StatusVariantRybwgc>(StatusVariantRybwgc);
