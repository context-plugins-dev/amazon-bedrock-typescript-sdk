import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the AgentCore Runtime endpoint. */
export const StatusVariantSefglx = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusVariantSefglx =
  | (typeof StatusVariantSefglx)[keyof typeof StatusVariantSefglx]
  | (string & {});

export const statusVariantSefglxSchema: EnumSchema<StatusVariantSefglx> =
  s.enumOf<StatusVariantSefglx>(StatusVariantSefglx);
