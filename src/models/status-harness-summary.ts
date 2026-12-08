import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the harness. */
export const StatusHarnessSummary = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusHarnessSummary =
  | (typeof StatusHarnessSummary)[keyof typeof StatusHarnessSummary]
  | (string & {});

export const statusHarnessSummarySchema: EnumSchema<StatusHarnessSummary> =
  s.enumOf<StatusHarnessSummary>(StatusHarnessSummary);
